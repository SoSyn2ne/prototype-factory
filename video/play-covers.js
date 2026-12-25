// A pocket editing suite and a clock quiz. Both share the film's opening and closing camera.
;(() => {
  const tau = Math.PI * 2
  function kit(c,t) {
    c.lineCap = c.lineJoin = 'round'
    const group = (x,y,a,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    const paint = (p,fill,stroke,w) => {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.lineWidth=w; c.strokeStyle=stroke; c.stroke(p) }
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    const oval = (x,y,w,h,...style) => {
      const p = new Path2D()
      p.ellipse(x,y,w,h,0,0,tau)
      paint(p,...style)
    }
    const box = (x,y,w,h,r,...style) => {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
      return p
    }
    const shade = (g,colors) => {
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
      return g
    }
    const grad = (x,y,u,v,...colors) => shade(c.createLinearGradient(x,y,u,v),colors)
    const glow = (x,y,r,...colors) => shade(c.createRadialGradient(x,y,0,x,y,r),colors)
    const cast = (color,blur,dy,draw) => {
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=dy
      draw()
      c.restore()
    }
    const star = (x,y,size) => group(x,y,0,()=>{
      const s=size*(1+.2*Math.sin(t*4+x))
      c.scale(s,s)
      path('M0 -1 Q.1 -.08 .77 0 Q.1 .08 0 1 Q-.1 .08 -.77 0 Q-.1 -.08 0 -1','#fffef1')
    })
    return {group,oval,box,path,grad,glow,cast,star}
  }

  window.editing = (c,t) => {
    c.save()
    const {group,oval,box,path,grad,glow,cast,star}=kit(c,t)
    const gold = (x,y,u,v)=>grad(x,y,u,v,'#fff2b4','#ffc53c','#fff4a6','#ee901d','#ffce48')
    const screw = (x,y)=> {
      oval(x+1,y+3,10,10,'#2b1556')
      oval(x,y,9,9,glow(x-3,y-4,14,'#fff','#e4ddff','#9987cf'))
      group(x,y,-.8,()=>box(-5,-1,10,2,1,'#6c5c99'))
    }
    // Each arm pivots around the same axle. The two rows of chevrons meet at the joint.
    function arm(direction) {
      box(-40,-28,490,64,11,grad(-40,0,450,0,'#211643','#644aaf','#2a185c'))
      c.save()
      c.clip(box(-45,-36,490,63,10,grad(0,-38,0,26,'#9584cf','#4d3d89','#271852')))
      for(let x=4;x<=445;x+=98) {
        group(x,-36,0,()=>{
          c.transform(1,0,direction*.74,1,direction===1?0:46,0)
          box(0,-1,50,66,0,grad(0,0,0,65,'#fff','#efeaff','#c7baef'))
        })
      }
      box(-45,-35,490,4,0,'#ffffff8c')
      c.restore()
    }
    group(-19,35,-.115,()=>{
      cast('#35187155',36,21,()=>box(-234,-88,493,304,34,'#3c217d'))
      box(-234,-88,493,306,33,grad(-235,0,256,0,'#8560ca','#5232a0','#a283f5','#6c43b0'))
      box(-247,-100,493,299,32,grad(-140,-106,80,209,'#eae0ff','#c8b3ff','#9573e7'),'#fbf4ff',4)
      box(-230,-83,458,264,21,grad(0,-90,25,175,'#563998','#7950d7','#af8ef7'),'#9472de',4)
      // Soft film perforations and a floating enamel play key.
      for (let i=-3;i<=3;i++) {
        for (const x of [-207,194]) box(x,i*33+42,14,19,3,'#ebdeff')
      }
      box(-173,-67,346,139,17,grad(-95,-88,-22,79,'#d7c2ff','#ab85fe','#8655ed'),'#dfcdff',3)
      oval(-1,7,49,49,'#612cb6')
      oval(-1,1,49,49,glow(-18,-28,97,'#996aff','#5b26c6','#30125e'),'#f3e5ff',3)
      cast('#2c146887',5,4,()=>path('M-15 -22Q-15 -30 -8 -26L29 -3Q35 1 29 6L-8 29Q-15 33 -15 25Z','#fffdfa'))
      box(-175,86,351,78,10,'#311c65')
      const clip = (x,w,y,hi,low) => {
        box(x,y,w,25,5,grad(0,y,0,y+25,hi,low))
        box(x+5,y+2,w-10,2,1,'#ffffff78')
      }
      clip(-167,104,94,'#ffdb84','#ff983e')
      clip(-57,130,94,'#ff9cb7','#f153aa')
      clip(79,88,94,'#fdaede','#b866ec')
      clip(-167,334,126,'#79f4d8','#32bdc8')
      for(let i=0;i<53;i++) {
        const h=3+13*Math.abs(Math.sin(i*1.24)*Math.cos(i*.3))
        box(-158+i*6,138-h/2,3,h,1.5,'#117d93')
      }
      group(-45+Math.sin(t*2)*50,82,0,()=>{
        box(-2,0,4,83,2,'#fff')
        path('M-10 0L0 14L10 0V-4H-10Z','#fff')
      })
      group(-201,-101,0,()=>arm(-1))
      group(-201,-170,-.13-.09*(.5+.5*Math.sin(t*3)),()=>arm(1))
      path('M-248 -163Q-248 -185 -225 -185H-199Q-188 -185 -176 -170L-130 -98Q-121 -80 -141 -80H-228Q-248 -80 -248 -99Z',
        grad(-234,-180,-178,-77,'#a08cda','#6950b2','#40227a'),'#c0a9f4',3)
      screw(-218,-159)
      screw(-218,-104)
      screw(-160,-103)
    })

    // Gold shears, joined at the pin. Both blades close as the handles meet.
    group(170,183,.34,()=>{
      for(const d of [-1,1]) group(0,0,d*(.27+.09*Math.cos(t*3)),()=>{
        c.scale(1,d)
        cast('#48275a5c',12,6,()=>path('M-181 0Q-175 -20 -101 -20H0Q31 -20 72 -4L65 14Q25 0 -12 8Z','#a55a1a'))
        path('M-181 -3Q-174 -26 -99 -25H-7Q21 -25 72 -8L65 10Q26 -5 -9 3Z',gold(-24,-30,-24,11))
        path('M-178 -4L-15 -9L-10 1Z','#fff4a6')
        oval(97,8,45,34,null,'#a35b1b',20)
        oval(97,4,45,34,null,gold(80,-37,114,42),17)
        path('M60 -18Q90 -45 127 -20',null,'#fff8c0',4)
      })
      oval(0,0,19,19,gold(-10,-15,6,19),'#a5641a',2)
      oval(0,0,10,10,'#653899')
      oval(-3,-4,4,3,'#f9daff')
    })
    star(188,-295,23)
    star(-240,166,18)
    star(201,110,20)
    c.restore()
  }

  window.confidence = (c,t) => {
    c.save()
    const {group,oval,box,path,grad,glow,cast,star} = kit(c,t)
    const blue = (x,y,u,v)=>grad(x,y,u,v,'#80cbff','#2571ea','#123caa','#0e2873')
    const metal = (x,y,u,v)=>grad(x,y,u,v,'#734423','#e9962c','#fff5ae','#f7b12d','#91511c')
    const gold = (x,y,u,v)=>grad(x,y,u,v,'#ffe992','#ffbd16','#ef8d0e')
    // A quiz paddle leans against the bell.
    group(216,-97+Math.sin(t*2)*6,.14+.038*Math.sin(t*2),()=>{
      box(-16,56,40,221,18,'#122873')
      box(-18,56,34,216,16,blue(-28,0,26,0))
      oval(6,7,108,108,'#112977')
      oval(0,0,107,107,blue(-88,-91,52,104),'#b4ddff',3)
      oval(0,0,92,92,grad(-70,-75,48,85,'#fff','#fff9ed','#cdddf8'),'#0c3a99',4)
      path('M-39 -35L39 43M39 -35L-39 43',null,'#12378c',26)
      path('M-39 -40L39 38M39 -40L-39 38',null,blue(-18,-85,63,74),25)
      path('M-57 -47Q-24 -84 24 -69',null,'#fff',5)
    })
    group(-51,7,0,()=>{
      // Winder, bell supports, brass feet and swinging striker.
      path('M-101 -223C-103 -345 103 -345 101 -223',null,metal(-98,0,100,0),13)
      group(0,-183,.08*Math.sin(t*7),()=>{
        box(-6,-69,12,83,4,metal(-5,0,6,0))
        box(-27,-84,54,28,9,metal(-24,-76,27,-60))
      })
      for(const side of [-1,1]) group(0,0,0,()=>{
        c.scale(side,1)
        path('M96 152L137 241Q148 255 171 244Q181 239 175 222L149 137Z',metal(115,200,173,174),'#8b572d',3)
        group(141,-185,.56+.016*Math.sin(t*7),()=>{
          box(-18,-85,36,165,14,metal(-17,0,17,0))
          oval(0,-79,16,12,gold(-11,-96,5,-66))
          path('M-90 2C-88 -98 86 -105 90 2Z',blue(-50,-81,30,13),'#2269ca',3)
          path('M-69 -25Q-48 -69 -3 -65',null,'#bbebff',6)
          box(-99,-8,198,24,10,blue(0,-15,0,19))
          box(-90,-6,172,3,2,'#a0dfff')
        })
      })
      cast('#122d8355',28,19,()=>oval(12,9,218,218,'#1446b2'))
      oval(11,12,219,219,blue(90,-248,106,205))
      oval(0,0,218,218,grad(-112,-204,115,210,'#d3f3ff','#529dff','#255bce','#0f2e85','#2b66c7'))
      oval(0,0,203,203,blue(-150,-246,125,260),'#79beff',3)
      oval(0,0,189,189,metal(-171,-125,142,138))
      oval(0,0,180,180,glow(-34,20,222,'#fffffa','#fff9e9','#f8e9c7','#d4ae71'),'#966e39',3)
      for(let i=0;i<60;i++) group(0,0,tau*i/60,()=>{
        if (i%5===0) box(-5,-164,10,24,5,'#243665')
        else box(-1.5,-164,3,10,1.5,'#938569')
      })
      // 03:15 precisely. The minute hand lies on the horizontal, the hour hand advances 7.5°.
      cast('#50372150',5,5,()=>box(-29,-7,182,14,7,'#183d98'))
      group(0,0,tau/48,()=> {
        path('M-23 -10L100 -6L117 0L100 8L-23 12Z','#f99024','#a8411a',2)
        path('M0 -7L98 -3L106 0H0Z','#ffda65')
      })
      oval(0,0,20,20,metal(-11,-17,13,23),'#91512b',2)
      oval(0,0,11,11,blue(-7,-9,9,9))
      oval(-3,-4,4,3,'#bcefff')
      path('M-175 -87Q-144 -146 -91 -171',null,'#b5ddff',5)
    })

    function chip(x,y,angle,squash) {
      group(x,y,angle,()=>{
        oval(0,15,90,90*squash,'#bb6717')
        box(-90,0,180,16,1,metal(-92,0,95,0))
        for(let n=-9;n<=9;n++) {
          const a=n*.16
          box(88*Math.sin(a),90*squash*Math.cos(a),2,13,1,'#87420880')
        }
        c.scale(1,squash)
        oval(0,0,90,90,grad(-42,-91,37,93,'#fff8ad','#ffcb32','#e7870d','#ffc232'),'#ffeb80',3)
        for(let i=0;i<12;i++) group(0,0,tau*i/12,()=>box(-7,-86,14,11,2,'#fff19c'))
        oval(0,0,67,67,gold(-42,-81,36,92),'#c87514',6)
        oval(0,2,63,63,null,'#fff58a',3)
        path('M0 -45L14 -14L48 -10L23 13L29 47L0 30L-30 47L-24 13L-49 -10L-15 -14Z','#ba6013','#ba6013',5)
        path('M0 -51L14 -20L48 -16L23 7L29 41L0 24L-30 41L-24 7L-49 -16L-15 -20Z',grad(0,-48,1,40,'#fffbd0','#ffe773','#ffb919'),'#ffef96',4)
      })
    }
    cast('#875c3252',19,9,()=>oval(168,245,128,23,'#73564335'))
    for (let i=0;i<4;i++) chip(191+(i%2)*5,201-23*i,0,.39)
    chip(101,193,-.19+.04*Math.sin(t*2),.94)
    star(-202,-240,18)
    star(-235,102,16)
    star(244,99,25)
    star(47,142,14)
    c.restore()
  }
})()
