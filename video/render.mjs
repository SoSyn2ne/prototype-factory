import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '../site/node_modules/playwright/index.mjs'
import { capture } from './capture.mjs'

const [name='wedding', mode='motion', option] = process.argv.slice(2)
if (!/^[a-z0-9_-]+$/i.test(name) || !['motion','record','preview','compare'].includes(mode))
  throw Error('node video/render.mjs wedding [motion|record|preview|compare] [--end-only]')
const root=import.meta.dirname
const load=path=>JSON.parse(readFileSync(path,'utf8'))
const save=(path,data)=>writeFileSync(path,JSON.stringify(data,null,2)+'\n')
const config=load(join(root,name+'.json'))
const dir=join(root,'out',name)
mkdirSync(dir,{recursive:true})
const {fps,duration,scenes}=config
const cuts=[0,scenes.demo.at,scenes.result.at,scenes.end.at,duration]
if (!cuts.every((s,i)=>Number.isInteger(s*fps) && (!i || s>cuts[i-1])) ||
    !(cuts[1]<config.action.clickAt && config.action.clickAt<cuts[2]))
  throw Error('Check scene order, frame boundaries and clickAt')
const std=['-hide_banner','-loglevel','error','-y']
const codec=['-c:v','libx264','-preset','veryfast','-crf','16','-threads','4','-pix_fmt','yuv420p']
const ff=(cwd,args)=>execFileSync('ffmpeg',[...std,...args],{cwd,windowsHide:true})
const seconds=start=>Math.round(performance.now()-start)/1000
const readPng=path=>'data:image/png;base64,'+readFileSync(path).toString('base64')

async function stage(browser,cfg,base,record=false,scene=1) {
  const page=await browser.newPage()
  const scripts = cfg.art ? ['series.js'] : ['illustration.js','motion.js']
  if (['dice','guestbook'].includes(cfg.art)) scripts.push('keepsakes.js')
  if (['margin','gpu'].includes(cfg.art)) scripts.push('objects.js')
  if (['thermal','queue'].includes(cfg.art)) scripts.push('instruments.js')
  if (['radar','nudge'].includes(cfg.art)) scripts.push('paperwork.js')
  if (['ballot','stamps'].includes(cfg.art)) scripts.push('paper-covers.js')
  if (['clay','knit'].includes(cfg.art)) scripts.push('studio-covers.js')
  if (['captions','booth'].includes(cfg.art)) scripts.push('screen-covers.js')
  if (['sticker','cake'].includes(cfg.art)) scripts.push('bakery-covers.js')
  if (['supper','prep'].includes(cfg.art)) scripts.push('kitchen-covers.js')
  if (['ramp','deal'].includes(cfg.art)) scripts.push('product-covers.js')
  if (cfg.art==='garden') scripts.push('garden-cover.js')
  if (['rent','pickup'].includes(cfg.art)) scripts.push('home-covers.js')
  if (['editing','confidence'].includes(cfg.art)) scripts.push('play-covers.js')
  if (cfg.art==='care') scripts.push('care-cover.js')
  if (['phonepair','parcel'].includes(cfg.art)) scripts.push('inspection-covers.js')
  if (['rainplan','espresso'].includes(cfg.art)) scripts.push('outing-covers.js')
  if (cfg.art==='shelf') scripts.push('shelf-cover.js')
  if (['priceproof','screencheck'].includes(cfg.art)) scripts.push('desk-covers.js')
  if (['timber','market'].includes(cfg.art)) scripts.push('workshop-covers.js')
  if (['doubles','cheer'].includes(cfg.art)) scripts.push('sports-covers.js')
  if (['stitchart','seatview'].includes(cfg.art)) scripts.push('fandom-covers.js')
  if (cfg.art==='lanternhunt') scripts.push('lantern-cover.js')
  if (['citrusshare','pantrymerge'].includes(cfg.art)) scripts.push('produce-covers.js')
  if (['wedrefit','choretrade'].includes(cfg.art)) scripts.push('memento-covers.js')
  if (['tagcheck','salonwait'].includes(cfg.art)) scripts.push('counter-covers.js')
  if (cfg.art==='repocd') scripts.push('disc-cover.js')
  if (['submonth','awardseat'].includes(cfg.art)) scripts.push('booking-covers.js')
  if (['pickwalk','shotorder'].includes(cfg.art)) scripts.push('aisle-covers.js')
  if (['stagecue','spoolcheck'].includes(cfg.art)) scripts.push('stage-spool-covers.js')
  if (['photolimit','quiltlight'].includes(cfg.art)) scripts.push('print-quilt-covers.js')
  if (['retype','cheerwall'].includes(cfg.art)) scripts.push('key-fan-covers.js')
  if (['resalenote','boxfit'].includes(cfg.art)) scripts.push('camera-box-covers.js')
  if (['guestmonth','doorcard'].includes(cfg.art)) scripts.push('invite-door-covers.js')
  if (cfg.art==='hiddenmug') scripts.push('office-hunt-cover.js')
  if (['carehour','fixduel'].includes(cfg.art)) scripts.push('shift-fix-covers.js')
  if (['plainpost','barblend'].includes(cfg.art)) scripts.push('post-blend-covers.js')
  if (cfg.art==='snackboss') scripts.push('coffee-challenge-cover.js')
  if (['stemorder','classseat'].includes(cfg.art)) scripts.push('flower-seat-covers.js')
  if (['photopick','beandial'].includes(cfg.art)) scripts.push('photo-bean-covers.js')
  if (['papercutroom','tankstone'].includes(cfg.art)) scripts.push('room-tank-covers.js')
  if (['inkregister','comicstack'].includes(cfg.art)) scripts.push('ink-comic-covers.js')
  if (['hidecraft','lotshift'].includes(cfg.art)) scripts.push('wallet-lot-covers.js')
  if (['campweek','packrush'].includes(cfg.art)) scripts.push('camp-pack-covers.js')
  if (cfg.art==='soundhatch') scripts.push('sound-capsule-cover.js')
  if (['starcost','guestcloset'].includes(cfg.art)) scripts.push('star-closet-covers.js')
  if (['eveningbell','whaleproof'].includes(cfg.art)) scripts.push('bell-whale-covers.js')
  if (cfg.art==='friendtrail') scripts.push('friend-map-cover.js')
  if (['cocoacut','stageline'].includes(cfg.art)) scripts.push('bake-stage-covers.js')
  if (['glasswords','whitepoints'].includes(cfg.art)) scripts.push('window-studio-covers.js')
  if (['foldpages','pocketstars'].includes(cfg.art)) scripts.push('book-binder-covers.js')
  if (['ballarc','cluehome'].includes(cfg.art)) scripts.push('ball-clues-covers.js')
  if (['linenweek','pencilpairs'].includes(cfg.art)) scripts.push('linen-pencil-covers.js')
  if (['festivalstay','inktrain'].includes(cfg.art)) scripts.push('festival-paper-covers.js')
  if (cfg.art==='hidepalette') scripts.push('hide-palette-cover.js')
  if (['seatpair','cartonfit'].includes(cfg.art)) scripts.push('seating-carton-covers.js')
  if (['gallerydusk','gigdrop'].includes(cfg.art)) scripts.push('gallery-show-covers.js')
  if (cfg.art==='burgerday') scripts.push('burger-truck-cover.js')
  if (['shirtbatch','claptrack'].includes(cfg.art)) scripts.push('shirt-clap-covers.js')
  if (['changebox','stagecross'].includes(cfg.art)) scripts.push('till-dance-covers.js')
  if (['wordgrid','heartpixel'].includes(cfg.art)) scripts.push('bingo-heart-covers.js')
  if (['scopefive','swapdeck'].includes(cfg.art)) scripts.push('stars-trade-covers.js')
  if (['vanparts','cartparty'].includes(cfg.art)) scripts.push('van-cart-covers.js')
  if (['tvtiles','salonseat'].includes(cfg.art)) scripts.push('remote-chair-covers.js')
  if (cfg.art==='metropass') scripts.push('metro-card-cover.js')
  if (['holidaycare','ricebowl'].includes(cfg.art)) scripts.push('camp-bowl-covers.js')
  if (['pupweek','toastminute'].includes(cfg.art)) scripts.push('puppy-toast-covers.js')
  if (cfg.art==='cleanride') scripts.push('clean-route-cover.js')
  if (['courtclock','leatherdots'].includes(cfg.art)) scripts.push('court-leather-covers.js')
  if (['sunpanels','doughbatch'].includes(cfg.art)) scripts.push('glass-bakery-covers.js')
  if (['loopedge','veilrooms'].includes(cfg.art)) scripts.push('loop-cave-covers.js')
  if (['dangletag','freightrack'].includes(cfg.art)) scripts.push('charm-rail-covers.js')
  if (['proofkit','shiftfill'].includes(cfg.art)) scripts.push('wallet-shift-covers.js')
  if (['duckhuntroom','pagegaps'].includes(cfg.art)) scripts.push('room-page-covers.js')
  if (cfg.art==='mealbill') scripts.push('dining-cover.js')
  if (['pcnight','cakehook'].includes(cfg.art)) scripts.push('night-cake-covers.js')
  if (['seatswap','bayorder'].includes(cfg.art)) scripts.push('seats-garage-covers.js')
  if (['tileedge','shotline'].includes(cfg.art)) scripts.push('bath-camera-covers.js')
  if (['citrusjug','stagetape'].includes(cfg.art)) scripts.push('lemon-stage-covers.js')
  if (['packpairs','birdsight'].includes(cfg.art)) scripts.push('pack-bird-covers.js')
  if (['beatdots','seedstrip'].includes(cfg.art)) scripts.push('beat-seed-covers.js')
  if (['nextowner','tinyexhibit'].includes(cfg.art)) scripts.push('handoff-exhibit-covers.js')
  if (['counterhelp','takeoutfee'].includes(cfg.art)) scripts.push('counter-delivery-covers.js')
  if (cfg.art==='sofacamo') scripts.push('sofa-camo-cover.js')
  if (['alleywalk','weekenddial'].includes(cfg.art)) scripts.push('alley-clock-covers.js')
  if (['guestfloors','pawroute'].includes(cfg.art)) scripts.push('hotel-van-covers.js')
  if (cfg.art==='partsplit') scripts.push('parts-cover.js')
  if (['labelgaps','miccue'].includes(cfg.art)) scripts.push('label-mic-covers.js')
  if (['paperjoins','captionlift'].includes(cfg.art)) scripts.push('paper-caption-covers.js')
  if (['framegarden','iceruns'].includes(cfg.art)) scripts.push('clock-ice-covers.js')
  if (['petalrepeat','orbitbird'].includes(cfg.art)) scripts.push('petal-bird-covers.js')
  if (cfg.art==='fanstock') scripts.push('fan-stock-cover.js')
  if (cfg.art==='peel') scripts.push('peel.js')
  for (const file of scripts) await page.addScriptTag({path:join(root,file)})
  const shots=record ? null : {}
  if (shots && scene<=1) {
    shots.before=readPng(join(base,'before.png'))
    if (scene===1) {
      shots.rects=load(join(base,'rects.json'))
      const {click,stops}=shots.rects.input
      const keys=['after']
      if (!click && !stops) keys.push('typing')
      if (cfg.action.button || (!click && !stops)) keys.push('filled')
      if (stops) for(let i=1;i<stops.length-1;i++) keys.push('stop-'+i)
      for (const key of keys) shots[key]=readPng(join(base,key+'.png'))
    }
  }
  if (cfg.art && shots && scene===2) {
    shots.after=readPng(join(base,'after.png'))
    shots.rects=load(join(base,'rects.json'))
  }
  await page.evaluate(([cfg,shots])=>studio(cfg,shots),[cfg,shots])
  return page
}

async function frame(page,i,t,type) {
  const data=await page.evaluate(args=>window.frame(...args),[i,t,type])
  return Buffer.from(data,'base64')
}

async function chapter(browser,cfg,base,record,i) {
  const page=await stage(browser,cfg,base,record,i)
  const output=i+'.mp4'
  const count=Math.round((cuts[i+1]-cuts[i])*fps)
  if (record) {
    // Retain the source recording and subtitle layers so a copy change never needs a retake.
    const overlay=i+'.png'
    writeFileSync(join(base,overlay),await frame(page,i,cuts[i],'png'))
    ff(base,['-ss',String(cuts[i]),'-i','raw.mp4','-i',overlay,'-filter_complex',
      '[0:v]scale=1920:1080:flags=lanczos[v];[v][1:v]overlay=0:0',
      '-frames:v',String(count),...codec,output])
  } else {
    const ffmpeg=spawn('ffmpeg',[...std,'-f','image2pipe','-framerate',String(fps),
      '-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv',...codec,output],
      {cwd:base,windowsHide:true,stdio:['pipe','ignore','inherit']})
    const done=once(ffmpeg,'close')
    try {
      for (let j=0;j<count;j++) {
        const img=await frame(page,i,cuts[i]+j/fps,'jpeg')
        if (!ffmpeg.stdin.write(img)) await once(ffmpeg.stdin,'drain')
      }
    } finally {
      ffmpeg.stdin.end()
      if ((await done)[0]!==0) throw Error('Failed to encode scene '+i)
    }
  }
  await page.close()
}

async function render(kind,cfg,edit=false,start=performance.now()) {
  const record=kind==='record', base=join(dir,kind)
  const manifest=join(base,'config.json')
  let captureSeconds=0
  if (edit) {
    const prev=load(manifest)
    prev.scenes.end.caption=cfg.scenes.end.caption
    if (JSON.stringify(prev)!==JSON.stringify(cfg)) throw Error('Other settings changed. Run a full render.')
  } else {
    await capture(cfg,base,record?'record':'stills')
    captureSeconds=seconds(start)
    copyFileSync(join(root,'pf-theme.wav'),join(base,'score.wav'))
  }
  const assets=seconds(start)
  const browser=await chromium.launch({channel:'chrome'})
  try {
    await Promise.all((edit?[3]:[0,1,2,3]).map(i=>chapter(browser,cfg,base,record,i)))
  } finally { await browser.close() }
  const output=join(dir,kind+'.mp4')
  writeFileSync(join(base,'parts.txt'),[0,1,2,3].map(i=>'file '+i+'.mp4').join('\n')+'\n')
  ff(base,['-f','concat','-i','parts.txt','-i','score.wav','-c:v','copy','-c:a','aac',
    '-b:a','192k','-movflags','+faststart','-t',String(duration),output])
  save(manifest,cfg)
  const stats={kind,edit,captureSeconds,assetsSeconds:assets,totalSeconds:seconds(start)}
  console.log(JSON.stringify(stats))
  return stats
}

if (mode==='preview') {
  const base=join(dir,'preview')
  await capture(config,base,'stills')
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const page=await stage(browser,config,base)
    for (const t of [.2,1.8,3.05,3.4,4.95,5.86,6.96,8.45,10.4,13.9]) {
      const i=cuts.findLastIndex(start=>start<=t)
      writeFileSync(join(base,'frame-'+t+'.jpg'),await frame(page,i,t,'jpeg'))
    }
  } finally { await browser.close() }
} else if (mode==='compare') {
  if (!option || option===scenes.end.caption) throw Error('Provide the earlier end caption as the final argument')
  const trial=join(dir,'trial.json')
  const log={startedAt:new Date().toISOString(),from:option,to:scenes.end.caption,runs:[]}
  for(const kind of (process.argv[5]==='--record-first'?['record','motion']:['motion','record'])) {
    const first=structuredClone(config)
    first.scenes.end.caption=option
    save(trial,first)
    log.runs.push(await render(kind,first))
    copyFileSync(join(dir,kind+'.mp4'),join(dir,kind+'-first.mp4'))
    const start=performance.now()
    const update=load(trial)
    update.scenes.end.caption=log.to
    save(trial,update)
    log.runs.push(await render(kind,load(trial),true,start))
    save(join(dir,'timings.json'),log)
  }
} else {
  await render(mode,config,option==='--end-only')
}
