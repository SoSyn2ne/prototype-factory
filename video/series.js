// Product films share a camera and typography. Controls and results come from the demo itself.
async function studio(config, shots) {
  const {art, action, palette:[paper, ink, accent, glow], scenes:{intro,demo,result,end}} = config
  const [w,h] = config.viewport
  const W=1920, H=1080
  const canvas=document.createElement('canvas')
  canvas.width=W; canvas.height=H
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const images={}
  await Promise.all(Object.keys(shots ?? {}).filter(k=>k!=='rects').map(async key=>{
    const img=new Image()
    img.src=shots[key]
    await img.decode()
    images[key]=img
  }))
  const clamp=v=>Math.max(0,Math.min(1,v))
  const mix=(a,b,u)=>a+(b-a)*u
  const progress=(t,a,b)=>.5-.5*Math.cos(Math.PI*clamp((t-a)/(b-a)))
  const serif=['guestbook','planet','nudge'].includes(art)
  function group(x,y,s,draw,alpha=1,angle=0) {
    c.save()
    c.globalAlpha*=alpha
    c.translate(x,y); c.rotate(angle); c.scale(s,s)
    draw()
    c.restore()
  }
  function text(str,x,y,size,color,maxWidth,align='center',weight=750,display=false,space=-.035*size) {
    c.fillStyle=color
    c.textBaseline='middle'; c.textAlign=align
    c.font=weight+' '+size+'px '+(display&&serif?'"Noto Serif KR", serif':'"Noto Sans KR", sans-serif')
    c.letterSpacing=space+'px'
    c.fillText(str,x,y,maxWidth)
  }
  function rise(t,draw){
    const v=1-(1-clamp(t/.68))**4
    if(v>0) group(0,55*(1-v),1,draw,v)
  }
  function box(x,y,width,height,r,color) {
    c.beginPath(); c.roundRect(x,y,width,height,r)
    c.fillStyle=color; c.fill()
  }
  function dot(x,y,r,color){
    c.fillStyle=color
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill()
  }
  function spark(x,y,r,fill) {
    group(x,y,r,()=>{
      c.fillStyle=fill
      c.fill(new Path2D('M0 -1 Q.1 -.08 .8 0 Q.1 .08 0 1 Q-.1 .08 -.8 0 Q-.1 -.08 0 -1'))
    })
  }
  const dark=['gpu','planet','thermal','queue','radar','captions','booth','ramp','lanternhunt'].includes(art)
  function background(t,center=1390) {
    c.fillStyle=paper; c.fillRect(0,0,W,H)
    const aura=c.createRadialGradient(center,480,55,center,480,790)
    aura.addColorStop(0,glow+'a8'); aura.addColorStop(1,glow+'00')
    c.fillStyle=aura; c.fillRect(0,0,W,H)
    if(art==='gpu'){
      c.fillStyle='#89deff0c'
      for(let n=0;n<W;n+=68)c.fillRect(n,0,1,H)
      for(let n=0;n<H;n+=68)c.fillRect(0,n,W,1)
    }
    if(art==='planet') {
      for(let n=1;n<=225;n++){
        const x=(n*1589.8)%W,y=(n*n*31.927)%H
        const r=(1+Math.cos(n+t*2)*.46)*(n%4?.9:2)
        if(n%15===0) spark(x,y,8*r,'#fff4cf')
        else dot(x,y,r,'#ffefd998')
      }
    }
    if(!dark) {
      for (let i=0;i<8;i++){
        const x=[90,170,890,1800,1590,1050,630,1830][i], y=[310,962,127,187,954,834,902,720][i]
        spark(x,y+14*Math.sin(i+t*1.8),12+i%3*7,i%3?glow:accent+'91')
      }
    }
  }

  // The postcard's ringed planet turns independently of the card shown in the browser.
  function planet(ctx,t) {
    const ring=front=>{
      for(const [r,width,color] of [[395,2,'#ffe9ad'],[374,18,'#ffad89'],[353,5,'#ffe5bd'],[336,9,'#ff94c4']]){
        ctx.beginPath()
        ctx.ellipse(0,0,r,.21*r,0,front?0:Math.PI,front?Math.PI:2*Math.PI)
        ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke()
      }
    }
    group(0,0,1,()=>{
      ring(false)
      const g=c.createRadialGradient(-104,-129,10,-23,-13,270)
      ;['#fff6d5','#ffb07e','#f67ba6','#8752c8','#493275'].forEach((color,i)=>g.addColorStop(i/4,color))
      group(0,0,1,()=>{
        c.shadowColor='#ff91cd'; c.shadowBlur=73
        dot(0,0,236,g)
        c.clip(); c.shadowBlur=0
        for(let i=0;i<45;i++) {
          c.beginPath()
          c.ellipse(0,-330+i*12,262,66+Math.sin(.8*t+i)*8,0,0,Math.PI)
          c.lineWidth=2+12*Math.sin(32*i)**6
          c.strokeStyle=i%3?'#ffede23b':'#5d205128'; c.stroke()
        }
      })
      ring(true)
      const a=3.8+t*.95
      dot(379*Math.cos(a),376*Math.sin(a),24,'#fff5de')
      dot(379*Math.cos(a)+5,376*Math.sin(a)+2,21,'#ffb782')
    },1,-.38+.05*Math.sin(t))
    spark(247,-231,39,'#fffabb')
    spark(-199,259,24,'#fffabb')
  }
  const illustration=art==='planet'?planet:window[art]
  function opening(t) {
    background(t)
    group(1390,530+12*Math.sin(2*t),1.01-.10*Math.exp(-2.2*t),()=>illustration(c,t))
    const x=180
    spark(x+14,241,17,accent)
    box(x+48,240,86,3,1,accent)
    text(intro.kicker,x+165,241,28,accent,575,'left',700,false,6)
    intro.lines.forEach((line,i)=>rise(t+.22-i*.205,()=>{
      text(line,x-5,396+i*161,123,i===1?accent:ink,835,'left',800,true)
    }))
    const p=progress(t,demo.at-.4,demo.at)
    if(p>0)group(0,0,1,()=>{
      c.beginPath(); c.arc(1390,530,p*1520,0,Math.PI*2); c.clip()
      c.drawImage(images.before,0,(H-h*W/w)/2,W,h*W/w)
    })
  }
  function subtitle(str){
    const width=Math.min(1730,Math.max(500,str.length*42+100))
    box((W-width)/2,916,width,110,26,'#10101bf2')
    text(str,960,968,47,'#fff',width-74,'center',650)
  }
  function screen(t) {
    const {input,button,result:target}=shots.rects
    const hit=action.clickAt
    const onInput=progress(t,demo.at+.1,hit-1.52)
    const onButton=action.button?progress(t,hit-.91,hit-.18):0
    const onResult=progress(t,hit+.06,hit+.79)
    const center=(b,k)=>k==='x'?b.x+b.width/2:b.y+b.height/2
    const follow=k=>mix(mix(center(input,k),center(button,k),onButton),center(target,k),onResult)
    const zoom=mix(W/w,mix(Math.min(config.camera?.inputMax ?? (art==='peel'?2:3.45),1480/Math.max(input.width,button.width)),
      Math.min(config.camera?.resultMax ?? 4.5,1510/target.width,878/target.height),onResult),onInput)
    const offset=art==='margin'?105*onInput*(1-onButton):0
    const focusY=art==='thermal'?790:art==='guestbook'?575:452
    const tx=Math.max(W-w*zoom,Math.min(0,W/2-(follow('x')-offset)*zoom))
    const ty=Math.max(H-h*zoom,Math.min(0,mix((H-h*zoom)/2,mix(focusY,535,onResult)-follow('y')*zoom,onInput)))
    const {click,stops}=input
    const firstHit=action.button?hit-1.45:hit
    const step=stops && Math.round(progress(t,hit-1.5,action.button?hit-1:hit)*(stops.length-1))
    let state=t<hit-1.53?'before':t<hit-1.16?'typing':t<hit?'filled':'after'
    if(click) state=t<firstHit?'before':t<hit?'filled':'after'
    if(stops) state=!step?'before':step<stops.length-1?'stop-'+step:t<hit&&action.button?'filled':'after'
    group(tx,ty,zoom,()=>{
      c.drawImage(images[state],0,0,w,h)
      const area=onResult>.5?target:onButton>.5?button:input
      const reveal=onInput*(1-Math.sin(Math.PI*onButton))*(1-Math.sin(Math.PI*onResult))
      group(0,0,1,()=>{
        c.beginPath(); c.rect(0,0,w,h)
        c.roundRect(area.x-5,area.y-5,area.width+10,area.height+10,14)
        c.fillStyle=stops&&area===input?'#0b071514':'#0b071535'; c.fill('evenodd')
        c.beginPath(); c.roundRect(area.x-5,area.y-5,area.width+10,area.height+10,14)
        c.strokeStyle=accent; c.lineWidth=2; c.stroke()
      },reveal)
      const offsetX=stops?(stops[step].ratio-.5)*(input.width-16):click?0:input.width*.25
      const pointer=k=>click||stops?mix(center(input,k),center(button,k),onButton):follow(k)
      const px=mix(w*.25,pointer('x')+mix(offsetX,button.width*.25,onButton),onInput)
      const py=mix(h*.3,pointer('y')+6,onInput)
      const tap=click && t<hit?firstHit:hit
      const wave=progress(t,tap,tap+.55)
      if((action.button||click) && wave>0 && wave<1) {
        c.beginPath(); c.arc(px,py,5+30*wave,0,Math.PI*2)
        c.lineWidth=3; c.strokeStyle='#fff'; c.stroke()
      }
      group(px,py,.91-.22*Math.exp(-(((t-tap)/.09)**2)),()=>{
        const pointer=new Path2D('M0 0 L0 27 L8 20 L14 32 L20 29 L14 17 L25 17 Z')
        c.strokeStyle='white'; c.lineWidth=2.2; c.lineJoin='round'; c.stroke(pointer)
        c.fillStyle='#151925'; c.fill(pointer)
      },1-onResult,-.11)
    })
    group(0,0,1,()=>subtitle(demo.caption),progress(t,demo.at,demo.at+.25)*(1-progress(t,hit-.3,hit)))
    const wipe=progress(t,result.at-.32,result.at)
    if(wipe) box(0,H*(1-wipe),W,H,0,paper)
  }
  function explanation(t){
    const u=t-result.at
    background(t,1490)
    const chart=result.breakdown
    if(chart) {
      rise(u+.05,()=>text(result.caption,960,219,55,ink,1550,'center',560))
      rise(u-.04,()=>text(result.headline,960,387,118,accent,1610))
      chart.forEach(([label,value],i)=>{
        const x=960+(i-(chart.length-1)/2)*1440/chart.length
        rise(u-i*.27-.22,()=>{
          box(x-637/chart.length,584,1274/chart.length,192,28,dark?'#dcfff115':'#ffffffa6')
          text(label,x,631,38,ink,1120/chart.length,'center',520)
          text(value,x,705,56,accent,1120/chart.length)
        })
      })
      rise(u-1,()=>text(result.note,960,873,36,ink,1470,'center',500))
    }else{
      const area=shots.rects.result
      const scale=Math.min(844/area.width,740/area.height)
      const bw=area.width*scale,bh=area.height*scale
      rise(u,()=>text(result.caption,162,401,48,ink,680,'left',550))
      rise(u-.16,()=>text(result.headline,153,545,96,accent,700,'left',800,true))
      rise(u-.35,()=>text(result.note,162,689,40,ink,697,'left',550))
      group(1340,540,.94+.06*progress(u,0,.8),()=>{
        c.shadowColor='#23143435'; c.shadowBlur=78; c.shadowOffsetY=24
        box(-bw/2,-bh/2,bw,bh,24,paper)
        c.shadowBlur=0; c.shadowOffsetY=0
        c.clip()
        const src=images.after, d=src.width/w
        c.drawImage(src,area.x*d,area.y*d,area.width*d,area.height*d,-bw/2,-bh/2,bw,bh)
      },progress(u,0,.44),.024*Math.sin(u*1.6))
    }
    const r=progress(t,end.at-.42,end.at)
    if(r) group(0,0,1,()=>{
      c.beginPath(); c.arc(960,303,1360*r,0,Math.PI*2); c.clip()
      background(t,960)
    })
  }
  function closing(t){
    const u=t-end.at
    background(t,960)
    const p=1-(1-clamp((u+.07)/.76))**4
    group(960,267,.46*p,()=>illustration(c,t),p)
    rise(u-.08,()=>text(end.title,960,551,114,ink,1580,'center',800,true))
    rise(u-.25,()=>text(end.caption,960,710,56,accent,1630,'center',630))
    rise(u-.44,()=>{
      box(638,875,87,2,1,ink); box(1195,875,87,2,1,ink)
      text(end.brand,960,874,27,ink,414,'center',620,false,5)
    })
  }
  const parts=[opening,screen,explanation,closing]
  const captions=[intro.lines.join(' '),demo.caption,result.headline,end.title+'  ·  '+end.caption]
  window.frame=(i,t,format)=>{
    c.clearRect(0,0,W,H)
    if(shots) parts[i](t)
    else subtitle(captions[i])
    return canvas.toDataURL('image/'+format,.96).split(',')[1]
  }
}
