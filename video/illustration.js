// Original stationery illustrations. All coordinates use a 1920 × 1080 stage.
function artwork(c) {
  const tau = Math.PI * 2
  const wine = '#572332', rose = '#ad394c', gold = '#a67b43'
  const serif = '"Noto Serif KR","Batang",serif'
  const sans = '"Noto Sans KR","Malgun Gothic",sans-serif'
  function at(x, y, angle, scale, draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    c.scale(scale,scale)
    draw()
    c.restore()
  }
  function shape(data, fill, stroke, width=1) {
    const p = new Path2D(data)
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
  }
  function circle(x,y,r,fill,stroke,width=1) {
    c.beginPath()
    c.arc(x,y,r,0,tau)
    if (fill) { c.fillStyle=fill; c.fill() }
    if (stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke() }
  }
  function ramp(g, colors) {
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function star(x,y,r,color) {
    at(x,y,0,r/20,()=>shape('M0 -26 Q2 -3 20 0 Q2 3 0 26 Q-2 3 -20 0 Q-2 -3 0 -26',color))
  }

  // Save the fine details once per browser page.
  function stamp(w,h,draw) {
    const target = document.createElement('canvas')
    target.width=w; target.height=h
    const main=c
    c=target.getContext('2d')
    draw()
    c=main
    return target
  }
  let seed=31963
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const paper = stamp(1920,1080,()=>{
    const pixels=c.createImageData(1920,1080)
    for (let i=0;i<pixels.data.length;i+=4) {
      const n=5*(random()+random()-1)
      pixels.data[i]=253+n; pixels.data[i+1]=247+n
      pixels.data[i+2]=235+n; pixels.data[i+3]=255
    }
    c.putImageData(pixels,0,0)
    c.fillStyle=ramp(c.createLinearGradient(30,0,1900,1080),['#f2b7b333','#ffffff08','#f5a49e32'])
    c.fillRect(0,0,1920,1080)
  })

  function blossom(x,y,r,angle,pale) {
    const pink = pale ? ['#de9785','#ffe2cd','#fff8e8'] : ['#9b2d43','#d45b68','#f6998d']
    at(x,y,angle,r/100,()=>{
      for (let k=0;k<2;k++) for (let i=0;i<7;i++) {
        at(0,0,(i+k*.48)*tau/7+.11*random(),(k?.64:1)*(.87+.24*random()),()=>{
          const tone=ramp(c.createLinearGradient(0,0,0,-102),pink)
          shape('M0 3 C-20 -15 -67 -68 -34 -90 Q-23 -105 -6 -95 Q6 -106 19 -99 Q47 -97 45 -69 Q46 -22 0 3',tone,'#a044493d',1)
          for(let j=-5;j<=5;j++) {
            const end=-55-random()*34
            shape('M0 0 Q'+(j*10)+' -34 '+(j*5)+' '+end,null,j%2?'#fffbe638':'#89273320',.9)
          }
        })
      }
      circle(0,0,14,wine)
      for(let j=0;j<38;j++) at(0,0,j*2.4,1,()=>{
        const v=11+random()*18
        shape('M0 0 L0 -'+v,null,'#853626',1.3)
        circle(0,-v,1.5+random()*1.8,j%2?'#e8af55':'#ffe6a8')
      })
    })
  }
  function sprig(x,y,angle,size) {
    at(x,y,angle,size,()=>{
      shape('M0 0 Q62 -180 2 -400',null,'#817645',2.7)
      for(let i=0;i<9;i++) {
        const f=(i+1)/10, sign=i%2?1:-1
        at(122*f*(1-f),-360*f-40*f*f,sign*(1.4-.8*f)-.34*f,1.26-.65*f,()=>{
          const colors=i%3?['#918853','#575f46']:['#adb283','#727853']
          shape('M0 2 C-43 -39 -20 -87 4 -130 Q38 -45 0 2',ramp(c.createLinearGradient(0,-130,0,0),colors))
          shape('M0 2 Q-3 -54 4 -130 Q38 -45 0 2','#ffdf952e')
          shape('M0 4 Q-4 -51 3 -121',null,'#e1d99c99',1.2)
        })
      }
    })
  }
  const bouquet=stamp(760,680,()=>{
    sprig(670,690,-1.35,1.32); sprig(715,680,-.86,1.25)
    sprig(744,630,-.25,1.28); sprig(530,700,-1.49,.98)
    sprig(755,465,-.04,.91); sprig(607,721,-.99,.93)
    blossom(398,608,83,.3,true); blossom(692,340,100,.5,true)
    blossom(710,627,159,.23,true); blossom(561,487,145,.66,false)
    blossom(330,516,38,.24,false); blossom(611,266,37,.36,false)
  })
  function flowers(x,y,angle,size,t) {
    at(x,y,angle+.018*Math.sin(t*1.85),size,()=>c.drawImage(bouquet,-760,-680))
  }
  function petals(t) {
    for(let i=0;i<10;i++) {
      const x=(i*739+168+31*t+43*Math.sin(t+i))%2040-60
      const y=(i*503+242+61*t)%1220-70
      if (x>105&&x<1800&&y>175&&y<900) continue
      at(x,y,i*2+t*.7,.64+.47*Math.cos(t*2+i),()=>{
        shape('M-21 6 Q-4 -22 23 -5 Q13 15 -21 6',ramp(c.createLinearGradient(-12,0,22,0),['#f3b2a4','#c74d62']))
      })
    }
  }
  const brass=['#865823','#f6dea0','#b5813d','#f8dc9b','#906126','#ffebbc','#a16f33']
  const dial=stamp(960,960,()=>at(480,456,0,1,()=>{
    c.shadowColor='#702d243b'; c.shadowBlur=68; c.shadowOffsetY=30
    circle(0,0,372,'#edcfaa')
    c.shadowColor='transparent'
    circle(0,0,374,ramp(c.createLinearGradient(-373,-180,373,180),brass),'#977039',2)
    circle(0,0,365,null,'#fff2ba',2.6)
    circle(0,0,360,ramp(c.createLinearGradient(0,-358,0,358),[wine,'#a6454b',wine]))
    circle(0,0,344,ramp(c.createRadialGradient(-80,-110,8,0,0,345),['#fffefa','#fff9ed','#fae9d3']),gold,5)
    circle(0,0,330,null,'#b49469',1.5)
    circle(0,0,220,null,'#c69a5755',1)
    for(let i=0;i<60;i++) at(0,0,i*tau/60,1,()=>{
      c.fillStyle=i%5?'#b4925a':wine
      const w=i%5?2:5
      c.fillRect(-w/2,-321,w,i%5?10:23)
    })
    for(let i=1;i<=12;i++) {
      c.font='52px Georgia'; c.fillStyle=wine
      c.textAlign='center'; c.textBaseline='middle'
      c.fillText(i,265*Math.sin(tau*i/12),-265*Math.cos(tau*i/12)+1)
    }
  }))
  function clock(minutes,t) {
    c.drawImage(dial,-480,-456)
    const angle=tau*(minutes%60)/60
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,219,-Math.PI/2,angle-Math.PI/2)
    c.fillStyle='#e96e693d'; c.fill()
    at(0,0,minutes*tau/720,1,()=>{
      shape('M-6 32 L-13 -132 L0 -196 L13 -132 L6 32Z',wine)
      shape('M0 -190 L0 17 L-9 -131Z','#884455')
    })
    at(0,0,angle,1,()=>{
      shape('M-5 45 L-8 -216 L0 -302 L8 -216 L5 45Z',rose)
      circle(0,38,11,rose)
    })
    circle(0,0,18,ramp(c.createLinearGradient(-19,0,19,0),brass),wine,2)
    circle(0,0,6,wine)
    star(292,-227,16+9*Math.sin(3*t),'#fff8db')
  }
  function rings(join,t) {
    const foil=ramp(c.createLinearGradient(-146,-55,152,40),brass)
    for(const i of [-1,1]) {
      const x=i*(49+(1-join)*76)
      circle(x,0,79,null,'#986330',16)
      circle(x,0,79,null,foil,13)
      circle(x,0,76,null,'#fff1b58c',2)
    }
    if(join>.99) {
      c.beginPath(); c.arc(-49,0,79,.62,1.22)
      c.strokeStyle=foil; c.lineWidth=14; c.stroke()
    }
    star(106,-61,22+7*Math.sin(t*4),'#f9d487')
    star(130,-97,10,rose)
    star(-126,45,12,gold)
  }
  return {at,shape,circle,ramp,paper,flowers,petals,star,clock,rings,wine,rose,gold,serif,sans}
}
