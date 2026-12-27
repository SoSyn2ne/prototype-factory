// A moonlit garden printed behind the clear, ribbed spine of a jewel case.
window.repocd=(c,t)=>{
  c.save()
  c.lineCap=c.lineJoin='round'
  const tau=2*Math.PI, wave=Math.sin(2*t)
  const ink='#271745', lemon='#fff2a6'
  function paint(p,fill,line,width) {
    if(fill) { c.fillStyle=fill; c.fill(p,'evenodd') }
    if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
    return p
  }
  const path=(d,...style)=>paint(new Path2D(d),...style)
  function box(x,y,w,h,r,...style) {
    const p=new Path2D()
    p.roundRect(x,y,w,h,r)
    return paint(p,...style)
  }
  function dot(x,y,r,...style) {
    const p=new Path2D()
    p.arc(x,y,r,0,tau)
    return paint(p,...style)
  }
  function tint(g,...colors) {
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const light=(x,y,u,v,...colors)=>tint(c.createLinearGradient(x,y,u,v),...colors)
  function spark(x,y,r,color) {
    c.save()
    c.translate(x,y)
    const s=r*(1+.16*Math.sin(t*4+x))
    c.scale(s,s)
    path('M0-1Q.1-.08.82 0Q.1.08 0 1Q-.1.08-.82 0Q-.1-.08 0-1',color)
    c.restore()
  }
  function shadow(blur,dy,draw) {
    c.save()
    c.shadowColor='#29135466'
    c.shadowBlur=blur
    c.shadowOffsetY=dy
    draw()
    c.restore()
  }

  c.save()
  c.translate(-71,-46)
  c.rotate(-.176+.018*wave)
  const glass=light(-245,-195,212,244,'#f7ffff','#9d8fc2','#fff','#b8c4f4','#67588a')
  shadow(31,17,()=>box(-244,-213,492,449,10,ink))
  box(-244,-224,492,451,9,glass,'#524373',3)
  box(-239,-219,482,439,5,'#544c79','#fff',3)
  box(-236,-216,41,432,3,light(0,-214,0,218,'#372961','#211439','#716391','#1b113a'))
  for(let x=-233;x<-197;x+=5) box(x,-211,2,423,1,'#dad5ff63')
  for(const y of [-205,179]) box(-238,y,44,26,2,'#20143a','#9288bd',2)

  c.save()
  c.clip(box(-190,-213,426,426,1,light(0,-180,0,117,'#191345','#4834a1','#c475c8','#ffc794')))
  dot(-116,-140,110,tint(c.createRadialGradient(-116,-140,0,-116,-140,110),'#ffbb9c60','#ffcc8400'))
  for(let i=0;i<91;i++) {
    const x=(i*131)%421-186, y=(i*i*17)%257-210
    if(y<-108||x>48||x<-147) dot(x,y,1+i%3*.7,'#fff9d8c9')
  }
  path('M-108-182A42 42 0 1 0-73-127A37 37 0 0 1-108-182',lemon)
  for(const [x,y,r] of [[-86,-158,13],[-166,-70,9],[-15,-152,16],[37,-118,9],[140,-183,13],[186,-100,20]]) spark(x,y,r,lemon)
  path('M62-121L145-166L65-115Z',light(62,-120,145,-166,'#ffeada','#fff0'))
  spark(61,-118,13,'#fff')

  // The code mark sits above a winding stream and two layers of foothills.
  shadow(10,5,()=>{
    path('M-107-73L-143-43L-107-13M-16-73L20-43L-16-13',null,'#fffcf1',18)
    path('M-45-87L-78 1',null,lemon,16)
  })
  path('M-200 4Q-161-11-95 42Q-22 16 6 40Q68-7 136-17L240 6V220H-200Z','#7250ab')
  path('M-200-19C-119 9-157 48-52 60Q39 69 84 11L230-17V220H-200Z','#3c2c79')
  path('M-98 53C48 65-140 78-38 91S16 151-9 189H-87C13 125 14 119-61 104S-17 64-98 53',light(0,55,0,175,'#fff5b1','#f195e0','#7ebeff'))
  path('M-190 38Q-138 32-115 93Q-22 120-5 216H-200Z M-4 134Q72 104 72 15L236-37V217H-19Z','#1a1949')
  for(let i=0;i<29;i++) {
    c.save()
    const x=i*67%293-193, angle=.85*Math.sin(i*5)
    c.translate(x,222)
    c.rotate(angle)
    const h=Math.min(65+i*67%118,87+.48*Math.abs(x+130*Math.sin(angle)+48))
    c.scale(1,h/100)
    path('M0 0Q-27-49 0-100Q31-61 0 0',i%2?'#217782':'#4062a1')
    path('M0 0Q-7-49 0-89',null,'#70e2b0',1.6)
    c.restore()
  }
  for(const [x,y,r,color] of [[-174,14,16,'#ffb6e9'],[-137,65,25,'#ffa2e2'],[-89,123,18,'#ffc669'],[-169,156,31,'#afacff'],[-40,181,26,'#ff8ad0'],[-110,197,12,lemon],[32,77,29,'#96e4ff']]) {
    path(`M${x} ${y}q-12 45 18 114`,null,'#85dbba',3)
    c.save()
    c.translate(x,y)
    c.rotate(x)
    c.scale(r/25,r/25)
    for(let j=0;j<5;j++) {
      path('M0 1Q-18-14 0-27Q18-14 0 1',color)
      c.rotate(tau/5)
    }
    dot(0,0,7,lemon,ink,2)
    c.restore()
  }
  for(let i=0;i<23;i++) spark((i*97)%211-188,(i*53)%168+36,i%4?5:10,'#fff8bc')
  path('M-190-69L-94-213H-42L-190 12Z M-190 36L-25-213H-11L-190 58Z','#fff1')
  c.restore()
  path('M-191 211V-214H234M-236-219H-191',null,'#fff9',3)
  path('M-239 224H220M-241-194V170',null,'#f5eeff',3)
  c.restore()

  // A real opening through every layer lets the background show through the hub.
  const slide=.5-.5*Math.cos(Math.min(t,2.1)*Math.PI/2.1)
  c.save()
  c.translate(109+65*slide,66+39*slide+4*wave)
  function ring(radius,hole,fill,line,width) {
    const p=new Path2D()
    for(const r of [radius,hole]) { p.moveTo(r,0); p.arc(0,0,r,0,tau) }
    paint(p,fill,line,width)
  }
  const chrome=light(-170,-160,167,176,'#fff','#655488','#c3d1f4','#fff','#574480','#b4b5ff')
  shadow(23,14,()=>ring(213,27,chrome,ink,3))
  const spectrum=tint(c.createConicGradient(-.38+.28*Math.sin(t*1.7),0,0),
    '#a398d4','#fff','#ffcae6','#ffbba0','#fffbaa','#6aebd6','#77cfff','#9874f6',
    '#e2bfff','#faf9ff','#fff','#acacf1','#7768bb','#d5cbf7','#fff','#f4ffbf',
    '#7dffd9','#66c8ff','#a28afb','#ff9ace','#ffe4ea','#fff','#d8d5ff','#a398d4')
  ring(207,67,spectrum,'#ffffffe6',3)
  for(let r=76;r<205;r+=3) dot(0,0,r,null,r%2?'#ffffff3d':'#4a21791a',.9)
  dot(0,0,201,null,'#4832879e',1)
  ring(71,55,light(-47,-54,41,52,'#685198','#2d1b58','#8878d6','#351f64'),ink,2)
  ring(54,29,chrome,'#f3f6ff',3)
  dot(0,0,43,null,'#7e74ac',2)
  spark(128,-145,37,'#fff')
  spark(-135,99,24,'#fff')
  c.restore()
  spark(247,-203,35,'#7352d5')
  spark(291,-236,15,'#a977dd')
  spark(-175,253,30,'#7760d9')
  c.restore()
}
