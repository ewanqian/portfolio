// Local-only inventory. Raw images and project files never enter the website.
import { constants as flags, promises as fs } from 'node:fs'
import { createHash } from 'node:crypto'
import { homedir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const repo = fileURLToPath(new URL('../', import.meta.url))
const kinds = new Map()
for (const [kind, extensions] of Object.entries({
  writing: 'md markdown docx odt pdf',
  image: 'jpg jpeg png webp gif bmp tif tiff avif heic heif dng exr cr2 cr3 arw nef raf',
  video: 'mp4 mov mkv webm mxf avi m4v m2ts braw r3d',
  project: 'blend aep aepx prproj drp fcpxml toe tox avc avl avs wire als maxpat amxd psd psb ai indd c4d hip hipnc unity unitypackage uproject gltf glb fbx fig'
})) {
  for (const ext of extensions.split(' ')) kinds.set('.' + ext, kind)
}
const blocked = /^(?:\.|\$recycle|system volume information|windows$|program files|programdata$|appdata$|applications$|system$|library$|node_modules$|__macosx$|cache$|caches$|lost\+found$)|(?:private|confidential|password|credential|secret|passport|identity|id[-_ ]?card|invoice|contract|token|bank[-_ ]?card|medical|license[-_ ]?key|身份证|护照|驾照|银行卡|证件|保密|私密|隐私|密码|密钥|合同|发票|病历|聊天记录|通讯录)/iu
const excludedRoot = /^\/(?:bin|boot|dev|etc|lib|lib64|proc|root|sbin|sys|usr|var)(?:\/|$)/i
const usage = 'node cms/intake.mjs --source <素材目录> --out <仓库外的空目录> [--project <id>]'
const ensure = (test, message) => { if (!test) throw new Error(message) }
function within(parent, child) {
  const rel = path.relative(parent, child)
  return !path.isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + path.sep)
}

async function directory(input, output = false) {
  const dir = path.resolve(input)
  const root = path.parse(dir).root
  ensure(!/^[/\\]{2}/.test(dir) && dir !== root && !excludedRoot.test(dir), '请选择本地工程目录')
  let at = root
  for (const part of dir.slice(root.length).split(path.sep)) {
    ensure(!blocked.test(part), '目录位于排除范围，请改用独立素材目录')
    at = path.join(at, part)
    const stat = await fs.lstat(at).catch(e => {
      if (output && e.code === 'ENOENT') return null
      throw e
    })
    if (!stat) break
    ensure(stat.isDirectory() && !stat.isSymbolicLink(), '目录路径不能经过文件或符号链接')
    if (output) {
      const git = await fs.lstat(path.join(at, '.git')).catch(e => {
        if (e.code === 'ENOENT') return null
        throw e
      })
      ensure(!git, '清单需存放在 Git 仓库之外')
    }
  }
  return dir
}

// Filename hints are review candidates only. Never publish or select frames here.
function suggestedProject(name) {
  const matches = [
    [/reactor|反应堆/i, 'reactor-2026'],
    [/microwaves|月球无需真实存在|moon[ _-]*need[ _-]*not/i, 'microwaves-shanghai-2026'],
    [/titan|泰坦|全息声林/i, 'kashiwa-titan-2025'],
    [/无需进一步输入|no[ _-]*further[ _-]*input/i, 'no-further-input-required'],
  ].filter(([match]) => match.test(name))
  return matches.length === 1 ? matches[0][1] : null
}

function role(name, kind) {
  if (kind === 'writing') return 'writing'
  if (kind === 'project') return 'process'
  if (/artist[-_ ]?(?:photo|portrait)|headshot|肖像|写真|个人照/i.test(name)) return 'portrait'
  if (/process|work[-_ ]?in[-_ ]?progress|\bwip\b|sketch|prototype|capture|过程|草图|开发|工程截图/i.test(name)) return 'process'
  if (/inclusion|exhibit|installation|live[-_ ]|展览|展场|现场|布展|外滩大会/i.test(name)) return 'exhibition'
  return /portrait/i.test(name) ? 'portrait' : 'other'
}

async function digest(file, info) {
  const fh = await fs.open(file, flags.O_RDONLY | (flags.O_NOFOLLOW || 0))
  try {
    const original = await fh.stat()
    ensure(original.isFile() && original.dev === info.dev && original.ino === info.ino, '扫描时文件已被替换')
    const hash = createHash('sha256')
    for await (const chunk of fh.createReadStream({ autoClose: false })) hash.update(chunk)
    const end = await fh.stat()
    ensure(end.size === original.size && end.mtimeMs === original.mtimeMs, '文件仍在写入')
    return { bytes: end.size, sha256: hash.digest('hex') }
  } finally {
    await fh.close()
  }
}

async function run() {
  const { values } = parseArgs({ options: { source: { type: 'string' }, out: { type: 'string' }, project: { type: 'string' }, help: { type: 'boolean' } } })
  if (values.help) return console.log(usage)
  ensure(values.source && values.out, usage)
  const projectId = values.project ?? null
  ensure(projectId === null || /^[a-z0-9][a-z0-9_-]{0,119}$/i.test(projectId), '项目编号只接受字母、数字、短横线和下划线')
  const source = await directory(values.source)
  const out = await directory(values.out, true)
  ensure(path.relative(source, homedir()) !== '' && !within(source, homedir()), '请选择具体工程，避免扫描整个用户目录')
  ensure(!within(repo, out) && !within(source, out), '输出目录必须在网站仓库和扫描目录之外')
  const items = [], first = new Map()
  let unreadable = 0, excluded = 0
  async function visit(dir) {
    const names = await fs.readdir(dir)
    for (const name of names.sort()) {
      if (blocked.test(name)) { excluded++; continue }
      const file = path.join(dir, name)
      try {
        const info = await fs.lstat(file)
        if (info.isSymbolicLink()) { excluded++; continue }
        if (info.isDirectory()) { await visit(file); continue }
        const kind = kinds.get(path.extname(name).toLowerCase())
        if (!kind || !info.isFile()) { excluded++; continue }
        const relative = path.relative(source, file).split(path.sep).join('/')
        const { bytes, sha256 } = await digest(file, info)
        const duplicateOf = first.get(sha256) ?? null
        if (!duplicateOf) first.set(sha256, relative)
        items.push({ name, path: relative, kind, bytes, sha256, projectId, suggestedProject: projectId ? null : suggestedProject(path.basename(source) + "/" + relative), duplicateOf, role: role(relative, kind) })
      } catch { unreadable++ }
    }
  }
  await fs.mkdir(out, { recursive: true, mode: 0o700 })
  await directory(out, true)
  const target = path.join(out, 'inventory.json')
  ensure(!(await fs.readdir(out)).includes('inventory.json'), '清单已存在，请换一个输出目录')
  await visit(source)
  await fs.writeFile(target, JSON.stringify({ schema: 'portfolio.intake.v1', items }, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
  console.log('inventory.json · 文件 %d · 去重后 %d · 跳过 %d · 无法读取 %d', items.length, first.size, excluded, unreadable)
  if (unreadable) process.exitCode = 2
}
run().catch(e => { console.error(e.code ? '盘点失败 ' + e.code + '，请检查参数、路径和权限。' : e.message); process.exitCode = 1 })
