{
  const head=document.querySelector('.eq-bar')
  const links=head?.querySelector('#eq-links')
  const button=head?.querySelector('.eq-toggle')
  function labels(){
    const en=document.documentElement.lang.startsWith('en')
    let preferred
    try { preferred=localStorage.getItem('portfolio-edition') } catch { /* browser may disable persistent storage */ }
    const reader=['zh','hk','en','ja','ko'].includes(preferred) ? preferred : en?'en':'zh'
    for(const link of document.querySelectorAll('a[data-cv-reader]')) {
      link.href=link.href.replace(/selection\/[^/]+\.html$/, 'selection/'+reader+'.html')
    }
    for(const link of document.querySelectorAll('[data-eq-en]')) link.textContent=en?link.dataset.eqEn:link.dataset.eqZh
  }
  labels()
  new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  if(button&&links){
    const fold=value=>{
      links.toggleAttribute('data-folded',value)
      button.setAttribute('aria-expanded',String(!value))
    }
    fold(true)
    button.onclick=()=>fold(!links.hasAttribute('data-folded'))
    head.addEventListener('keydown',e=>{if(e.key==='Escape'){fold(true);button.focus()}})
    head.addEventListener('focusout',e=>{if(!head.contains(e.relatedTarget)) fold(true)})
  }
  // An archive hash may refer to a record created after the JSON request.
  if(location.hash.length>1 && !location.hash.startsWith('#/')){
    let id
    try{id=decodeURIComponent(location.hash.slice(1))}catch{}
    const list=document.querySelector('#grid,#records')
    if(list&&id&&!document.getElementById(id)){
      const observer=new MutationObserver(()=>{
        const target=document.getElementById(id)
        if(target) target.scrollIntoView({block:'start'})
        observer.disconnect()
      })
      observer.observe(list,{childList:true})
    }
  }
}
