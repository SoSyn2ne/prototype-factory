// Scope the release check to the requested demos. Legacy entries and idea-only builds stay valid.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const video = import.meta.dirname
const root = resolve(video, '..')
const site = join(root, 'site/public')
const json = path => JSON.parse(readFileSync(path, 'utf8'))
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, stdio: 'inherit' })

function targets(args) {
  if (args[0] === '--date' && args.length === 2 && /^\d{4}-\d{2}-\d{2}$/.test(args[1])) {
    return Array.from({ length: 8 }, (_, i) => args[1] + '-p00' + (i + 1))
  }
  if (!args.length || !args.every(id => /^\d{4}-\d{2}-\d{2}-p\d{3}$/.test(id))) {
    throw Error('Usage: node video/produce.mjs [--check] <project-id> ... | --date YYYY-MM-DD')
  }
  return [...new Set(args)]
}

function sources(ids) {
  const configs = readdirSync(video)
    .filter(file => /^[\w-]+\.json$/.test(file))
    .map(file => ({ name: file.slice(0, -5), cfg: json(join(video, file)) }))
  const folders = readdirSync(join(root, 'prototypes'))
  return ids.map(id => {
    const matches = folders.filter(folder => folder.startsWith(id + '-'))
    if (matches.length !== 1) throw Error(id + ': expected one prototype folder')
    const folder = join(root, 'prototypes', matches[0])
    const demo = join(folder, 'demo/index.html')
    if (json(join(folder, 'meta.json')).id !== id || !existsSync(demo)) {
      throw Error(id + ': check meta.json and demo/index.html')
    }
    const films = configs.filter(({ cfg }) => cfg.demo && resolve(video, cfg.demo) === demo)
    if (films.length !== 1) throw Error(id + ': expected one editable video/*.json for this demo')
    const { name, cfg } = films[0]
    if (cfg.duration !== 15 || cfg.fps !== 30 || !cfg.action?.expect?.trim() ||
        !cfg.scenes?.intro?.lines?.join(' ').trim().endsWith('?')) {
      throw Error(id + ': check duration, fps, action.expect and the opening question in video/' + name + '.json')
    }
    return { id, name, demo }
  })
}

function verify({ id, demo }, items) {
  const item = items.find(entry => entry.id === id)
  if (item?.demoUrl !== '/d/' + id ||
      !readFileSync(join(site, 'demos', id, 'index.html')).equals(readFileSync(demo))) {
    throw Error(id + ': check demo URL and copied HTML')
  }
  const assets = [
    ['previewImage', 'poster.webp', 1280, 800, 'webp'],
    ['previewVideo', 'preview.mp4', 800, 500, 'h264', 4, 96],
    ['introVideo', 'motion.mp4', 1920, 1080, 'h264', 15, 450],
  ]
  for (const [key, file, width, height, codec, duration, frames] of assets) {
    const path = '/previews/' + id + '/' + file
    if (item[key] !== path) throw Error(id + ': stale index field ' + key)
    const { streams } = JSON.parse(execFileSync('ffprobe', [
      '-v', 'error', '-show_streams', '-of', 'json', join(site, path),
    ], { encoding: 'utf8', windowsHide: true }))
    const picture = streams.find(s => s.codec_type === 'video')
    const sound = streams.filter(s => s.codec_type === 'audio')
    if (picture?.codec_name !== codec || picture.width !== width || picture.height !== height ||
        (duration && (Number(picture.duration) !== duration || Number(picture.nb_frames) !== frames)) ||
        (key === 'introVideo' ? sound[0]?.codec_name !== 'aac' : sound.length !== 0)) {
      throw Error(path + ': unexpected codec, dimensions, duration, frame count or audio')
    }
  }
  console.log(id, 'OK')
}

try {
  const args = process.argv.slice(2)
  const check = args[0] === '--check'
  const jobs = sources(targets(check ? args.slice(1) : args))
  if (!check) {
    for (const { name } of jobs) run('video/render.mjs', name, 'motion')
    run('video/cards.mjs', ...jobs.map(job => job.name))
    run('scripts/build-index.mjs')
  }
  const { items } = json(join(site, 'prototypes-index.json'))
  for (const job of jobs) verify(job, items)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
