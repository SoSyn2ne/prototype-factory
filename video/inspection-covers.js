// Bench-top details, drawn in the local coordinates of the film camera.
;(() => {
  const tau = Math.PI * 2
  function tools(c,t) {
    c.lineJoin = c.lineCap = 'round'
    const at = (x,y,angle,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    const paint = (p,fill,stroke,width) => {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    const disk = (x,y,r,...style) => {
      const p=new Path2D()
      p.arc(x,y,r,0,tau)
      paint(p,...style)
    }
    const box = (x,y,w,h,r,...style) => {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    const shade = (g,colors) => {
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const grad = (x,y,u,v,...colors) => shade(c.createLinearGradient(x,y,u,v),colors)
    const glow = (x,y,r,...colors) => shade(c.createRadialGradient(x,y,0,x,y,r),colors)
    const metal = (x,y,u,v)=>grad(x,y,u,v,'#56727a','#deeff6','#fff','#7d9bac','#b9d7da','#506677')
    const shadow = (color,blur,dy,draw) => {
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=dy
      draw()
      c.restore()
    }
    const glint = (x,y,r) => at(x,y,0,()=>{
      const s=r*(1+.22*Math.sin(t*3.2+x))
      c.scale(s,s)
      path('M0 -1 Q.08 -.08 .76 0 Q.08 .08 0 1 Q-.08 .08 -.76 0 Q-.08 -.08 0 -1','#fffff4')
    })
    return {at,path,disk,box,grad,glow,metal,shadow,glint}
  }

  window.phonepair = (c,t) => {
    c.save()
    c.translate(26,0)
    const {at,path,disk,box,grad,glow,metal,shadow,glint}=tools(c,t)
    const sea = (x,y,u,v)=>grad(x,y,u,v,'#83ffde','#16b8a4','#057880','#074054')
    const gold = (x,y,u,v)=>grad(x,y,u,v,'#bc5f14','#ffac38','#fff4a0','#ec9131','#a05314')
    const screw = (x,y,r,a) => at(x,y,a,()=>{
      c.scale(r/10,r/10)
      disk(0,0,12,'#062736')
      disk(0,0,10,metal(-9,-6,9,8),'#b6dee2',.7)
      disk(0,0,8,glow(-4,-4,15,'#fdffff','#bad0d6','#617584'))
      path('M-5 0H5M0 -5V5',null,'#152e3e',3)
      path('M-5 2H-2V5',null,'#fff',.8)
    })
    // Removed mint back panel, including the lip of the camera cutout.
    at(-133,-8,-.28+.018*Math.sin(t*1.8),()=>{
      shadow('#10444250',22,13,()=>box(-131,-250,263,506,40,'#218d85'))
      box(-138,-257,263,506,40,grad(-142,-157,130,92,'#cfffee','#6ddfc7','#37aeba'),'#ecfff9',4)
      box(-130,-248,247,487,33,null,'#0f8a8377',2)
      box(-110,-225,135,153,32,sea(-109,-228,24,-60),'#e8fff8',3)
      for (const y of [-184,-115]){
        disk(-72,y,31,'#87ead0','#285557',4)
        disk(-72,y,24,grad(-92,y-13,-50,y+20,'#125064','#387b7f','#9bc9b7'))
      }
      box(-144,-54,7,77,3,metal(-146,-48,-135,21))
      path('M-109 192V92L-96 79',null,'#ecfff690',4)
    })

    at(-15,-8,.09,()=>{
      const inner = () => {
        box(-147,-279,296,549,40,grad(-128,-255,142,214,'#15454d','#061123','#014350'),'#072235',6)
        box(-131,-259,261,509,28,null,'#4a7d82',2)
        // Etched signal traces, contact pads and two rear cameras.
        for(let n=0;n<5;n++){
          at(4*n,-4*n,0,()=>path('M-30 -181H39L99 -121V101L64 136V169',null,'#8aeac383',1.5))
          box(19+n*17,-250,10,19,3,gold(15,-252,40,-226))
        }
        box(-119,-250,112,196,27,'#08212d','#418e85',4)
        for (const y of [-200,-106]) {
          disk(-63,y,45,metal(-99,y-35,-22,y+40))
          disk(-63,y,40,glow(-80,y-19,57,'#627399','#06162d','#153648'),'#e4fffd',2)
          disk(-63,y,31,grad(-85,y-24,-38,y+23,'#2cade4','#1d3053','#0f264e','#3bbda8'))
          disk(-63,y,25,'#040f22')
          disk(-63,y,15,glow(-59,y+6,16,'#337198','#111749','#070f1c'))
          disk(-78,y-16,7,'#dcfcffdc')
          disk(-67,y-22,3,'#fff')
          disk(-53,y+12,4,'#58ffd8ad')
        }
        box(13,-159,69,75,7,grad(19,-160,73,-100,'#627c80','#20343a'),'#96b7ab',2)
        for(let i=0;i<6;i++) {
          for(const x of [7,83]) box(x,-153+i*12,5,6,1,'#edc774')
        }
        disk(29,-143,5,'#b6c8c3')
        disk(47,-205,16,glow(43,-211,20,'#fff','#ffe695','#b58745'))
        box(-118,-35,189,207,18,grad(-117,-25,60,173,'#18394a','#0e1e2e'),'#477680',3)
        for(let i=0;i<8;i++) disk(-26,67,56+i*3.7,null,gold(-111,-6,59,160),2.4)
        disk(-26,67,46,grad(-59,28,10,105,'#48727b','#203f4d'))
        path('M-19 33L-48 74H-28L-34 101L-3 58H-24Z','#a6ffe2')
        box(78,-50,48,226,15,sea(58,-42,163,85))
        for(const y of [-28,122,148]) screw(102,y,8,.1)
        screw(102,34,17,.45)
        for(const x of [-116,116]) {
          for(const y of [-242,-55,208]) screw(x,y,7,.54)
        }
        box(-94,187,187,42,9,metal(-86,183,84,231))
        box(-55,196,110,22,7,'#132e39')
        for(let i=0;i<9;i++) box(-43+i*10,201,5,12,2,'#e9bc65')
        screw(-76,207,7,.85)
        screw(76,207,7,0)
      }
      shadow('#04393970',29,17,()=>box(-153,-283,328,579,52,'#063c50'))
      box(-153,-283,328,579,52,grad(-96,-282,0,291,'#16736f','#66c9be','#0e6865','#0a4756','#298b89','#0d404c'))
      box(-162,-293,326,578,51,metal(-163,-288,163,282),'#e2fff6',3)
      box(-155,-285,312,562,45,'#166263')
      box(164,-163,12,108,5,metal(160,-114,178,-114))
      box(164,-20,12,54,5,metal(160,3,178,3))
      inner()
      // Magnify the same circuit board, including the exact screw slot angle.
      const x=102+5*Math.sin(1.8*t), y=34+4*Math.cos(1.8*t)
      at(x,y,-.59,()=>{
        box(-18,98,36,79,8,gold(-17,0,19,0))
        shadow('#04162c66',17,9,()=>box(-31,143,62,159,26,'#042931'))
        box(-31,139,62,157,26,grad(-31,0,30,0,'#032637','#169a95','#076a72','#043447','#082733'))
        for(const yy of [148,157,270,279]) box(-31,yy,62,6,3,gold(-31,0,31,0))
        box(-19,175,6,92,3,'#b4fff65e')
      })
      shadow('#0c1e3460',19,11,()=>disk(x+3,y+6,126,'#032c39'))
      disk(x,y,125,grad(x-96,y-81,x+76,y+102,'#fff6ae','#ea8c24','#ffdc73','#9f521c','#ffce55'),'#ffe3a7',3)
      disk(x,y,113,sea(x-114,y,x+85,y+72))
      c.save()
      c.beginPath()
      c.arc(x,y,105,0,tau)
      c.clip()
      c.translate(x,y)
      c.scale(3.3,3.3)
      c.translate(-x,-y)
      inner()
      c.restore()
      disk(x,y,105,glow(x-22,y-35,144,'#ebffff08','#ccffff17','#99e8fea1'),'#0d4348',3)
      at(x,y,0,()=>{
        path('M-93 -10Q-78 -80 -12 -91',null,'#efffffbd',11)
        path('M-80 -1Q-70 -46 -40 -57',null,'#ffffffac',4)
        path('M68 61L81 44',null,'#ffffffbc',5)
      })
    })
    glint(-140,-250,21)
    glint(175,-42,24)
    glint(-188,183,19)
    c.restore()
  }

  window.parcel = (c,t) => {
    c.save()
    const {at,path,disk,box,grad,glow,metal,shadow,glint}=tools(c,t)
    const coral=(x,y,u,v)=>grad(x,y,u,v,'#ffb382','#ff6242','#ea3625','#902434')
    // Porcelain scale with chromed rim, graduated dial and a sprung pointer.
    shadow('#85222048',27,12,()=>box(-201,239,402,46,20,'#73343a'))
    for(const x of [-163,107]) box(x,266,56,28,10,'#593341')
    path('M-110 7H110L180 247H-180Z',grad(-171,134,183,116,'#aa2926','#ff5936','#ff9162','#fe4a28','#ae2430'))
    path('M-101 26L-153 218',null,'#ffb782',6)
    box(-204,227,408,47,21,coral(0,224,0,276))
    box(-206,258,412,18,9,metal(-205,258,208,272))
    box(-81,-32,162,109,13,metal(-85,0,85,0))
    const bob=Math.sin(t*3.1)
    at(0,157,0,()=>{
      c.scale(.94,.94)
      shadow('#8d2d2d68',15,10,()=>disk(3,3,139,'#962025'))
      disk(0,0,140,coral(-74,-137,55,143),'#ffc09c',3)
      disk(0,0,128,metal(-100,-88,96,101))
      disk(0,0,116,glow(-13,27,134,'#fffef7','#fff9e7','#f6e7c1','#c99c78'),'#734d49',3)
      for(let i=-22;i<=22;i++) at(0,0,i*tau/60,()=>{
        const color=i>11?'#db3929':'#502c3a'
        if(i%4===0) box(-3,-102,6,21,3,color)
        else box(-1.5,-101,3,11,1.5,color)
      })
      path('M-28 56Q0 75 28 56',null,'#cbb591',5)
      at(0,0,.63+.08*bob,()=>{
        shadow('#75262661',7,4,()=>path('M0 -92L12 22L0 36L-12 22Z','#9d282a'))
        path('M0 -92L11 22L0 33L-10 21Z','#ff5434')
        path('M0 -84V30L-9 22Z','#d72b1f')
      })
      disk(0,0,19,metal(-14,-16,13,19),'#8f483a',3)
      disk(0,0,10,coral(-6,-12,9,13))
    })
    at(0,-14+1.5*bob,0,()=>{
      // Little enamel wings are tucked behind the parcel.
      for(const side of [-1,1]) at(0,0,0,()=>{
        c.scale(side,1)
        at(158,-94,.052*Math.sin(t*3.1-.35),()=>{
          const wing='M-26 10C21 -83 90 -50 151 -112Q169 -119 155 -83Q142 -53 107 -37Q148 -51 138 -23Q122 9 64 13Q104 17 85 35Q50 65 -9 45Z'
          shadow('#b2594045',14,7,()=>path(wing,'#e6a452'))
          path(wing,grad(90,-83,113,43,'#fffef8','#fffdeb','#ffd3a3'),'#fffdf1',5)
          path('M9 -6Q47 -32 108 -39M6 20Q39 10 67 14',null,'#ecad6c',4)
        })
      })
      box(-234,-16,468,48,23,metal(-233,13,227,18),'#92615a',2)
      box(-237,-31,474,45,22,grad(0,-30,0,17,'#fff','#ffe2b1','#dd8f5b'),'#fff4d6',3)
      // All package markings follow their corresponding folded planes.
      const front=(draw)=>at(-178,-222,0,()=>{
        c.transform(1,.22,0,1,0,0)
        draw()
      })
      shadow('#72301252',16,9,()=>path('M-178 -222L-21 -283L177 -235V-61L17 -5L-178 -48Z','#945021'))
      path('M17 -179L177 -235V-61L17 -5Z',grad(13,-103,188,-69,'#98501b','#c8722d','#af6126'),'#9d561a',2)
      path('M-178 -222L-21 -283L177 -235L17 -179Z',grad(-135,-258,159,-209,'#ffe0a5','#ffca78','#fab56c'),'#ffdf9e',3)
      front(()=>{
        box(0,0,195,174,2,grad(0,0,156,177,'#ffd28b','#f4b25b','#dc8740'))
        path('M1 1H193V172',null,'#ffe3a5',3)
        path('M2 162H193',null,'#cf7d35',2)
        for(let i=0;i<16;i++) box(i*12+3,165,1.5,6,.6,'#b4652777')
        box(74,0,45,174,1,grad(75,0,116,0,'#006976','#009c94','#008785'))
        box(81,0,4,174,1,'#64f7d2')
        box(111,0,2,174,1,'#15665c')
        box(13,65,118,80,6,'#c68238')
        box(12,62,118,80,6,'#fff9e8')
        for(let i=0;i<21;i++)box(22+i*4.7,102,i%3===0?3.5:1.7,28,0,'#553738')
        box(21,74,52,7,2,'#68473c')
        box(21,87,39,4,1,'#b8a598')
        disk(105,82,12,'#fd6840')
        for(const x of [150,173]) {
          at(x,114,0,()=>path('M0 20V-10L-8 -2M0 -10L8 -2',null,'#864820',5))
        }
        box(139,141,45,4,2,'#864820')
      })
      path('M-104 -206L55 -265L100 -254L-59 -196Z',grad(-106,-205,99,-252,'#05ac9b','#29d8b8','#099d92'))
      path('M-96 -205L61 -263',null,'#9affdd',4)
      path('M-85 -200L78 -260',null,'#107f77',2)
      path('M17 -179L177 -235',null,'#ffd385',3)
      path('M25 -19L171 -70M169 -227V-73',null,'#8d451a',2)
      at(106,-127,0,()=>{
        c.transform(.95,-.33,0,1,0,0)
        box(-29,-38,58,76,6,'#ffebb3')
        path('M0 17V-15M0 -14C-7 -22 -22 -22 -22 -22Q-22 -6 0 2Q22 -6 22 -22Q7 -22 0 -14Z','#009986','#007e73',4)
        box(-15,22,30,4,2,'#549686')
      })
    })
    glint(-159,-216,22)
    glint(222,-54,19)
    glint(-85,52,17)
    c.restore()
  }
})()
