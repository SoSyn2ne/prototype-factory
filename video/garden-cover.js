// Four little beds. Draw in order from the far corner towards the viewer.
window.garden = (c,t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const group = (x,y,angle,scale,draw) => {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    c.scale(scale,scale)
    draw()
    c.restore()
  }
  const paint = (p,fill,line,width) => {
    if (fill) { c.fillStyle=fill; c.fill(p) }
    if (line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
  }
  const path = (d,...colors) => paint(new Path2D(d),...colors)
  const oval = (x,y,w,h,...colors) => {
    const p = new Path2D()
    p.ellipse(x,y,w,h,0,0,2*Math.PI)
    paint(p,...colors)
  }
  function tint(g,colors) {
    colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const light = (x,y,a,b,...colors) => tint(c.createLinearGradient(x,y,a,b),colors)
  const glow = (x,y,r,...colors) => tint(c.createRadialGradient(x,y,0,x,y,r),colors)
  const sway = Math.sin(t*3.1)

  // Top surface of the wooden frame and the recessed soil, in plan coordinates.
  const plane = (offset,draw) => {
    c.save()
    c.transform(.935,.4,-.75,.59,-3,32+offset)
    draw()
    c.restore()
  }
  const square = (r,radius,fill,line,width) => {
    const p = new Path2D()
    p.roundRect(-r,-r,r*2,r*2,radius)
    paint(p,fill,line,width)
  }
  plane(100,()=>{
    c.shadowColor='#5f391451'
    c.shadowBlur=24
    c.shadowOffsetY=12
    square(193,16,'#623b20')
  })
  for (const left of [true,false]) {
    c.save()
    c.transform(left?.935:-.75,left?.4:.59,0,1,left?-340:334,left?70:-6)
    for (let i=0;i<2;i++) {
      group(0,i*45,0,1,()=>{
        const wood = left ? ['#f2b66b','#dc8944','#c56a32'] : ['#cb7938','#a54d24','#934526']
        path('M1 0H400V46H7Q1 46 1 39Z',light(0,1,0,46,...wood))
        path('M4 2H398',null,'#ffda91',3)
        path('M4 44H398',null,'#6a361c77',3)
        for (let k=0;k<4;k++) {
          const x=(k*97+i*138)%283+16
          group(x,10+k*8,0,1,()=>path('M0 0Q30 3 60 0T100 0',null,k%2?'#ffe09952':'#6c310f4d',2))
        }
        for (const x of [20,378]) {
          oval(x,23,6,6,'#783c21')
          oval(x,21,4.3,4.3,'#e9c68d')
          path('M'+(x-2)+' 23l4-4',null,'#805946',2)
        }
      })
    }
    c.restore()
  }
  plane(0,()=>{
    square(200,7,light(-200,0,200,0,'#ffdf99','#f5b95d','#ffe5ae'),'#ffe4ad',3)
    square(177,5,light(0,-178,0,178,'#5c331f','#77432b','#8b4929'),'#9a5424',4)
    for(let i=0;i<142;i++) {
      const x=(i*107)%324-161, y=(i*41)%331-165
      oval(x,y,2+i%5,2+i%3,i%3?'#39251c66':'#ffc27f88')
    }
    for(let side=0;side<2;side++) {
      path('M-176 8H176',null,'#3b1d19a6',16)
      path('M-176 0H176',null,'#e69f58',12)
      path('M-176 -5H176',null,'#ffe0a0',4)
      c.rotate(Math.PI/2)
    }
  })

  function leaf(x,y,angle,s,mint=false) {
    group(x,y,angle+sway*.04,s,()=>{
      const colors = mint ? ['#c1eb74','#4aa957','#116447'] : ['#e0f379','#8cc63a','#256527']
      path('M0 1Q-34 -22 -23 -42Q-39 -65 -16 -70Q0 -95 16 -70Q39 -65 23 -42Q34 -22 0 1',
        light(-14,-75,12,-2,...colors),'#284f1730',2)
      path('M0 -3Q-8 -27 0 -68M-4 -26L-17 -41M-3 -38L14 -53',null,'#deff9c99',3)
    })
  }
  function lettuce(x,y,scale) {
    group(x,y,0,scale,()=>{
      oval(4,18,92,49,'#2e1c1299')
      oval(0,0,88,60,glow(-25,-26,102,'#c2ec5d','#449a30','#135a24'))
      for(let ring=0;ring<3;ring++) {
        const n=10-ring*2
        group(0,-ring*10,.025*sway,1,()=>{
          c.scale(1,.76)
          for(let k=0;k<n;k++) {
            const a=k*2*Math.PI/n+.6*ring
            leaf(0,0,a,1.37-ring*.37+.06*Math.sin(k*17),!ring&&k%3!==1)
          }
        })
      }
      oval(1,-20,23,19,glow(-9,-29,34,'#efffa4','#bfdf43','#6ca52b'))
      path('M-18 -28Q7 -34 13 -9Q10 -22 21 -28',null,'#79aa37',3)
    })
  }
  function carrot(x,y,angle,s) {
    group(x,y,angle,s,()=>{
      oval(7,0,35,13,'#371c17a8')
      path('M-23 5C-25 -8 -73 -77 0 -77S25 -8 23 5Q0 17 -23 5',
        glow(-20,-60,82,'#ffce51','#ff8e18','#e2480b','#a1360d'))
      path('M-34 -44l18 3M-29 -23l9 2M32 -33l-14 -1M16 -5l9 -1',null,'#B33F0A99',4)
      path('M-33 -56Q-29 -64 -20 -66',null,'#fff3a5ba',5)
      for(let i=-1;i<2;i++)leaf(0,-68,i*.67,.95-.17*Math.abs(i),i!==0)
    })
  }
  function radish(x,y,s) {
    group(x,y,0,s,()=>{
      oval(6,16,49,22,'#3f211399')
      for(let i=-1;i<2;i++) leaf(0,-41,i*.75,.88-.1*Math.abs(i),true)
      path('M-43 -14C-44 -66 43 -68 43 -14Q46 19 1 33Q-41 26 -43 -14',
        glow(-16,-36,68,'#ff987f','#f53050','#bd0c32','#750c28'))
      path('M-31 11Q-2 23 31 9Q22 26 2 32L-3 40L-4 31Q-24 24 -31 11',
        light(-24,14,18,35,'#fff8dc','#ffd4bd','#d7896a'))
      path('M-30 -26Q-27 -37 -18 -38',null,'#ffe3cbad',6)
    })
  }
  carrot(-54,-95,-.14,.96)
  carrot(13,-69,.19,.9)
  carrot(-49,-32,-.22,.82)
  lettuce(166,12,1)
  lettuce(-176,50,1.04)
  radish(15,98,.93)
  radish(-39,139,.89)
  radish(67,143,.95)

  // The spout pivots around the same point as the first falling drops.
  const tipX=48, tipY=-178+4*Math.sin(t*2)
  group(tipX,tipY,-.51+.045*sway,1,()=>{
    const metal=light(95,0,245,0,'#16797a','#4bc8be','#24a4a0','#08656a')
    path('M231 10C337 -6 294 125 224 108',null,'#0c666a',22)
    path('M231 6C331 -8 292 116 227 103',null,'#41bdb4',11)
    path('M104 90L13 6L18 -7L118 58',light(64,24,49,52,'#98ece0','#24ada5','#05616a'))
    path('M0 -32Q18 -31 34 3L17 20Q-10 17 -19 7Z',light(0,-21,5,14,'#ffc564','#f09324','#bb5a15'))
    group(-9,-12,.5,1,()=>{
      oval(0,0,10,24,'#764425','#ffe383',4)
      for (let i=-1;i<2;i++) oval(0,i*12,2,3,'#edcc89')
    })
    path('M96 2H246V113C246 150 96 150 96 113Z',metal)
    path('M96 83C101 120 241 120 246 83V98C240 131 102 131 96 98Z',light(96,0,246,0,'#e29c34','#ffe794','#d78e29'))
    path('M96 113C96 150 246 150 246 113',null,'#0b686b',7)
    oval(171,2,75,25,'#7cdbcd','#138684',4)
    oval(171,1,57,16,'#0e5b63')
    path('M125 7C127 -65 209 -65 219 7',null,'#158783',16)
    path('M121 6C118 -62 206 -64 213 7',null,'#7ae3ca',6)
    path('M119 39V71',null,'#b8fbea88',7)
  })
  for(let i=0;i<6;i++) {
    const p=(t*1.54+i*.387)%1
    const x=tipX-16-(48+28*(i%3))*p
    const y=tipY-8+38*p+97*p*p
    group(x,y,.42,Math.sin(Math.PI*p)**.45,()=>{
      path('M0 -17C-6 -8 -15 10 0 11C15 10 6 -8 0 -17',light(-9,-4,7,9,'#83e9ff','#31b7dc','#1283ac'))
      oval(-2,1,2.7,4,'#dcfaff')
    })
  }
  c.restore()
}
