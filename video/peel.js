// Exploded espresso maker. Draw from the bed up, in the same order as the diagram.
window.peel = function (c, t) {
  const blue = '#1349ca', navy = '#172940', steel = '#8598ad'
  const lift = (1 - Math.cos(Math.PI * Math.min(1, (t + .15) / 1.7))) / 2
  const clearance = 118 * lift + 5 * Math.sin(t * 2)
  c.lineJoin = c.lineCap = 'round'
  function shade(x, w, ...colors) {
    const g = c.createLinearGradient(x, 0, x+w, 0)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const chrome = (x,w)=>shade(x,w,'#899fb7','#fff','#cbd6df','#fefefe','#8699ae')
  const copper = (x,w)=>shade(x,w,'#9a4126','#f28c49','#ffdfa3','#e6874e','#b1451b','#ee9763')
  function paint(p,fill,edge,weight=3) {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (edge) { c.lineWidth = weight; c.strokeStyle = edge; c.stroke(p) }
  }
  function path(d,...style) { paint(new Path2D(d),...style) }
  function oval(x,y,w,h,...style) {
    const p = new Path2D()
    p.ellipse(x,y,w,h,0,0,Math.PI*2)
    paint(p,...style)
  }
  function box(x,y,w,h,r,...style) {
    const p = new Path2D()
    p.roundRect(x,y,w,h,r)
    paint(p,...style)
  }
  function pipe(d,width) {
    path(d,null,navy,width+5)
    path(d,null,'#cf783d',width)
    c.save()
    c.translate(-1,-2)
    path(d,null,'#ffe0ac',width*.27)
    c.restore()
  }
  function deck(y,height,face,side,top,edge) {
    c.save()
    c.translate(0,y)
    path('M-275 0l143 -83h405l-143 83Z',top,edge)
    path('M130 0l143 -83v'+height+'l-143 83Z',side,edge)
    box(-275,0,405,height,4,face,edge)
    c.restore()
  }
  // Technical guides and contact shadow.
  oval(3,303,328,51,'#46597a13')
  oval(-10,301,279,35,'#192d561a')
  c.setLineDash([8,10])
  for (const x of [-275,130,273]) {
    path('M'+x+' '+(x===273?-345:-282)+'v545',null,'#4c77d3a0',2)
  }
  c.setLineDash([])
  for (const x of [-250,50,195]) {
    box(x,x===195?188:273,56,29,8,navy)
    box(x+7,x===195?194:281,42,5,2,steel)
  }
  deck(231,47,chrome(-275,405),'#70869e','#edf1f3',navy)
  for (let i=0;i<21;i++) {
    path('M'+(-248+i*18)+' 218l91 -52',null,'#52687a',6)
  }
  box(-256,248,167,7,3,'#53647c')
  // Back wall and two copper boilers with shared feed lines.
  box(-113,4,369,143,8,'#344963',navy)
  path('M130 0L265 -79V154L130 231Z',shade(130,135,'#8e9fb1','#fcffff','#adbece'),navy)
  for (let i=0;i<8;i++) path('M161 '+(113-i*11)+'l78 -45',null,'#657d93',4)
  for (const [x,y,r] of [[141,-157,91],[-101,-126,76]]) {
    box(x-r,y,2*r,144,10,copper(x-r,2*r),navy)
    oval(x,y,r,r*.34,'#fec892',navy)
    oval(x,y,r*.78,r*.25,'#de814a','#98431e',2)
    oval(x,y,21,11,chrome(x-21,42),navy)
    for (let i=0;i<9;i++) {
      const a=i*Math.PI*2/9
      oval(x+r*.89*Math.cos(a),y+r*.303*Math.sin(a),4.2,2.5,navy)
    }
    for (const d of [23,39,113]) {
      path('M'+(x-r)+' '+(y+d)+'q'+r+' 51 '+2*r+' 0',null,'#8d381d',5)
    }
  }
  pipe('M-101 -125v-25q0 -22 25 -22h32q28 0 28 26v65q0 21 21 21h49',13)
  pipe('M141 -156v-19q0 -17 -17 -17H76q-32 0 -32 30v50',11)
  // Front controls, dial and steam wand.
  deck(-32,106,shade(-275,405,'#16389c','#2566f4','#0944ce'),'#112a78','#4169a9',navy)
  box(-265,-23,383,88,7,'#183a92','#84acff',1)
  for (const x of [-201,52]) {
    oval(x,21,36,36,chrome(x-36,72),navy)
    oval(x,21,28,28,'#fefbde',navy,2)
    for (let i=0;i<=10;i++) {
      const a=2.4+.46*i
      oval(x+21*Math.cos(a),21+21*Math.sin(a),1.8,1.8,i<8?navy:'#eb582e')
    }
    const a=t*2+(x===52?1:0)
    path('M'+x+' 21l'+(11+4*Math.sin(a))+' -14',null,'#e15321',3)
    oval(x,21,4,4,navy)
  }
  box(-136,-5,120,52,10,navy,'#acc7ee',2)
  for (let x=-114;x<=-35;x+=39) oval(x,21,10,10,x===-36?'#f67731':'#fffdd8')
  path('M81 76v42q0 22 21 28l42 12v27',null,navy,19)
  path('M81 76v42q0 22 21 28l42 12v27',null,'#d9e7f4',12)
  box(133,173,22,23,4,navy)
  // Grouphead, portafilter and espresso cup.
  box(-157,74,154,34,6,chrome(-157,154),navy)
  box(-136,107,112,13,4,navy)
  path('M-136 97l-194 50',null,navy,29)
  path('M-136 97l-194 50',null,chrome(-330,180),23)
  path('M-203 114l-147 38',null,navy,42)
  path('M-209 105l-138 36',null,'#708095',6)
  oval(-83,219,88,14,'#e3eef8',navy)
  oval(-23,185,30,19,null,navy,17)
  oval(-23,185,30,19,null,'#f5ede0',10)
  path('M-149 159Q-144 224 -82 218Q-25 220 -21 159Z',shade(-149,128,'#d8dfe8','#fffefa','#f2e9d8'),navy)
  oval(-85,159,64,14,'#fffdfa',navy)
  oval(-85,160,55,10,'#ab551f')
  oval(-83,160,44,7,'#53240e')
  // Tray and rising enamel cover.
  c.save()
  c.translate(0,-31*lift)
  deck(-170,15,chrome(-275,405),steel,'#e4edf5',navy)
  for (let i=0;i<18;i++) path('M'+(-232+i*19)+' -182l93 -54',null,'#5e748d',5)
  c.restore()
  c.save()
  c.translate(0,-clearance)
  deck(-209,33,shade(-275,405,'#072fa2','#3d7bff','#0a42c5'),'#092885','#397bff',blue)
  path('M-273 -208H129L271 -291',null,'#b5dfff',3)
  for (let i=0;i<12;i++) path('M'+(-155+i*21)+' -230l76 -44',null,'#0d3693',8)
  for (const [x,y] of [[-229,-223],[117,-223],[220,-276],[-127,-276]]) {
    oval(x,y,11,6,'#e7f2ff',blue,2)
    path('M'+(x-4)+' '+(y+2)+'l8 -4',null,blue,2)
  }
  c.restore()
}
