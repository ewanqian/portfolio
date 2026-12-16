import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const kinds={education:'教育',awards:'荣誉',exhibitions:'展览',live:'演出',workshops:'工作坊',production:'制作',research:'研究'}
const categories={Live:'现场',Exhibition:'作品',Production:'制作',Research:'研究'}
const yof=v=>String(v||'').match(/(?:19|20)\d\d/)?.[0]||''
const uniq=a=>[...new Set(a.filter(Boolean))]
export function catalog({root,read,nodes,projectIdsOf,categoryLabels}){
 const {lines,nodes:overrides}=read('content/atlas-curation.json')
 const edition=read('content/web-edition.json').projects
 const projects=read('assets/data/project-registry-2026-11.json').projects
 const records=read('assets/data/cv-records-2026-11.json').records
 const writing=fs.readdirSync(path.join(root,'content/writings')).filter(f=>f.endsWith('.json')).sort()
   .map(f=>read('content/writings/'+f)).filter(x=>x.articlePath&&(x.status==='published'||(x.status==='draft'&&x.category==='research')))
 // Use only an unambiguous production credit. A series may have several different editions.
 const aliases=read('database/identity-crosswalk-2026-11.json').mappings
 const works=read('database/works.json')
 const titan=read('assets/data/titan-tracks.json')
 function metadata(id){
  const candidates=works.filter(w=>w.id===id||aliases.some(a=>a.legacy_id===w.id&&a.root_project_id===id))
  const work=candidates.length===1?candidates[0]:null
  const context=edition[id]?.context?.split(' · ').slice(1).join(' · ')
  const place=['China','Official Release'].includes(work?.location)?null:work?.location
  return {role:edition[id]?.role||work?.role||'',venue:(context==='开场秀'?'':context)||place||'',
    ...(id==='kashiwa-titan-2025'?{date:titan.date.replaceAll('.','-'),venue:titan.venue}:{})}
 }
 const items=[], edges=[], seen=new Set(), by=new Map()
 const kindId=new Set(lines.map(l=>l.id))
 function add(id,kind,data){
  assert(!by.has(id)&&/^[a-z0-9-]+$/.test(id),'Duplicate or invalid ID '+id)
  const ext=overrides[id]||{}
  const obj={id,kind,level:1,...data}
  for(const key of ['line','text','short','stage','level','parent','caption','image','year','also','workshop','date','venue','role','credit','display','displayEn','displayType'])if(Object.hasOwn(ext,key))obj[key]=ext[key]
  obj.year=yof(obj.year||obj.date)
  if(obj.parent){
   const project=by.get(obj.parent)
   assert(project&&project.kind==='project','Missing parent '+obj.parent)
   obj.line=ext.line||project.line
   if(!obj.image&&ext.inherit!==false&&project.image){
    obj.image=project.image
    obj.caption='关联项目图 · '+project.short+' / '+project.caption
    obj.inherited=true
   }
   obj.short ||= project.short+' · '+obj.type
  }
  obj.title=obj.title.trim()
  obj.short ||= obj.title.split(/[｜|/]/)[0].trim().slice(0,18)||obj.title
  obj.date ||= obj.year
  obj.line ||= 'tool'
  obj.caption ||= obj.image?'项目档案':''
  if(obj.image){
   assert(/^\/(assets|works)\/[a-z0-9._/-]+\.(png|jpe?g|webp)$/i.test(obj.image)&&!obj.image.includes('..')&&fs.existsSync(path.join(root,obj.image)),'Image '+obj.image)
   assert(!/onefive-classy|obs(?:ervation)?[-_]symbiosis|archive-observation|featured-perceptual|pdf-p\d/.test(obj.image),'Withheld image '+obj.id)
  }
  assert(kindId.has(obj.line)&&[1,2,3].includes(obj.level)&&obj.title,'Missing metadata '+id)
  by.set(id,obj);items.push(obj)
 }
 for(const p of projects){
  const feature=p.url?.startsWith('https://ewanqian.site/works/')?p.url.slice('https://ewanqian.site'.length):''
  add('p-'+p.id,'project',{title:p.zh,en:p.en,date:p.year,...metadata(p.id),type:categories[p.category]||'项目',stage:p.category==='Research'?'研究中':'作品记录',
    image:edition[p.id]?.cover||p.image||'',href:'/works/projects/'+p.id+'.html',feature})
 }
 for(const r of records){
  const parent=r.project_id?'p-'+r.project_id:undefined
  add('c-'+r.id,'cv',{title:r.zh,en:r.en,date:r.year,parent,type:kinds[r.section]||'履历',stage:'履历记录',href:'/works/records/'+r.id+'.html'})
 }
 for(const x of nodes){
  const scene=x.type==='spatial-fragment'
  const desc=scene?'':x.summary_zh||x.description_zh||x.role_zh||[x.venue_zh,x.city_zh].filter(Boolean).join(' · ')
  add('a-'+x.id,scene?'scan':'term',{title:x.title_zh||x.name_zh||x.title_en,en:x.title_en||'',date:x.date||x.period||x.year||'',
    venue:x.venue_zh||x.city_zh||'',role:x.role_zh||'',type:categoryLabels[x.type]||'档案',image:x.image_path||'',text:desc,stage:scene?'空间记录':'档案词条',
    href:'/works/atlas/'+x.id+'.html',feature:scene?x.source_url:''})
 }
 for(const x of writing)add('w-'+x.id,'writing',{title:x.title,en:x.titleEn||'',text:x.summary,textEn:x.summaryEn||'',date:x.date,
   type:x.status==='draft'?'提案':'写作',stage:x.status==='draft'?'研究提案':'已发表',image:x.cover||'',caption:x.cover?'文章配图':'',
   href:x.publicationUrl||'/#/writing/'+(x.slug||x.id)})
 function join(one,two,type){
  if(one===two)return
  assert(by.has(one)&&by.has(two),'Unknown connection '+one+' / '+two)
  const pair=[one,two].sort().join('|')
  if(seen.has(pair))return
  edges.push([one,two,type]);seen.add(pair)
 }
 for(const item of items)if(item.parent)join(item.id,item.parent,'project')
 for(const r of records)for(const id of r.related_work_ids||[])join('c-'+r.id,'p-'+id,'work')
 for(const n of nodes){
  for(const pid of projectIdsOf(n))join('a-'+n.id,'p-'+pid,'project')
  for(const rid of n.related_record_ids||[])if(by.has('a-'+rid))join('a-'+n.id,'a-'+rid,'term')
 }
 for(const a of writing)for(const pid of a.projects||[])join('w-'+a.id,'p-'+pid,'writing')
 for(const [key,entry] of Object.entries(overrides)){
  assert(by.has(key),'Orphan overlay '+key)
  for(const dest of entry.related||[])join(key,dest,'compare')
 }
 for(const l of lines){
  for(const [index,id] of l.path.entries()){
   const x=by.get(id)
   assert(x,'Unknown stop '+id)
   if(x.line!==l.id)x.also=uniq([...(x.also||[]),l.id])
   if(index)join(l.path[index-1],id,'route')
  }
 }
 const cv={}
 for(const n of items){
  const linked=edges.filter(([s,t])=>s===n.id||t===n.id)
  if(n.id==='c-live-031-2025'||n.id==='a-performance-titan-bolive-2025'){
   n.date=titan.date.replaceAll('.','-')
   n.venue=titan.venue
  }
  if(n.workshop)n.feature='/#/workshops/'+n.workshop
  if(n.kind==='cv'){
   const target=n.parent||linked.flatMap(e=>e.slice(0,2)).find(id=>id!==n.id&&by.get(id).kind==='project')
   if(!overrides[n.id]?.contextOnly&&!n.text&&target&&by.get(target)?.text)n.text=by.get(target).text
   cv[n.id.slice(2)]={image:n.image||'',caption:n.caption,line:n.line,short:n.short}
  }
  if(!overrides[n.id]?.contextOnly&&!n.text&&n.parent)n.text=by.get(n.parent).text
  assert(linked.length,'Isolated node '+n.id)
  if(n.image){
   const imageFile=path.join(root,n.image)
   const fd=fs.openSync(imageFile,'r')
   const buf=Buffer.alloc(12)
   try{fs.readSync(fd,buf)}finally{fs.closeSync(fd)}
   assert(buf.readUInt16BE(0)===0xffd8 || buf.toString('ascii',1,4)==='PNG' || buf.toString('ascii',8,12)==='WEBP','Undecodable source '+n.image)
  }
  assert(!n.href.startsWith('/works/')||fs.existsSync(path.join(root,n.href)),'Missing route '+n.href)
  assert(!n.feature?.startsWith('/works/')||fs.existsSync(path.join(root,n.feature)),'Missing feature '+n.feature)
 }
 fs.writeFileSync(path.join(root,'assets/data/atlas-cv.json'),JSON.stringify(cv,null,2)+'\n')
 return {lines,items,edges}
}
