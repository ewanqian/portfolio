#!/usr/bin/env node
// Capture actual public pages; no screenshot simulation. Keep failures and partial coverage visible.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const {chromium}=await import(process.env.QA_PLAYWRIGHT?pathToFileURL(process.env.QA_PLAYWRIGHT).href:'playwright')
const site=(process.env.QA_ORIGIN||'https://ewanqian.site').replace(/\/+$/,'')
const label=process.env.QA_LABEL||'live'
const scope=process.env.QA_SCOPE||'core'
const shard=Number(process.env.QA_SHARD||0), shards=Number(process.env.QA_SHARDS||1)
const out=path.resolve(process.env.QA_ARTIFACT_DIR||'reports/site-review-evidence',label)
fs.mkdirSync(out,{recursive:true})
const canonicalOrigin='https://ewanqian.site'
const routes=new Map(), external=[], ignored=[]
function add(url,family,source){
 let u
 try{u=new URL(url,canonicalOrigin)}catch{ignored.push({url,source,reason:'invalid URL'});return}
 if(u.origin!==canonicalOrigin){external.push({url:u.href,source});return}
 const key=u.pathname+u.search+u.hash
 if(!routes.has(key))routes.set(key,{path:key,family,source})
}
function familyFor(p){
 if(/\/works\/(projects|records|atlas)\//.test(p))return 'permanent-record'
 if(/\/cv(?:[-.]|\/|$)/.test(p))return 'cv'
 if(/\/(atlas|timeline|cabinet|archive-2026)\.html$/.test(p))return 'archive'
 if(/\/works\/.*\.html$/.test(p))return 'artwork'
 if(p.startsWith('/music/'))return 'music'
 return 'site'
}
add('/','home','canonical home')
const app=fs.readFileSync('react/src/App.jsx','utf8')
for(const m of app.matchAll(/<Route\s+path="([^"]+)"/g)){
 const p=m[1]
 if(p.includes(':')||p==='/'||p==='*')continue
 add('/#'+p,p==='/profile'?'redirect':p.startsWith('/projects/')?'production':p.startsWith('/writing')?'writing':p==='/cv'?'cv':p.slice(1),'React route')
}
const sitemap=fs.readFileSync('sitemap.xml','utf8')
for(const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g))add(m[1].replace(/&amp;/g,'&'),familyFor(m[1]),'sitemap')
function readJsonDir(dir){return fs.readdirSync(dir).filter(p=>p.endsWith('.json')).map(p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')))}
for(const w of readJsonDir('content/writings')){
 if(!w.articlePath||!(w.status==='published'||(w.status==='draft'&&w.category==='research'))){ignored.push({id:w.id,reason:'not a public article'});continue}
 add(w.publicationUrl||'/#/writing/'+encodeURIComponent(w.slug||w.id),'writing-article','public writing '+w.id)
}
for(const w of readJsonDir('content/workshops'))if(w.slug&&w.publicVisibility!=='archive')add('/#/workshops/'+encodeURIComponent(w.slug),'workshop-detail','workshop '+w.slug)
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)])}
for(const p of walk('works').filter(p=>p.endsWith('.html')).sort())if(!routes.has('/'+p))add('/'+p,/cv-print/.test(p)?'cv-print':'legacy-page','distinct works HTML outside sitemap')
for(const p of ['works/cv-print-zh.html','works/cv-print-en.html'])if(fs.existsSync(p))add('/'+p,'cv-print','print view')
const redirectTargets = {
  '/#/playground':'/lab/personal-av-instrument/topological-playground/',
  '/#/music/reawakening':'/music/reawakening/'
}
if(scope==='studio')for(const anchor of ['contact','projects','field'])add('/#/production#'+anchor,'production','Studio links')
const all=[...routes.values()]
const core=all.filter(x=>!['permanent-record','legacy-page'].includes(x.family))
const archive=all.filter(x=>['permanent-record','legacy-page'].includes(x.family))
const writing=core.filter(x=>x.path==='/#/writing'||x.path.startsWith('/#/writing/'))
const mediaPaths=new Set(['/','/#/works','/#/archive','/#/production','/#/projects/china-ai-gala','/#/projects/natgeo-crystal','/#/workshops','/works/observation-and-symbiosis.html','/works/projects/obs-symbiosis-2025.html','/works/projects/china-ai-gala-2026.html','/works/projects/natgeo-crystal-2026.html','/works/no-further-input-required.html','/works/projects/no-further-input-required.html','/works/glance-thousand-install-2023.html','/works/projects/glance-thousand-install-2023.html','/works/archive-2026.html'])
const mediaReview=all.filter(x=>mediaPaths.has(x.path))
const studio=all.filter(x=>x.path==='/'||x.path==='/#/projects'||x.path.startsWith('/#/production')||x.path.startsWith('/works/invite/'))
const selected=(scope==='studio'?studio:scope==='media'?mediaReview:scope==='writing'?writing:scope==='core'?core:scope==='archive'?archive:all).filter((_,i)=>i%shards===shard)
const inventory={schema:'portfolio.site-inventory.v1',sourceCommit:process.env.QA_SOURCE_SHA||process.env.GITHUB_SHA||null,site,total:all.length,core:core.length,archive:archive.length,pages:all,external,ignored,limitations:['Root canonical pages and unique hash routes; mirrored /portfolio URLs are compatibility aliases, not duplicate artwork pages','Unlinked arbitrary assets, workshop demo subroutes and external hosts are outside this first inventory; log new public links during review.']}
fs.writeFileSync(path.join(out,'inventory.json'),JSON.stringify(inventory,null,2)+'\n')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,headless:true,args:['--no-sandbox']})
const report={schema:'portfolio.site-evidence.v1',label,scope,shard,shards,site,captureAt:new Date().toISOString(),sourceCommit:inventory.sourceCommit,results:[],limitations:['Chromium only; human composition review pending','Long pages captured at first fold, middle and end, not complete pixel coverage','No autoplay or hardware interaction; external images/links may fail independently','Production observed URL/time is not proof of exact deployed commit']}
const configs=[{id:'desktop',width:1440,height:900},{id:'mobile',width:390,height:844},...(['writing','media','studio'].includes(scope)?[{id:'tablet',width:768,height:900}]:[])]
const languages=scope==='archive'?['zh']:['zh','en']
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms))
const safe=s=>s.replace(/[^a-zA-Z0-9._-]/g,'-').replace(/^-+|-+$/g,'').slice(0,110)||'home'
function save(){fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n')}
try{
 for(const cfg of configs)for(const lang of languages){
  const context=await browser.newContext({viewport:{width:cfg.width,height:cfg.height},deviceScaleFactor:1,locale:lang==='zh'?'zh-CN':'en-US',reducedMotion:'reduce'})
  await context.addInitScript(l=>{try{localStorage.setItem('portfolio-lang',l)}catch{}},lang)
  for(let i=0;i<selected.length;i++){
   const target=selected[i]
   // Standalone pages with fixed language get one sample per width, not a falsely relabelled English screenshot.
   if(lang==='en'&&!target.path.includes('#')&&target.family!=='home')continue
   const page=await context.newPage(),errors=[],net=[]
   const entry={path:target.path,family:target.family,viewport:cfg,requestedLang:lang,url:site+target.path,issues:[],screenshots:[],capturedAt:new Date().toISOString()}
   const name=String(all.indexOf(target)+1).padStart(3,'0')+'-'+safe(target.path)+'-'+cfg.id+'-'+lang
   const shot=async(suffix,fullPage=false)=>{const file=name+'-'+suffix+'.jpg';await page.screenshot({path:path.join(out,file),type:'jpeg',quality:82,fullPage,animations:'disabled',timeout:20000});entry.screenshots.push({file,fullPage,scrollY:await page.evaluate(()=>scrollY)})}
   page.on('pageerror',e=>errors.push(String(e.message).slice(0,240)))
   page.on('response',r=>{if(r.status()>=400&&['document','script','stylesheet','image'].includes(r.request().resourceType()))net.push({status:r.status(),url:r.url()})})
   try{
    const response=await page.goto(entry.url,{waitUntil:'domcontentloaded',timeout:25000})
    entry.http=response?.status()??null
    if(!response?.ok())entry.issues.push('HTTP '+entry.http)
    await page.waitForFunction(()=>document.body?.innerText.trim().length>20||document.querySelector('canvas'),{},{timeout:8000}).catch(()=>{})
    await page.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,4000))]);const imgs=[...document.images];for(const im of imgs)im.loading='eager';await Promise.race([Promise.allSettled(imgs.map(im=>im.decode())),new Promise(r=>setTimeout(r,8000))])}).catch(()=>{})
    await sleep(180)
    entry.finalUrl=page.url()
    const state=await page.evaluate(()=>{
      const visible=e=>!!(e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none')
      const info=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {text:(e.innerText||'').trim().slice(0,130),size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,family:s.fontFamily,letterSpacing:s.letterSpacing,width:Math.round(r.width),color:s.color}}
      const imgs=[...document.images].filter(visible)
      return {title:document.title,actualLang:document.documentElement.lang,heading:[...document.querySelectorAll('h1')].filter(visible).map(info),h2:[...document.querySelectorAll('h2')].filter(visible).slice(0,8).map(info),paragraphs:[...document.querySelectorAll('main p,article p,body>p')].filter(visible).slice(0,6).map(info),nav:[...document.querySelectorAll('header nav a,.topbar a')].filter(visible).slice(0,6).map(info),bodyText:(document.body.innerText||'').trim().length,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,viewportWidth:innerWidth,visibleImages:imgs.length,brokenImages:imgs.filter(im=>!im.naturalWidth).slice(0,25).map(im=>im.currentSrc||im.src),imageSizes:imgs.slice(0,30).map(im=>({src:im.currentSrc||im.src,width:im.naturalWidth,height:im.naturalHeight,alt:im.alt,fit:getComputedStyle(im).objectFit,gallery:!!im.closest('.project-gallery-grid')})),archiveSections:[...document.querySelectorAll('.page-archive .section')].map(section=>[...section.querySelectorAll('[data-record-id]')].map(el=>({id:el.dataset.recordId,year:Number(el.dataset.recordYear),month:Number(el.dataset.recordMonth||0)}))).filter(rows=>rows.length),homeCovers:[...document.querySelectorAll('.editorial-home .editorial-work-card')].map(el=>{const im=el.querySelector('img'),box=el.querySelector('.editorial-work-image')?.getBoundingClientRect();return {id:el.dataset.workId,src:im?.getAttribute('src')||null,box:box?{w:Math.round(box.width),h:Math.round(box.height)}:null,fit:im?getComputedStyle(im).objectFit:null}}),writingEntries:[...document.querySelectorAll('.writing-editorial-entry')].map(el=>({id:el.dataset.writingId||null,title:el.querySelector('h3')?.innerText,href:el.querySelector('h3 a')?.getAttribute('href')})),reader:document.querySelector('.markdown-reader')?{width:Math.round(document.querySelector('.markdown-reader').getBoundingClientRect().width),size:getComputedStyle(document.querySelector('.markdown-reader')).fontSize,lineHeight:getComputedStyle(document.querySelector('.markdown-reader')).lineHeight,paragraphCount:document.querySelectorAll('.markdown-reader p').length,tableCount:document.querySelectorAll('.markdown-reader table').length,codeCount:document.querySelectorAll('.markdown-reader pre').length,sourceLinks:document.querySelectorAll('.markdown-reader a').length}:null,emptyReaderAside:!!document.querySelector('.writing-reader-aside')&&!document.querySelector('.writing-reader-aside a,.writing-reader-aside p'),loadingText:/Loading canonical text/i.test(document.body.innerText||''),bodyStyle:info(document.body),canvas:document.querySelectorAll('canvas').length}
    })
    Object.assign(entry,state)
    if(state.scrollWidth>cfg.width+3)entry.issues.push('Horizontal overflow '+(state.scrollWidth-cfg.width)+'px')
    if(!state.heading.length&&!state.canvas&&target.family!=='legacy-page')entry.issues.push('No visible H1')
    if(!state.bodyText&&!state.canvas)entry.issues.push('Empty page')
    if(state.brokenImages.length)entry.issues.push('Broken or undecoded visible images: '+state.brokenImages.length)
    if (['/#/projects/china-ai-gala','/#/projects/natgeo-crystal'].includes(target.path)) {
      const gallery=state.imageSizes.filter(x=>x.gallery)
      if(gallery.length!==2||gallery.some(x=>x.fit!=='contain'||!x.width||!x.height))entry.issues.push('Project gallery must show both complete source frames')
    }
    if(state.archiveSections.some(rows=>rows.some((r,i)=>i&&(r.year>rows[i-1].year||(r.year===rows[i-1].year&&r.month>rows[i-1].month)))))entry.issues.push('Archive chronology regression')
    if(state.loadingText)entry.issues.push('Article body still loading')
    if(errors.length)entry.issues.push('Runtime errors: '+errors.length)
    if(target.family==='redirect'){if(!['#/',''].includes(new URL(entry.finalUrl).hash))entry.issues.push('Retired profile did not redirect to home')}
    else if(redirectTargets[target.path]){
      const dest = new URL(entry.finalUrl)
      if(dest.origin!==new URL(site).origin || dest.pathname!==redirectTargets[target.path])entry.issues.push('Wrong standalone destination')
    }
    else if(target.path.includes('#')&&new URL(entry.url).hash!==new URL(entry.finalUrl).hash)entry.issues.push('Unexpected route redirect')
    if(/404|page not found/i.test(state.title||''))entry.issues.push('Not-found document title')
    await page.evaluate(()=>scrollTo(0,0))
    await shot('top')
    if(state.scrollHeight<=10000)await shot('full',true)
    else{for(const [s,y] of [['middle',Math.floor((state.scrollHeight-cfg.height)/2)],['end',state.scrollHeight-cfg.height]]){await page.evaluate(v=>scrollTo(0,v),y);await sleep(160);await shot(s)}entry.partialLongPage=true}
   }catch(e){entry.issues.push('Capture/navigation: '+String(e.message||e).slice(0,350));try{await shot('failure')}catch(e2){entry.issues.push('No screenshot: '+String(e2.message||e2).slice(0,180))}}
   finally{entry.runtimeErrors=errors;entry.failedResources=net.slice(0,30);report.results.push(entry);await page.close();save()}
   console.log(JSON.stringify({label,path:target.path,viewport:cfg.id,lang,issues:entry.issues,screenshots:entry.screenshots.length}))
  }
  await context.close()
 }
}finally{await browser.close();report.summary={samples:report.results.length,distinctRoutes:new Set(report.results.map(x=>x.path)).size,withScreenshot:report.results.filter(x=>x.screenshots.length).length,failedSamples:report.results.filter(x=>x.issues.length).length,screenshots:report.results.reduce((n,x)=>n+x.screenshots.length,0)};save();console.log('EVIDENCE SUMMARY '+JSON.stringify(report.summary))}
if(!report.results.length||report.results.some(x=>!x.screenshots.length))process.exitCode=2
