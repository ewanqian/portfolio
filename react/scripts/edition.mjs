// Public projection: stable IDs and approved records stay in their original registries.
import fs from 'node:fs'
import {gallery} from '../../scripts/project-gallery.mjs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import edition,{display,projectId} from '../src/data/edition.js'
import { cover } from '../src/data/reading.js'
import {parseFragment} from 'parse5'

const root=fileURLToPath(new URL('../../',import.meta.url))
const records=JSON.parse(fs.readFileSync(root+'assets/data/project-registry-2026-11.json')).projects
const work=new Map(fs.readdirSync(root+'content/works').filter(n=>n.endsWith('.json')).map(n=>{
  const item=JSON.parse(fs.readFileSync(root+'content/works/'+n))
  return [projectId(item.id),item]
}))
const routes={
 'ether-fragment-2023':'works/ether-fragments/',
 'china-ai-gala-2026':'#/projects/china-ai-gala','natgeo-crystal-2026':'#/projects/natgeo-crystal',
 'yujiayun-45ping-visual-2025':'#/projects/yujiayun-45m2','digital-garden-visual-2025':'#/projects/digital-garden',
 'rain-singapore-visual-2026':'#/projects/rain-singapore','xtep-xdna22aw-visual-2022':'#/projects/xtep-xdna',
 'zcool-hp-live-2021':'#/projects/zcool-hp-g8','entropy-2026':'#/writing/entropy-two-screen-2026',
 'reactor-2026':'#/writing/reactor-bpm-system-2026',
 'performable-music-2026':'#/writing/performable-music'
}
const targets=new Map(records.filter(r=>r.url?.startsWith('https://ewanqian.site/works/')).map(r=>[new URL(r.url).pathname.slice(1),r.id]))
const e=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function asset(url){
 assert.ok(/^\/(?:assets|works)\//.test(url)&&!url.includes('..')&&!url.includes('\\')&&fs.existsSync(path.join(root,url)),url)
}
function validate(){
 assert.equal(edition.schema,'portfolio.edition.v1')
 assert.ok(['reader','feature','index'].includes(edition.layout))
 assert.equal(new Set(edition.home).size,edition.home.length)
 assert.equal(edition.home.length,10)
 for(const id of edition.home){
   const item=cover(id,'zh')
   assert.ok(item.title && item.url && item.src,'Missing home record: '+id)
   if(item.url.startsWith('/works/'))asset(item.url.split('#')[0])
 }
 asset(edition.portrait)
 for(const [id,card] of Object.entries(edition.projects)){
   assert.ok(records.some(r=>r.id===id),'Unknown project: '+id)
   if(card.cover)asset(card.cover)
   for(const media of card.gallery||[])asset(media.src)
 }
}
validate()
function classes(node){return (node.attrs.find(a=>a.name==='class')?.value||'').split(' ')}
function insert(node,html,before=false){
 const parent=node.parentNode
 parent.childNodes.splice(parent.childNodes.indexOf(node)+(before?0:1),0,...parseFragment(html).childNodes)
}
export function projectEdition(file,nodes,base){
 const related=Object.entries(edition.projects).find(([,item])=>item.record && file==='works/records/'+item.record+'.html')
 if(related){
   const links=nodes.find(n=>classes(n).includes('linkline'))
   if(links)links.childNodes=parseFragment('<a href="'+base+'works/projects/'+related[0]+'.html">'+e(related[1].en)+(related[1].gallery?.length ? ' · 现场图集 / Photographs' : ' · 作品档案 / Project')+' ↗</a>').childNodes
   return
 }
 const permanent=file.match(/^works\/projects\/([a-z0-9-]+)\.html$/)?.[1]
 const id=permanent||targets.get(file)
 if(!id)return
 const card=display(id)||{}
 const info=work.get(id)
 const main=nodes.find(n=>n.tagName==='main')
 if(permanent){
   const header=nodes.find(n=>n.tagName==='header')
   const summary=nodes.find(n=>classes(n).includes('summary'))
   const label=nodes.find(n=>classes(n).includes('eyebrow'))
   if(label)label.childNodes=parseFragment('项目档案　 /　 PROJECT RECORD').childNodes
   const text=card.summary||info?.summary
   const en=card.summaryEn||info?.summaryEn
   if(summary&&(text||en))summary.childNodes=parseFragment([text&&e(text),en&&'<span lang="en">'+e(en)+'</span>'].filter(Boolean).join('')).childNodes
   if(header&&card.role)insert(nodes.find(n=>n.tagName==='h1'),'<div class="r07-byline">'+e(card.role)+(card.roleEn?'　/　'+e(card.roleEn):'')+'</div>')
   if(header&&routes[id])header.childNodes.push(...parseFragment('<a class="r07-detail" href="'+base+routes[id]+'">查看专题 / Open feature ↗</a>').childNodes)
   if(card.record && main){
     const record=JSON.parse(fs.readFileSync(root+'assets/data/cv-records-2026-11.json')).records.find(x=>x.id===card.record)
     assert.ok(record && fs.existsSync(root+'works/records/'+record.id+'.html'))
     const heading=nodes.find(n=>n.tagName==='h2'&&n.childNodes[0]?.value==='CV / 履历')
     if(heading)heading.parentNode.childNodes=[heading,...parseFragment('<a href="'+base+'works/records/'+record.id+'.html">'+e(record.zh)+' ↗</a>').childNodes]
   }
   // The standalone root already contains its own gallery and link. Compose once from current data.
   for(const node of nodes.filter(n=>n.attrs?.some(a=>a.name==='data-pages-edition'))){
     const parent=node.parentNode
     parent.childNodes=parent.childNodes.filter(child=>child!==node)
   }
   if(header&&card.gallery?.length)insert(header,gallery(card))
 }else if(main){
   main.childNodes.push(...parseFragment(gallery(card)+'<div class="r07-context"><a href="'+base+'works/projects/'+id+'.html">项目记录 / Project record ↗</a><a href="'+base+'#/archive">档案 / Archive</a></div>').childNodes)
 }
 if(file==='works/no-further-input-required.html'){
   const dev=nodes.find(n=>classes(n).includes('documentation'))
   const shots=Array.from({length:6},(_,i)=>'../projects/no-further-input-required/NFI_Artwork_P3D/captures/A001/0'+(i+1)+'-front.png')
   dev.childNodes.push(...parseFragment('<details class="r07-process"><summary>Processing　/　A001　·　六张过程图</summary><div class="r07-media">'+shots.map((src,i)=>'<a href="'+src+'"><img src="'+src+'" alt="A001 · 0'+(i+1)+'" loading="lazy">A001　/　0'+(i+1)+'</a>').join('')+'</div></details>').childNodes)
 }
}
