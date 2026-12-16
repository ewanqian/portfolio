import edition,{workId} from './edition.js'
export const editorialCovers = Object.fromEntries(Object.entries(edition.projects)
  .filter(([,row])=>row.cover).map(([id,row])=>[workId(id),row.cover]))
