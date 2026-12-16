// Public date projection: exact stable IDs only. Never infer months from an alias or a title.
export function sourceMonths(works) {
  return Object.fromEntries(works.filter(w => Number.isInteger(w.year) && Number.isInteger(w.month) && w.month >= 1 && w.month <= 12).map(w => [w.id, [w.year, w.month]]))
}
export function archiveYear(value) {
  const years = String(value || '').match(/(?:19|20)\d{2}/g) || []
  return Math.max(0, ...years.map(Number))
}
export function archiveMonth(item, dates) {
  const year = archiveYear(item.years ?? item.year)
  const date = dates[item.id]
  return date?.[0] === year ? date[1] : 0
}
export function compareArchive(a, b, dates) {
  const year = archiveYear(b.years ?? b.year) - archiveYear(a.years ?? a.year)
  if (year) return year
  const month = archiveMonth(b, dates) - archiveMonth(a, dates)
  return month || String(a.title ?? a.zh ?? a.id).localeCompare(String(b.title ?? b.zh ?? b.id)) || a.id.localeCompare(b.id)
}
