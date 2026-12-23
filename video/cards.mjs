import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const root = import.meta.dirname
const read = file => JSON.parse(readFileSync(file, 'utf8'))
const names = process.argv.slice(2)
if (!names.length) throw Error('node video/cards.mjs dice margin planet guestbook gpu')

for (const name of names) {
  if (!/^[a-z0-9_-]+$/i.test(name)) throw Error('Expected a film name')
  const cfg = read(join(root, name + '.json'))
  const { id } = read(join(root, dirname(cfg.demo), '..', 'meta.json'))
  if (!/^\d{4}-\d{2}-\d{2}-p\d{3}$/.test(id)) throw Error('Invalid project ID')
  const film = join(root, 'out', name, 'motion.mp4')
  const dir = join(root, '../site/public/previews', id)
  mkdirSync(dir, { recursive: true })
  const encode = args => execFileSync('ffmpeg', ['-nostdin','-v','error','-y','-i',film,...args],
    { cwd:dir, windowsHide:true, stdio:'inherit' })
  const resize = width => 'scale='+width+':'+width*5/8+':force_original_aspect_ratio=increase:flags=lanczos,crop='+width+':'+width*5/8+',setsar=1'
  encode(['-ss','2.1','-frames:v','1','-vf',resize(1280),'-an','-quality','90','poster.webp'])
  // 30 fps source. The opening, action and payoff add up to exactly 120 frames.
  const cuts = [[19,49],[144,186],[282,330]]
  const segments = cuts.map(([a,b],i) =>
    '[0:v]trim=start_frame='+a+':end_frame='+b+',setpts=PTS-STARTPTS[s'+i+']')
  const filter = segments.join(';')+';[s0][s1][s2]concat=n=3:v=1:a=0,fps=24,'+resize(800)+'[v]'
  encode(['-filter_complex',filter,'-map','[v]','-an','-c:v','libx264','-preset','medium',
    '-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','preview.mp4'])
  copyFileSync(film,join(dir,'motion.mp4'))
  console.log(name, id)
}
