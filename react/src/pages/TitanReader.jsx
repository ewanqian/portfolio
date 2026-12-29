import TitanTracks from '../components/sections/TitanTracks'
import data from '../../../assets/data/titan-tracks.json'

function Pair({zh,en}) {
  return <><span lang="zh-CN">{zh}</span><span lang="en">{en}</span></>
}

export default function TitanReader({base='', standalone=false}) {
  const works=base+'/works/'
  const photo=name=>base+'/assets/home/featured-kashiwa-bolive-shenzhen'+name+'.webp'
  const gallery=<TitanTracks base={base} standalone={standalone}/>
  return <main className="tt-reader">
    <div className="tt-kicker"><span>KASHIWA Daisuke　/　TITAN</span><span>{data.date}　 <Pair zh={data.venue} en={data.venueEn}/></span></div>
    {standalone ? gallery : <>
      <div className="tt-lead">
        <div>
          <h1><Pair zh="机械光合：TITAN 的全息声林" en="Mechanical Photosynthesis: TITAN’s Holographic Sound Forest"/></h1>
          <p><Pair zh="柏大辅与村田有希在深圳 BO LIVE 演出。钱誉文为十首曲目分别设计影像，将线条投向钢琴前的折角纱幕，与乐手身后透明 LED 冰屏上的粒子叠映。" en="For KASHIWA Daisuke and Yuki Murata’s performance at BO LIVE in Shenzhen, Ewan Qian designed visuals for ten pieces. Lines projected onto angled scrims in front of the piano overlapped with particles on a transparent LED screen behind the musicians."/></p>
          <div className="tt-links"><a href={works+'titan.html#historical-video-archive'}>演出影像 / Performance Archive ↓</a><a href={works+'titan.html#production-records'}>测试 / Tests ↓</a><a href={works+'titan.html#credits'}>署名 / Credits ↓</a></div>
        </div>
        <a href={base+'/assets/raw-picks/titan-bolive-clean-16x9.webp'}><img src={photo('-2')} alt="TITAN · BO LIVE Shenzhen"/></a>
      </div>
      {gallery}
      <section><h2>现场 / BO LIVE</h2>
        <div className="tt-live">{['','-3'].map(s=><a href={photo(s)} key={s}><img loading="lazy" src={photo(s)} alt={'TITAN · Shenzhen '+(s?'III':'II')}/></a>)}</div>
        <p><Pair zh="全息纱幕与裸眼 3D 画面叠出前后景。Lead 中的金属结构缓慢旋转，Whitenight 用粒子铺开白色空间，Amb 的运动逐渐放缓，Titan 以光线搭出纵深。" en="Scrim layers and stereoscopic illusions create depth. The rotating metal forms in Lead give way to the particle field of Whitenight, the drifting motion of Amb and the luminous architecture of Titan."/></p>
        <p><Pair zh="雾气显出前后两层影像之间的光路。钱誉文分析了两个半小时的音乐素材，在预渲染的段落之间穿插由声音实时驱动的画面。" en="Haze revealed the beams between the two image planes. Qian analysed two and a half hours of music, interweaving pre-rendered sequences with imagery driven by sound in real time."/></p>
        <div className="tt-links"><a href={base+'/#/writing/works-and-notes-01'}>在声音中建造空间 / Works &amp; Notes 01 ↗</a></div>
      </section>
      <section className="tt-post" id="credits"><h2>署名 / Credits</h2>
        <dl>{data.credits.zh.map(([role,name],i)=><div key={role}><dt><Pair zh={role} en={data.credits.en[i][0]}/></dt><dd><Pair zh={name} en={data.credits.en[i][1]}/></dd></div>)}</dl>
        <div className="tt-index">
          <a href="https://kashiwadaisuke.com/2025/09/29/mechanical-photosynthesis-titans-holographic-sound-forest-kashiwa-daisuke-x-yuki-murata-x-ewan-qian-audiovisual-performance-special/">KASHIWA Daisuke · 演出公告 ↗</a>
          <a href="https://mp.weixin.qq.com/s/yNjtixkMIF5zXrl03DyU1g">演出回顾 / Recap ↗</a>
          <a href="https://mp.weixin.qq.com/s/Y5K6bm4jVqjb5uQn0KDJ9A">演出文章 / Article ↗</a>
          <a href="https://github.com/ewanqian/portfolio/blob/main/visual-arts/kashiwa-daisuke/Shenzhen-BO-LIVE-2025-TITAN/README.md">制作笔记 / Production notes ↗</a>
          <a href={works+'projects/kashiwa-titan-2025.html'}>项目档案 / Project</a>
          <a href={works+'records/live-031-2025.html'}>演出记录 / Performance</a>
          <a href={works+'atlas/performance-titan-bolive-2025.html'}>个人图谱 / Atlas</a>
          <a href="https://www.manamana.net/peopleCenter/432894/home#!zh">MANA ↗</a>
          <a href={works+'projects/kashiwa-band-visual-2025.html'}>舟山 / CAN Festival</a>
          <a href="https://www.manamana.net/video/detail?id=2831960#!zh">Ice · CAN Festival ↗</a>
        </div>
      </section></>}
  </main>
}
