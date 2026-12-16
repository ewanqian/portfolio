import edition from '../../../content/web-edition.json' with {type:'json'}

export const projectId=id=>id==='titan'?'kashiwa-titan-2025':id
export const workId=id=>id==='kashiwa-titan-2025'?'titan':id
export const display=id=>edition.projects[projectId(id)]
export const homeOrder=edition.home.map(workId)
export function applyEdition(item,language){
  const row=display(item.id)
  if(!row)return item
  const en=language==='en'
  return {...item,title:row[language]||item.title,summary:(en?row.summaryEn:row.summary)||item.summary,subtitle:(en?row.roleEn:row.role)||item.subtitle}
}
export default edition
