#!/usr/bin/env node
// Portfolio Atlas: publish curated public encyclopedia and collection entries.
// Never reads private social-media inboxes.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url'
import {catalog} from './atlas-catalog.mjs'
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const enc=read('public/data/ewan-encyclopedia.json');
const active=read('database/active_practice.json').items;
const notes=read('database/notes_index.json');
const sceneAssets=read('database/assets_index.json');
const collection=read('content/collection-items.json').items.filter(x=>x.public_visibility==='curated');
const index=read('content/project-registry-2026-11.json').projects;
const cvRows=read('content/cv-records-2026-11.json').records;
const crosswalk=read('database/identity-crosswalk-2026-11.json').mappings;
const projectAlias=new Map(crosswalk.map(x=>[x.legacy_id,x.root_project_id]));
const peopleById=new Map([[enc.person.id,enc.person.name_zh||enc.person.name_en],...enc.people.map(x=>[x.id,x.name_zh||x.name_en||x.artist_name||x.id])]);
const categoryLabels={series:'系列作品',work:'艺术作品',performance:'现场演出',exhibition:'展览',award:'奖项',research_line:'研究脉络',research:'持续研究',workshop:'工作坊',production:'项目制作',collaboration:'艺术合作','field-note':'制作笔记','spatial-fragment':'空间影像片段'};
const summaryOf=x=>x.summary_zh||x.description_zh||x.role_zh||[x.date||x.year||x.period,x.venue_zh||x.city_zh||x.format_zh].filter(Boolean).join(' · ')||(categoryLabels[x.type]||'历史档案')+' · '+(x.title_zh||x.title_en||x.id);
const projectIdsOf=x=>[...(x.related_project_ids||[]),...(x.relatedWorks||[]).map(id=>projectAlias.get(id)||id)].filter((id,i,arr)=>arr.indexOf(id)===i&&projectById.has(id));
const validStatus=new Set(['verified-public','ongoing','presented']);
const terms=enc.records.filter(x=>validStatus.has(x.status));
const research=active.filter(x=>x.publicVisibility!=='archive-until-packaged').map(x=>({id:'concept-'+x.id,type:'research',title_zh:x.title,title_en:x.title,summary_zh:x.summary,status:x.status,related_record_ids:[],related_project_ids:x.id==='no-further-input-required'?['no-further-input-required']:[],origin:'active_practice'}));
const noteNodes=notes.filter(x=>x.status==='published').map(x=>({id:'note-'+x.id,type:'field-note',title_zh:x.title,title_en:x.title,status:'presented',origin:'notes_index',note_path:x.path,relatedWorks:x.relatedWorks||[],related_record_ids:[],related_project_ids:[]}));
const sceneNodes=sceneAssets.filter(x=>x.filename?.startsWith('assets/')).map(x=>({id:'scene-'+x.id,type:'spatial-fragment',title_zh:x.title,title_en:x.title,summary_zh:x.notes||'空间扫描与现场片段。',status:'presented',origin:'assets_index',image_path:'/'+x.filename,source_url:x.sourceUrl,year:x.year,related_record_ids:[],related_project_ids:x.relatedWork==='timer-series-visual-2024'?['timer']:x.relatedWork==='drop-flow-ufo-2025'?['drop-flow']:[]}));
const nodes=[...terms,...research,...noteNodes,...sceneNodes];
const byId=new Map(nodes.map(x=>[x.id,x]));
const projectById=new Map(index.map(x=>[x.id,x]));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=':root{--bg:#f8f8f5;--fg:#222622;--line:#d8ddd6;--sub:#68716b}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.7 -apple-system,BlinkMacSystemFont,"Noto Sans CJK SC",Arial,sans-serif}a{color:inherit;text-underline-offset:4px}.wrap{max-width:1190px;margin:auto;padding:0 30px}nav{display:flex;flex-wrap:wrap;justify-content:space-between;gap:20px;padding:22px 0;border-bottom:1px solid var(--line);font-size:12px}nav a{text-decoration:none}.eyebrow{font-size:11px;color:var(--sub);letter-spacing:.1em;text-transform:uppercase}header{padding:76px 0 48px}h1{font:400 clamp(38px,6vw,78px)/1.08 Georgia,"Noto Serif CJK SC",serif;margin:15px 0;letter-spacing:-.045em}h1 small{display:block;font-size:.38em;color:var(--sub);letter-spacing:0;margin:12px 0}.intro{max-width:720px;font-size:17px}.tabs{display:flex;flex-wrap:wrap;gap:11px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.tabs a{font-size:12px;text-decoration:none;padding:8px 12px;border:1px solid var(--line)}.tabs a:hover{background:#ecf0e9}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:35px 0 60px}.item{display:block;border-top:1px solid #89938c;padding:18px 0 27px;text-decoration:none}.item:hover h2{text-decoration:underline}.item[hidden]{display:none}.item:focus-visible{outline:2px solid currentColor;outline-offset:4px}.item h2{font-size:17px;font-weight:540;line-height:1.4;margin:8px 0}.item p{font-size:12px;color:var(--sub);margin:8px 0 0}.item .tag{font-size:10px;color:var(--sub);letter-spacing:.05em}.section{border-top:1px solid var(--line);padding:38px 0;display:grid;grid-template-columns:180px minmax(0,1fr);gap:30px}.section h2{font-size:13px;margin:0}.section p{max-width:700px}.linkstack{display:flex;gap:12px;flex-wrap:wrap}.linkstack a{padding:9px 12px;border:1px solid var(--line);font-size:12px;text-decoration:none}.heroimg{display:block;width:100%;max-height:640px;object-fit:contain;object-position:left center;background:#eeeee8;margin:25px 0}.small{color:var(--sub);font-size:12px}.facts{display:grid;grid-template-columns:90px minmax(0,1fr);gap:10px 20px}.facts dt{color:var(--sub)}.facts dd{margin:0}footer{border-top:1px solid var(--line);padding:24px 0 60px;font-size:12px;color:var(--sub)}input{padding:12px;width:100%;max-width:400px;border:1px solid #bbc1b9;background:transparent;font:inherit}@media(max-width:850px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.grid{grid-template-columns:1fr}.wrap{padding:0 18px}.section{display:block}.section h2{margin-bottom:15px}header{padding:45px 0 30px}}';
const wrap=(title,body)=>'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' — Ewan Qian</title><style>'+css+'</style></head><body><div class="wrap"><nav><a href="../">EWAN QIAN / 钱誉文</a><span><a href="cv.html">CV</a>　<a href="archive-2026.html">WORKS</a>　<a href="atlas.html">ATLAS</a>　<a href="cabinet.html">CABINET</a>　<a href="timeline.html">TIMELINE</a></span></nav>'+body+'<footer>Personal Atlas · 公开资料与个人收藏经人工选编，非社交平台的完整镜像。 <a href="cv.html">CV</a></footer></div></body></html>\n';
const normalized=x=>[x.title_zh,x.name_zh,x.title_en,x.id,summaryOf(x),x.summary_en,x.venue_zh,x.year].filter(Boolean).join(' ').toLowerCase();
const cards=nodes.map(x=>'<a class="item" href="atlas/'+esc(x.id)+'.html" data-search="'+esc(normalized(x))+'"><span class="tag">'+esc(x.type||'record')+' · '+esc(x.status||'ongoing')+'</span><h2>'+esc(x.title_zh||x.name_zh||x.title_en||x.id)+'</h2><p>'+esc(summaryOf(x))+'</p></a>').join('');
const data=catalog({root,read,nodes,categoryLabels,projectIdsOf})
const json=JSON.stringify(data).replaceAll('<','\\u003c')
const atlas='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Personal Atlas · 钱誉文 / Ewan Qian</title><link rel="canonical" href="https://ewanqian.site/works/atlas.html"><link rel="stylesheet" href="../assets/atlas/atlas.css"><style>.item[hidden]{display:none}</style></head><body class="atlas-page"><nav class="atlas-rail"><a href="../">Ewan Qian / 钱誉文</a><a href="../#/cv">CV</a><a href="../#/writing">写作</a></nav><main id="exhibit"></main>'+
 '<details id="concepts"><summary>原始词条索引 / Source index　'+nodes.length+'</summary><div class="atlas-rail"><a href="archive-2026.html">'+index.length+' 个项目</a><a href="cv-records.html">'+cvRows.length+' 条履历</a><a href="cabinet.html">收藏室</a><a href="timeline.html">时间线</a></div><input id="q" aria-label="检索词条" placeholder="检索原始词条"><div id="entries">'+cards+'</div></details>'+
 '<script type="application/json" id="atlas-data">'+json+'</script><script src="../assets/atlas/atlas.js"></script><script>AtlasView(document.getElementById("exhibit"),JSON.parse(document.getElementById("atlas-data").textContent));document.getElementById("q").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();for(const el of document.querySelectorAll("#entries .item"))el.hidden=!!q&&!el.dataset.search.includes(q)});if(location.hash==="#concepts")document.getElementById("concepts").open=true</script></body></html>'
const gallery=wrap('Cabinet / 私人物件','<header><div class="eyebrow">Personal Artifacts / Objects and Encounters</div><h1>Cabinet<small>收藏室 / 物件与相遇</small></h1><p class="intro">签名唱片、留下来的票根、手写字迹与演出现场的物件。它们不是奖项与项目成果的替代证据，而是穿过作品和人的个人时间线。</p></header>'+collection.map(x=>'<article class="section"><div><div class="eyebrow">'+esc(x.type)+'</div><h2>'+esc(x.date||'Date not recorded')+'</h2></div><div><h2 style="font:400 28px Georgia,serif">'+esc(x.title_zh)+'</h2><p>'+esc(x.summary_zh)+'</p><img class="heroimg" src="'+esc(x.image)+'" alt="'+esc(x.title_zh)+'" loading="lazy"><p class="small">个人收藏照片 · Personal collection photograph</p><div class="linkstack">'+x.related_project_ids.filter(id=>projectById.has(id)).map(id=>'<a href="projects/'+esc(id)+'.html">关联制作档案：'+esc(projectById.get(id).zh)+'</a>').join('')+x.related_cv_record_ids.map(id=>'<a href="records/'+esc(id)+'.html">相关 CV 记录</a>').join('')+'</div></div></article>').join(''));
const outDir=path.join(root,'works','atlas');fs.mkdirSync(outDir,{recursive:true});
for(const x of nodes){
 const reverseIds=nodes.filter(n=>(n.related_record_ids||[]).includes(x.id)).map(n=>n.id);
 const rel=[...new Set([...(x.related_record_ids||[]),...reverseIds])].filter(id=>id!==x.id&&byId.has(id));
 const projectIds=projectIdsOf(x);
 const desc=esc(summaryOf(x));
 const factRows=[['时间',x.date||x.year||x.period],['场地',x.venue_zh||x.city_zh],['工作内容',x.role_zh],['参与者',(x.people||[]).map(id=>peopleById.get(id)).filter(Boolean).join('、')]];
 const facts=factRows.filter(([,v])=>v).map(([name,value])=>'<dt>'+esc(name)+'</dt><dd>'+esc(value)+'</dd>').join('');
 const links=rel.map(id=>'<a href="'+esc(id)+'.html">'+esc(byId.get(id).title_zh||byId.get(id).name_zh||id)+'</a>').concat(projectIds.map(id=>'<a href="../projects/'+esc(id)+'.html">'+esc(projectById.get(id).zh)+'</a>'));
 // Keep historic notes and their related works even when the source has moved out of the public tree.
 const publicNote=x.note_path && /^(works|archive|content)\//.test(x.note_path) &&
    !x.note_path.split('/').some(part=>part.startsWith('.') || part.startsWith('_')) &&
    fs.existsSync(path.join(root,x.note_path));
 const refs=[...(x.sources||[]),...(x.source_url?[x.source_url]:[]),...(publicNote?['https://github.com/ewanqian/portfolio/blob/main/'+x.note_path]:[])];
 const src=refs.filter(u=>typeof u==='string'&&u.startsWith('https://')).map(u=>'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(new URL(u).hostname)+'</a>');
 const visual=x.image_path?'<figure><img class="heroimg" src="../..'+esc(x.image_path)+'" alt="'+esc(x.title_zh||x.title_en)+'" loading="lazy"><figcaption class="small">项目空间扫描或资源索引缩略图，点击下方来源查看原始场景。</figcaption></figure>':'';
 const body='<header><p><a href="../atlas.html">← 个人图谱 / Atlas</a></p><div class="eyebrow">'+esc(categoryLabels[x.type]||x.type||'档案')+'</div><h1>'+esc(x.title_zh||x.title_en||x.id)+'</h1><p class="intro">'+desc+'</p></header>'+visual+(facts?'<div class="section"><h2>Record / 记录</h2><div><dl class="facts">'+facts+'</dl></div></div>':'')+(links.length?'<div class="section"><h2>Connections / 关联</h2><div class="linkstack">'+links.join('')+'</div></div>':'')+(src.length?'<div class="section"><h2>References / 出处</h2><div class="linkstack">'+src.join('')+'</div></div>':'');
 const page=wrap('Atlas · '+(x.title_zh||x.title_en||x.id),body).replaceAll('href="cv.html"','href="../cv.html"').replaceAll('href="archive-2026.html"','href="../archive-2026.html"').replaceAll('href="atlas.html"','href="../atlas.html"').replaceAll('href="cabinet.html"','href="../cabinet.html"').replaceAll('href="timeline.html"','href="../timeline.html"').replaceAll('href="../"','href="../../"');
 fs.writeFileSync(path.join(outDir,x.id+'.html'),page);
}
const timelineGroups=new Map();
for(const r of cvRows){const year=String(r.year||'').match(new RegExp('(19|20)[0-9]{2}'))?.[0]||'Unknown';if(!timelineGroups.has(year))timelineGroups.set(year,[]);timelineGroups.get(year).push(r);}
const years=[...timelineGroups.keys()].sort().reverse();
const cvNodes=new Map(data.items.filter(n=>n.kind==='cv').map(n=>[n.id.slice(2),n]))
function timelineRow(r){
 const node=cvNodes.get(r.id)
 const src=node.image?'<img loading="lazy" src="..'+esc(node.image)+'" alt="'+esc(node.caption)+'" title="'+esc(node.caption)+'">':'<span>'+esc(node.type)+'</span>'
 return '<div class="item time-item"><a class="time-media" href="atlas.html?node='+esc(node.id)+'" aria-label="在图谱查看 '+esc(node.short)+'">'+src+'</a><div><span class="tag">'+esc(node.type)+' · '+esc(r.year)+'</span><h2><a href="records/'+esc(r.id)+'.html">'+esc(r.cv_zh||r.zh)+'</a></h2><a class="small" href="atlas.html?node='+esc(node.id)+'">图谱 / Atlas ↗</a></div></div>'
}
const timelineBody='<header><div class="eyebrow">Chronology / Works and Occurrences</div><h1>Timeline<small>时间线 / 作品与经历</small></h1><p class="intro">按年份浏览正式履历及相关项目。同一年内未记录具体日期的条目不推断先后顺序；可从每条记录继续阅读详情。</p></header><div class="tabs"><a href="atlas.html">个人图谱</a><a href="cabinet.html">收藏室</a><a href="cv-records.html">所有 CV 节点</a></div>'+years.map(year=>'<section class="section"><h2>'+esc(year)+'</h2><div>'+timelineGroups.get(year).map(timelineRow).join('')+'</div></section>').join('')+'<section class="section"><h2>Undated Objects</h2><div>'+collection.filter(x=>!x.date).map(x=>'<p><a href="cabinet.html">'+esc(x.title_zh)+'</a> · 收藏日期待整理</p>').join('')+'</div></section>';
const timeline=wrap('Timeline / 时间线',timelineBody).replace('</head>','<style>.item.time-item{display:grid;grid-template-columns:clamp(78px,11vw,140px) minmax(0,1fr);gap:18px;align-items:center}.time-media{display:grid;place-items:center;background:#e9eae5;font-size:14px}.time-media img,.time-media{width:100%;aspect-ratio:3/2;object-fit:contain}.time-item h2{overflow-wrap:anywhere}</style></head>');
fs.writeFileSync(path.join(root,'works/timeline.html'),timeline);
fs.writeFileSync(path.join(root,'works/atlas.html'),atlas);
fs.writeFileSync(path.join(root,'works/cabinet.html'),gallery);
console.log('Personal Atlas: '+nodes.length+' node pages, '+collection.length+' public collected objects, '+noteNodes.length+' field notes, '+sceneNodes.length+' spatial fragments.');
