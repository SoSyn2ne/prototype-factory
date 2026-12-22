import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const name = process.argv[2] ?? 'wedding'
const dir = join(import.meta.dirname, 'out', name)
const config = JSON.parse(readFileSync(join(import.meta.dirname, name + '.json'), 'utf8'))
const count = config.duration * config.fps
const cut = Math.round(config.scenes.end.at * config.fps)

function probe(file) {
  const args = ['-v','error','-show_entries',
    'stream=index,codec_name,width,height,pix_fmt,duration,avg_frame_rate:packet=stream_index,pts_time,data_hash',
    '-show_data_hash','sha256','-of','json',file]
  const {streams, packets} = JSON.parse(execFileSync('ffprobe', args, {cwd:dir, windowsHide:true}))
  const video = streams.find(s=>s.codec_name==='h264')
  const audio = streams.find(s=>s.codec_name==='aac')
  assert.ok(video && audio, file)
  assert.deepEqual([video.width,video.height,video.pix_fmt,video.avg_frame_rate],
    [1920,1080,'yuv420p',config.fps+'/1'])
  assert.equal(Number(video.duration),config.duration)
  assert.equal(Number(audio.duration),config.duration)
  const track = stream=>packets.filter(p=>p.stream_index===stream.index).sort((a,b)=>a.pts_time-b.pts_time)
  const frames = track(video)
  assert.equal(frames.length,count)
  for (const [i,f] of frames.entries()) {
    assert.ok(Math.abs(f.pts_time-i/config.fps)<.00001)
    assert.ok(f.data_hash)
  }
  return {frames:frames.map(p=>p.data_hash),sound:track(audio).map(p=>p.data_hash)}
}

let master
for (const kind of ['motion','record']) {
  const a=probe(kind+'-first.mp4')
  const b=probe(kind+'.mp4')
  assert.deepEqual(a.frames.slice(0,cut),b.frames.slice(0,cut))
  assert.notDeepEqual(a.frames.slice(cut),b.frames.slice(cut))
  assert.ok(b.sound.length && b.sound.every(Boolean))
  master ??= a.sound
  assert.deepEqual(a.sound,master)
  assert.deepEqual(b.sound,master)
  console.log(kind, count+' video frames, unchanged before frame '+cut+', end changed, matching AAC')
}
