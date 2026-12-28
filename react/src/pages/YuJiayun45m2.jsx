import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const openingSequence = [
  {
    title: '01 / Star field and grid',
    titleZh: '01 / 星空与网格',
    description: 'White lines divide a star field into measured sections. Small figures appear among the grid lines.',
    descriptionZh: '白色测量线把星空分成几格，人形符号出现在网格之间。',
    images: [
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-08s-star-field.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-18s-line-grid.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-28s-figure-grid.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-34s-white-scan.webp'
    ]
  },
  {
    title: '02 / MRI sequence',
    titleZh: '02 / MRI 扫描',
    description: 'At 00:34, white scan lines trace a figure. At 00:40, amber MRI contours spread across the screen. At 00:45, the film cuts to architecture.',
    descriptionZh: '第 34 秒，白色扫描线勾出人形。第 40 秒，琥珀色的 MRI 轮廓铺满长屏。第 45 秒，画面切至建筑。',
    images: [
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-38s-preflash-amber.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-42s-heat-depth.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-44s-orange-cut.webp'
    ]
  },
  {
    title: '03 / Flashes of orange',
    titleZh: '03 / 橙色快闪段落',
    description: 'Vertical bands of orange light sweep across fragments of buildings. The edges blur as the reds deepen, then a flash fills the screen.',
    descriptionZh: '橙色光带纵向扫过建筑的局部。轮廓逐渐模糊，红色加深，强光一闪而过。',
    images: [
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-45s-orange-vertical.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-47s-red-density.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-49s-hard-flash.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-52s-architecture.webp'
    ]
  },
  {
    title: '04 / Particle title',
    titleZh: '04 / 粒子片名',
    description: 'The screen goes dark. Fine lines fall and particles gather to spell out “45 m²”.',
    descriptionZh: '画面暗下来，细线在黑底上落下，粒子聚成「45㎡」片名。',
    images: [
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-56s-black-return.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-62s-linear-return.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-70s-title-build.webp',
      '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-82s-title-resolve.webp'
    ]
  }
]

const songSurfaces = [
  {
    title: '防沉迷系统 / Fang Chenmi Xitong',
    note: 'Green text runs across the main screen. Rows of little figures form a circle on the LED floor.',
    noteZh: '绿色文字横贯主屏，地屏上的人形围成一圈。',
    preview: 'Blender preview · Final PGM and LED floor renders',
    previewZh: 'Blender 预览 · 主屏与地屏成片',
    surfaces: [
      { label: 'Main screen (PGM)', labelZh: '主屏（PGM）', src: '/portfolio/assets/yujiayun-45ping/final-song-layers/anti-addiction-pgm/anti-addiction-pgm-02-70s.webp', ratio: 'wide' },
      { label: 'Floor LED', labelZh: '地屏', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/anti-addiction-floor/anti-addiction-floor-04-115s.webp', ratio: 'square' }
    ]
  },
  {
    title: '触碰不到的你 / Chupeng Budao De Ni',
    note: 'A lone dancer moves against black, just above a thin line of light.',
    noteZh: '黑色背景中，一名舞者在一道水平光线上方独舞。',
    preview: 'Blender preview · Final PGM output',
    previewZh: 'Blender 预览 · 主屏成片',
    surfaces: [
      { label: 'Main screen (PGM)', labelZh: '主屏（PGM）', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/touch/touch-05-230s.webp', ratio: 'wide' }
    ]
  },
  {
    title: '尘埃 / Chen Ai',
    note: 'Fine particles streak across the main screen and gather in a cloud on the stage surface.',
    noteZh: '细密的粒子在主屏上划出光迹，在舞台表面聚成一团尘雾。',
    preview: 'Blender preview · Final PGM, floor and overhead renders',
    previewZh: 'Blender 预览 · 主屏、地面与顶面成片',
    surfaces: [
      { label: 'Main screen (PGM)', labelZh: '主屏（PGM）', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/chenai-pgm/chenai-pgm-05-150s.webp', ratio: 'wide' },
      { label: 'Floor / top surface', labelZh: '地面 / 顶面', src: '/portfolio/assets/yujiayun-45ping/final-song-layers/chenai-floor/chenai-floor-02-95s.webp', ratio: 'square' }
    ]
  },
  {
    title: '卸妆 / Xiezhuang',
    note: 'Rows of brightly coloured squares repeat across the LED floor.',
    noteZh: '高饱和度的彩色方格在地屏上逐行重复。',
    preview: 'Blender preview · Final LED floor render',
    previewZh: 'Blender 预览 · 地屏成片',
    surfaces: [
      { label: 'Floor LED', labelZh: '地屏', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/xiezhuang-floor/xiezhuang-floor-04-120s.webp', ratio: 'square' }
    ]
  },
  {
    title: '千禧 / Qianxi',
    note: 'A disc spins at the centre of the main screen above a checkerboard pattern on the floor.',
    noteZh: '圆盘在主屏中央旋转，下方是地屏上的棋盘格。',
    preview: 'Blender preview · Final PGM and LED floor renders',
    previewZh: 'Blender 预览 · 主屏与地屏成片',
    surfaces: [
      { label: 'PGM / rotating disc', labelZh: 'PGM / 旋转圆盘', src: '/portfolio/assets/yujiayun-45ping/final-song-layers/qianxi-pgm/qianxi-pgm-02-110s.webp', ratio: 'wide' },
      { label: 'Floor LED', labelZh: '地屏', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/qianxi-floor/qianxi-floor-03-125s.webp', ratio: 'square' }
    ]
  },
  {
    title: '夏夜入梦前 / Xia Ye Ru Meng Qian',
    note: 'Leaves frame the main screen. The same green foliage forms concentric rings on the floor.',
    noteZh: '主屏四周垂下绿叶，地屏上的枝叶围成一圈圈同心圆。',
    preview: 'Blender preview · Final PGM and LED floor renders',
    previewZh: 'Blender 预览 · 主屏与地屏成片',
    surfaces: [
      { label: 'Main screen (PGM)', labelZh: '主屏（PGM）', src: '/portfolio/assets/yujiayun-45ping/final-song-layers/summer-night-pgm/summer-night-pgm-02-95s.webp', ratio: 'wide' },
      { label: 'Floor LED', labelZh: '地屏', src: '/portfolio/assets/yujiayun-45ping/final-song-wide/summer-night-floor/summer-night-floor-03-110s.webp', ratio: 'square' }
    ]
  }
]

const facts = [
  ['Project', 'Yu Jiayun · 45 m² Concert Visual Production'],
  ['Ningbo', '1 November 2025 · Ningbo Olympic Sports Center Gymnasium'],
  ['Shanghai', '4 April 2026 · Tour finale, opening filmed by an audience member'],
  ['Scope', 'Artist introductions, opening film, selected songs, LED floor visuals and support for multi-screen PGM delivery'],
  ['Role', 'Visual production and technical delivery support'],
  ['Stills', 'Final renders and playback files']
]

const credits = [
  ['Director', 'KANES'],
  ['Visual Director', 'Chen Zhe'],
  ['Visual Production / Delivery Engineering', 'Ewan Qian / 钱誉文']
]

const externalRecordings = [
  {
    title: 'Shanghai · Opening film',
    titleZh: '上海收官场 · 开场影片',
    note: 'Audience footage of the full opening on 4 April 2026. Bilibili may list this segment under a song title.',
    noteZh: '观众拍摄于 2026 年 4 月 4 日，收录完整开场。哔哩哔哩的分段标题可能采用曲名。',
    href: 'https://www.bilibili.com/video/BV1pZyRBMEML/',
    embed: 'https://player.bilibili.com/player.html?bvid=BV1pZyRBMEML&page=1&high_quality=1&autoplay=0'
  },
  {
    title: 'Shanghai · By song',
    titleZh: '上海场 · 分曲录像',
    note: 'The recording is split by song, from the opening film to the later numbers.',
    noteZh: '从开场影片到后续曲目，上海场录像可分段观看。',
    href: 'https://www.bilibili.com/video/BV1JoDGB8EZQ/'
  },
  {
    title: 'Ningbo · Full concert',
    titleZh: '宁波站 · 全场录像',
    note: 'An audience recording of the full concert at Ningbo Olympic Sports Center Gymnasium on 1 November 2025.',
    noteZh: '观众于 2025 年 11 月 1 日在宁波奥体中心体育馆拍摄的全场录像。',
    href: 'https://www.bilibili.com/video/BV1AVLc6EEtK/'
  }
]

const deliveryNotes = [
  {
    title: 'Artist introduction and opening film',
    titleZh: '艺人介绍与开场影片',
    body: 'The opening package included a one-minute artist introduction and the main film. In the film, white figures give way to an amber MRI sequence before particles gather into the concert title.',
    bodyZh: '开场包括一分钟的艺人介绍和主开场影片。影片从白色人形转入琥珀黄色的 MRI 扫描，最后由粒子聚成「45㎡」片名。'
  },
  {
    title: 'Main screen and LED floor',
    titleZh: '主屏与地屏',
    body: 'For 千禧 (Qianxi), a disc turns on the main screen above a checkerboard LED floor. For 尘埃 (Chen Ai), particles move across both surfaces.',
    bodyZh: '《千禧》用主屏上旋转的圆盘呼应地屏的棋盘格。《尘埃》让细小的粒子同时掠过主屏和地面。'
  },
  {
    title: 'Production team',
    titleZh: '制作团队',
    body: 'KANES directed the concert, with visual direction by Chen Zhe. Ewan Qian helped prepare and deliver the multi-screen PGM outputs.',
    bodyZh: 'KANES 担任导演，陈哲担任视觉导演。钱誉文参与了多屏 PGM 输出与工程交付。'
  }
]

function ImageStrip({ images, title, tone = 'wide' }) {
  return (
    <div className={`project-image-strip ${tone}`}>
      {images.map((src) => (
        <img key={src} src={src} alt={`${title} · ${src.match(/intro-(\d+)s/)?.[1]} s`} loading="lazy" />
      ))}
    </div>
  )
}

function SequenceBlock({ item, isZh }) {
  return (
    <article className="project-sequence-block">
      <div className="project-sequence-copy">
        <h3>{isZh ? item.titleZh || item.title : item.title}</h3>
        <p>{isZh ? item.descriptionZh || item.description : item.description}</p>
      </div>
      <ImageStrip title={isZh ? item.titleZh : item.title} images={item.images} tone={item.tone} />
    </article>
  )
}

function SongSurfaceBlock({ item, isZh }) {
  return (
    <article className="project-song-block">
      <div className="project-sequence-copy">
        <h3>{item.title}</h3>
        <p>{isZh ? item.noteZh || item.note : item.note}</p>
        <p className="project-preview-note">{isZh ? item.previewZh || item.preview : item.preview}</p>
      </div>
      <div className="project-surface-grid">
        {item.surfaces.map((surface) => (
          <figure key={surface.label} className={`project-surface-card ${surface.ratio}`}>
            <img src={surface.src} alt={`${item.title} · ${isZh ? surface.labelZh : surface.label}`} loading="lazy" />
            <figcaption>{isZh ? surface.labelZh || surface.label : surface.label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}

function FactTable({ rows }) {
  return (
    <dl className="project-fact-table">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function RecordingEmbed({ item, isZh }) {
  return (
    <article className="project-recording-card">
      {item.embed && (
        <div className="project-video-frame">
          <iframe
            src={item.embed}
            title={isZh ? item.titleZh : item.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      <div className="project-recording-copy">
        <h3>{isZh ? item.titleZh || item.title : item.title}</h3>
        <p>{isZh ? item.noteZh || item.note : item.note}</p>
        <a href={item.href} target="_blank" rel="noreferrer">{isZh ? '在哔哩哔哩观看' : 'Open on Bilibili'}</a>
      </div>
    </article>
  )
}

function DeliveryNotes({ isZh }) {
  return (
    <div className="project-note-list">
      {deliveryNotes.map((item) => (
        <article key={item.title}>
          <h3>{isZh ? item.titleZh : item.title}</h3>
          <p>{isZh ? item.bodyZh : item.body}</p>
        </article>
      ))}
    </div>
  )
}

function YuJiayun45m2() {
  const { language } = useLanguage()
  const isZh = language === 'zh'
  const localizedFacts = isZh
    ? [
      ['项目', '余佳运「45㎡」演唱会视觉制作'],
      ['宁波站', '2025 年 11 月 1 日 · 宁波奥体中心体育馆'],
      ['上海收官场', '2026 年 4 月 4 日 · 观众拍摄的开场录像'],
      ['范围', '艺人介绍、开场影片、部分曲目与地屏影像、多屏 PGM 交付支持'],
      ['角色', '视觉制作与工程交付支持'],
      ['画面来源', '最终渲染与播放文件']
    ]
    : facts
  const localizedCredits = isZh
    ? [
      ['导演', 'KANES'],
      ['视觉导演', '陈哲'],
      ['视觉制作与工程交付支持', 'Ewan Qian / 钱誉文']
    ]
    : credits

  return (
    <>
      <Header />
      <main className="project-page">
        <section className="project-hero">
          <div className="container project-hero-grid">
            <div className="project-hero-copy">
              <div className="eyebrow">{isZh ? '演唱会视觉制作' : 'Concert Visual Production'}</div>
              <h1>{isZh ? '余佳运「45㎡」演唱会开场影片' : 'Yu Jiayun · 45 m² Concert Opening'}</h1>
              <p>
                {isZh
                  ? '钱誉文制作了开场影片及其中的 MRI 扫描段落，另参与部分曲目与地屏影像制作。'
                  : 'Ewan Qian created the opening film, including its MRI sequence, and contributed visuals for selected songs and the LED floor.'}
              </p>
            </div>
            <div className="project-hero-media yujiayun-opening">
              <img
                src="/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-40s-orange-organic.webp"
                width="2200" height="550"
                alt={isZh ? '开场影片第 40 秒，黑色背景上的琥珀黄色 MRI 扫描轮廓' : 'Amber MRI contours against black, 40 seconds into the opening film'}
              />
              <img
                src="/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-46s-orange-arc.webp"
                width="2200" height="550"
                alt={isZh ? '开场影片第 46 秒，橙黄色光线勾出建筑轮廓' : 'Orange light traces the outlines of buildings, 46 seconds into the opening film'}
              />
              <img
                src="/portfolio/assets/yujiayun-45ping/gallery/opening-wide-10.webp"
                width="2400" height="600"
                alt={isZh ? '白色粒子在黑底上聚成余佳运演唱会片名「45㎡」' : 'White particles form the title of Yu Jiayun’s concert, “45 m²”, against black'}
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container project-two-column">
            <div>
              <h2 className="section-title">{isZh ? '项目信息' : 'Project Facts'}</h2>
              <FactTable rows={localizedFacts} />
            </div>
            <div>
              <h2 className="section-title">{isZh ? '制作署名' : 'Credits'}</h2>
              <FactTable rows={localizedCredits} />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <DeliveryNotes isZh={isZh} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="eyebrow">{isZh ? '开场影片' : 'Opening sequence'}</div>
                <h2 className="section-title">{isZh ? '从星空到片名' : 'From star field to title'}</h2>
              </div>
              <p className="section-intro">
                {isZh
                  ? '长屏成片选帧，取自第 8 秒至第 82 秒。'
                  : 'Selected frames from the final widescreen PGM, from 00:08 to 01:22.'}
              </p>
            </div>
            <div className="project-sequence-list">
              {openingSequence.map((item) => (
                <SequenceBlock key={item.title} item={item} isZh={isZh} />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="eyebrow">{isZh ? '曲目影像' : 'Song visuals'}</div>
                <h2 className="section-title">{isZh ? '六首歌的舞台影像' : 'Six songs on stage'}</h2>
              </div>
              <p className="section-intro">
                {isZh
                  ? '六首歌选用不同的屏幕组合。下图展示主屏（PGM）、地屏和顶面影像，未收录环幕画面。'
                  : 'The songs use different combinations of the main screen (PGM), LED floor and overhead surfaces. The selection excludes the ring screen.'}
              </p>
            </div>
            <div className="project-sequence-list">
              {songSurfaces.map((item) => (
                <SongSurfaceBlock key={item.title} item={item} isZh={isZh} />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="eyebrow">{isZh ? '现场录像' : 'Live recordings'}</div>
                <h2 className="section-title">{isZh ? '宁波站与上海收官场' : 'Ningbo and the Shanghai finale'}</h2>
              </div>
              <p className="section-intro">
                {isZh
                  ? '上方静帧取自最终成片。现场录像中可以看到影像与舞台、演出者的相对位置。'
                  : 'The stills above come from the final renders. The recordings show how the images framed the performers on stage.'}
              </p>
            </div>
            <div className="project-recording-grid">
              {externalRecordings.map((item) => (
                <RecordingEmbed key={item.title} item={item} isZh={isZh} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default YuJiayun45m2
