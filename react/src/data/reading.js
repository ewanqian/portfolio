import selection from '../../../content/artist-selection.json' with {type:'json'}
import { display, projectId } from './edition.js'

export const languages = [
  ['zh','zh-CN','简体中文'], ['hk','zh-HK','繁體中文'], ['en','en','English'],
  ['ja','ja','日本語'], ['ko','ko','한국어'],
]
export const biography = selection.bio
export const languageCode = locale => languages.find(([id]) => id === locale)[1]
export const ui = locale => (zh,hk,en,ja,ko) => ({zh,hk,en,ja,ko})[locale]
export function publication(key, locale) {
  const item = selection.items[key]
  const url = item.url
  const path = '/works/selection/' + locale + '.html'
  return {
    id:key, title:item.title?.[locale], year:item.year, entry:item.entry?.[locale],
    url:!url ? path + '#credit-' + key : url.startsWith('#') ? path + url : url,
    credit:path + '#credit-' + key,
  }
}
const selected = Object.fromEntries(selection.creditOrder.map(k => [selection.items[k].projectId,k]))
export function cover(id, locale) {
  const key = id === 'vaoe-2023' ? 'spaceport' : id === 'drop-flow' ? 'drop-biennale' : selected[projectId(id)]
  const item = publication(key, locale)
  const t = ui(locale)
  const notes = {
    ersha:t('《时间是空间恒久的观察者》','《時間是空間恆久的觀察者》','Time Is the Eternal Observer of Space','Time Is the Eternal Observer of Space','Time Is the Eternal Observer of Space'),
  }
  return {...item, note:notes[key], caption:selection.items[key].caption[locale], src:display(id).cover}
}
