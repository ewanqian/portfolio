import cvPublication from '../data/generated/cv.js'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { useLanguage } from '../i18n/LanguageContext.jsx'

import { artistProfile } from '../data/artistProfile'
import ArtistLinks from '../components/sections/ArtistLinks'

const copy = {
  "zh": {
    "name": "钱誉文 / Ewan Qian",
    "facts": [
      [
        "常驻",
        "上海"
      ],
      [
        "方向",
        "动态影像 / 现场视听"
      ],
      [
        "实践",
        "个人创作 / VIRTURA"
      ],
      [
        "媒介",
        "生成影像 / 空间影像 / 实时系统"
      ]
    ],
    "nav": [
      [
        "创作",
        "practice"
      ],
      [
        "陈述",
        "longread"
      ],
      [
        "作品",
        "works"
      ],
      [
        "方法",
        "method"
      ],
      [
        "履历",
        "cv"
      ],
      [
        "合作",
        "network"
      ],
      [
        "图像",
        "images"
      ]
    ],
    "sections": [
      {
        "id": "创作",
        "anchor": "practice",
        "title": "影像与现场",
        "body": [
          "2026 年的作品包括《无需进一步输入》与《月球无需真实存在》。前者为生成影像，后者是与 Izel Yang 音乐合作的现场视觉。",
          "BPM Link Experiment 将音乐端的 MIDI / BPM 信号接入视觉系统。空间输入和可表演音乐仍以实验及原型的形式发展。"
        ]
      },
      {
        "id": "VIRTURA",
        "anchor": "virtura",
        "title": "团队与合作",
        "body": [
          "VIRTURA 是创作团队与协作网络。钱誉文参与团队的创意、视觉制作和现场系统工作。个人创作与团队合作分别署名。"
        ]
      },
      {
        "id": "空间影像",
        "anchor": "memory",
        "title": "空间采集与数字影像",
        "body": [
          "《观察与共生》使用地貌数据与生成影像；SYSTEM 二砂项目涉及建筑扫描、点云处理与三维重建。"
        ]
      }
    ],
    "longTitle": "创作中的三个问题",
    "longIntro": "以下问题来自作品制作与现场演出，仍在通过实验检验。",
    "longReads": [
      {
        "title": "音乐如何进入图像",
        "body": [
          "在 BPM Link Experiment 中，音乐端输出的节奏信号直接参与实时图像的控制。同步以外，也尝试停顿、延迟和段落切换。"
        ]
      },
      {
        "title": "影像如何在现场呈现",
        "body": [
          "在环形屏、超宽屏、投影和纱幕等不同场地条件下，需要重新判断画幅、图像密度与观看距离。"
        ]
      },
      {
        "title": "规则与人的操作",
        "body": [
          "《无需进一步输入》关注外部操作减少后，先前输入留下的结构。相关生成机制、控制方式仍在继续实验。"
        ]
      }
    ],
    "worksTitle": "近期作品与合作",
    "works": [
      {
        "title": "月球无需真实存在",
        "meta": "2026 · 现场视听",
        "body": "SiGNO MICROWAVES SERIES，The Point Shanghai。视觉：钱誉文；音乐：Izel Yang《Towards Silence》。",
        "href": "/works/microwaves-shanghai-2026/index.html"
      },
      {
        "title": "无需进一步输入",
        "meta": "2026 · 生成影像",
        "body": "外滩大会 AI 概念艺术展呈现的约 90 秒单通道循环影像。",
        "href": "/works/no-further-input-required.html"
      },
      {
        "title": "观察与共生",
        "meta": "2025–2026 · 合作影像",
        "body": "与沈轩共同创作，使用地貌数据与生成影像；2026 年于上海、郑州展出。",
        "href": "/works/observation-and-symbiosis.html"
      },
      {
        "title": "Drop Flow / 滴流",
        "meta": "2024–2026 · 团队合作",
        "body": "VIRTURA 合作系列，涉及现场音画、空间影像与动作捕捉。",
        "to": "/works/drop-flow"
      },
      {
        "title": "TIMER / 控时者",
        "meta": "2024 · 团队合作",
        "body": "VIRTURA 合作系列，以节拍、图像结构及环形屏幕组织视听关系。",
        "to": "/works/timer"
      },
      {
        "title": "KASHIWA Daisuke / TITAN",
        "meta": "2025 · 合作演出",
        "body": "深圳 BO LIVE 专场现场视觉制作，以投影及纱幕构建舞台影像。",
        "to": "/projects/kashiwa-titan"
      }
    ],
    "methodTitle": "制作与实验",
    "methods": [
      "使用声音、扫描数据和程序化几何制作动态影像。",
      "测试实时参数、节奏信号及空间输入。",
      "在演出前检查屏幕适配、预演和播控。",
      "通过工作坊与写作分享可复用的实验方法。"
    ],
    "collaborationTitle": "音乐与空间项目合作",
    "collaboration": [
      "曾与徐昊、KASHIWA Daisuke、RÖ、Shukai / Mark、Izel Yang 等创作者开展合作。团队及个人角色见各项目署名。"
    ],
    "imageTitle": "肖像与现场",
    "imageIntro": "个人肖像、现场工作与公开分享。",
    "ctaWorks": "查看作品",
    "ctaCV": "履历与 PDF",
    "ctaWriting": "写作与研究",
    "ctaOpen": "查看项目",
    "cvTitle": "履历与入选记录",
    "cvIntro": "展览、演出、教学及制作经历收录于履历。",
    "apps": "应用与交互实验",
    "workshops": "工作坊",
    "production": "制作项目",
    "team": "VIRTURA 团队"
  },
  "en": {
    "name": "Ewan Qian / 钱誉文",
    "facts": [
      [
        "Base",
        "Shanghai"
      ],
      [
        "Focus",
        "Moving image / live audiovisual performance"
      ],
      [
        "Practice",
        "Independent practice / VIRTURA"
      ],
      [
        "Media",
        "Generative imagery / spatial imagery / real-time systems"
      ]
    ],
    "nav": [
      [
        "Practice",
        "practice"
      ],
      [
        "Statement",
        "longread"
      ],
      [
        "Works",
        "works"
      ],
      [
        "Method",
        "method"
      ],
      [
        "CV",
        "cv"
      ],
      [
        "Collaboration",
        "network"
      ],
      [
        "Images",
        "images"
      ]
    ],
    "sections": [
      {
        "id": "Practice",
        "anchor": "practice",
        "title": "Moving images and live performance",
        "body": [
          "Works in 2026 include No Further Input Required and The Moon Need Not Be Real. The former is a generative moving image; the latter is live visual work with music by Izel Yang.",
          "BPM Link Experiment connects musical MIDI and BPM signals directly to a visual system. Spatial input and performable music remain ongoing experiments and prototypes."
        ]
      },
      {
        "id": "VIRTURA",
        "anchor": "virtura",
        "title": "Collective practice",
        "body": [
          "VIRTURA is a creative collective and collaborative network. Qian contributes to concepts, visual production and live systems. Individual and collective work carry separate credits."
        ]
      },
      {
        "id": "Spatial imagery",
        "anchor": "memory",
        "title": "Scans as image material",
        "body": [
          "Observation and Symbiosis uses terrain data and generative imagery. The SYSTEM / ERSHA project involved architectural scanning, point-cloud processing and 3D reconstruction."
        ]
      }
    ],
    "longTitle": "Three questions in practice",
    "longIntro": "These questions arise from making images and performing live, and are being tested through experiments.",
    "longReads": [
      {
        "title": "How music enters the image",
        "body": [
          "BPM Link Experiment brings timing signals from the music setup into real-time visual controls. Experiments also consider pauses, delays and phrase changes."
        ]
      },
      {
        "title": "How images appear on site",
        "body": [
          "Circular screens, ultra-wide screens, projection and scrim require decisions about image format, density and viewing distance."
        ]
      },
      {
        "title": "Rules and human control",
        "body": [
          "No Further Input Required considers structures left by earlier input when direct control decreases. Generative behaviour and control methods remain subjects of experimentation."
        ]
      }
    ],
    "worksTitle": "Recent works and collaborations",
    "works": [
      {
        "title": "The Moon Need Not Be Real",
        "meta": "2026 · Live audiovisual performance",
        "body": "SiGNO MICROWAVES SERIES, The Point Shanghai. Visuals: Ewan Qian; music: Izel Yang, Towards Silence.",
        "href": "/works/microwaves-shanghai-2026/index.html"
      },
      {
        "title": "No Further Input Required",
        "meta": "2026 · Generative moving image",
        "body": "A single-channel moving-image loop of approximately 90 seconds, presented at the Bund Summit AI Concept Art Exhibition.",
        "href": "/works/no-further-input-required.html"
      },
      {
        "title": "Observation and Symbiosis",
        "meta": "2025–2026 · Collaborative moving image",
        "body": "Co-created with Shen Xuan using terrain data and generative imagery; exhibited in Shanghai and Zhengzhou in 2026.",
        "href": "/works/observation-and-symbiosis.html"
      },
      {
        "title": "Drop Flow",
        "meta": "2024–2026 · Collective work",
        "body": "A VIRTURA collaborative series involving audiovisual performance, spatial imagery and motion capture.",
        "to": "/works/drop-flow"
      },
      {
        "title": "TIMER",
        "meta": "2024 · Collective work",
        "body": "A VIRTURA collaborative series using rhythm, image structures and circular screens.",
        "to": "/works/timer"
      },
      {
        "title": "KASHIWA Daisuke / TITAN",
        "meta": "2025 · Live collaboration",
        "body": "Live visual production for the BO LIVE Shenzhen performance, using projection and scrim.",
        "to": "/projects/kashiwa-titan"
      }
    ],
    "methodTitle": "Making and testing",
    "methods": [
      "Use sound, scanned data and procedural geometry to make moving images.",
      "Test real-time parameters, timing signals and spatial input.",
      "Check screen formats, previews and show control before performances.",
      "Share reusable experiments through workshops and writing."
    ],
    "collaborationTitle": "Music and spatial collaborations",
    "collaboration": [
      "Collaborations include Hao Xu, KASHIWA Daisuke, RÖ, Shukai / Mark and Izel Yang. Individual roles and collective credits are listed on the relevant project pages."
    ],
    "imageTitle": "Portraits and live work",
    "imageIntro": "Portraits, live work and public sharing.",
    "ctaWorks": "View works",
    "ctaCV": "CV & PDFs",
    "ctaWriting": "Writing & research",
    "ctaOpen": "View project",
    "cvTitle": "CV and recognition",
    "cvIntro": "Exhibitions, performances, teaching and production records are listed in the CV.",
    "apps": "Applications and experiments",
    "workshops": "Workshops",
    "production": "Production",
    "team": "VIRTURA collective"
  }
}

const portraits = [
  ['ewan-portrait-formal.webp', 'Portrait', '个人肖像'],
  ['ewan-portrait-outdoor-woods.webp', 'Field portrait', '场域肖像'],
  ['ewan-strawberry-live.webp', 'Live visual work', '现场视觉工作'],
  ['ewan-ufo-sharing.webp', 'Public sharing', '公开分享'],
  ['ewan-portrait-main.webp', 'Process', '工作状态'],
  ['ewan-profile-board.webp', 'Profile record', '资料记录']
]

function Paragraphs({ items }) {
  return <>{items.map((item) => <p key={item}>{item}</p>)}</>
}

function Profile() {
  const { language } = useLanguage()
  const c = copy[language]
  const isZh = language === 'zh'
  const base = window.location.pathname.indexOf('/portfolio') === 0 ? '/portfolio' : ''
  const portraitUrl = (file) => `${base}/assets/profile/${file}`

  return (
    <>
      <Header />
      <main className="profile-editorial-page">
        <section className="profile-editorial-hero">
          <div className="container profile-editorial-grid">
            <div className="profile-editorial-copy">
              <p className="eyebrow">{artistProfile[language].role} · {artistProfile[language].team}</p>
              <h1>{c.name}</h1>
              <p>{artistProfile[language].bio}</p>
              <div className="hero-cta">
                <Link className="button primary" to="/works">{c.ctaWorks}</Link>
                <a className="button" href="/works/cv.html">{c.ctaCV}</a>
                <Link className="button" to="/writing">{c.ctaWriting}</Link>
              </div>
            </div>
            <figure className="profile-editorial-image">
              <img src={portraitUrl('ewan-portrait-formal.webp')} alt={c.name} />
            </figure>
          </div>
        </section>
        <section className="profile-editorial-body">
          <div className="container profile-body-grid">
            <aside className="profile-index">
              <div className="profile-facts">
                {c.facts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
              </div>
              <nav aria-label={isZh ? '个人介绍章节' : 'Profile sections'}>
                {c.nav.map(([label, anchor]) => (
                  <Link to="/profile" state={{ scrollTo: `profile-${anchor}` }} key={anchor}>{label}</Link>
                ))}
              </nav>
            </aside>
            <div className="profile-essay">
              {c.sections.map((section) => (
                <section id={`profile-${section.anchor}`} key={section.anchor} className="profile-essay-section">
                  <span>{section.id}</span><h2>{section.title}</h2>
                  <div className="profile-paragraphs"><Paragraphs items={section.body} /></div>
                </section>
              ))}
              <section id="profile-longread" className="profile-essay-section profile-longread-section">
                <span>{isZh ? '艺术家陈述' : 'Artist statement'}</span>
                <h2>{c.longTitle}</h2><p>{c.longIntro}</p>
                <div className="profile-column-list">
                  {c.longReads.map((item) => <article key={item.title}><h3>{item.title}</h3><Paragraphs items={item.body} /></article>)}
                </div>
              </section>
              <section id="profile-works" className="profile-essay-section">
                <span>{isZh ? '作品' : 'Works'}</span><h2>{c.worksTitle}</h2>
                <div className="profile-work-list">
                  {c.works.map((work) => (
                    <article key={work.to || work.href}>
                      <small>{work.meta}</small><h3>{work.href ? <a href={work.href}>{work.title}</a> : <Link to={work.to}>{work.title}</Link>}</h3>
                      <p>{work.body}</p>{work.href ? <a href={work.href}>{c.ctaOpen} ↗</a> : <Link to={work.to}>{c.ctaOpen} ↗</Link>}
                    </article>
                  ))}
                </div>
              </section>
              <section id="profile-method" className="profile-essay-section">
                <span>{isZh ? '方法' : 'Method'}</span><h2>{c.methodTitle}</h2>
                <ol className="profile-methods">{c.methods.map((method) => <li key={method}>{method}</li>)}</ol>
                <div className="hero-cta">
                  <Link className="button" to="/writing">{c.ctaWriting}</Link>
                  <Link className="button" to="/apps">{c.apps}</Link>
                  <Link className="button" to="/workshops">{c.workshops}</Link>
                </div>
              </section>
              <section id="profile-cv" className="profile-essay-section">
                <span>CV</span><h2>{c.cvTitle}</h2>
                <div className="profile-paragraphs">
                  <p>{c.cvIntro}</p>
                  {cvPublication.records.filter(record => record.section === 'awards').map(record => (
                    <p key={record.id}><a href={'/works/records/' + record.id + '.html'}>{record.year} · {isZh ? record.zh : record.en}</a></p>
                  ))}
                  <a className="button" href="/works/cv.html">{c.ctaCV} ↗</a>
                </div>
              </section>
              <section id="profile-network" className="profile-essay-section profile-network">
                <span>{isZh ? '合作' : 'Collaboration'}</span><h2>{c.collaborationTitle}</h2>
                <div className="profile-paragraphs"><Paragraphs items={c.collaboration} /></div>
                <div className="hero-cta">
                  <Link className="button" to="/production">{c.production}</Link>
                  <a className="button" href="https://virtura.space/#people" target="_blank" rel="noopener noreferrer">{c.team} ↗</a>
                </div>
              </section>
            </div>
          </div>
        </section>
        <section id="profile-images" className="section">
          <div className="container">
            <div className="section-heading-row">
              <div><div className="eyebrow">{isZh ? '图像' : 'Images'}</div><h2 className="section-title">{c.imageTitle}</h2></div>
              <p className="section-intro">{c.imageIntro}</p>
            </div>
            <div className="profile-photo-grid">
              {portraits.map(([file, title, titleZh], index) => (
                <article key={file} className={`profile-photo-card profile-photo-card-${index + 1}`}>
                  <img src={portraitUrl(file)} alt={isZh ? titleZh : title} loading="lazy" />
                  <div><span>{String(index + 1).padStart(2, '0')}</span><h3>{isZh ? titleZh : title}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <ArtistLinks />
      </main>
      <Footer />
    </>
  )
}

export default Profile
