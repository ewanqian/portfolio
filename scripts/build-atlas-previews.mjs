// Optional, repeat after changing images. Full size remains available even without previews.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import path from 'node:path'
const root=fileURLToPath(new URL('../',import.meta.url))
const html=fs.readFileSync(path.join(root,'works/atlas.html'),'utf8')
const {items}=JSON.parse(html.match(/id="atlas-data">([^<]+)<\/script>/)[1])
const images={}
for(const image of new Set(items.map(n=>n.image).filter(Boolean))){
  if(!/^\/(assets|works)\/[\w./-]+\.(webp|jpe?g|png)$/i.test(image)||image.includes('..'))throw Error('Invalid cover')
  const webp=execFileSync('ffmpeg',['-nostdin','-v','error','-i',path.join(root,image),'-frames:v','1','-vf','scale=176:146:force_original_aspect_ratio=decrease','-quality','74','-c:v','libwebp','-f','webp','pipe:1'])
  images[image]='data:image/webp;base64,'+webp.toString('base64')
}
fs.writeFileSync(path.join(root,'assets/atlas/previews.js'),'window.atlasPreviews='+JSON.stringify(images)+';\n')
console.log('Preview renditions',Object.keys(images).length)
