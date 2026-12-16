/* The public Atlas and the local editor share this reader. All keys are stable source IDs. */
window.AtlasView = function AtlasView(root, data, options = {}) {
  const db = new Map(data.items.map(n => [n.id, n]))
  const lines = new Map(data.lines.map(l => [l.id, l]))
  const adjacent = new Map(data.items.map(n => [n.id, []]))
  const names = {project:'项目',cv:'履历',writing:'写作',term:'词条',scan:'高斯扫描'}
  const typeName = {project:'项目与记录',work:'参展作品',term:'档案关联',writing:'关联写作',compare:'对照阅读',route:'沿线浏览'}
  const esc = x => String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const get = s => root.querySelector(s)
  const btn = (field,key,label,on=false) => '<button type="button" data-'+field+'="'+esc(key)+'" aria-pressed="'+on+'">'+label+'</button>'
  const src = v => options.image ? options.image(v) : v
  const href = v => options.offline && v?.startsWith('/') ? 'https://ewanqian.site'+v : v
  const dot = id => '<i style="--ink:'+lines.get(id).color+'"></i>'
  const num = n => String(n).padStart(2,'0')
  const state = {id:'p-timer',mode:'map',line:'',kind:'',year:'',q:'',grade:'',zoom:1,x:0,y:0}
  const views = [['map','图谱'],['routes','研究线'],['time','时间轴'],['list','索引']]
  const setHistory = ['id','line','mode','kind','q','year','grade']
  const storageKeys = {id:'node',mode:'view'}
  const onLine=(o,k)=>!k || o.line===k || o.also?.includes(k)
  const levelNames=['','档案','支线','主线']
  const photos=new Map()
  for(const item of data.items){
    if(item.image && !photos.has(item.image))photos.set(item.image,src(item.image))
  }
  function connect(from,to,type){
    if(!db.has(from)||!db.has(to)||from===to)return
    if(!adjacent.get(from).some(e=>e.id===to)){
      adjacent.get(from).push({id:to,type})
      adjacent.get(to).push({id:from,type})
    }
  }
  for(const edge of data.edges)connect(...edge)
  function loadLocation(){
    if(options.offline)return
    const q=new URLSearchParams(location.search)
    for(const k of setHistory)state[k]=q.get(storageKeys[k]||k)||''
    if(!db.has(state.id))state.id='p-timer'
    if(!views.some(([v])=>v===state.mode))state.mode='map'
    if(!lines.has(state.line))state.line=''
    if(!Object.hasOwn(names,state.kind))state.kind=''
    if(!['1','2','3','no-photo','indirect'].includes(state.grade))state.grade=''
  }
  loadLocation()
  if(db.has(options.id))state.id=options.id
  function remember(replace=false){
    if(options.offline)return
    const u=new URL(location.href)
    for(const k of setHistory){
      const param=storageKeys[k]||k
      if(state[k])u.searchParams.set(param,state[k])
      else u.searchParams.delete(param)
    }
    if(u.href!==location.href)history[replace?'replaceState':'pushState'](null,'',u.href)
  }
  function match(n){
    if(state.kind && state.kind!==n.kind || !onLine(n,state.line))return false
    if(state.year && (n.year||'unknown')!==state.year)return false
    const g=state.grade
    if(g==='no-photo'?n.image:g==='indirect'?!n.inherited:g&&+g!==n.level)return false
    const q=state.q.toLowerCase().trim().split(/\s+/)
    const plain=[n.id,n.short,n.title,n.en,n.date,n.text,n.caption,n.type,n.stage,lines.get(n.line).title].join(' ').toLowerCase()
    return q.every(w=>plain.includes(w))
  }
  const sort=(a,b)=>b.level-a.level||Number(!!b.image)-Number(!!a.image)||Number(b.year||0)-Number(a.year||0)||a.id.localeCompare(b.id)
  const modeBox=(type,rows,v)=>rows.map(([id,label])=>btn(type,id,label,id===v)).join('')
  const allYears=[...new Set(data.items.map(x=>x.year).filter(Boolean))].sort()
  const selector=(label,key,rows)=>'<select data-pick="'+key+'" aria-label="'+label+'"><option value="">'+label+'</option>'+rows.map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('')+'</select>'
  root.classList.add('ax')
  root.innerHTML='<div class="ax-head"><div class="ax-id"><h1>Personal Atlas</h1><span>个人图谱　/　'+allYears[0]+' — '+allYears.at(-1)+'</span></div><div id="ax-views"></div></div>'+
    '<div class="ax-top"><div id="ax-lines"></div><div class="ax-query"><input id="ax-search" type="search" placeholder="搜索作品、场地、方法…" aria-label="搜索全部资料" maxlength="120"><button data-action="clear">重置</button></div></div>'+
    '<div class="ax-space"><div class="ax-left"><div class="ax-types"><div id="ax-types"></div><div id="ax-filters">'+
    selector('年代','year',[...allYears.slice().reverse().map(k=>[k,k]),['unknown','未注明年份']])+selector('层级','grade',[['3','主线'],['2','支线'],['1','档案'],['no-photo','无配图'],['indirect','关联图']])+'</div></div>'+
    '<div id="ax-surface"></div><div id="ax-toolbar"></div></div><aside id="ax-detail" aria-live="polite"></aside></div>'+
    '<div id="ax-end"></div><dialog id="ax-dialog"><button data-action="close">关闭 ×</button><div class="ax-large"></div><div class="ax-large-name"></div></dialog>'
  const surface=get('#ax-surface'),detail=get('#ax-detail'),bar=get('#ax-toolbar'),search=get('#ax-search')
  let pool=[],pointer=null,skipClick=false,origin={x:0,y:0}
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
  function glyph(n){
    const seed=[...n.id].reduce((a,c)=>a+c.charCodeAt(0),0)
    const out=[]
    for(let i=0;i<10;i++){
      const t=i*5,k=seed%12
      if(n.line==='pulse')out.push('<path d="M 6 '+(26+t)+' Q 28 '+(70-t)+' 50 '+(35+i*3)+' T 94 '+(22+t)+'"/>')
      if(n.line==='field')out.push('<ellipse cx="50" cy="'+(24+t)+'" rx="'+(22+10*Math.sin(i*.6+k))+'" ry="12" transform="rotate(-18 50 50)"/>')
      if(n.line==='tool')out.push('<path d="M '+(17+i*7)+' '+(19+18*Math.sin(i+k))+' V '+(73+12*Math.cos(i+k))+'"/>')
      if(n.line==='memory')out.push('<ellipse cx="50" cy="50" rx="23" ry="38" transform="rotate('+(i*(11+k)+k)+' 50 50)"/>')
      if(n.line==='light')out.push('<path d="M '+(15+i*7)+' 80 L '+(59-k)+' '+(11+t)+' L '+(89-t)+' 80 Z"/>')
    }
    return '<svg class="ax-glyph" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3">'+out.join('')+'</svg>'
  }
  function visual(n,loading='lazy',original=false){
    const photo=(!original && !options.offline && window.atlasPreviews?.[n.image]) || photos.get(n.image)
    return photo?'<img loading="'+loading+'" decoding="async" src="'+esc(photo)+'" alt="'+esc(n.caption+' · '+n.short)+'">':glyph(n)
  }
  function entry(n,label='',indexed=false){
    return '<button data-node="'+esc(n.id)+'" class="ax-entry" style="--ink:'+lines.get(n.line).color+'" aria-pressed="'+(n.id===state.id)+'">'+
    '<span class="ax-icon">'+visual(n)+'</span><span><small>'+esc([label,n.date||'—',n.type].filter(Boolean).join('　·　'))+'</small><b>'+esc(n.title)+'</b></span><span class="ax-edge">'+(indexed?levelNames[n.level]+'　':'')+'↗</span></button>'
  }
  function relations(n){
    const links=adjacent.get(n.id)
    return links.slice().sort((a,b)=>sort(db.get(a.id),db.get(b.id)))
  }
  function address(n,standalone){
    const link=(h,t)=>'<a target="_blank" rel="noreferrer" href="'+esc(href(h))+'">'+t+' ↗</a>'
    const label={writing:'阅读全文',project:'项目档案',scan:'采集记录',term:'查看词条',cv:'履历原文'}[n.kind]
    return '<div class="ax-jump">'+(n.feature?link(n.feature,n.kind==='scan'?'进入 3D 场景':n.workshop?'工作坊':'作品页'):'')+
      link(n.href,label)+(standalone?'<button data-action="locate">在图谱定位 ◎</button>':'')+
      (!options.offline?'<button data-action="copy">复制链接</button>':'')+'</div>'
  }
  function panel(n){
    detail.scrollTop=0
    if(!n){
      detail.innerHTML='<div class="ax-pad"><h2>没有匹配的记录</h2><p>试试减少一个筛选条件。</p><button data-action="clear">返回全部</button></div>'
      return
    }
    const l=lines.get(n.line), links=relations(n), mark=options.editor?.(n,links) || ''
    const caption=n.inherited?'关联项目图，场次见原始记录':n.caption
    const mainVisual=n.image?'<button class="ax-lead" data-action="photo" aria-label="放大图片">'+visual(n,'eager',true)+'</button>':''
    const levels=n.stage
    const note=n.kind==='cv' && n.parent && n.text===db.get(n.parent)?.text?'<small class="ax-tiny">项目背景</small>':''
    const step=state.line?lines.get(state.line).path.indexOf(n.id):-1
    detail.style.setProperty('--ink',l.color)
    detail.innerHTML=mainVisual+'<div class="ax-pad">'+
      '<div class="ax-meta"><span>'+esc([n.date,n.type].filter(Boolean).join('  /  '))+'</span><span>'+esc((n.kind==='cv'?'履历记录':levels)||'')+'</span></div>'+
      '<h2>'+esc(n.title)+'</h2>'+(n.en&&n.en!==n.title?'<div class="ax-en">'+esc(n.en)+'</div>':'')+
      '<div class="ax-tags">'+[n.line,...(n.also||[])].map(k=>btn('line',k,dot(k)+lines.get(k).title,k===state.line)).join('')+'<span>'+levelNames[n.level]+'</span></div>'+
      (n.text&&n.text!==n.title?note+'<p>'+esc(n.text)+'</p>':'')+(caption?'<div class="ax-credit">'+esc(n.caption)+'</div>':'')+
      address(n,state.mode!=='map'||!!state.q)+
      (step>=0?'<div class="ax-steps"><button data-step="-1" '+(step===0?'disabled':'')+'>← 上一站</button><span>'+num(step+1)+' / '+num(lines.get(state.line).path.length)+'</span><button data-step="1" '+(step===lines.get(state.line).path.length-1?'disabled':'')+'>下一站 →</button></div>':'')+
      mark+'<div class="ax-heading">关联内容　'+links.length+'</div><div class="ax-rel">'+links.map(link=>entry(db.get(link.id),typeName[link.type])).join('')+'</div></div>'
    options.bind?.(n,detail)
  }
  function clearFilter(){
    Object.assign(state,{q:'',year:'',kind:'',line:'',grade:''})
  }
  function rings(n){
    const coords=[[0,0,0]]
    for(let r=1;coords.length<n;r++){
      let a=r,b=0
      for(const [dx,dy] of [[-1,1],[-1,0],[0,-1],[1,-1],[1,0],[0,1]])for(let i=0;i<r;i++){
        coords.push([a+b/2,b*.8660254,r]);a+=dx;b+=dy
      }
    }
    return coords
  }
  function transform(){
    const world=get('.ax-world')
    if(!world)return
    const bound=origin.limit*state.zoom
    state.x=clamp(state.x,-bound,bound);state.y=clamp(state.y,-bound,bound)
    world.style.transform='translate('+state.x+'px,'+state.y+'px) scale('+state.zoom+')'
    get('#ax-percent').textContent=Math.round(state.zoom*100)+'%'
  }
  function map(n){
    const ids=new Set(pool.map(x=>x.id))
    const visited=new Set(), ordered=[]
    const include=key=>{
      if(ids.has(key)&&!visited.has(key)){visited.add(key);ordered.push(db.get(key))}
    }
    include(n.id)
    const close=relations(n), related=new Set(close.map(row=>row.id))
    const special=['p-drop-flow','a-scene-gaussian-scene-timer-0531','w-restage-re-executable-performance-space','p-kashiwa-titan-2025','p-microwaves-shanghai-2026','p-no-further-input-required']
    if(n.id==='p-timer'&&!state.line)special.forEach(include)
    if(state.line)lines.get(state.line).path.forEach(include)
    const pictures=new Set(ordered.map(o=>o.image))
    const unique=o=>{if(o?.image&&!pictures.has(o.image)&&ids.has(o.id)){pictures.add(o.image);include(o.id)}}
    close.slice(0,10).forEach(a=>unique(db.get(a.id)))
    close.filter(e=>!db.get(e.id).image).slice(0,1).forEach(a=>include(a.id))
    for(const key of ['p-reactor-2026','p-system-ersha-2026','p-glance-thousand-install-2023','a-scene-gaussian-scene-shinjuku-greenhouse','p-digital-garden-visual-2025','p-entropy-2026','w-reactor-bpm-system-2026','p-natgeo-crystal-2026','p-china-ai-gala-2026'])unique(db.get(key))
    pool.filter(o=>o.level>=2).forEach(unique)
    close.forEach(a=>include(a.id))
    pool.forEach(o=>include(o.id))
    const width=surface.clientWidth, height=surface.clientHeight
    const space=ordered.length<=7 ? clamp(Math.min(width/3.15,height/2.95),98,227) : clamp(Math.min(width/5.4,height/3.92),93,177)
    const coords=rings(ordered.length)
    const links=[],buttons=[]
    origin={limit:space*(coords.at(-1)?.[2]||1)}
    ordered.forEach((o,i)=>{
      const [xx,yy,ring]=coords[ordered.length===5?[0,2,3,5,6][i]:i]
      const x=xx*space,y=yy*space*(width<500?1.025:1.04),ink=lines.get(o.line).color
      const radius=i===0 ? .445 : (ring===1 ? .359 : ring===2 ? .346 : .32)*(.78+o.level*.075)
      const size=Math.round(radius*2*space)
      const near=related.has(o.id)
      if(near&&ring<=2){
        links.push('<path d="M 0 0 Q '+(x*.5-y*.09)+' '+(y*.5+x*.09)+' '+x+' '+y+'" fill="none" stroke="'+ink+'" stroke-width="1.3" opacity=".76"/>')
      }
      buttons.push('<button type="button" class="ax-bubble'+(i===0?' ax-focus':'')+(near?' ax-near':'')+'" data-node="'+o.id+'" aria-label="'+esc(o.title)+'" title="'+esc(o.title)+'" aria-pressed="'+(i===0)+'" style="--ink:'+ink+';--r:'+size+'px;left:'+x+'px;top:'+y+'px">'+
        '<span class="ax-orb">'+visual(o,ring<=2?'eager':'lazy')+'</span><span class="ax-name">'+esc(o.short)+'</span></button>')
    })
    surface.innerHTML='<div class="ax-stage"><div class="ax-world"><svg class="ax-wires" aria-hidden="true">'+links.join('')+'</svg>'+buttons.join('')+'</div></div>'
    bar.innerHTML='<span>'+esc(state.line?lines.get(state.line).question:'拖动浏览，点选圆点查看关联')+'</span><div><button data-action="minus" aria-label="缩小">−</button><button id="ax-percent" data-action="fit" title="回到中心">100%</button><button data-action="plus" aria-label="放大">＋</button><button data-action="all" aria-label="全景">全景</button></div>'
    transform()
  }
  function lineDiagram(){
    const labels=[...new Set(data.lines.flatMap(l=>l.path.map(id=>db.get(id).year)).filter(Boolean))].sort()
    const xx=yr=>112+labels.indexOf(yr)*(556/Math.max(1,labels.length-1))
    const projects=data.items.filter(n=>n.year&&data.lines.some(l=>l.path.includes(n.id)))
    const pos=new Map()
    let svg='<svg viewBox="0 0 730 280" aria-label="研究线与年份。圆点打开对应资料，共用节点表示线路相交。">'
    for(const y of labels){
      svg+='<path d="M'+xx(y)+' 26 V264" stroke="#353936" stroke-dasharray="2 5"/><text x="'+xx(y)+'" y="16" fill="#acb1ab" text-anchor="middle">'+y+'</text>'
    }
    data.lines.forEach((l,i)=>{
      const row=54+i*47
      svg+='<text x="0" y="'+(row+4)+'" fill="'+l.color+'">'+esc(l.title)+'</text>'
      labels.forEach(y=>{
        const group=projects.filter(n=>n.year===y&&l.path.includes(n.id)&&!pos.has(n.id))
        group.forEach((n,j)=>{
          const x=xx(y)+(j-(group.length-1)/2)*Math.min(20,84/group.length)
          pos.set(n.id,[x,row])
        })
      })
    })
    for(const l of data.lines){
      const pts=l.path.filter(k=>pos.has(k)).map(k=>pos.get(k)).sort((a,b)=>a[0]-b[0])
      if(!pts.length)continue
      let d='M '+pts[0].join(' ')
      for(let i=1;i<pts.length;i++){
        const [x,y]=pts[i-1],[u,v]=pts[i],h=(u+x)/2
        d+=' C '+h+' '+y+' '+h+' '+v+' '+u+' '+v
      }
      svg+='<path d="'+d+'" stroke="'+l.color+'" opacity="'+(state.line&&state.line!==l.id ? .21 : .8)+'" stroke-width="2" fill="none"/>'
    }
    for(const [id,[x,y]] of pos){
      const n=db.get(id),selectable=onLine(n,state.line)
      svg+='<g '+(selectable?'data-stop="'+id+'" role="button" tabindex="0" aria-label="'+esc(n.short)+'"':'opacity=".23"')+'><title>'+esc(n.year+' · '+n.short)+'</title><circle cx="'+x+'" cy="'+y+'" r="9" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="'+(state.id===id?7:4.7)+'" stroke="'+lines.get(n.line).color+'" stroke-width="2" fill="'+(state.id===id?'#fff':'#171a19')+'"/></g>'
    }
    return '<div class="ax-scheme">'+svg+'</svg></div><small class="ax-guide">按记录起始年排列，交点可进入作品。未定年的内容见下方导览。</small>'
  }
  function visitStop(el){
    select(el.dataset.stop)
    if(innerWidth>=850)get('.ax-route [aria-pressed=true][data-node]')?.classList.add('ax-marked')
  }
  root.addEventListener('click',e=>{const a=e.target.closest('[data-stop]');if(a)visitStop(a)})
  root.addEventListener('keydown',e=>{const a=e.target.closest('[data-stop]');if(a&&['Enter',' '].includes(e.key)){e.preventDefault();visitStop(a)}})

  function routes(){
    const chosen=lines.get(state.line)
    const list=chosen?[chosen]:data.lines
    return lineDiagram()+list.map((l,i)=>{
      const entries=l.path.map(id=>db.get(id)).filter(match)
      if(!entries.length)return ''
      return '<section class="ax-route" style="--ink:'+l.color+'"><button data-line="'+l.id+'">'+dot(l.id)+l.title+'　'+(chosen?'↩':'↗')+'</button><p>'+esc(l.question)+'</p><div>'+entries.map(n=>entry(n,num(l.path.indexOf(n.id)+1))).join('')+'</div></section>'
    }).join('')
  }
  function chronology(){
    const years=['unknown',...allYears].filter(k=>pool.some(n=>(n.year||'unknown')===k))
    const piles=years.map(k=>pool.filter(n=>(n.year||'unknown')===k))
    const high=Math.max(...piles.map(p=>p.length),1)
    const cap=years.map((k,i)=>'<button data-year="'+k+'" aria-label="'+k+'"><b>'+piles[i].length+'</b><div style="height:'+Math.max(9,106*piles[i].length/high)+'px">'+data.lines.map(l=>'<span style="background:'+l.color+';flex:'+piles[i].filter(n=>n.line===l.id).length+'"></span>').join('')+'</div><small>'+(k==='unknown'?'未定年':k)+'</small></button>')
    return '<div class="ax-chart"><div class="ax-heading">各年资料数　/　按主分类计数，跨年取起始年</div><div class="ax-bars">'+cap.join('')+'</div></div>'+
      years.map((k,i)=>[k,piles[i]]).reverse().map(([k,arr])=>'<section class="ax-track"><h3>'+(k==='unknown'?'未注明年份':k)+'</h3>'+arr.map(n=>entry(n,'',true)).join('')+'</section>').join('')
  }
  function draw(reset=true){
    if(reset)Object.assign(state,{zoom:1,x:0,y:0})
    const oldScroll=surface.scrollTop
    pool=data.items.filter(match).sort(sort)
    if(!pool.some(n=>n.id===state.id))state.id=pool[0]?.id||''
    if(state.mode==='routes' && !state.q && !data.lines.some(l=>(!state.line||l.id===state.line)&&l.path.includes(state.id)))state.id=(lines.get(state.line)||data.lines[0]).path[0]
    const n=db.get(state.id), query=state.q.trim()
    if(search.value!==state.q)search.value=state.q
    for(const s of root.querySelectorAll('select[data-pick]'))s.value=state[s.dataset.pick]
    const mode=query?'list':state.mode
    get('#ax-views').innerHTML=modeBox('view',views,mode)
    get('#ax-lines').innerHTML=btn('line','','全部脉络',!state.line)+data.lines.map(l=>btn('line',l.id,dot(l.id)+l.title,state.line===l.id)).join('')
    get('#ax-types').innerHTML=btn('kind','','全部',!state.kind)+Object.entries(names).map(([k,s])=>btn('kind',k,s+(k===state.kind?' '+pool.length:''),k===state.kind)).join('')
    surface.className='ax-'+mode
    bar.innerHTML='<span>'+pool.length+' 条记录</span><span>点击条目查看原始记录和相关作品</span>'
    if(!n){
      surface.className='ax-list'
      surface.innerHTML='<div class="ax-empty"><p>当前筛选下没有记录。</p><button data-action="clear">清除筛选</button></div>'
    }else if(mode==='map')map(n)
    else {
      surface.innerHTML=mode==='routes'?routes():mode==='time'?chronology():pool.map(n=>entry(n,'',true)).join('')
      if(mode==='routes'&&!surface.querySelector('.ax-route'))surface.innerHTML='<div class="ax-empty">没有符合条件的导览站点。<button data-view="list">查看匹配的索引</button></div>'
      surface.scrollTop=reset?0:oldScroll
    }
    panel(n)
    const end=get('#ax-end')
    end.innerHTML='<div><b>'+data.items.length+' 条资料</b>　'+Object.entries(names).map(([k,t])=>t+' '+data.items.filter(o=>o.kind===k).length).join('　·　')+'</div><span>主线、支线与档案表示导览层次。线条表示关联或对照阅读，线形图标标示没有配图的记录。</span>'
    if(!options.offline)document.title=(n?n.short+' — ':'')+'Personal Atlas · Ewan Qian'
    options.onChange?.(state.id)
  }
  function select(id,expand=false){
    const n=db.get(id)
    if(!n)return
    if(!match(n))clearFilter()
    state.id=id
    if(expand){state.mode='map';state.q=''}
    draw(expand||state.mode==='map'&&!state.q)
    remember()
    if(innerWidth<850&&(state.mode!=='map'||state.q))detail.scrollIntoView({block:'start'})
  }
  function zoom(f){
    const next=clamp(state.zoom*f,.16,2.2)
    state.x*=next/state.zoom;state.y*=next/state.zoom;state.zoom=next
    transform()
  }
  root.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b||!root.contains(b)||b.hasAttribute('data-local'))return
    if(skipClick&&e.detail>0){skipClick=false;return}
    const d=b.dataset,n=db.get(state.id)
    if(d.node){
      const fromPanel=!!b.closest('#ax-detail')
      select(d.node,fromPanel)
      if(fromPanel&&innerWidth<850)surface.scrollIntoView({block:'center'})
      return
    }
    if(d.view!==undefined){state.mode=d.view;state.q='';if(d.view==='routes')Object.assign(state,{grade:'',year:'',kind:''})}
    else if(d.kind!==undefined){state.kind=d.kind;if(state.mode==='routes')state.mode='list'}
    else if(d.line!==undefined){
      state.line=state.line===d.line?'':d.line
      if(state.mode==='routes')Object.assign(state,{q:'',grade:'',year:'',kind:''})
      if(state.line&&!state.kind&&!state.year&&!state.grade&&!state.q)state.id=lines.get(state.line).path[0]
    }else if(d.year){state.year=state.year===d.year?'':d.year}
    else if(d.step){const path=lines.get(state.line).path;select(path[path.indexOf(state.id)+Number(d.step)]);get('.ax-route .ax-entry[aria-pressed=true]')?.scrollIntoView({block:'nearest'});return}
    else switch(d.action){
      case 'clear':clearFilter();state.id='p-timer';state.mode='map';break
      case 'locate':select(n.id,true);surface.scrollIntoView({block:'center'});return
      case 'plus':zoom(1.18);return
      case 'minus':zoom(1/1.18);return
      case 'fit':Object.assign(state,{x:0,y:0,zoom:1});transform();return
      case 'all':Object.assign(state,{x:0,y:0,zoom:clamp(Math.min(surface.clientWidth,surface.clientHeight)/(2.2*origin.limit),.16,1)});transform();return
      case 'photo':{
        const dialog=get('#ax-dialog')
        dialog.querySelector('.ax-large').innerHTML=visual(n,'eager',true)
        dialog.querySelector('img').alt=n.caption
        dialog.querySelector('.ax-large-name').textContent=n.title+'　/　'+n.caption
        dialog.showModal();return
      }
      case 'close':get('#ax-dialog').close();return
      case 'copy':
        remember(true)
        try{await navigator.clipboard.writeText(location.href);b.textContent='已复制'}catch{b.textContent='请复制地址栏链接'}
        return
      default:return
    }
    draw();remember()
  })
  root.addEventListener('change',e=>{
    const k=e.target.dataset.pick
    if(k){state[k]=e.target.value;if(state.mode==='routes')state.mode='list';draw();remember()}
  })
  search.oninput=()=>{state.q=search.value;draw();remember(true)}
  search.onkeydown=e=>{if(e.key==='Enter'&&pool.length)select(pool[0].id,true)}
  const touches=new Map()
  let pinch=0
  surface.onpointerdown=e=>{
    if(!e.target.closest('.ax-stage')||e.button!==0)return
    touches.set(e.pointerId,[e.clientX,e.clientY])
    if(touches.size>1){pinch=0;skipClick=true;return}
    skipClick=false
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,startX:state.x,startY:state.y}
  }
  surface.onpointermove=e=>{
    if(!touches.has(e.pointerId))return
    touches.set(e.pointerId,[e.clientX,e.clientY])
    if(touches.size>1){
      const [a,b]=[...touches.values()],distance=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(pinch)zoom(distance/pinch)
      pinch=distance;pointer=null;return
    }
    if(!pointer||e.pointerId!==pointer.id)return
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
    if(!skipClick && Math.hypot(dx,dy)<6)return
    skipClick=true;surface.setPointerCapture(e.pointerId)
    state.x=pointer.startX+dx;state.y=pointer.startY+dy;transform()
  }
  const up=e=>{
    touches.delete(e.pointerId)
    if(!touches.size){pointer=null;pinch=0;setTimeout(()=>{skipClick=false},60)}
  }
  window.addEventListener('pointerup',up)
  window.addEventListener('pointercancel',up)
  surface.addEventListener('wheel',e=>{
    if(!e.ctrlKey||!get('.ax-world'))return
    e.preventDefault();zoom(Math.exp(-e.deltaY*.004))
  },{passive:false})
  surface.onkeydown=e=>{
    if(!get('.ax-world'))return
    const dirs={ArrowUp:[0,70],ArrowDown:[0,-70],ArrowLeft:[70,0],ArrowRight:[-70,0]}
    if(e.key==='+'||e.key==='-'){zoom(e.key==='+'?1.18:1/1.18);e.preventDefault()}
    if(dirs[e.key]){const [a,b]=dirs[e.key];state.x+=a;state.y+=b;transform();e.preventDefault()}
  }
  surface.addEventListener('focusin',e=>{
    const b=e.target.closest('.ax-bubble')
    if(b&&b.matches(':focus-visible')){state.x=-parseFloat(b.style.left)*state.zoom;state.y=-parseFloat(b.style.top)*state.zoom;transform()}
  })
  if(!options.offline)window.addEventListener('popstate',()=>{loadLocation();draw()})
  let width=surface.clientWidth
  new ResizeObserver(()=>{if(surface.clientWidth!==width&&surface.clientWidth){width=surface.clientWidth;draw()}}).observe(surface)
  draw()
  return {select,draw,state,refresh:()=>draw(false)}
}
