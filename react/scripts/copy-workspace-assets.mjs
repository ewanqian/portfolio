import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const reactRoot = path.resolve(dirname, '..')
const repoRoot = path.resolve(reactRoot, '..')
const distRoot = path.join(reactRoot, 'dist')
const portfolioDistRoot = path.join(distRoot, 'portfolio')
// Keep discovery endpoints in the Pages output. Missing paths fall back to the app shell with HTTP 200.
for (const file of ['robots.txt', 'sitemap.xml']) {
  fs.copyFileSync(path.join(repoRoot, file), path.join(distRoot, file))
}
const musicDir = path.join(repoRoot, 'music')
if (fs.existsSync(musicDir)) fs.cpSync(musicDir, path.join(distRoot, 'music'), { recursive: true })

const sourceAssetsDir = path.join(repoRoot, 'assets')
const targetAssetsDir = path.join(distRoot, 'assets')
const portfolioAssetsDir = path.join(portfolioDistRoot, 'assets')
const sourceWorksDir = path.join(repoRoot, 'works')
const targetWorksDir = path.join(distRoot, 'works')
const portfolioWorksDir = path.join(portfolioDistRoot, 'works')
const sourcePersonalAvDemosDir = path.join(repoRoot, 'workshops', 'personal-av-instrument', 'demos')
const targetPersonalAvDemosDir = path.join(distRoot, 'lab', 'personal-av-instrument')
const portfolioPersonalAvDemosDir = path.join(portfolioDistRoot, 'lab', 'personal-av-instrument')
const targetCanonicalPersonalAvDemosDir = path.join(distRoot, 'workshops', 'personal-av-instrument', 'demos')
const portfolioCanonicalPersonalAvDemosDir = path.join(portfolioDistRoot, 'workshops', 'personal-av-instrument', 'demos')
const sourceManaGuide = path.join(repoRoot, 'workshops', 'gamified-ai-new-media-art-engineer-101', 'runbook-20260829.html')
const targetManaGuideDir = path.join(distRoot, 'workshops', 'gamified-ai-new-media-art-engineer-101')
const portfolioManaGuideDir = path.join(portfolioDistRoot, 'workshops', 'gamified-ai-new-media-art-engineer-101')
const sourceControlModel = path.join(repoRoot, 'research', 'performance-control-model', 'index.html')
const targetControlModelDir = path.join(distRoot, 'research', 'performance-control-model')
const portfolioControlModelDir = path.join(portfolioDistRoot, 'research', 'performance-control-model')

// Post-workshop public archive and participant resources live at repository root.
// The production site is built from react/dist, so these paths must be copied
// explicitly after Vite finishes. Mirror them under /portfolio as well because
// older generated links still use that compatibility prefix.
const workshopPublicDirs = [
  'mana-0829',
  'workshop-knowledge',
  'workshop-toys',
  'workshop-state-instrument',
  'workshop-demos',
  'av-system-0905'
]
const workshopPublicFiles = [
  '0829.html',
  'workshop-reader.html',
  'poster-archive-2026.html'
]

const maxCloudflarePagesFileBytes = 25 * 1024 * 1024
const skippedLargeFiles = []

function copyWithCloudflareLimit(fromDir, toDir) {
  fs.cpSync(fromDir, toDir, {
    recursive: true,
    force: true,
    filter(sourcePath) {
      const stats = fs.statSync(sourcePath)

      if (stats.isFile() && stats.size > maxCloudflarePagesFileBytes) {
        skippedLargeFiles.push(path.relative(fromDir, sourcePath))
        return false
      }

      return true
    }
  })
}

function copyStandalonePage(sourcePath, targetDir, portfolioTargetDir, filename = 'index.html') {
  if (!fs.existsSync(sourcePath)) {
    console.warn(`Standalone page not found: ${sourcePath}`)
    return
  }

  fs.mkdirSync(targetDir, { recursive: true })
  fs.mkdirSync(portfolioTargetDir, { recursive: true })
  fs.copyFileSync(sourcePath, path.join(targetDir, filename))
  fs.copyFileSync(sourcePath, path.join(portfolioTargetDir, filename))
}

function publishWorkshopDirectory(name) {
  const sourceDir = path.join(repoRoot, name)
  if (!fs.existsSync(sourceDir)) {
    console.warn(`Workshop public directory not found: ${sourceDir}`)
    return
  }

  const targetDir = path.join(distRoot, name)
  const portfolioTargetDir = path.join(portfolioDistRoot, name)
  copyWithCloudflareLimit(sourceDir, targetDir)
  copyWithCloudflareLimit(sourceDir, portfolioTargetDir)
  console.log(`Published workshop directory → /${name}/ + /portfolio/${name}/`)
}

function publishWorkshopFile(name) {
  const sourcePath = path.join(repoRoot, name)
  if (!fs.existsSync(sourcePath)) {
    console.warn(`Workshop public file not found: ${sourcePath}`)
    return
  }

  fs.mkdirSync(distRoot, { recursive: true })
  fs.mkdirSync(portfolioDistRoot, { recursive: true })
  fs.copyFileSync(sourcePath, path.join(distRoot, name))
  fs.copyFileSync(sourcePath, path.join(portfolioDistRoot, name))
  console.log(`Published workshop file → /${name} + /portfolio/${name}`)
}

if (fs.existsSync(sourceAssetsDir)) {
  copyWithCloudflareLimit(sourceAssetsDir, targetAssetsDir)
  fs.cpSync(targetAssetsDir, portfolioAssetsDir, {
    recursive: true,
    force: true
  })
} else {
  console.warn(`Workspace assets not found: ${sourceAssetsDir}`)
}

// Static project archive pages must exist as real files in the deploy output,
// otherwise SPA hosts rewrite /works/*.html to index.html. Keep a mirrored
// /portfolio/works copy as a compatibility path for older generated links.
if (fs.existsSync(sourceWorksDir)) {
  fs.mkdirSync(targetWorksDir, { recursive: true })
  fs.mkdirSync(portfolioWorksDir, { recursive: true })
  const copied = []
  for (const name of fs.readdirSync(sourceWorksDir)) {
    const sourcePath = path.join(sourceWorksDir, name)
    const stats = fs.statSync(sourcePath)

    if (stats.isDirectory()) {
      copyWithCloudflareLimit(sourcePath, path.join(targetWorksDir, name))
      copyWithCloudflareLimit(sourcePath, path.join(portfolioWorksDir, name))
      copied.push(`${name}/`)
      continue
    }

    if (name.endsWith('.html')) {
      fs.copyFileSync(sourcePath, path.join(targetWorksDir, name))
      fs.copyFileSync(sourcePath, path.join(portfolioWorksDir, name))
      copied.push(name)
    }
  }
  console.log(`Copied ${copied.length} standalone work entry(s) → dist/works/ + dist/portfolio/works/: ${copied.join(', ')}`)
}

// Explicit public asset already referenced by the standalone NFIR artwork page.
// Preserve its existing URL and original bytes; do not publish the entire project tree.
const nfirBoardPath = 'projects/no-further-input-required/NFI_Artwork_P3D/captures/A001/front-board.png'
const nfirBoardSource = path.join(repoRoot, nfirBoardPath)
for (const outputRoot of [distRoot, portfolioDistRoot]) {
  const target = path.join(outputRoot, nfirBoardPath)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.copyFileSync(nfirBoardSource, target)
  if (!fs.readFileSync(nfirBoardSource).equals(fs.readFileSync(target))) {
    throw new Error(`NFIR development board differs from source: ${target}`)
  }
}

// Workshop demos remain canonical under workshops/personal-av-instrument/demos.
// Publish both the short /lab path and the canonical /workshops path so public
// teaching pages can use stable relative links without maintaining duplicate source.
if (fs.existsSync(sourcePersonalAvDemosDir)) {
  copyWithCloudflareLimit(sourcePersonalAvDemosDir, targetPersonalAvDemosDir)
  fs.cpSync(targetPersonalAvDemosDir, portfolioPersonalAvDemosDir, {
    recursive: true,
    force: true
  })
  fs.cpSync(targetPersonalAvDemosDir, targetCanonicalPersonalAvDemosDir, {
    recursive: true,
    force: true
  })
  fs.cpSync(targetPersonalAvDemosDir, portfolioCanonicalPersonalAvDemosDir, {
    recursive: true,
    force: true
  })
  console.log('Copied Personal A/V Instrument demos → /lab/... + /workshops/personal-av-instrument/demos/...')
}

// Public MANA 8.29 guide. Keep the dated source in the repository, but publish
// it as a clean index route. Also keep the dated filename for direct references.
copyStandalonePage(sourceManaGuide, targetManaGuideDir, portfolioManaGuideDir)
if (fs.existsSync(sourceManaGuide)) {
  fs.copyFileSync(sourceManaGuide, path.join(targetManaGuideDir, 'runbook-20260829.html'))
  fs.copyFileSync(sourceManaGuide, path.join(portfolioManaGuideDir, 'runbook-20260829.html'))
  console.log('Published MANA workshop guide → /workshops/gamified-ai-new-media-art-engineer-101/')
}

// Public standalone control-model lecture. Only the reader-facing page is
// deployed here; internal experiments and R&D notes remain repository material.
copyStandalonePage(sourceControlModel, targetControlModelDir, portfolioControlModelDir)
if (fs.existsSync(sourceControlModel)) {
  console.log('Published control model → /research/performance-control-model/')
}

// Publish the actual post-workshop archive/resources into the same production
// output as the portfolio app. This closes the gap between a successful root
// GitHub Pages artifact and the React/Cloudflare production build.
for (const name of workshopPublicDirs) publishWorkshopDirectory(name)
for (const name of workshopPublicFiles) publishWorkshopFile(name)

// Book readers are public static publications, not React routes. Copy the
// full self-contained reader, history atlas and original MP3 studies into
// both production paths, before Cloudflare's SPA fallback can rewrite them.
const sourceSoundOrganizationDir = path.join(repoRoot, 'sound-organization')
if (fs.existsSync(sourceSoundOrganizationDir)) {
  for (const target of [
    path.join(distRoot, 'sound-organization'),
    path.join(portfolioDistRoot, 'sound-organization')
  ]) {
    copyWithCloudflareLimit(sourceSoundOrganizationDir, target)
    for (const required of ['index.html', 'knowledge.html', 'labs.html', 'audio/echo.mp3']) {
      if (!fs.existsSync(path.join(target, required))) {
        throw new Error(`Missing Sound Organization publication asset: ${target}/${required}`)
      }
    }
  }
  console.log('Published Sound Organization digital reader and audio studies')
}

if (skippedLargeFiles.length > 0) {
  console.warn(
    `Skipped ${skippedLargeFiles.length} asset(s) larger than 25 MiB for Cloudflare Pages: ${skippedLargeFiles.join(', ')}`
  )
}

console.log('Workspace static copy completed.')


// The custom-domain site lives at /, while older links still open /portfolio/#/...
// The asset and standalone-page mirrors above are not enough: the HashRouter
// needs an index file at /portfolio/ as well.
const appIndexPath = path.join(distRoot, 'index.html')
if (fs.existsSync(appIndexPath)) {
  fs.mkdirSync(portfolioDistRoot, { recursive: true })
  fs.copyFileSync(appIndexPath, path.join(portfolioDistRoot, 'index.html'))
  console.log('Published compatibility application shell → /portfolio/index.html')
} else {
  throw new Error('Missing built application index.html')
}

// Legacy archive JSON endpoints: explicit public allowlist only.
for (const target of [distRoot, portfolioDistRoot]) {
  fs.mkdirSync(path.join(target, 'content'), { recursive: true });
  fs.mkdirSync(path.join(target, 'assets/data'), { recursive: true });
  for (const name of ['cv-records-2026-11.json', 'project-registry-2026-11.json']) {
    const source = path.join(repoRoot, 'assets/data', name);
    for (const folder of ['content', 'assets/data'])
      fs.copyFileSync(source, path.join(target, folder, name));
  }
}

// The public playground patch requires this exact runtime from the same repository.
const playgroundRuntime = 'research/performance-control-model/demos/2026-08-24/d5-v12-topological-playground.js'
fs.mkdirSync(path.dirname(path.join(distRoot, playgroundRuntime)), { recursive: true })
fs.copyFileSync(path.join(repoRoot, playgroundRuntime), path.join(distRoot, playgroundRuntime))
