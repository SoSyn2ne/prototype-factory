// The magnifier scans the same miniature workspace that appears under the glass.
window.hiddenmug = (c,t) => {
  c.save()
  c.lineJoin=c.lineCap='round'
  const ink='#30234f', cream='#fffae9', gold='#ffb024', purple='#6448c3'
  const wave=Math.sin(3.4*t)
  function group(x,y,a,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(a)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
    return p
  }
  const path=(d,...colors)=>paint(new Path2D(d),...colors)
  function box(x,y,w,h,r,...colors) {
    const p=new Path2D()
    p.roundRect(x,y,w,h,r)
    return paint(p,...colors)
  }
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
  function spark(x,y,r) {
    group(x,y,0,()=>{
      c.scale(r,r)
      path('M0-1Q.1-.1.83 0Q.1.1 0 1Q-.1.1-.83 0Q-.1-.1 0-1',cream)
    })
  }

  function lamp() {
    oval(-279,45,72,16,'#6734544f')
    oval(-279,35,64,16,'#c4622e',ink,5)
    oval(-279,28,63,15,tint(-331,21,-230,32,'#ffe077',gold,'#e87627'))
    const arm='M-280 25L-354-164L-241-296'
    path(arm,null,ink,26)
    path(arm,null,gold,15)
    for(const [x,y] of [[-280,24],[-354,-164],[-241,-296]]) {
      oval(x,y,21,21,gold,ink,5)
      oval(x,y,8,8,ink)
    }
    group(-224,-281,-.63,()=>{
      box(-21,-61,42,58,10,gold,ink,5)
      path('M-76 49Q-69-29 0-29Q66-29 76 49Z',tint(-70,0,73,0,'#ed7a24','#ffcc3b','#fff180',gold),ink,6)
      oval(0,49,76,16,'#f99024',ink,5)
      oval(0,54,31,27,cream)
      path('M-48 16Q-43 2-31-5',null,cream,8)
    })
  }

  function monitor() {
    oval(-25,53,121,18,'#693b693f')
    box(-132,31,212,26,12,ink)
    box(-131,28,209,17,8,'#b19fe7')
    path('M-60-65H7L26 34H-79Z',tint(0,-45,0,35,ink,purple,'#a795e5'))
    box(-211,-256,392,236,29,ink)
    box(-211,-265,392,236,29,tint(0,-261,0,-30,'#9578ec','#472e9d','#7058c3'),ink,6)
    group(0,0,0,()=>{
      c.clip(box(-196,-249,362,189,15,tint(0,-248,0,-65,'#4463df','#ff9ea1','#ffdb87'),ink,4))
      oval(65,-154,53,53,'#ffe59c')
      path('M-200-130L-90-192L18-117L97-151L170-103V-49H-200Z','#a074cf')
      path('M-200-156L-122-104L-60-143L65-88L170-132V-49H-200Z','#5847b3')
      path('M-200-124Q-95-51 0-86Q114-116 179-92V-40H-200Z','#332e74')
      for(const x of [-145,-30,132]) spark(x,-213+15*Math.sin(x),8+wave)
      path('M-137-264L-253-72H-193L-77-264ZM-56-264L-181-59H-160L-34-264Z','#ffffff12')
      for(const y of [-201,-164,-127]) group(-175,y,0,()=>{
        path('M0 0H10L15 5H29V21H0Z','#70d6ff',ink,2)
        box(0,8,29,14,3,'#b9f0ff')
      })
    })
    oval(-18,-44,7,7,'#c4fff3')
    group(-152,-65,-.14,()=>{
      box(-33,-36,66,68,3,tint(0,-33,0,30,'#ffeb67','#ffc238'))
      box(-21,-45,42,16,1,'#ffbbabe0')
      oval(-11,-5,3,6,ink)
      oval(11,-5,3,6,ink)
      path('M-13 6Q0 24 13 6',null,ink,4)
    })
  }

  function plant() {
    group(268,-69,0,()=>{
      for(const [i,a] of [-1.14,1.24,-.7,.52,-.13,.9,-.5].entries()) {
        group(0,0,a+.037*Math.sin(2*t+i),()=>{
          const h=[122,109,167,178,196,138,116][i]
          c.scale(h/150,h/150)
          path('M0 0Q4-39-10-80',null,'#234e5f',6)
          path('M-4-30Q-72-91 0-150Q52-80-4-30Z',tint(-30,0,24,0,'#1a7b78',i%2?'#28ba97':'#52db96'),ink,3)
          path('M-4-30Q-14-73-3-121',null,'#acf6ad',3)
        })
      }
      box(-57,4,114,104,24,tint(-55,0,55,0,'#f89c52','#ffcb67','#ea6940'),ink,5)
      box(-65,-6,130,28,10,'#ffb55c',ink,5)
      for(let x=-36;x<=36;x+=18) box(x,29,6,64,3,'#bd4c377a')
    })
  }

  function mug() {
    group(125,42,0,()=>{
      oval(9,36,53,10,'#6d395943')
      const handle='M26-18C72-31 69 22 30 20'
      path(handle,null,ink,17)
      path(handle,null,'#efa450',10)
      path('M-38-28L-34 19Q-33 37 0 37Q33 37 34 19L38-28Z',
        tint(-38,0,38,0,'#dd762c','#ffbe60','#efa450','#bf572f'),ink,4)
      oval(0,-28,38,11,cream,ink,4)
      oval(0,-27,31,6,'#70343d')
      path('M-29-13L-27 7',null,'#fff4db99',4)
      path('M0-12L6 1L20 2L10 12L12 26L0 19L-12 26L-10 12L-20 2L-6 1Z','#fffae0')
    })
  }

  function desk() {
    oval(-12,334,344,28,'#483b8929')
    for(const x of [-320,240]) box(x,123,56,210,13,ink)
    box(-333,169,214,156,14,ink)
    for(const y of [188,256]) {
      box(-325,y,198,61,10,tint(0,y,0,y+64,'#997dea',purple))
      box(-258,y+13,63,16,7,ink)
      box(-258,y+11,63,12,6,'#ffc573')
    }
    box(-386,159,738,42,14,'#bd6443',ink,6)
    path('M-383 154L-315-14Q-311-24-293-24H270Q286-24 292-14L349 154Q359 173 332 173H-367Q-392 173-383 154Z',
      tint(0,-22,0,177,'#f09357','#ffdf9a','#ffbb6f'),ink,6)
    path('M-368 168H333',null,'#ffeaaf',6)
    monitor()
    lamp()
    plant()
    mug()
    // A low stack of notebooks, with the mug tucked behind their left corner.
    for(const [x,y,color] of [[174,97,'#3bc5b7'],[159,68,'#ff6545']]) group(x,y,0,()=>{
      box(0,0,143,31,7,color,ink,4)
      box(1,7,133,16,4,cream)
      box(90,0,12,31,3,ink)
    })
    group(-213,82,0,()=>{
      path('M0 0H243L261 74H-20Z',ink,ink,9)
      path('M0-5H243L261 63H-20Z','#cbb9fa',ink,5)
      for(let j=0;j<4;j++) for(let i=0;i<12;i++){
        if(j===3 && i>2 && i<9) continue
        box(4-j*4+i*(19.7+j*.75),2+j*15,j===3 && i===2?146:17,11,3,i===11?gold:cream)
      }
    })
  }

  desk()
  const seek=.5-.5*Math.cos(Math.PI*Math.min(1,(t%3)/1.58))
  const x=-178+seek*313+3*wave, y=-87+seek*124-68*Math.sin(Math.PI*seek)+4*Math.cos(4*t)
  group(x,y,0,()=>{
    group(0,0,.84+.04*wave,()=>{
      box(110,-21,77,42,8,gold,ink,7)
      box(156,-33,180,66,31,tint(0,-33,0,33,'#ff9368','#ff5d46','#b82d46'),ink,8)
      path('M191-16H300',null,'#ffb18b',8)
      box(153,-35,28,70,7,gold,ink,6)
    })
    oval(0,6,139,139,ink)
    oval(0,0,135,135,tint(-86,-109,91,121,'#ffeb9d',gold,'#da6e25'),ink,7)
    // Repaint the desk about the moving optical center, clipped to the lens.
    group(0,0,0,()=>{
      c.clip(oval(0,0,115,115,'#c4dfff',ink,8))
      c.scale(1.83,1.83)
      c.translate(-x,-y)
      desk()
    })
    oval(0,0,115,115,tint(-83,-84,76,83,'#c4fcff95','#ffffff00','#74eaff52'),ink,5)
    path('M-96-35Q-79-83-38-93M66 78Q85 64 96 37',null,'#fffef3cf',9)
    spark(93,-92,29+8*wave)
    spark(127,-112,12-4*wave)
  })
  spark(-328,-295,24+4*wave)
  spark(230,-298,25-5*wave)
  c.restore()
}
