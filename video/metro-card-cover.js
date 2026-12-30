// The opening and closing scenes both start on a three-second boundary.
window.metropass = (c, time) => {
  const t = time % 3
  const ease = (start, end) => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, (t-start)/(end-start))))
  const tap = ease(.28, 1.02) - ease(1.16, 1.84)
  const go = ease(.89, 1.06) - ease(2.65, 2.96)
  const ink = '#112e5c', blue = '#1655db', sky = '#b8ddff', white = '#fff'
  c.save()
  c.lineCap = c.lineJoin = 'round'
  function draw(p, fill, stroke, width = 5) {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    return p
  }
  const path = (d, ...style) => draw(new Path2D(d), ...style)
  function box(x, y, w, h, r, ...style) {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    return draw(p, ...style)
  }
  function oval(x, y, rx, ry, ...style) {
    const p = new Path2D()
    p.ellipse(x, y, rx, ry, 0, 0, 2*Math.PI)
    return draw(p, ...style)
  }
  function ramp(x, y, endX, endY, ...colors) {
    const g = c.createLinearGradient(x, y, endX, endY)
    colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
    return g
  }

  // Distant platform and approaching train.
  oval(-2, 240, 331, 57, '#194eb124')
  path('M-320 32 H291 M-316 56 H303', null, '#6996d7', 8)
  path('M-245 -199 L-209 -226 L-124 -226 L-97 -201', null, '#4777b5', 7)
  c.save()
  c.translate(-31*ease(0,2.7), 0)
  const body = 'M-149 9V-196H143Q212 -196 212 -135V9Z'
  for (const x of [-188,-112,38,114]) oval(x,10,21,21,ink)
  path(body, ramp(0,-196,0,8,white,'#b1dbff','#7aa4e4'),ink,6)
  for (const x of [-36,49,134]) {
    box(x,-137,63,81,10,'#386da9',ink,4)
    path('M'+(x+10)+' -84l29 -41',null,'#6cabe3',9)
  }
  box(-150,-39,359,23,0,blue)
  box(-241,-196,184,209,57,white,ink,6)
  box(-231,-185,164,128,43,ink)
  box(-169,-175,40,10,4,'#ffce46')
  box(-219,-152,140,82,23,ramp(0,-151,0,-70,'#2860b6','#63b0f9'))
  path('M-206 -101L-181 -137M-190 -89L-155 -137',null,'#b1e3ff',7)
  path('M-147 -151V-67',null,ink,6)
  box(-229,-51,160,43,20,blue)
  for (const x of [-202,-96]) oval(x,-30,13,13,'#ffe87a',ink,4)
  c.restore()

  // Two pedestals, with a sliding glass wing in between.
  box(-307,88,99,152,17,ramp(-307,0,-208,0,'#9dcaff','#e4f6ff','#77a2d9'),ink,6)
  box(-308,218,101,22,8,ink)
  box(-314,68,115,48,16,blue,ink,6)
  box(-301,78,89,20,10,ink)
  box(-289,84,65,6,3,'#58ffcf')
  const open = ease(1,1.51) - ease(2.5,2.97)
  c.save()
  c.clip(box(-213,123,225,94,0))
  c.translate(-213-184*open,129)
  box(0,0,211,81,12,'#54bdffee',ink,5)
  path('M27 66L67 14M55 66L95 14',null,'#c0faff',9)
  c.restore()

  const shell = 'M-62 70H245V186Q245 204 230 212L125 268Q116 273 103 273H-35Q-62 273 -62 248Z'
  path(shell, ramp(134,116,233,158,'#87b6e9','#4776bf'),ink,7)
  path('M-56 242L112 245L242 182V196L120 265H-55Z',ink)
  for (let i=0;i<6;i++) {
    const x=158+i*11
    path('M'+x+' '+(156-i*6)+'v40',null,ink,4)
  }
  box(-63,49,203,222,23,ramp(-63,0,140,0,'#97c1eb','#fff','#d4edff','#8bb3ef'),ink,7)
  box(-61,245,199,24,12,ink)
  path('M-62 69L57 -17Q66 -24 82 -24H222Q251 -24 251 1V65Q251 77 237 86L139 133H-31Q-64 133 -64 101Z',blue,ink,7)
  path('M-50 66L66 -13Q73 -17 87 -17H223Q249 -17 237 1L129 75Q120 82 99 82H-36Q-67 82 -50 66Z','#599cff',ink,4)
  oval(94,32,82,34,ink)
  oval(94,32,68,25,'#193c76','#77d8ff',4)
  oval(94,32,43,15,null,'#dcfaff',4)
  box(-36,100,145,12,6,'#0a2c6a')
  box(-29,144,136,91,21,ink)
  const arrow = 'M38 155L77 190H53V222H23V190H-1Z'
  path(arrow,'#365888')

  // Brighten on contact and let the reader pulse travel beyond the rim.
  c.save()
  c.globalAlpha *= go
  c.shadowColor = '#00ff9d'
  c.shadowBlur = 20
  path(arrow,'#42ffac')
  box(-36,100,145,12,6,'#42ffac')
  oval(94,32,69,25,null,'#42ffac',6)
  c.restore()
  for (const start of [.98,1.27,1.65]) {
    const u = ease(start,start+.77)
    if (u>0 && u<1) oval(94,32,74+83*u,32+35*u,null,'rgba(44,255,207,'+(1-u)+')',7)
  }

  // The pictogram and contactless arcs move with the travel card.
  c.save()
  c.translate(121-14*tap,-170+113*tap+4*Math.cos(t*2*Math.PI))
  c.rotate(-.25 + .18*tap)
  c.scale(1,1-.32*tap)
  box(-155,-85,310,184,23,'#ef8411',ink,7)
  c.save()
  c.clip(box(-155,-94,310,181,23,ramp(-130,-94,144,77,'#fff278','#ffd729','#ffb30c')))
  path('M-14 101Q48 -5 174 -23V99Z','#ff9f15')
  path('M11 101Q70 15 178 1',null,'#ffe662',10)
  path('M-146 -43V-69Q-146 -84 -128 -84H-43',null,'#ffffcc',6)
  c.restore()
  box(-155,-94,310,181,23,null,ink,7)
  box(-125,-49,92,93,21,ink)
  box(-114,-31,70,40,10,sky)
  path('M-79 -31V9M-96 36L-116 57M-62 36L-42 57',null,ink,8)
  for (const x of [-102,-56]) oval(x,26,7,7,'#ffe87a')
  c.fillStyle = ink
  c.textBaseline = 'middle'
  c.textAlign = 'left'
  c.font = '900 34px "Noto Sans KR", sans-serif'
  c.fillText('교통카드',-12,6,138)
  for (const r of [9,20,31]) {
    const p = new Path2D()
    p.arc(94,-51,r,-.75,.75)
    draw(p,null,ink,5)
  }
  c.restore()
  c.restore()
}
