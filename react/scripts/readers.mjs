import {projectEdition} from './edition.mjs'
// Compose public reading pages at the final build step, after all generators.
// No private documents, print layouts, audiovisual works or demo UI are imported.
import {parse,parseFragment,serialize} from 'parse5'
import {primary,secondary} from '../src/data/siteMenu.js'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const src=fileURLToPath(new URL('../../',import.meta.url))
const dist=path.join(src,'react/dist')
const read=f=>fs.readFileSync(f,'utf8')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const groups={
 projects:JSON.parse(read(dist+'/assets/data/project-registry-2026-11.json')).projects,
 records:JSON.parse(read(dist+'/assets/data/cv-records-2026-11.json')).records
}
for(const rows of Object.values(groups))assert.equal(rows.length,new Set(rows.map(r=>r.id)).size)
function* walk(el){
  if(el.tagName)yield el
  for(const child of el.childNodes||[])yield* walk(child)
}
const attrs=n=>Object.fromEntries(n.attrs.map(a=>[a.name,a.value]))
const add=(el,html,first=false)=>el.childNodes[first?'unshift':'push'](...parseFragment(html).childNodes)
const remove=n=>n.parentNode.childNodes.splice(n.parentNode.childNodes.indexOf(n),1)
const editorial=/^works\/(?:(?:projects|records|atlas)\/[^/]+|atlas|cabinet|timeline|cv-records|archive-2026|digital-tundra|dialogue-of-forms|glance-thousand-install-2023|observation-and-symbiosis|onefive-semicolonc|system-ersha|vaoe|ar-shenzhen-2022)\.html$/
const feature=/^works\/(?:titan(?:-tracks)?|no-further-input-required|microwaves-shanghai-2026\/index)\.html$/
const additional=/^works\/(?:timer|drop-flow|sre-realtime-liveset|mke-terminal)\.html$/
const aliases={'nfi-lattice.html':'works/no-further-input-required-lattice/', 'playground.html':'works/topological-playground.html'}
// Follow the published profile in the four main performance readers.
// The individual Drop Flow scenes keep their own version-specific controls.
const sequence = {
 'works/microwaves-shanghai-2026/index.html':[['#/','首页','Home'],['works/titan.html','机械光合 · TITAN 的全息声林','TITAN']],
 'works/titan.html':[['works/microwaves-shanghai-2026/','月球无需真实存在','The Moon Need Not Be Real'],['works/drop-flow.html#biennale','滴流 · 杭州双年展','Drop Flow · Hangzhou Biennale']],
 'works/timer.html':[['works/drop-flow.html#point-cloud','滴流 1.0','Drop Flow 1.0'],['works/projects/reactor-2026.html','REACTOR','REACTOR']],
 'works/sre-realtime-liveset.html':[['works/drop-flow.html#biennale','滴流 · 杭州双年展','Drop Flow · Hangzhou Biennale'],['works/drop-flow.html#room719','滴流 3.0','Drop Flow 3.0']],
 'works/system-ersha.html':[['works/hero-dome/','HERO DOME','HERO DOME'],['works/glance-thousand-install-2023.html','一眼万千','A Thousand Glances']],
}
function pager(file,base){
 if(sequence[file]){
   const pair=sequence[file].map(([url,zh,en],i)=>'<a href="'+base+url+'">'+(i?'':'← ')+zh+(en===zh?'':' / '+en)+(i?' →':'')+'</a>')
   return '<div class="eq-pager" data-reading-order="2026">'+pair.join('')+'</div>'
 }
 const [,group,id]=file.match(/^works\/(projects|records)\/(.+)\.html$/)||[]
 if(!group)return ''
 const rows=groups[group],at=rows.findIndex(r=>r.id===id)
 if(at<0)return ''
 const next=(r,label)=>r?'<a href="'+r.id+'.html">'+label+'　'+escape(r.zh)+'</a>':'<span></span>'
 return '<div class="eq-pager">'+next(rows[at-1],'← 上一条')+next(rows[at+1],'下一条 →')+'</div>'
}
function compose(file,root){
 const html=read(path.join(root,file)),doc=parse(html),nodes=[...walk(doc)]
 const find=name=>nodes.find(n=>n.tagName===name)
 const body=find('body'),head=find('head')
 const base='../'.repeat(file.split('/').length-1)
 projectEdition(file,nodes,base)
 const links=items=>items.map(([id,zh,en,url])=>'<a '+(id==='cv'&&items===primary?'data-cv-reader ':'')+'href="'+(url==='music/reawakening/'?'/':base)+(id==='cv'&&items===primary?'works/selection/zh.html':url)+'" data-eq-en="'+en+'" data-eq-zh="'+zh+'">'+zh+'</a>').join('')
 const docPage=editorial.test(file),tt=file.startsWith('works/titan')
 if(docPage||feature.test(file)){
   const old=tt?nodes.find(n=>attrs(n).id==='tt-nav'):file.endsWith('/no-further-input-required.html')?nodes.find(n=>attrs(n).class==='nav'):find('nav')
   const keep=old?[...walk(old)].filter(n=>n.tagName==='button'||(n.tagName==='a'&&/(?:records\/|projects\/|cv-records|archive-2026|github\.com|exhibitions-|#cv)/.test(attrs(n).href))).map(n=>serialize({childNodes:[n]})).join(' '):''
   if(old)remove(old)
   add(body,'<div class="eq-bar" role="navigation" aria-label="主导航 / Main"><strong><a href="'+base+'#/">Ewan Qian / 钱誉文</a></strong><button class="eq-toggle" aria-controls="eq-links" aria-expanded="false" data-eq-zh="目录" data-eq-en="Index">目录</button><div id="eq-links">'+links(primary)+'</div></div>'+(keep?'<div class="eq-context">'+keep+'</div>':''),true)
   if(!tt)body.attrs.push({name:'data-reader',value:'v1'})
   const c=body.attrs.find(a=>a.name==='class')
   const type=docPage?'eq-doc':'eq-feature'
   if(c)c.value+=' '+type
   else body.attrs.push({name:'class',value:type})
 }
 for(const n of nodes){
   if(n.tagName!=='a')continue
   const href=n.attrs.find(a=>a.name==='href')
   if(!href)continue
   if(/^(\.\.\/)?index\.html#works$/.test(href.value))href.value=base+'#/works'
   if(href.value.startsWith('https://ewanqian.site/works/')){
     const url=new URL(href.value)
     if(fs.existsSync(path.join(dist,url.pathname)))href.value=base+url.pathname.slice(1)+url.search+url.hash
   }
 }
 if(!nodes.some(n=>attrs(n).rel==='canonical'))add(head,'<link rel="canonical" href="https://ewanqian.site/'+file.replace(/index\.html$/,'')+'">')
 add(head,'<link rel="stylesheet" href="'+base+'assets/reader.css"><script defer src="'+base+'assets/reader.js"></script>')
 if(/\/(?:kashiwa-titan-2025|live-031-2025|performance-titan-bolive-2025|note-kashiwa-[^/]+)\.html$/.test(file))
   add(body,'<div class="eq-related"><strong>TITAN</strong><a href="../titan.html#historical-video-archive">演出影像 / Performance Archive</a><a href="../titan-tracks.html#tracks">逐曲原图 / Track visuals</a><a href="../titan.html#credits">完整署名 / Credits</a></div>')
 add(body,pager(file,base)+'<div class="eq-end" role="navigation" aria-label="更多 / Explore"><strong><a href="'+base+'#/">Ewan Qian / 钱誉文</a></strong><div>'+links(secondary)+'</div></div>')
 fs.writeFileSync(path.join(root,file),serialize(doc))
}
for(const root of [dist,dist+'/portfolio']){
 const captures='projects/no-further-input-required/NFI_Artwork_P3D/captures/A001/'
 for(let i=1;i<=6;i++){
   const f=captures+'0'+i+'-front.png'
   fs.copyFileSync(path.join(src,f),path.join(root,f))
 }
 for(const f of ['reader.css','reader.js'])fs.copyFileSync(path.join(src,'react/scripts',f),path.join(root,'assets',f))
 // Keep workshop wrappers, including their extra lesson links. Ship only their public children.
 for(const f of ['0829.html','workshop-reader.html',...fs.readdirSync(src+'react/public/workshop-demos').map(n=>'workshop-demos/'+n)]){
   const target=path.join(root,'react/public',f)
   fs.mkdirSync(path.dirname(target),{recursive:true})
   fs.copyFileSync(path.join(src,'react/public',f),target)
 }
 for(const f of ['niulai-tap-v03.html'])fs.copyFileSync(src+f,path.join(root,f))
 for(const [file,to] of Object.entries(aliases)){
   const url='../'.repeat(file.split('/').length-1)+to
   fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true})
   fs.writeFileSync(path.join(root,file),'<!doctype html><meta charset="utf-8"><title>Ewan Qian</title><meta http-equiv="refresh" content="0;url='+url+'"><a href="'+url+'">打开 / Open</a>')
 }
 const pages=fs.readdirSync(root+'/works',{recursive:true}).map(f=>'works/'+f.split(path.sep).join('/')).filter(f=>editorial.test(f)||feature.test(f)||additional.test(f))
 for(const f of pages)compose(f,root)
 for(const f of ['titan','titan-tracks']){
   const all=[...walk(parse(read(root+'/works/'+f+'.html')))]
   const grid=all.find(n=>attrs(n).id==='tracks')
   assert.deepEqual([...walk(grid)].map(t=>attrs(t)['data-track-id']).filter(Boolean),['01','02','03','04','05','06','07','08','09'])
   assert.equal([...walk(grid)].filter(t=>t.tagName==='img').length,9)
   for(const n of all.filter(t=>t.tagName==='img'))assert.ok(fs.existsSync(path.resolve(root,'works',attrs(n).src)))
 }
 console.log('Shared reader navigation:',pages.length,root)
}

// Check links in the shipped files, not only in templates. Keep reports outside dist.
const pages=fs.readdirSync(dist,{recursive:true}).filter(f=>f.endsWith('.html')).sort()
const inventory=[],missing=[]
for(const file of pages){
 const url='/'+file.split(path.sep).join('/')
 const dom=parse(read(path.join(dist,file)))
 let internal=0,external=0
 for(const node of walk(dom)){
   const attr=attrs(node)
   const value=['a','link'].includes(node.tagName)?attr.href:['iframe','source','script','img'].includes(node.tagName)?attr.src:null
   if(!value||/^(?:data|mailto|tel|blob):/i.test(value))continue
   const target=new URL(value,'https://ewanqian.site'+url)
   if(target.origin!=='https://ewanqian.site'){external++;continue}
   internal++
   const dest=path.join(dist,decodeURIComponent(target.pathname))
   if(!fs.existsSync(dest)&&!fs.existsSync(dest+'.html'))missing.push({url,value})
 }
 inventory.push({url,internal,external,reader:[...walk(dom)].some(n=>attrs(n).class==='eq-end')})
}
fs.mkdirSync(src+'react/node_modules/.cache',{recursive:true})
fs.writeFileSync(src+'react/node_modules/.cache/portfolio-pages.json',JSON.stringify({inventory,missing},null,2))
console.log('Public HTML:',pages.length,'internal references:',inventory.reduce((n,r)=>n+r.internal,0))
assert.deepEqual(missing,[],'Missing local links: '+JSON.stringify(missing.slice(0,5)))
