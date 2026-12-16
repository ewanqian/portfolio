#!/usr/bin/env node
import {primary,secondary} from '../react/src/data/siteMenu.js'
// Public Atlas/Timeline/Cabinet regression gate. No network or private inbox access.
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const exists=p=>fs.existsSync(path.join(root,p));
const html=p=>fs.readFileSync(path.join(root,p),'utf8');
const issues=[];
const fail=(code,context)=>issues.push({code,context});
const enc=read('public/data/ewan-encyclopedia.json');
const active=read('database/active_practice.json').items;
const notes=read('database/notes_index.json');
const scenes=read('database/assets_index.json');
const records=read('content/cv-records-2026-11.json').records;
const collection=read('content/collection-items.json').items.filter(x=>x.public_visibility==='curated');
const permitted=new Set(['verified-public','ongoing','presented']);
const ids=[
 ...enc.records.filter(x=>permitted.has(x.status)).map(x=>x.id),
 ...active.filter(x=>x.publicVisibility!=='archive-until-packaged').map(x=>'concept-'+x.id),
 ...notes.filter(x=>x.status==='published').map(x=>'note-'+x.id),
 ...scenes.filter(x=>x.filename?.startsWith('assets/')).map(x=>'scene-'+x.id)
];
const requireFile=p=>{if(!exists(p))fail('MISSING_FILE',p);};
for(const p of ['works/atlas.html','works/cabinet.html','works/timeline.html'])requireFile(p);
for(const id of ids)requireFile('works/atlas/'+id+'.html');
if(new Set(ids).size!==ids.length)fail('DUPLICATE_ATLAS_ID',ids.length);
if(exists('works/atlas.html')){
 const atlas=html('works/atlas.html');
 if(!atlas.includes('.item[hidden]{display:none}'))fail('SEARCH_FILTER_NOT_HIDING','works/atlas.html');
 for(const id of ids)if(!atlas.includes('href="atlas/'+id+'.html"'))fail('MISSING_ATLAS_INDEX_LINK',id);
}
for(const id of ids){
 const p='works/atlas/'+id+'.html';
 if(!exists(p))continue;
 const page=html(p);
 if(!page.includes('href="../atlas.html"'))fail('NO_BACKLINK',id);
 if(!page.includes('<p class="intro">')||page.includes('<p class="intro"></p>'))fail('NO_SUMMARY',id);
 if(/<h1>\s*<\/h1>/.test(page))fail('BLANK_TITLE',id);
}
if(exists('works/cabinet.html')){
 const page=html('works/cabinet.html');
 if(page.includes('Next / 下一件')||page.includes('待对应照片及时间记录确认后添加'))fail('EDITORIAL_PLACEHOLDER','cabinet');
 for(const item of collection){
  if(!page.includes(item.title_zh))fail('COLLECTION_ITEM_MISSING',item.id);
  if(item.image?.startsWith('/')&&!exists(item.image.slice(1)))fail('COLLECTION_IMAGE_MISSING',item.image);
  for(const id of item.related_project_ids||[])requireFile('works/projects/'+id+'.html');
  for(const id of item.related_cv_record_ids||[])requireFile('works/records/'+id+'.html');
 }
}
if(exists('works/timeline.html')){
 const page=html('works/timeline.html');
 for(const r of records){
  if(!page.includes('href="records/'+r.id+'.html"'))fail('CV_TIMELINE_LINK_MISSING',r.id);
 }
 if(page.includes('未来经审核的朋友圈'))fail('EDITORIAL_PLACEHOLDER','timeline');
}
const atlas='works/atlas.html';
if(!html('react/src/pages/Home.jsx').includes('/'+atlas))fail('SITE_NAV_MISSING_ATLAS','Home');
for(const [component,key,menu] of [['Header','primary',primary],['Footer','secondary',secondary]]){
 const file='react/src/components/layout/'+component+'.jsx';
 const source=html(file);
 if(!source.includes('data/siteMenu.js')||!source.includes(key+'.map(')||!menu.some(row=>row[0]==='atlas'&&row[3]===atlas))fail('SITE_NAV_MISSING_ATLAS',file);
}
if(html('react/src/pages/Archive.jsx').includes("'/portfolio/assets/raw-library/onefive-classy-crush-signed.webp'"))fail('MISATTRIBUTED_ARCHIVE_COVER','@onefive signed sleeve is a cabinet item, not an MV cover');
const graph=JSON.parse(html('works/atlas.html').match(/id="atlas-data">([^<]+)<\/script>/)[1]);
const cardMap=new Map(graph.items.map(n=>[n.id,n]));
const previews=read('assets/data/atlas-cv.json');
const roots=read('assets/data/project-registry-2026-11.json').projects;
const pageIds=[...ids.map(id=>'a-'+id),...records.map(n=>'c-'+n.id),...roots.map(n=>'p-'+n.id)];
const writingFiles=fs.readdirSync('content/writings').filter(n=>n.endsWith('.json')).map(n=>read('content/writings/'+n));
for(const r of writingFiles)if(r.articlePath&&(r.status==='published'||(r.status==='draft'&&r.category==='research')))pageIds.push('w-'+r.id);
if(graph.items.length!==cardMap.size||cardMap.size!==pageIds.length)fail('GRAPH_COUNT',cardMap.size);
for(const id of pageIds)if(!cardMap.has(id))fail('NOT_INDEXED',id);
for(const n of graph.items){
 if(!graph.edges.some(([a,b])=>a===n.id||b===n.id))fail('DISCONNECTED',n.id);
 if(n.image)requireFile(n.image.slice(1));
 if(n.inherited&&(!n.parent||!n.caption.includes('关联项目图')))fail('PHOTO_SCOPE',n.id);
 if(n.kind==='scan'&&!n.feature?.startsWith('https://superspl.at/scene/'))fail('SCAN_DESTINATION',n.id);
}
for(const [a,b] of graph.edges)if(a===b||!cardMap.has(a)||!cardMap.has(b))fail('BROKEN_EDGE',[a,b]);
for(const r of records){
 const n=cardMap.get('c-'+r.id);
 if(!previews[r.id]||previews[r.id].image!==(n?.image||''))fail('CV_PREVIEW',r.id);
 if(!html('works/timeline.html').includes('atlas.html?node=c-'+r.id))fail('TIMELINE_GRAPH_LINK',r.id);
}
for(const f of ['atlas.css','atlas.js','previews.js'])requireFile('assets/atlas/'+f);
console.log(JSON.stringify({visual_records:cardMap.size,connections:graph.edges.length,atlas_nodes:ids.length,cv_records:records.length,collection_items:collection.length,errors:issues},null,2));
if(issues.length)process.exitCode=1;
