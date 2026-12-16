// Shared markup for the Pages root and both Vite archive roots.
const e=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const gallery=card=>!card.gallery?.length?'':'<div class="r07-media">'+card.gallery.map(m=>'<figure><a href="'+e(m.src)+'"><img loading="lazy" src="'+e(m.src)+'" alt="'+e(m.caption)+'"></a><figcaption>'+e(m.caption)+(m.credit?' · '+e(m.credit):'')+'</figcaption></figure>').join('')+'</div>'
