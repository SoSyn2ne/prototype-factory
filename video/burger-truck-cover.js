// A burger sign on springs above a little lunch wagon.
window.burgerday = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const ink='#44261d', tomato='#ae3320', cream='#fff1d2', gold='#ffc348'
  const u=t>=12?t-12:t
  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line=ink,width=6) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
  }
  const path=(d,...style)=>paint(new Path2D(d),...style)
  function rect(x,y,w,h,r,...style) {
    const p=new Path2D()
    p.roundRect(x,y,w,h,r)
    paint(p,...style)
  }
  function oval(x,y,rx,ry,...style) {
    const p=new Path2D()
    p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    paint(p,...style)
  }
  function shade(y,end,...colors) {
    const g=c.createLinearGradient(0,y,0,end)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  function shine(x,y,size) {
    group(x,y,0,()=>{
      const k=size*(1+.19*Math.sin(u*5+x))
      c.scale(k,k)
      path('M0-1Q.15-.11.8 0Q.13.11 0 1Q-.13.11-.8 0Q-.15-.11 0-1','#fffbe4',tomato,.10)
    })
  }

  // Three curls of steam rise at offset intervals.
  for(const [i,x] of [-142,-85,-28].entries()) {
    const p=(u*.74+i*.29)%1
    group(x+7*Math.sin(p*7),-251-64*p,.12*Math.sin(p*6),()=>{
      c.globalAlpha*=Math.sin(Math.PI*p)
      path('M0 0C17-20-18-24 2-49',null,tomato,9-4*p)
    })
  }
  oval(5,276,340,38,'#b350282e',null)
  oval(3,273,288,23,'#77302554',null)
  for(const x of [-166,-8]) rect(x,-128,18,65,4,gold)
  const bounce=Math.sin(4*u)
  group(-86,-189+6*bounce,-.045+.025*bounce,()=>{
    // Toasted bun, patty, cheese, lettuce, tomato and sesame.
    rect(-135,40,270,56,30,shade(40,96,'#ffd974','#eb7824'))
    path('M-104 81Q-93 85-76 85H58',null,'#ffd978',5)
    rect(-143,20,286,45,23,shade(20,65,'#ca6939','#713124'))
    for(let i=0;i<9;i++) oval(-113+28*i,50-i%2*9,5,3,'#ffb867',null)
    path('M-132 13H127L115 33H57L23 56L-17 33H-127Z',gold,ink,5)
    path('M-128-14C-167-12-161 36-127 21Q-102 8-84 25Q-68 44-45 24Q-26 9-1 22Q24 37 43 17Q56 6 79 21Q102 40 115 23C152 41 169-11 122-15Z','#78b44b',ink,6)
    rect(-130,-32,260,34,17,'#ef4f2f')
    path('M-139-27C-128-127 127-127 139-27Q143-10 115-10H-115Q-143-10-139-27Z',shade(-103,-10,'#ffe791','#ffaf35','#e76e23'),ink,8)
    path('M-118-40Q-100-73-43-78',null,'#fff1bd',8)
    for(const [x,y,r] of [[-81,-45,-.45],[-47,-60,.6],[-19,-35,-.4],[0,-74,-.4],[17,-52,.5],[49,-35,-.4],[62,-60,.2],[97,-42,.55]]) {
      group(x,y,r,()=>oval(0,0,8,3.6,'#fff5c1',null))
    }
  })
  for(const [x,y,r] of [[-282,-187,34],[117,-226,29],[248,-112,20],[-307,-121,13]]) shine(x,y,r)
  path('M89-149l34-22M107-125l49-6M112-103l31 6',null,tomato,7)

  // Enamel body, curved windshield, door, bumper and chrome trim.
  const red=shade(74,225,'#fb6137','#db3822',tomato)
  rect(-291,174,577,53,18,ink)
  path('M72-42H198Q237-42 250-4L279 80Q326 84 326 120V198Q326 218 304 218H72Z',cream,ink,8)
  rect(-308,-85,406,304,28,cream,ink,8)
  path('M-304 87H283Q322 90 322 120V190Q322 214 300 214H-280Q-304 214-304 188Z',red,null)
  path('M-302 102H320M-302 190H319',null,gold,7)
  rect(-329,186,58,36,10,cream)
  rect(273,184,63,37,10,cream)
  rect(-321,135,19,34,6,gold,ink,5)
  rect(293,123,36,43,13,gold)
  path('M316 134v16',null,'#fffbe3',7)
  rect(90,193,57,33,7,'#d4bf9e')
  path('M98-57V193M115 167V-11Q115-22 126-22H199Q220-22 230-3L257 77V160',null,ink,4)
  path('M132 56V1Q132-6 142-6H201Q209-6 215 5L237 56Q240 64 229 64H140Q132 64 132 56Z',shade(-4,64,'#468685','#9ee3d0'))
  path('M142 53L185 2H206L162 53ZM178 53L212 14L216 23L191 53Z','#fcffff9c',null)
  path('M246 68L270 52',null,ink,7)
  rect(262,23,25,42,9,cream,ink,5)
  rect(130,80,41,12,6,cream,ink,4)
  for(const x of [-198,210]) {
    oval(x,216,72,72,ink)
    oval(x,216,55,55,cream,ink,4)
    oval(x,216,38,38,tomato,ink,5)
    oval(x,216,21,21,gold,ink,5)
    oval(x-5,210,7,5,'#ffefad',null)
    group(x,216,0,()=>{
      path('M-77 0A77 77 0 0 1 77 0H60A60 60 0 0 0-60 0Z','#f4814a',ink,5)
    })
  }

  // Sliding service window and a warm, striped scalloped awning.
  rect(-279,-45,342,150,12,'#633929')
  rect(-267,-32,318,116,7,shade(-23,84,'#693d2e','#cb7243'),null)
  for(const x of [-249,-211,-19,20]) {
    path('M'+x+' 0v25',null,ink,4)
    oval(x,26,8,9,'#fff1ac',ink,3)
  }
  // A little cook peeks out from behind the serving counter.
  group(-113,54+2*bounce,.055*bounce,()=>{
    rect(-42,19,84,23,11,cream,ink,5)
    rect(-27,28,54,14,6,tomato,ink,4)
    oval(0,-1,35,36,'#ffbc88',ink,5)
    path('M-33-17C-68-27-42-64-21-53C-9-78 22-72 27-52C59-58 61-23 35-17V-8H-33Z','#fff9e2',ink,5)
    path('M-32-19H33M-13-20L-15-34M16-20L18-34',null,ink,3)
    for(const side of [-1,1]) oval(13*side,3,3.7,5,ink,null)
    path('M-8 15Q0 24 9 15',null,ink,3)
  })
  for(const [x,color] of [[-246,gold],[-212,'#f85a33']]) {
    rect(x+7,44,10,23,4,cream,ink,4)
    rect(x,57,24,37,7,color,ink,4)
  }
  for(let i=0;i<3;i++) rect(-40,77-i*10,70,13,6,cream,ink,4)
  for(let i=0;i<9;i++) {
    const x=-288+40*i
    group(x,-65,0,()=>{
      const tilt=(i-4)*2
      path('M'+(-tilt)+' 0h38l'+(tilt+2)+' 52v4a20 18 0 0 1-40 0v-4Z',i%2?cream:'#eb4828',ink,5)
    })
  }
  path('M-282-49H63',null,'#fff8d477',5)
  rect(-292,85,370,22,10,'#ffcc71',ink,6)
  path('M-272 93H47',null,cream,4)

  // Painted diner badge with chasing marquee lights.
  group(-19,157,-.035,()=>{
    rect(-104,-34,208,76,30,ink)
    rect(-104,-40,208,76,30,cream)
    c.font='900 46px "Noto Sans KR",sans-serif'
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillStyle=tomato
    c.fillText('버거',0,-1,100)
    for(const side of [-1,1]) {
      for(let j=0;j<3;j++) oval(side*(63+j*13),-3,5,5,Math.floor(u*5)%3===j?gold:tomato,null)
    }
  })
  c.restore()
}
