/* The entry reader and the local editor use the same public projection. */
window.AtlasView = function AtlasView(root, data, options = {}) {
  const items = new Map(data.items.map(item => [item.id,item]))
  const lines = new Map(data.lines.map(line => [line.id,line]))
  const byId = id => items.get(id)
  const el = selector => root.querySelector(selector)
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const pad = n => String(n).padStart(2,'0')
  const unique = arr => Array.from(new Set(arr))
  const adjacent = new Map(data.items.map(n=>[n.id,[]]))
  for(const [a,b,type] of data.edges){
    adjacent.get(a).push({id:b,type})
    adjacent.get(b).push({id:a,type})
  }
  let en = false
  try { en = !options.offline && localStorage.getItem('portfolio-lang')==='en' } catch {}
  if(!options.offline)document.documentElement.lang=en?'en':'zh-CN'
  const t = (cn,english) => en ? english : cn
  const name = n => en && (n.displayEn||n.en) ? n.displayEn||n.en : n.display||n.title
  const kindNames = {project:['项目','Project'],cv:['履历','CV'],term:['词条','Entry'],writing:['写作','Writing'],scan:['高斯扫描','3D scan']}
  const typeNames = {教育:'Education',荣誉:'Recognition',展览:'Exhibition',演出:'Performance',工作坊:'Workshop',制作:'Production',研究:'Research',现场:'Live visuals',作品:'Artwork',提案:'Proposal',写作:'Essay',档案:'Archive',艺术作品:'Artwork',现场演出:'Performance',奖项:'Award',研究脉络:'Research',持续研究:'Research',系列作品:'Series',艺术合作:'Collaboration',制作笔记:'Notes',空间片段:'Spatial study',创作笔记:'Notes'}
  const kind = k => t(...kindNames[k])
  const type = n => n.kind==='scan'?kind('scan'):en?typeNames[n.displayType||n.type]||kind(n.kind):n.displayType||n.type
  const lineTitle = l => t(l.title,l.en)
  const lineText = id => lineTitle(lines.get(id))
  const lineNo = id => pad(data.lines.findIndex(l=>l.id===id)+1)
  const inLine = (n,id) => !id||n.line===id||n.also?.includes(id)
  const yearOf = n => n.year||'unknown'
  const showYear = k => k==='unknown'?t('未定年','Undated'):k
  const years = unique(data.items.map(n=>n.year).filter(Boolean)).sort()
  const last = years.at(-1)
  const date = n => String(n.date||n.year||showYear('unknown')).replace(/^(\d{4})[-–]$/,'$1—').replace(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/,(m,y,month,day)=>[y,month,day].filter(Boolean).join('.'))
  const dateKey=n=>/^\d{4}-\d{2}/.test(n.date)?n.date:''
  const chronological = (a,b)=>Number(b.year||0)-Number(a.year||0)||dateKey(b).localeCompare(dateKey(a))||b.level-a.level||name(a).localeCompare(name(b),'zh')
  function splitTitle(n){
    const [primary,...secondary]=name(n).split(/｜|\s+—\s+/)
    return [primary.trim(),secondary.join(' · ').trim()]
  }
  const related = n => adjacent.get(n.id).slice().sort((a,b)=>{
    const x=byId(a.id),y=byId(b.id)
    return Number(b.type==='project'&&y.kind==='project')-Number(a.type==='project'&&x.kind==='project')||y.level-x.level||chronological(x,y)
  })
  const HOME = 'p-microwaves-shanghai-2026'
  const modes = [['map','轨道','Atlas'],['routes','研究线','Research'],['time','时间线','Timeline'],['list','词条索引','Index']]
  const defaults={id:HOME,mode:'map',line:'',year:'',kind:'',grade:'',q:'',page:0}
  const state={...defaults}
  const param={id:'node',mode:'view'}
  const keys=Object.keys(defaults)
  const pageSize=10
  let result=[], skyZoom=1, maxZoom=4, offset={x:0,y:0}, panelOpen=false
  const href = path => options.offline&&path?.startsWith('/')?'https://ewanqian.site'+path:path
  const image = n => options.image?options.image(n.image):n.image
  const button = (key,value,txt,active=false,more='') => `<button type="button" data-${key}="${esc(value)}" aria-pressed="${active}" ${more}>${txt}</button>`
  const tags = n => unique([n.line,...(n.also||[])])
  const small = () => window.matchMedia('(max-width:865px)').matches
  function restore(){
    Object.assign(state,defaults)
    if(!options.offline){
      const q=new URLSearchParams(location.search)
      for(const key of keys)state[key]=q.get(param[key]||key)||defaults[key]
      if(!modes.some(([m])=>m===state.mode))state.mode='map'
      if(!lines.has(state.line))state.line=''
      if(!items.has(state.id))state.id=HOME
      if(!Object.hasOwn(kindNames,state.kind))state.kind=''
      if(![...years,'unknown'].includes(state.year))state.year=''
      if(!['1','2','3','direct','indirect','no-photo'].includes(state.grade))state.grade=''
      state.page=Math.max(0,parseInt(state.page,10)||0)
      state.q=state.q.slice(0,120)
      panelOpen=q.has('node')&&state.mode!=='map'&&items.has(q.get('node'))
      if(!q.has('node')&&state.mode==='routes'&&state.line)state.id=lines.get(state.line).path[0]
    }
    if(items.has(options.id))state.id=options.id
  }
  function url(){
    const u=new URL(location.href)
    for(const k of keys){
      const field=param[k]||k
      if(state[k]&&!(k==='mode'&&state[k]==='map'))u.searchParams.set(field,state[k])
      else u.searchParams.delete(field)
    }
    return u
  }
  function remember(replace=false){
    if(options.offline)return
    const u=url()
    if(location.href!==u.href)history[replace?'replaceState':'pushState'](null,'',u.href)
  }
  function matches(n,skipYear=false){
    if(state.kind&&state.kind!==n.kind||!inLine(n,state.line)||!skipYear&&state.year&&state.year!==yearOf(n))return false
    const g=state.grade
    if(g==='no-photo'&&n.image||g==='indirect'&&!n.inherited||g==='direct'&&(!n.image||n.inherited)||Number(g)&&Number(g)!==n.level)return false
    if(!state.q.trim())return true
    const search=[n.id,n.short,n.title,n.en,n.date,n.venue,n.role,n.credit,n.type,n.text,n.textEn,n.caption,n.stage,...tags(n).map(k=>lines.get(k).title+' '+lines.get(k).en)].join(' ').toLowerCase()
    return state.q.toLowerCase().trim().split(/\s+/).every(word=>search.includes(word))
  }
  function ref(to,title){
    return `<a href="${esc(href(to))}"${options.offline||/^https:/.test(to)?' target="_blank" rel="noreferrer"':''}>${esc(title)} <span aria-hidden="true">↗</span></a>`
  }
  function linkName(n){
    return ({project:t('项目档案','Project record'),writing:t('阅读全文','Read'),term:t('原始词条','Full entry'),scan:t('采集记录','Scan record'),cv:t('履历详情','CV entry')})[n.kind]
  }
  function picture(n){
    if(!n.image||!image(n))return ''
    const cap=n.caption==='项目档案'?'':n.caption
    const label=n.inherited?n.caption:cap||name(n)
    return `<figure class="ax-image"><button class="ax-lead" data-action="photo" aria-label="${t('放大','Enlarge')} · ${esc(label)}"><img src="${esc(image(n))}" alt="${esc(label)}" decoding="async" fetchpriority="high"><span aria-hidden="true">＋</span></button>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`
  }
  function facts(n){
    const lineLinks=tags(n).map(k=>button('follow',k,esc(lineText(k)),state.line===k)).join('')
    const attrs=[
      [t('类别','Type'),esc(unique([kind(n.kind),type(n)]).join('  /  '))],
      [t('层级','Level'),esc(ranks.find(([value])=>Number(value)===n.level)?.[1])],
      [t('地点','Place'),esc(n.venue)],
      [t('职责','Role'),esc(n.role)],
      [t('音乐','Music'),esc(n.credit)],
      [t('研究线','Lines'),lineLinks]
    ]
    return '<dl class="ax-facts">'+attrs.filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+'</dl>'
  }
  function detail(n){
    const container=el('#ax-detail')
    if(!n){container.innerHTML='';return}
    const links=related(n)
    const [title,context]=splitTitle(n)
    const sub=context||(n.kind!=='cv'&&(en?n.title:n.en))||''
    const secondary=sub&&sub.toLowerCase()!==title.toLowerCase()&&(en||sub!==n.title?.split('｜')[0])
    const description=(en&&n.textEn)||n.text
    const inheritedText=n.kind==='cv'&&n.parent&&n.text&&n.text===byId(n.parent)?.text
    const stage=n.stage==='研究提案'?t('研究提案','Research proposal'):n.stage==='研究中'?t('研究中','Ongoing'):type(n)
    const line=lines.get(state.line)
    const step=line?.path.indexOf(n.id)??-1
    const prevNext=step<0?'':`<div class="ax-step"><button data-step="-1" ${step===0?'disabled':''}>← ${t('上一站','Previous')}</button><span>${pad(step+1)} / ${pad(line.path.length)}</span><button data-step="1" ${step===line.path.length-1?'disabled':''}>${t('下一站','Next')} →</button></div>`
    const feature=n.feature?ref(n.feature,n.kind==='scan'?t('进入三维场景','Open 3D scene'):n.workshop?t('查看工作坊','Workshop'):t('查看作品','View work')):''
    const relType={project:t('项目关联','Project'),work:t('参展作品','Work'),term:t('档案','Archive'),writing:t('写作','Writing'),compare:t('对照阅读','Compare'),route:t('同一研究线','On this route')}
    const row=({id,type:relation})=>{
      const o=byId(id)
      return `<button class="ax-linked" data-node="${id}"><span>${esc(showYear(yearOf(o)))}</span><b>${esc(name(o))}</b><small>${esc(relType[relation])}</small></button>`
    }
    container.innerHTML=`<div class="ax-file" tabindex="-1">
      <button class="ax-return" data-action="back">← ${t('回到列表','Back to list')}</button>
      <div class="ax-kicker"><span>${esc(date(n))}</span><span>${esc(stage)}</span></div>
      <h2>${esc(title)}</h2>${secondary?`<p class="ax-alt" lang="${context?t('zh','en'):t('en','zh')}">${esc(sub)}</p>`:''}
      ${picture(n)}
      ${facts(n)}
      ${description?`<p class="ax-intro">${inheritedText?`<small>${t('项目背景','Project context')}</small>`:''}${esc(description)}</p>`:''}
      <div class="ax-links">${feature}${ref(n.href,linkName(n))}${options.offline?'':`<button data-action="copy">${t('复制链接','Copy link')}</button>`}</div>
      ${prevNext}
      ${options.editor?.(n,links)||''}
      <div class="ax-rel"><h3>${t('相关词条','Related entries')} <span>${pad(links.length)}</span></h3>
      ${links.slice(0,4).map(row).join('')}
      ${links.length>4?`<details><summary>${t('其余','Further')} ${links.length-4} ${t('条','entries')}</summary>${links.slice(4).map(row).join('')}</details>`:''}</div>
    </div>`
    options.bind?.(n,container)
  }
  const anchors={
    'c-education-hen-an-university-2017-2021':'数字媒体艺术',
    'p-zcool-hp-live-2021':'ZCOOL',
    'p-matrix-navi-2022':'矩阵导航',
    'p-watermusic-multi-visual-2022':'Water Music',
    'p-xtep-xdna22aw-visual-2022':'XTEP',
    'p-glance-thousand-install-2023':'一眼万千',
    'p-ether-fragment-2023':'以太碎片',
    'p-vaoe-2023':'虚拟航线',
    'p-timer':'TIMER',
    'p-drop-flow':'Drop Flow',
    'p-derive-2024':'双城记',
    'p-kashiwa-titan-2025':'TITAN',
    'p-dialogue-of-forms-2025':'形态的对话',
    'a-scene-gaussian-scene-shinjuku-greenhouse':'新宿御苑',
    'p-microwaves-shanghai-2026':'月球无需真实存在',
    'p-no-further-input-required':'无需进一步输入',
    'p-reactor-2026':'REACTOR',
    'w-restage-re-executable-performance-space':'ReStage'
  }
  const shortLabel=n=>en?({'p-microwaves-shanghai-2026':'The Moon','p-kashiwa-titan-2025':'TITAN','w-restage-re-executable-performance-space':'ReStage'}[n.id]||n.en?.split(/[:—/]/)[0].trim()||n.short):anchors[n.id]||n.short
  const random=(key,seed=13)=>{
    for(let i=0;i<key.length;i++)seed=Math.imul(seed^key.charCodeAt(i),16777619)
    seed=Math.imul(seed^(seed>>>16),0x7feb352d)
    return ((seed^(seed>>>15))>>>0)/4294967296
  }
  function columns(w){
    const counts=years.map(k=>data.items.filter(x=>x.year===k).length)
    const weights=counts.map(c=>3+Math.sqrt(c))
    const sum=weights.reduce((a,b)=>a+b,0)
    const floor=Math.min(36,(w-8)/years.length*.64)
    let x=2
    return years.map((year,i)=>{
      const width=floor+(w-4-floor*years.length)*weights[i]/sum
      const item={year,x,w:width,c:x+width/2}
      x+=width
      return item
    })
  }
  function axis(cols,w){
    return `<div class="ax-years">${cols.map(c=>button('year',c.year,c.year,state.year===c.year,`style="left:${100*c.x/w}%;width:${100*c.w/w}%"`)).join('')}</div>`
  }
  function layout(w,h,cols){
    const pts=new Map(), rail=data.lines.filter(l=>!state.line||l.id===state.line)
    const trailIds=new Set(rail.flatMap(l=>l.path))
    const dated=data.items.filter(n=>n.year&&trailIds.has(n.id))
    const delta=16
    for(const col of cols){
      const group=dated.filter(o=>o.year===col.year).sort((a,b)=>Number(!!anchors[b.id])-Number(!!anchors[a.id])||b.level-a.level||a.id.localeCompare(b.id))
      const groupPos=[]
      const lane=key=>rail.findIndex(l=>l.id===key)
      for(const n of group){
        const key=n.id
        const j=lane(n.line)===-1?0:lane(n.line)
        const base=(j+.5)/rail.length
        const bias=rail.length===1?.32+.15*(group.indexOf(n)%3):base
        let best,distance=-1
        for(let attempt=0;attempt<52;attempt++){
          const x=col.x+4+(col.w-8)*random(key,581*attempt+821)
          const aim=bias+(random(key,attempt*617+9)-.5)*(rail.length===1?.7:.16)
          const y=delta+(h-2*delta)*Math.min(.994,Math.max(.006,aim))
          const clearance=Math.min(...groupPos.map(p=>Math.hypot(p.x-x,p.y-y)),Math.min(col.w/2,40))
          const score=clearance-1.2*Math.abs(aim-bias)*h
          if(!best||score>distance){best={n,x,y};distance=score}
          if(clearance>=(w<500?10:21)&&Math.abs(aim-bias)<.12)break
        }
        pts.set(key,best);groupPos.push(best)
      }
    }
    return pts
  }
  // Each item has one primary line. Secondary lines remain searchable and
  // available in the reader. Positions within a year do not encode a date.
  function tracks(){
    const stage=el('#ax-sky')
    stage.innerHTML=`<div class="ax-lanes">${data.lines.map(l=>button('line',l.id,esc(lineTitle(l)),state.line===l.id,`style="--route:${l.color}"`)).join('')}</div>
      <div class="ax-plot" role="group" aria-label="${t('按研究线和年份浏览','Browse by research line and year')}"></div>
      <div id="ax-tip" hidden></div>`
    const plot=el('.ax-plot')
    const width=plot.clientWidth
    if(!width)return
    const narrow=width<420
    const pitch=small()?34:26
    const cells=years.map(year=>data.lines.map(line=>result.filter(n=>n.year===year&&n.line===line.id)))
    const weight=cells.map(col=>Math.max(1,...col.map(g=>g.length)))
    const total=weight.reduce((a,b)=>a+b,0)
    const min=Math.min(width/years.length,narrow?35:56)
    const widths=weight.map(n=>min+(width-min*years.length)*n/total)
    const expand=(size,w)=>2**Math.ceil(Math.log2(Math.max(1,size*pitch/w)))
    maxZoom=Math.max(2,...widths.map((w,i)=>expand(weight[i],w)))
    skyZoom=Math.min(skyZoom,maxZoom)
    const linked=new Set((adjacent.get(state.id)||[]).map(a=>a.id))
    function cell(group,w,line){
      const needed=expand(group.length,w)
      const folded=group.length>1&&(skyZoom===1||needed>skyZoom)
      const selected=group.find(n=>n.id===state.id)
      const lead=selected||group.find(n=>anchors[n.id])||group[0]
      const marks=folded?[lead]:group
      const notes=marks.map((n,index)=>{
        const active=n.id===state.id
        const count=folded?group.length:''
        const label=folded?t(`${n.year} · ${line.title} · 展开 ${count} 条`,`${n.year} · ${line.en} · Expand ${count} entries`):name(n)+' · '+n.year
        const caption=n===lead&&(active||anchors[n.id])&&w*skyZoom>=76
        const x=100*(index+.5)/marks.length
        const cls=linked.has(n.id)?' ax-related':''
        return `<button class="ax-star${cls}" data-star="${n.id}" aria-label="${esc(label)}" aria-pressed="${active}" tabindex="${active?0:-1}"
          ${folded?`data-expand="${Math.max(2,needed)}"`:''}><i>${count}</i>${caption?`<span style="--x:${x}%">${esc(shortLabel(n))}</span>`:''}</button>`
      }).join('')
      return `<div class="ax-beats" style="--route:${line.color}">${notes}</div>`
    }
    plot.innerHTML=years.map((year,i)=>`<div class="ax-measure" style="width:${widths[i]*skyZoom}px">
      ${button('year',year,year,state.year===year)}
      ${cells[i].map((group,j)=>cell(group,widths[i],data.lines[j])).join('')}</div>`).join('')
    el('.ax-hint').textContent=skyZoom===1
      ?t('点数字展开词条，点轨道名称筛选。','Select a count to expand entries or a line name to filter.')
      :t('左右拖动浏览，点缩放倍数复位。','Drag sideways to browse. Select the zoom level to reset.')
    const current=el('.ax-star[aria-pressed="true"]')||el('.ax-star')
    if(current)current.tabIndex=0
    plot.scrollLeft=skyZoom===1?0:offset.x
    plot.onscroll=()=>{if(plot.isConnected){offset.x=plot.scrollLeft;el('#ax-tip').hidden=true}}
  }
  function revealTrack(){
    const current=el('.ax-star[aria-pressed="true"]')
    if(!current||state.mode!=='map')return
    const plot=el('.ax-plot')
    const bounds=plot.getBoundingClientRect(),rect=current.getBoundingClientRect()
    if(rect.left<bounds.left||rect.right>bounds.right)plot.scrollLeft+=rect.left+rect.width/2-bounds.left-bounds.width/2
    offset.x=plot.scrollLeft
  }
  function researchGraph(){
    const stage=el('#ax-sky')
    if(!stage)return
    const w=Math.max(270,Math.floor(stage.clientWidth)),mobile=w<550
    const h=mobile?223:263
    const cols=columns(w)
    const pts=layout(w,h,cols)
    const eligible=new Set(result.map(n=>n.id))
    const n=byId(state.id)
    const shown=state.line?lines.get(state.line).path:[]
    const focus=new Set(n?adjacent.get(n.id).map(x=>x.id):[])
    const selected=state.id
    const scale=skyZoom
    const clamp=(z,low,high)=>Math.max(low,Math.min(z,high))
    offset.x=clamp(offset.x,0,w*(scale-1))
    offset.y=clamp(offset.y,0,h*(scale-1))
    for(const pt of pts.values()){pt.x=Math.round(pt.x*scale-offset.x);pt.y=Math.round(pt.y*scale-offset.y)}
    const axisCols=cols.map(c=>({...c,x:c.x*scale-offset.x,c:c.c*scale-offset.x,w:c.w*scale})).filter(c=>c.c>=0&&c.c<=w)
    const fence=[],web=[],stars=[],titles=[]
    for(const c of axisCols){
      const x=c.c.toFixed(1)
      fence.push(`<path d="M${x},0v${h}" stroke="#85868b" stroke-width=".6" opacity=".35" stroke-dasharray="1 6"/>`)
      for(let j=1;j<10;j++){
        const tick=(c.x+j*c.w/10).toFixed(1)
        fence.push(`<path d="M${tick},0v${j===5?9:3}" stroke="#83858a" opacity="${j===5?.8:.4}"/>`)
      }
    }
    // Connect consecutive stops only, preserving gaps for undated entries.
    for(const l of data.lines){
      if(state.line&&l.id!==state.line)continue
      const points=l.path.map(id=>pts.get(id))
      for(let j=1;j<points.length;j++){
        const a=points[j-1],b=points[j]
        if(!a||!b)continue
        web.push(`<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="${l.color}" stroke-width="1.3" opacity=".86"/>`)
      }
    }
    for(const {n:o,x,y} of pts.values()){
      const id=o.id,active=selected===id
      if(x<0||y<0||x>w||y>h)continue
      const main=eligible.has(id),linked=focus.has(id)
      const intensity=main?1:linked?.40:.12
      const radius=active?4.1:3.7
      const color=active?'#ffd4a2':lines.get(state.line||o.line).color
      const dot=`<circle r="${radius}" fill="${color}"/>`
      const halo=active?'<circle r="29" fill="url(#ax-glow)" opacity=".65"/>':''
      const target=active?`<circle r="9" stroke="#edc99b" fill="none"/><circle r="16" stroke="#edc99b" fill="none" opacity=".35" stroke-width=".8"/>`:''
      stars.push(`<g class="ax-star" transform="translate(${x},${y})" data-star="${id}" role="button" tabindex="${active?0:-1}" aria-pressed="${active}" aria-label="${esc(name(o)+' · '+o.year)}" opacity="${intensity}">${halo}${target}${dot}<circle class="ax-hit" r="${mobile?7:9}" fill="transparent"/></g>`)
    }
    const baseLabels=state.line?shown:data.lines.flatMap(l=>l.path.filter(id=>anchors[id]))
    const order=unique([selected,...baseLabels,...result.filter(x=>x.level===3).map(x=>x.id),...result.map(x=>x.id)])
    const boxes=[]
    const maxLabels=(mobile?5:11)+(scale>1?3:0)
    for(const id of order){
      const pt=pts.get(id)
      if(!pt||!eligible.has(id)||titles.length>=maxLabels)continue
      const {x,y,n:o}=pt,active=id===selected
      if(x<0||y<0||x>w||y>h)continue
      const size=mobile?12:active?15:13
      const str=shortLabel(o)
      if(!active&&str.length>(mobile?12:26))continue
      const label=Array.from(str).slice(0,28).join('')+(str.length>28?'…':'')
      const width=Array.from(label).reduce((v,c)=>v+(/[\x00-\xff]/.test(c)?.57:1),0)*size+6
      const gap=active?18:10
      const candidates=[[x+gap,y],[x-gap-width,y],[x-width/2,y-gap-5],[x-width/2,y+gap+5],[x-width+4,y-gap-4],[x+6,y+gap+4]]
      for(let [tx,ty] of candidates){
        if(active){tx=clamp(tx,2,w-width-2)}
        if(tx<2||tx+width>w-2||ty<size||ty>h-size)continue
        const b={l:tx-3,r:tx+width+3,t:ty-size*.75,b:ty+size*.75}
        if(boxes.some(f=>b.l<f.r+4&&b.r>f.l-4&&b.t<f.b+4&&b.b>f.t-4))continue
        if(!active && [...pts.values()].some(p=>p.x>b.l&&p.x<b.r&&p.y>b.t&&p.y<b.b&&(anchors[p.n.id]||p.n.id===selected)))continue
        if(active&&x>b.l&&x<b.r&&y>b.t&&y<b.b)continue
        boxes.push(b)
        titles.push(`<text data-star="${id}" x="${tx+3}" y="${ty+size*.34}" fill="${active?'#ffdcad':'#e4e6e4'}" font-size="${size}" class="ax-mark">${esc(label)}</text>`)
        break
      }
    }
    stage.innerHTML=axis(axisCols,w)+`<svg class="ax-plot" role="group" aria-label="${t('按年份排列的图谱','Atlas by year')}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
       <defs><radialGradient id="ax-glow"><stop offset="0" stop-color="#fff5d9"/><stop offset=".38" stop-color="#e7e4dc" stop-opacity=".24"/><stop offset="1" stop-color="#989fa4" stop-opacity="0"/></radialGradient></defs>
       <g aria-hidden="true">${fence.join('')}${web.join('')}</g>
       ${stars.join('')}${titles.join('')}</svg><div id="ax-tip" hidden></div>`
    const top=el('.ax-star[aria-pressed="true"]')
    if(top)top.parentElement.append(top)
  }
const magnify='<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45"><circle cx="8.2" cy="8.2" r="5.9"/><path d="M13 13l5 5"/></svg>'
  const ranks=[['3',t('主线','Key works')],['2',t('支线','Studies')],['1',t('档案','Records')],['no-photo',t('无配图','No image')],['indirect',t('关联图','Reference image')],['direct',t('独立配图','Own image')]]
  const calendar=[...years,'unknown']
  const filtered=()=>!!(state.q||state.line||state.year||state.kind||state.grade)
  const searchHeader=()=>`<div class="ax-top">
    <div class="ax-name"><h1>Personal Atlas</h1><span>${t('个人图谱','Ewan Qian')}</span></div>
    <div class="ax-nav" role="navigation" aria-label="${t('浏览方式','View')}">
      ${modes.map(([id,cn,eng])=>button('mode',id,t(cn,eng),state.mode===id)).join('')}
      <button data-action="search" aria-label="${t('搜索词条','Search entries')}">${magnify}</button>
    </div></div>`
  function selectors(){
    return `<div class="ax-trails">${data.lines.map(l=>button('line',l.id,`<span style="--route:${l.color}">${lineNo(l.id)}</span> ${esc(lineTitle(l))}`,state.line===l.id)).join('')}</div>`
  }
  function chronology(){
    const yearsHere=calendar.map(k=>[k,data.items.filter(n=>yearOf(n)===k&&matches(n,true)).length])
    const max=Math.max(1,...yearsHere.map(c=>c[1]))
    return `<div class="ax-calendar" aria-label="${t('逐年词条数','Entries by year')}">${yearsHere.map(([k,count])=>button('year',k,`<strong>${showYear(k)}</strong><i style="--n:${count/max}"></i><small>${count}</small>`,k===state.year,count||state.year===k?'':'disabled')).join('')}</div>`
  }
  const row=(n,i,route=false)=>{
    const current=n.id===state.id
    const key=route?pad(i+1):state.mode==='time'&&dateKey(n)?date(n).slice(5)+(n.date.length===7?t(' 月',''):''):showYear(yearOf(n))
    const [title,subtitle]=splitTitle(n)
    return `<button data-node="${n.id}" class="ax-row" aria-pressed="${current}">
      <span class="ax-row-date">${esc(key)}</span>
      <b>${esc(title)}${subtitle?`<small>${esc(subtitle)}</small>`:''}</b>
      <span class="ax-row-type">${esc(type(n))}</span>
      <span class="ax-row-line">${esc(route?showYear(yearOf(n)):lineText(n.line))}</span>
      <span class="ax-go" aria-hidden="true">${current?'●':'↗'}</span></button>`
  }
  function tool(key,label,options){
    return `<select aria-label="${label}" data-pick="${key}" class="${state[key]?'ax-on':''}"><option value="">${label}</option>${options.map(([v,title])=>`<option value="${v}" ${state[key]===v?'selected':''}>${esc(title)}</option>`).join('')}</select>`
  }
  function listView(){
    const time=state.mode==='time'
    const map=state.mode==='map'
    const route=state.mode==='routes'&&state.line?lines.get(state.line):null
    const controls=`<div class="ax-tools">
      <label class="ax-input">${magnify}<input type="search" value="${esc(state.q)}" maxlength="120" aria-label="${t('搜索词条','Search entries')}" placeholder="${t('检索词条','Search entries')}"></label>
      ${tool('kind',t('全部类型','All types'),Object.keys(kindNames).map(id=>[id,kind(id)]))}
      ${tool('year',t('年份','Year'),[...calendar].reverse().map(k=>[k,showYear(k)]))}
      ${tool('grade',t('层级与配图','Level / image'),ranks)}
      ${!map&&!route?tool('line',t('研究线','Line'),data.lines.map(l=>[l.id,lineTitle(l)])):''}
      ${filtered()?`<button data-action="reset">${t('重置','Clear')}</button>`:''}
    </div>`
    const size=result.length
    const start=pageSize*state.page
    const head=route?t('沿线阅读','Itinerary'):time?t('编年记录','Chronology'):t('词条索引','Index')
    const pages=Math.ceil(size/pageSize)
    const part=result.slice(start,start+pageSize)
    let entries=''
    for(const [i,n] of part.entries()){
      if(time&&(!i||yearOf(n)!==yearOf(part[i-1])))entries+=`<h3 class="ax-time-heading">${showYear(yearOf(n))}</h3>`
      entries+=row(n,route?route.path.indexOf(n.id):i,!!route)
    }
    return `<div class="ax-index-head"><h2>${head}</h2><span aria-live="polite">${size}</span>${state.mode==='list'?`<small>${t('按标题排列','By title')}</small>`:''}</div>
      ${controls}
      <div class="ax-rows">${entries||`<p class="ax-empty">${t('未找到匹配的词条。','No matches.')} <button data-action="reset">${t('查看全部','Show all')}</button></p>`}</div>
      ${pages>1?`<div class="ax-pages"><button data-page="-1" ${!state.page?'disabled':''}>←　${t('上一页','Previous')}</button>
      <span>${start+1} – ${Math.min(size,start+pageSize)}　/　${size}</span><button data-page="1" ${state.page>=pages-1?'disabled':''}>${t('下一页','Next')}　→</button></div>`:''}`
  }
  function surface(){
    const route=state.mode==='routes'
    const line=lines.get(state.line)
    const period=`${years[0]} – ${last}`
    if(state.mode==='list')return ''
    if(state.mode==='time')return `<div class="ax-time"><div class="ax-cap"><h2>${t('时间线','Timeline')}</h2><span>${period}</span><small>${t('每年收录词条数','Entries by year')}</small></div>${chronology()}</div>`
    const title=route?t('研究线','Research lines'):t('创作年表','Chronology')
    const questions={pulse:'How does the timing of sound leave a trace as the body moves?',field:'How do capture and viewing positions change the work, from a stone bridge to a greenhouse?',light:'What happens beyond the screen as light passes through scrim, haze and people?',memory:'How do terrain, plants and previous inputs continue to grow within a system?',tool:'Which parameters, times and spatial relationships would we need to retain to reproduce a performance?'}
    const explanation=route&&!line?t('选择一条研究线，按顺序阅读。','Choose a research line to follow.'):line?esc(t(line.question,questions[line.id]||line.question)):''
    return `<div class="ax-cap"><h2>${title}</h2><span>${period}</span>
      <div class="ax-zoom">
        <button data-zoom="-1" aria-label="${t('缩小','Zoom out')}">−</button>
        <button data-zoom="0" aria-label="${t('复位','Reset zoom')}">1×</button>
        <button data-zoom="1" aria-label="${t('放大','Zoom in')}">＋</button>
      </div></div>
      <div id="ax-sky"></div>${route?selectors():'<p class="ax-hint"></p>'}
      ${explanation?`<p class="ax-question">${explanation}</p>`:''}`
  }
  function collect(){
    const route=state.mode==='routes'
    const itinerary=state.line?lines.get(state.line).path:unique(data.lines.flatMap(l=>l.path))
    const nodes=route?itinerary.map(byId):data.items
    result=nodes.filter(n=>matches(n))
    if(!route||!state.line)result.sort(state.mode==='list'?(a,b)=>name(a).localeCompare(name(b),en?'en':'zh',{ignorePunctuation:true}):chronological)
    if(!result.some(n=>n.id===state.id))state.id=result[0]?.id||''
    state.page=Math.min(Math.max(0,Math.ceil(result.length/pageSize)-1),state.page)
  }
  function view(){
    const n=byId(state.id)
    root.className=`ax ax-${state.mode}${panelOpen&&n?' ax-reading':''}`
    root.innerHTML=searchHeader()+`<div class="ax-content">
      <section id="ax-surface">${surface()}</section>
      <section id="ax-detail" aria-live="polite"></section>
      <section id="ax-index">${listView()}</section>
      </div>`
    detail(n)
    plot()
    options.onChange?.(state.id)
  }
  function plot(){
    if(!el('#ax-sky'))return
    if(state.mode==='map')tracks()
    else {maxZoom=4;researchGraph()}
    const labels=root.querySelectorAll('[data-zoom]')
    labels[0].disabled=skyZoom<=1
    labels[1].textContent=skyZoom+'×'
    labels[1].title=t('复位','Reset zoom')
    labels[1].setAttribute('aria-label',skyZoom+'× · '+labels[1].title)
    labels[2].disabled=skyZoom>=maxZoom
    el('#ax-sky').classList.toggle('can-pan',skyZoom>1)
  }
  function place(selector,force=false){
    const dest=el(selector)
    if(dest&&(force||dest.getBoundingClientRect().top<0||dest.getBoundingClientRect().top>innerHeight-100))
      dest.scrollIntoView({block:'start',behavior:'instant'})
  }
  function draw(save=false,replace=false){
    collect()
    view()
    if(save)remember(replace)
  }
  function clear(){
    Object.assign(state,{q:'',year:'',kind:'',line:'',grade:'',page:0})
    skyZoom=1;offset={x:0,y:0}
  }
  function select(id,open=true){
    if(!items.has(id))return
    const pos=result.findIndex(n=>n.id===id)
    if(pos<0){
      clear()
      if(state.mode==='routes'&&!data.lines.some(l=>l.path.includes(id)))state.mode='map'
    }
    state.id=id
    panelOpen=open
    collect()
    state.page=Math.max(0,Math.floor(result.findIndex(n=>n.id===id)/pageSize))
    draw(true)
    revealTrack()
    if(open){
      if(small())place('#ax-detail',true)
      else if(options.offline)place('.ax-file',true)
      else place('.ax-file')
    }
  }
  function change(key,value){
    const old=state[key]
    if(key==='mode'&&value===old)return
    if(key==='mode'&&(value==='routes'||state.mode==='routes')){
      const prior=state.line
      clear();state.line=prior
    }
    Object.assign(state,{[key]:value,page:0})
    if(key==='mode'&&value==='list'&&!filtered())state.id=''
    panelOpen=false
    skyZoom=1
    if(key==='line'&&value){
      const ids=lines.get(value).path
      if(state.mode==='routes'||!ids.includes(state.id))state.id=ids.find(id=>matches(byId(id)))||state.id
    }
    draw(true)
  }
  function zoom(delta,pivot){
    const svg=el('.ax-plot')
    if(!svg)return
    if(state.mode==='map'){
      const next=delta?Math.max(1,Math.min(maxZoom,skyZoom*(delta>0?2:.5))):1
      const current=el('.ax-star[aria-pressed="true"]')?.getBoundingClientRect()
      const x=current&&current.left+current.width/2-svg.getBoundingClientRect().left
      const visible=x>=0&&x<=svg.clientWidth
      const anchor=pivot?.x??(visible?x:svg.clientWidth/2)
      offset.x=next===1?0:(svg.scrollLeft+anchor)*next/skyZoom-anchor
      skyZoom=next
      plot()
      if(!pivot&&visible)revealTrack()
      return
    }
    const factor=delta?Math.min(4,Math.max(1,skyZoom+delta)):1
    for(const key of ['x','y']){
      const v=pivot?.[key]??(key==='x'?svg.clientWidth:svg.clientHeight)/2
      offset[key]=(offset[key]+v)*factor/skyZoom-v
    }
    skyZoom=factor
    plot()
  }
  function photo(){
    const img=el('.ax-lead img')
    if(!img?.naturalWidth)return
    const box=document.createElement('dialog')
    box.className='ax-viewer'
    box.innerHTML=`<button autofocus aria-label="${t('关闭','Close')}">×</button>`
    box.append(img.cloneNode())
    box.onclick=()=>box.close()
    box.onclose=()=>box.remove()
    root.append(box);box.showModal()
  }
  async function copy(button){
    try {
      await navigator.clipboard.writeText(url().href)
      button.textContent=t('已复制','Copied')
    }catch{
      const field=document.createElement('input')
      field.value=url().href;field.readOnly=true
      field.setAttribute('aria-label',t('词条链接','Permalink'))
      button.replaceWith(field);field.select()
    }
  }
  let previous='',pan=null,ignoreClick=0
  root.addEventListener('click',e=>{
    if(performance.now()<ignoreClick&&e.target.closest('.ax-plot'))return
    const control=e.target.closest('[data-star],button')
    if(!control||control.closest('.ax-edit'))return
    const d=control.dataset,action=d.action
    if(d.star||d.node){
      if(control.classList.contains('ax-row'))previous=d.node
      if(d.expand)skyZoom=Number(d.expand)
      if(d.star&&!result.some(n=>n.id===d.star))skyZoom=1
      select(d.star||d.node,!!d.node||state.mode==="routes")
      if(d.star&&e.detail===0)el('.ax-star[aria-pressed="true"]')?.focus({preventScroll:true})
    }else if(d.step){
      const stops=lines.get(state.line).path
      const next=stops[stops.indexOf(state.id)+Number(d.step)]
      if(!result.some(n=>n.id===next)){
        const line=state.line
        clear();state.line=line
        collect()
      }
      select(next)
    }else if(d.page){
      state.page+=Number(d.page);draw(true);place('#ax-index',true)
    }else if(d.mode){
      change('mode',d.mode)
    }else if(d.follow){
      const id=state.id
      clear();panelOpen=false
      state.line=d.follow
      state.mode='routes'
      state.id=lines.get(d.follow).path.includes(id)?id:lines.get(d.follow).path[0]
      draw(true);place('#ax-surface',true)
    }else if(d.line){
      change('line',d.line===state.line?'':d.line)
      place('#ax-surface',true)
    }else if(d.year){
      change('year',state.year===d.year?'':d.year)
    }else if(d.zoom){
      zoom(Number(d.zoom))
    }else if(action==='photo')photo()
    else if(action==='copy')copy(control)
    else if(action==='search'){
      if(state.mode!=='list')change('mode','list')
      panelOpen=false
      root.classList.remove('ax-reading')
      const field=el('.ax-input input')
      field.focus({preventScroll:true});field.select();place('#ax-index')
    }else if(action==='back'){
      panelOpen=false
      root.classList.remove('ax-reading')
      const anchor=el(`.ax-row[data-node="${previous}"]`)
      if(anchor)anchor.focus({preventScroll:true})
      place(anchor?`.ax-row[data-node="${previous}"]`:state.mode==='map'?'#ax-surface':'#ax-index',true)
    }else if(action==='reset'){
      clear();panelOpen=false;draw(true)
    }
  })
  root.addEventListener('change',e=>{
    const key=e.target.dataset.pick
    if(key)change(key,e.target.value)
  })
  root.addEventListener('compositionend',e=>{if(e.target.matches('.ax-input input'))e.target.dispatchEvent(new Event('input',{bubbles:true}))})
  root.addEventListener('input',e=>{
    if(!e.target.matches('.ax-input input')||e.isComposing)return
    const start=e.target.selectionStart
    state.q=e.target.value
    skyZoom=1
    panelOpen=false;state.page=0
    collect()
    // Retain the active field and its selection while replacing the list.
    const field=el('.ax-input')
    const wrap=document.createElement('section')
    wrap.innerHTML=listView()
    const index=el('#ax-index'),controls=el('.ax-tools')
    for(const old of [...index.children])if(old!==controls)old.remove()
    for(const old of [...controls.children])if(old!==field)old.remove()
    controls.append(...[...wrap.querySelector('.ax-tools').children].slice(1))
    index.prepend(wrap.querySelector('.ax-index-head'))
    index.append(wrap.querySelector('.ax-rows'))
    if(wrap.querySelector('.ax-pages'))index.append(wrap.querySelector('.ax-pages'))
    field.lastElementChild.setSelectionRange(start,start)
    el('#ax-surface').innerHTML=surface()
    root.classList.remove('ax-reading')
    detail(byId(state.id));plot()
    remember(true);options.onChange?.(state.id)
  })
  root.addEventListener('keydown',e=>{
    if(e.target.closest('#ax-sky,.ax-zoom')&&['+','=','-','0'].includes(e.key)){
      e.preventDefault()
      zoom(e.key==='0'?0:e.key==='-'?-1:1)
      if(!e.target.isConnected)el('.ax-star[tabindex="0"]')?.focus({preventScroll:true})
      return
    }
    const star=e.target.closest('.ax-star')
    if(!star)return
    if(star.tagName!=='BUTTON'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(star.dataset.star);return}
    const vector={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(!vector)return
    e.preventDefault()
    const from=star.getBoundingClientRect(),[dx,dy]=vector
    let nearest,score=Infinity
    for(const target of root.querySelectorAll('.ax-star')){
      const to=target.getBoundingClientRect()
      const x=to.left+to.width/2-from.left-from.width/2,y=to.top+to.height/2-from.top-from.height/2
      if(x*dx+y*dy<=0)continue
      const d=Math.hypot(x,y)+2*Math.abs(x*dy-y*dx)
      if(d<score){score=d;nearest=target}
    }
    if(nearest){
      select(nearest.dataset.star,false)
      el('.ax-star[aria-pressed="true"]')?.focus({preventScroll:true})
    }
  })
  root.addEventListener('wheel',e=>{
    if(!(e.ctrlKey||e.metaKey)||!e.target.closest('.ax-plot'))return
    const bounds=el('.ax-plot').getBoundingClientRect()
    e.preventDefault()
    zoom(-Math.sign(e.deltaY),{x:e.clientX-bounds.left,y:e.clientY-bounds.top})
  },{passive:false})
  let pinch=null
  const distance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY)
  root.addEventListener('touchstart',e=>{
    if(e.touches.length!==2||!e.target.closest('.ax-plot'))return
    const rect=el('.ax-plot').getBoundingClientRect()
    const [a,b]=e.touches
    pan=null
    pinch={length:distance(e.touches),pivot:{x:(a.clientX+b.clientX)/2-rect.left,y:(a.clientY+b.clientY)/2-rect.top}}
  },{passive:true})
  root.addEventListener('touchmove',e=>{
    if(!pinch||e.touches.length!==2||!el('.ax-plot'))return
    if(e.cancelable)e.preventDefault()
    const length=distance(e.touches)
    if(Math.abs(length-pinch.length)<36)return
    zoom(Math.sign(length-pinch.length),pinch.pivot)
    pinch.length=length
  },{passive:false})
  const finish=()=>{pinch=null}
  root.addEventListener('touchend',finish)
  root.addEventListener('touchcancel',finish)
  root.addEventListener('pointerdown',e=>{
    if(skyZoom===1||!e.target.closest('.ax-plot')||e.button!==0||state.mode==='map'&&e.pointerType==='touch')return
    pan={x:e.clientX,y:e.clientY,offset:{...offset},id:e.pointerId,drag:false}
  })
  root.addEventListener('pointermove',e=>{
    if(pan&&pan.id===e.pointerId&&!pinch){
      const x=pan.x-e.clientX,y=pan.y-e.clientY
      if(!pan.drag&&Math.hypot(x,y)<4)return
      if(!pan.drag)root.setPointerCapture(e.pointerId)
      pan.drag=true
      if(state.mode==='map'){el('.ax-plot').scrollLeft=pan.offset.x+x;return}
      offset={x:pan.offset.x+x,y:pan.offset.y+y}
      plot();return
    }
    const tip=el('#ax-tip')
    if(!tip)return
    const key=e.target.closest('[data-star]')?.dataset.star
    if(!key||e.pointerType==='touch'){tip.hidden=true;return}
    const n=byId(key),rect=el('#ax-sky').getBoundingClientRect()
    const group=e.target.closest('[data-expand]')
    tip.textContent=group?group.getAttribute('aria-label'):`${name(n)}　${date(n)} / ${type(n)}`
    tip.hidden=false;tip.style.left=Math.max(0,Math.min(rect.width-tip.offsetWidth,e.clientX-rect.left+10))+'px'
    tip.style.top=Math.max(5,e.clientY-rect.top-tip.offsetHeight-15)+'px'
  })
  const release=()=>{if(pan?.drag)ignoreClick=performance.now()+220;pan=null}
  window.addEventListener('pointerup',release)
  window.addEventListener('pointercancel',release)
  root.addEventListener('pointerleave',()=>{const tip=el('#ax-tip');if(tip)tip.hidden=true})
  if(!options.offline)window.addEventListener('popstate',()=>{panelOpen=false;skyZoom=1;restore();draw()})
  let lastWidth
  new ResizeObserver(()=>{
    if(lastWidth!==root.clientWidth){lastWidth=root.clientWidth;plot();revealTrack()}
  }).observe(root)
  restore()
  if(!options.offline&&state.mode==='list'&&!new URLSearchParams(location.search).has('node'))state.id=''
  draw()
  return {select,draw,state,refresh:()=>draw()}
}
