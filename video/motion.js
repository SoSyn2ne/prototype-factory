// Browser canvas renderer. Every pose is a function of the output timestamp.
async function studio(config, shots) {
  const W=1920, H=1080
  const canvas=document.createElement('canvas')
  canvas.width=W; canvas.height=H
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const {at,shape,circle,ramp,paper,flowers,petals,star,clock,rings,wine,rose,gold,serif,sans}=artwork(c)
  const {intro,demo,result,end}=config.scenes
  const clamp=v=>Math.min(1,Math.max(0,v))
  const mix=(a,b,p)=>a+(b-a)*p
  const ease=u=>u*u*(3-2*u)
  const step=(t,a,b)=>ease(clamp((t-a)/(b-a)))
  const out=u=>1-(1-clamp(u))**4
  const cream='#fff7e9'
  function text(s,x,y,font,color,align='center',spacing=0,max=W) {
    c.fillStyle=color; c.font=font; c.textAlign=align; c.textBaseline='middle'
    c.letterSpacing=spacing+'px'
    c.fillText(s,x,y,max)
  }
  function reveal(t,draw) {
    const p=out(t/.67)
    if (!p) return
    c.save(); c.globalAlpha*=p; c.translate(0,50*(1-p)); draw(); c.restore()
  }
  function line(x,y,x2,y2,color,width=2) {
    c.strokeStyle=color; c.lineWidth=width
    c.beginPath(); c.moveTo(x,y); c.lineTo(x2,y2); c.stroke()
  }
  function heading(word,x,y) {
    star(x+11,y,12,rose)
    line(x+38,y,x+111,y,gold,2)
    text(word,x+138,y,'600 24px '+sans,rose,'left',6,675)
  }
  const images={}, softened={}
  if (shots) {
    await Promise.all(Object.keys(shots).filter(key=>key!=='rects').map(async name=>{
      const img=new Image()
      img.src=shots[name]
      await img.decode()
      images[name]=img
      const layer=document.createElement('canvas')
      layer.width=img.width/16; layer.height=Math.round(img.height/16)
      const g=layer.getContext('2d')
      g.imageSmoothingQuality='high'
      g.drawImage(img,0,0,layer.width,layer.height)
      softened[name]=layer
    }))
  }
  function opening(t) {
    c.drawImage(paper,0,0)
    flowers(4,1,Math.PI,.44,t)
    petals(t)
    at(1440,522,0,.91+.08*out((t+.18)/2.4)+.008*t,()=>{
      clock(mix(...intro.clock,step(t,.25,2.42)),t)
    })
    flowers(W+30,H+35,0,.89,t)
    heading(intro.kicker,176,251)
    for(const [i,s] of intro.lines.entries()) {
      reveal(t+.23-i*.24,()=>{
        const x=168, y=409+i*161, highlight=intro.accent
        const font='700 116px '+serif
        if (s.startsWith(highlight)) {
          c.font=font; c.letterSpacing='-5px'
          const scale=Math.min(1,863/c.measureText(s).width)
          at(x,y,0,scale,()=>{
            text(highlight,0,0,font,rose,'left',-5)
            const w=c.measureText(highlight).width
            text(s.slice(highlight.length),w,0,font,wine,'left',-5)
            const f=step(t,.8,1.48)
            shape('M0 80 Q'+w*f/2+' 64 '+w*f+' 73',null,'#cb9463',4)
          })
        } else text(s,x,y,font,wine,'left',-5,930)
      })
    }
    const r=step(t,demo.at-.42,demo.at)
    if (r>0) {
      c.save(); c.beginPath(); c.arc(1440,522,1590*r,0,Math.PI*2); c.clip()
      c.drawImage(images.before,0,0,W,H)
      c.restore()
      circle(1440,522,1590*r,null,'#ebc783',10)
    }
  }
  function subtitle(s) {
    c.font='600 45px '+sans; c.letterSpacing='-1px'
    const w=Math.min(1740,c.measureText(s).width+86)
    c.fillStyle='#301420ed'
    c.beginPath(); c.roundRect((W-w)/2,927,w,99,18); c.fill()
    text(s,960,974,'600 45px '+sans,'#fffdf7','center',-1,w-72)
  }
  function screen(t) {
    const {button,input,result:alert}=shots.rects
    const [w,h]=config.viewport
    const hit=config.action.clickAt
    const pan=step(t,hit+.10,hit+.77)
    // If the action sits in a distant toolbar, keep the whole page until the click.
    const local=Math.abs(button.x-input.x)<input.width*.3 &&
      Math.abs(button.y-input.y)<input.width*.32 && button.width<=input.width*1.2
    const zoom=local?step(t,demo.at+.24,hit-1.38):pan
    const z=mix(W/w,Math.max(W/w,Math.min(5,mix(1216/input.width,1438/alert.width,pan))),zoom)
    const target=mix(input.y-5,alert.y+34,pan)
    const anchor=mix(input.x+input.width/2,alert.x+alert.width/2,pan)
    const x=Math.min(0,Math.max(W-w*z,W/2-anchor*z))
    const center=mix((input.y-5)*W/w,mix(441,620,pan),zoom)
    const y=Math.min(0,Math.max(H-h*z,center-target*z))
    const p=step(t,demo.at+.15,hit-1.38), q=step(t,hit-.94,hit-.19)
    const px=mix(mix(w*.19,input.x+Math.min(44,input.width*.55),p),button.x+button.width*.76,q)
    const py=mix(mix(h*.30,input.y+input.height*.59,p)-Math.sin(p*Math.PI)*58,button.y+button.height*.57,q)
    c.save(); c.translate(x,y); c.scale(z,z)
    const state=t<hit-1.38?'before':t<hit-1.24?'typing':t<hit?'filled':'after'
    c.drawImage(images[state],0,0,w,h)
    c.save()
    c.globalAlpha=zoom
    c.beginPath(); c.rect(0,0,w,h)
    const panel=local?input:alert
    c.roundRect(panel.x-15,0,panel.width+30,h,16)
    c.clip('evenodd')
    c.drawImage(softened[state],0,0,w,h)
    c.restore()
    // Keep original controls and labels visible throughout the camera move.
    c.fillStyle='rgba(40,12,25,'+(.39*zoom)+')'
    c.beginPath(); c.rect(0,0,w,h)
    const box=pan>.5?alert:q>.5?button:input
    c.roundRect(box.x-2,box.y-2,box.width+4,box.height+4,13)
    c.fill('evenodd')
    c.strokeStyle='rgba(161,43,68,'+(.95*zoom)+')'; c.lineWidth=1.6
    c.beginPath(); c.roundRect(box.x-2,box.y-2,box.width+4,box.height+4,13); c.stroke()
    const wave=clamp((t-hit)/.46)
    if(wave>0 && wave<1) circle(px,py,3+wave*32,null,'rgba(168,35,68,'+(1-wave)+')',2)
    c.globalAlpha=step(t,demo.at,demo.at+.12)*(1-pan)
    at(px,py,-.06,(1-.25*Math.exp(-(((t-hit)/.085)**2)))*.86,()=>{
      c.lineJoin='round'
      shape('M0 0 L0 28 L7 21 L13 33 L19 30 L13 19 L24 18 Z',wine,'white',2)
    })
    c.restore()
    c.save(); c.globalAlpha=step(t,demo.at,demo.at+.25)*(1-step(t,hit-.32,hit))
    subtitle(demo.caption); c.restore()
    const wipe=step(t,result.at-.38,result.at)
    if(wipe) {
      c.fillStyle=wine; c.fillRect(0,H*(1-wipe),W,H)
      c.fillStyle='#f1c48d'; c.fillRect(0,H*(1-wipe)-6,W,6)
    }
  }
  function explanation(t) {
    const u=t-result.at, blush='#ffc1b7', foil='#e9c58c'
    c.fillStyle=ramp(c.createLinearGradient(50,0,W,H),['#532032','#6f253a','#4b1e2a'])
    c.fillRect(0,0,W,H)
    flowers(0,0,Math.PI,.52,t); flowers(W,H,0,.49,t)
    const p=step(u,.35,2.13), extension=step(u,1.07,1.5)
    star(960,140,19,foil); line(836,140,915,140,foil); line(1005,140,1084,140,foil)
    reveal(u+.08,()=>text(result.caption,960,250,'500 54px '+sans,cream,'center',-1.5,1370))
    reveal(u+.01,()=>text(result.headline,960,412,'700 117px '+serif,blush,'center',-4,1590))
    line(294,666,1626,666,'#fff7e95c',2)
    for(let i=1;i<40;i++) {
      if(i===20) continue
      const x=294+i*33.3
      line(x,666,x,666-(i%5?12:26),'#fff7e94d')
    }
    line(294,666,294+1332*p,666,foil,7)
    if (p>.5) line(960,666,294+1332*p,666,'#ff949b',8)
    if (p>0 && p<1) circle(294+1332*p,666,10,'#fff5db')
    const xs=[294,960,1626]
    for (const [i,[time,label]] of result.stops.entries()) {
      const x=xs[i], color=i===2?blush:cream
      reveal(u+.05-i*.42,()=>{
        circle(x,666,19,wine,color,4); circle(x,666,8,color)
        text(time,x,590,'62px Georgia',color)
        text(label,x,755,'600 44px '+sans,color,'center',-1,490)
      })
    }
    c.save(); c.globalAlpha=extension
    line(960,830,960,849,blush,3); line(960,849,960+666*extension,849,blush,3)
    line(960+666*extension,830,960+666*extension,849,blush,3)
    star(1293,849,13,blush); c.restore()
    const iris=step(t,end.at-.44,end.at)
    if (iris) {
      c.save(); c.beginPath(); c.arc(960,540,1120*iris,0,Math.PI*2); c.clip()
      c.drawImage(paper,0,0); c.restore()
    }
  }
  function closing(t) {
    c.drawImage(paper,0,0)
    const u=t-end.at, join=out((u+.05)/.98)
    const size=.8+.22*join+.01*u
    flowers(-10,0,Math.PI,size,t); flowers(W,H,0,size,t)
    petals(t)
    at(960,295,0,.92*join,()=>rings(join,u))
    reveal(u-.08,()=>text(end.title,960,524,'700 109px '+serif,wine,'center',-4,1630))
    reveal(u-.28,()=>text(end.caption,960,693,'500 51px '+sans,rose,'center',-1,1470))
    reveal(u-.48,()=>{
      line(679,857,745,857,gold); line(1175,857,1241,857,gold)
      text(end.brand,960,855,'600 24px '+sans,wine,'center',5,390)
    })
  }
  const captions=[intro.lines.join(' '),demo.caption,result.caption+'  ·  '+result.headline,end.title+'  ·  '+end.caption]
  const scenes=[opening,screen,explanation,closing]
  window.frame=(i,t,format='jpeg')=>{
    c.clearRect(0,0,W,H)
    if (shots) scenes[i](t)
    else subtitle(captions[i])
    return canvas.toDataURL('image/'+format,.975).split(',')[1]
  }
}
