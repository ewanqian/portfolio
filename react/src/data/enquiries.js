export const address = 'studio@ewanqian.site'
export const alternate = 'qianewan@gmail.com'

export function enquiry(t, category) {
  const service = t.services[category]
  const subject = category === 'team' ? t.teamSubject : [t.subject, service?.[0]].filter(Boolean).join(' · ')
  const lines = [...t.fields]
  if (service) lines.splice(2, 0, service[2])
  const body = lines.join('\r\n\r\n') + '\r\n'
  return 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
