// A two-cup coffee fiend with a won coin caught between its fangs.
window.snackboss = (c,t) => {
  c.save()
  c.lineCap=c.lineJoin='round'
  const ink='#301844', cream='#fff9e8', wave=Math.sin(3.8*t)
  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
    return p
  }
  const path=(d,...colors)=>paint(new Path2D(d),...colors)
  function oval(x,y,w,h,...colors) {
    const p=new Path2D()
    p.ellipse(x,y,w,h,0,0,2*Math.PI)
    return paint(p,...colors)
  }
  function tint(x,y,u,v,...colors) {
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function glint(x,y,r,color) {
    group(x,y,0,()=>{
      c.scale(r,r)
      path('M0 -1Q.13-.1.86 0Q.13.1 0 1Q-.13.1-.86 0Q-.13-.1 0-1',color)
    })
  }

  function horn() {
    path('M88 -205Q164-227 182-307Q189-329 202-307C244-229 225-155 174-131Z',
      tint(162,-295,189,-154,'#fff4a0','#ffc433','#fd8531','#cd4231'),ink,9)
    path('M171-272Q188-245 218-247L218-226Q178-225 158-253ZM141-236Q160-192 214-200Q212-191 208-181Q146-173 119-220Z','#f66b26')
    path('M182-276Q190-288 192-300',null,cream,7)
  }
  function eye(side) {
    group(85*side,-70-7*side,.12*side,()=>{
      const blink=Math.max(0,Math.cos(3.23*t-3.5))**43
      c.scale(1,1-.95*blink)
      oval(0,0,67,78,tint(0,-65,0,78,'#ffe7bd',cream,'#fff','#e8cdfc'),ink,9)
      group(-side*14+8*wave,15,0,()=>{
        oval(0,0,35,45,ink)
        oval(2,22,23,15,'#693da4')
        oval(-10,-19,11,13,'#fff')
        oval(13,10,5,6,cream)
      })
    })
    group(85*side,-145-7*side+6*side*wave,0,()=>{
      c.scale(side,1)
      path('M-48 34Q-4-9 36-7',null,ink,20)
      path('M-40 38Q-2 3 25 2',null,'#451950',5)
    })
    oval(157*side,12,35,17,'#ff85b0')
    for(const n of [-1,0,1]) group(156*side+14*n,12,.35,()=>oval(0,0,3,8,'#d44280'))
  }
  function coin() {
    const gold=tint(-70,-74,68,74,'#fff6b5','#ffb622','#ffef86','#ff940a')
    oval(1,11,86,85,tint(-81,0,80,0,'#e3690d','#ffbd37','#c65517'),ink,8)
    oval(0,0,86,85,gold,ink,8)
    oval(0,0,67,67,tint(21,-70,-17,55,'#fb9016','#ffd63e','#fff39d'),'#e78113',5)
    const won='M-39-30L-22 30L0-28L20 30L39-30M-44-7H44M-42 8H42'
    path(won,null,'#fff5a3',15)
    path(won,null,'#8c3d14',10)
    path('M-73-19Q-67-47-39-64',null,'#fffce8',7)
    glint(68,-43,26+5*wave,'#fffef1')
  }
  function cup(side) {
    const left=side<0
    const sleeve=left?['#107074','#3fefd3','#0ec4ae','#087681']:['#c64135','#ff9874','#ff643b','#c63835']
    const lift=side*19*Math.sin(4*t+.5)
    group(232*side,125+lift,side*.21+.04*wave,()=>{
      // The steam drifts independently while the paws keep their grip on the cups.
      group(7*wave,-8*wave,0,()=>{
        path('M-16-149C-57-184 13-190-12-231M18-147C-1-167 37-177 25-203',null,'#fffdf4',11)
      })
      oval(23*side,42,72,65,tint(0,-10,0,111,'#be7fff','#6633bd','#502680'),ink,8)
      path('M-84-93L-62 109Q-59 127 0 127Q59 127 62 109L84-93Z',
        tint(-77,0,80,0,'#f4c69c',cream,'#fff9ee','#ce8d7f'),ink,8)
      path('M-78-47Q0-26 78-47L67 63Q0 86-67 63Z',tint(-78,0,77,0,...sleeve),ink,6)
      path('M-85-85Q0-64 85-85L83-63Q0-43-83-63Z','#78372653')
      path('M-83-102L-79-121Q-77-134 0-134Q77-134 79-121L83-102Z',
        tint(-79,0,79,0,'#975951','#663537','#442134'),ink,7)
      path('M-93-105Q0-86 93-105L95-82Q0-57-95-82Z',
        tint(-95,0,97,0,'#552337','#a96355','#6d3638','#402132'),ink,7)
      path('M-72-93L-45-90M-55-119L-22-120',null,'#ffc8a7',5)
      oval(0,19,41,41,cream,ink,5)
      group(0,19,.6,()=>{
        oval(0,0,18,28,'#7d3e29',ink,4)
        path('M0-26C-15-2 13-8 0 26',null,'#ffce8f',5)
      })
      group(side*84,23,0,()=>{
        c.scale(side,1)
        path('M10-41C-24-51-40-19-20-9C-49 0-38 25-21 25C-36 44-4 66 13 47Q36 27 34-1Q32-34 10-41Z',
          tint(-32,-42,28,51,'#e2b6ff','#a76dec','#652eaf'),ink,7)
        path('M-21-10L-7-12M-21 25L-6 24',null,ink,5)
      })
    })
  }

  oval(0,315,283+6*wave,32,'#693e9229')
  oval(0,315,207,19,'#52258729')
  group(0,-4+6*wave,.025*wave,()=>{
    for(const side of [-1,1]) group(0,0,0,()=>{
      c.scale(side,1)
      horn()
      oval(119,259,74,58,tint(0,233,0,316,'#682dae','#7a38c7','#491e83'),ink,9)
      path('M119 290Q126 275 138 275M154 284Q159 271 169 271',null,'#c88dfc',8)
    })
    const fur=c.createRadialGradient(-90,-144,9,-36,-36,315)
    ;['#e6a4ff','#b76cf5','#9448e5','#5e2cae','#421a6c'].forEach((color,i)=>fur.addColorStop(i/4,color))
    path('M-117-201Q-94-225-43-226Q-75-251-71-264Q-45-268-26-259Q-21-291 18-302Q4-274 20-256Q59-277 90-258Q63-241 67-226C170-223 220-140 223-68L249-90Q253-45 231-21L259-26Q261 14 238 39C272 188 169 272 1 272C-181 272-261 184-236 43L-261 49Q-261 8-238-13L-262-20Q-262-61-221-91Q-204-164-117-201Z',fur,ink,10)
    path('M-157-147Q-120-200-59-205M-37-206L-21-208',null,'#edbcff',11)
    path('M15-219L37-230M21-194L45-202M-5-232L-13-250',null,'#8b41cb',8)
    oval(0,155,142,95,tint(0,53,4,248,'#a14cda','#e597f8','#be6ce9'))
    eye(-1)
    eye(1)
    path('M-124 32Q-2 69 124 22C100 170-100 173-124 32Z',ink,ink,9)
    path('M-87 90Q-32 60 0 89Q34 52 84 89Q1 166-87 90Z','#ff5e83')
    group(0,153+7*Math.sin(6*t),-.16+.13*wave,coin)
    path('M-107 38Q-69 51-48 49Q-56 85-78 97Q-99 76-107 38ZM53 44Q80 40 106 30Q103 69 79 91Q56 72 53 44Z',cream,ink,7)
    cup(-1)
    cup(1)
  })
  for(const side of [-1,1]) group(282*side,-222+10*side*wave,.15*side,()=>{
    c.scale(side,1)
    path('M0 0L24-31M16 23L54 13M19 49L39 55',null,'#7735b0',10)
  })
  glint(-309,245-9*wave,31+4*wave,'#fffdf5')
  glint(308,269+7*wave,20-3*wave,'#fffdf5')
  glint(-100,-315+6*wave,31,'#fffdf5')
  c.restore()
}
