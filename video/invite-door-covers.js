// The opener and the end card use the same small illustrations in series.js.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function place(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function lift(d,draw) {
      const size=d*Math.hypot(c.getTransform().a,c.getTransform().b)
      c.save()
      c.shadowColor='#44241645'
      c.shadowOffsetY=size
      c.shadowBlur=1.6*size
      draw()
      c.restore()
    }
    const star=(x,y,r)=>place(x,y,0,r,()=>path('M0-1Q.1-.1.84 0Q.1.1 0 1Q-.1.1-.84 0Q-.1-.1 0-1','#fffde5'))
    return {place,path,box,oval,tint,lift,star}
  }

  window.guestmonth=(c,t)=>{
    c.save()
    const {place,path,box,oval,tint,lift,star}=tools(c)
    const ivory='#fffdf3', wine='#822043', rose='#cd315d'
    const gold=['#bd6825','#ffe689','#d58930','#fff1a7']
    const wave=Math.sin(2.6*t)
    function heart(x,y,r,color) {
      place(x,y,0,r,()=>path('M0 .92C-.3 .65-1 .19-1-.33C-1-.98-.23-1.07 0-.55C.23-1.07 1-.98 1-.33C1 .19 .3 .65 0 .92Z',color))
    }
    function flower(x,y,r,color) {
      place(x,y,.15*wave,r,()=>{
        for(let j=0;j<6;j++) place(0,0,j*Math.PI/3,1,()=>{
          path('M0 0C-1-.57-.33-1.33 0-.97C.44-1.29 .85-.57 0 0',color)
          path('M0-.2L-.05-.74L.1-.32','#ab312726')
        })
        oval(0,0,.33,.33,'#e58b26')
        oval(-.05,-.07,.24,.24,'#ffd568')
      })
    }
    function spray(x,y,angle,s) {
      place(x,y,angle+.025*wave,s,()=>{
        for(let j=0;j<8;j++) place(0,0,.88*j,j%3===1?1.22:.93,()=>{
          path('M0 0Q-53-60-11-119Q30-89 0 0Z',j%2?'#307466':'#548e67')
          path('M0 0Q-3-56-11-119Q37-87 0 0Z',j%2?'#559a76':'#87b471')
        })
        flower(-32,-54,37,'#ff94ab')
        flower(45,-38,32,'#ffefb2')
        flower(-52,22,27,ivory)
        flower(37,36,39,'#ff8b77')
        flower(0,0,46,'#fff7dd')
      })
    }

    // A ring-bound calendar with three marked weekends.
    place(-6,-58,-.11+.012*wave,1,()=>{
      lift(17,()=>box(-268,-205,542,452,34,wine))
      for(const y of [23,14,5]) box(-264,-210+y,532,437,30,'#f5cfae','#ce8b79',2)
      box(-265,-210,531,434,28,tint(-95,-105,7,239,ivory,'#fff8e6','#e8b699'))
      box(-265,-218,531,122,[28,28,0,0],tint(0,-218,0,-96,'#e35b77',rose,wine))
      box(-265,-101,531,5,1,'#e8ae57')
      for(const x of [-191,-125,125,191]) {
        oval(x,-177,17,16,'#671c37')
        lift(4,()=>box(x-11,-247,22,76,11,tint(x-11,0,x+11,0,...gold)))
        box(x-8,-238,4,58,2,'#fff5be')
      }
      for(const x of [-23,23]) {
        oval(x,-149,34,34,null,'#7c1d34',13)
        oval(x,-153,34,34,null,tint(-54,-180,40,-131,...gold),10)
      }
      path('M9-201L23-211L37-201L23-188Z',ivory,'#fcd172',3)
      for(let j=0;j<4;j++) for(let i=0;i<7;i++) {
        const x=i*69-207,y=j*60-49
        if((i===5 && j===0) || (i===6 && j===1) || (i===5 && j===2)){
          const r=32+2*Math.cos(3*t-j)
          oval(x,y,r,r,'#ffc8c8')
          heart(x,y,22,rose)
        }else box(x-10,y-9,20,18,6,i===0?'#ef9a95':'#bf9b94')
      }
      spray(-223,-147,-.37,.91)
      spray(235,122,.3,.69)
    })

    // Three envelopes fan out. The central one has a pressed wax seal.
    function invitation(x,y,angle,scale,light,mid,deep) {
      place(x,y,angle,scale,()=>{
        lift(12,()=>box(-133,-87,266,175,9,deep))
        box(-133,-89,266,171,8,tint(-133,0,131,0,mid,light))
        path('M-131 79L-9-26Q0-32 10-26L131 79Z',tint(0,-26,0,79,mid,light),deep,2)
        lift(4,()=>path('M-131-85H131L11 12Q0 21-11 12Z',light,deep,2))
        path('M-111-83L0 4L111-83',null,'#db9e53',4)
        lift(4,()=>oval(0,6,33,33,wine))
        oval(0,3,33,33,tint(-22,-27,16,32,'#ff836c',rose,'#90234e'))
        oval(0,3,26,26,null,'#ffb69a',2)
        heart(0,4,16,'#ffe3a0')
      })
    }
    invitation(-189,139,-.44-.02*wave,.96,'#ffadc1','#e9628b','#aa3054')
    invitation(109,148,.29+.025*wave,.99,'#bbe6d6','#61b5a0','#28735f')
    invitation(-72,213+4*wave,-.095,1.21,ivory,'#ffecd2','#df9b70')
    // The ridged edge of the coin and its won mark remain visible at card size.
    place(202,230+6*wave,.16,1,()=>{
      const rim=tint(-85,-46,71,66,...gold)
      lift(10,()=>oval(0,10,86,86,'#ac5b1f'))
      oval(0,2,87,87,rim)
      oval(0,0,72,72,tint(-10,-58,23,72,'#fff199','#ef9c24'),'#b6601b',5)
      oval(0,0,66,66,null,'#fff1a9',3)
      path('M-40-32L-21 33L0-21L21 33L40-32M-48-6H48M-44 9H44',null,'#9e4d20',10)
      star(49,-63,23+6*wave)
    })
    star(277,-231,38+7*wave)
    star(-296,8,21-6*wave)
    c.restore()
  }

  window.doorcard=(c,t)=>{
    c.save()
    const {place,path,box,oval,tint,lift,star}=tools(c)
    const pine='#103e38', green='#08785b', mint='#56c197', cream='#fff8da'
    const orange='#f2632d', honey='#ffc04e', wave=Math.sin(2.7*t)

    // Pavement, side wall and a projecting roof, viewed from the right.
    lift(13,()=>path('M-337 175L-162 39L320 85L133 270Z','#7eaa91'))
    path('M-337 161L-162 25L320 71L133 257Z','#e2dbb9')
    path('M115 201L258 77V-244L115-154Z',tint(114,-30,259,-12,'#c47c43','#e9b976'))
    path('M115-115L258-213V-245L115-156Z','#422e2273')
    path('M115 160L258 39V78L115 202Z',pine)
    place(147,-60,0,1,()=>{
      c.transform(1,-.75,0,1,0,0)
      box(0,0,80,117,7,green)
      box(7,8,66,97,3,tint(0,0,50,90,'#5da3a4',pine))
      path('M8 72L56 9H72L8 91Z','#fffcdf48')
      path('M40 6V110M5 53H75',null,cream,5)
      box(-7,106,94,14,3,'#a35f31')
    })
    path('M-287-218L-145-309L276-257L129-162Z',tint(0,-296,0,-162,mint,green))
    path('M129-162L276-257V-227L129-130Z',pine)
    path('M-241-231L-140-294L228-250L123-185Z','#2a8b6b')
    path('M-239-231L-140-294L226-250',null,pine,8)

    place(-80,-11,0,1,()=>{
      c.transform(1,.134,0,1,0,0)
      box(-192,-184,388,369,1,tint(0,-80,0,105,'#cf8b51','#ffdc92',cream))
      box(-192,146,388,39,1,green)
      // Glazed door, window reflections and a brass pendant lamp.
      box(-161,-44,121,229,[55,55,0,0],pine)
      box(-151,-34,101,208,[48,48,0,0],green)
      box(-139,-23,77,143,[38,38,2,2],tint(0,-15,0,110,'#9ddbc8','#306567',pine))
      path('M-137 68L-69-6L-62 8L-137 91Z','#fffbd065')
      box(-139,131,77,35,4,pine)
      oval(-65,94,9,9,honey)
      box(-17,-46,181,171,6,pine)
      box(-7,-36,161,149,3,tint(-10,-25,82,116,'#6da9aa','#29565b',pine))
      path('M-7 49L69-35H103L-7 84ZM74 113L154 23V40L91 113Z','#c5f9e953')
      box(106,-37,5,61,2,pine)
      oval(109,39,20,21,'#fda851')
      oval(109,38,13,14,'#fff2a6')
      path('M78 37Q107-18 140 37Z',honey)
      path('M53-44V114M-9-2H152',null,green,8)
      box(-27,112,201,17,5,'#94502f')
      box(-27,109,201,9,4,'#ec975a')
      for(const [x,y] of [[-181,17],[-178,32],[101,138],[145,146],[168,38],[165,53]]) box(x,y,23,9,3,'#bf653d77')

      box(-207,-195,416,82,3,green)
      box(-207,-196,416,10,2,mint)
      box(-208,-119,417,64,4,'#542a2450')
      for(let i=0;i<10;i++) place(-211+42*i,-125,0,1,()=>{
        const even=i%2===0
        box(0,50,42,42,[0,0,21,21],even?green:'#ecc57e')
        path('M8 0H49L42 56H0Z',even?tint(0,0,0,56,green,mint):cream)
      })
      // Round hanging coffee sign with drifting steam.
      place(-9,-193,0,1,()=>{
        lift(7,()=>oval(0,0,72,72,pine,cream,8))
        oval(0,0,61,61,null,honey,3)
        oval(27,9,17,15,null,cream,7)
        path('M-36-8H27Q28 30-5 30Q-35 30-36-8Z',cream)
        path('M-32 36H23',null,honey,6)
        for(const x of [-16,3]) place(x,-23+2*wave,.12*wave,1,()=>{
          path('M0 4C10-6-10-10 1-21',null,cream,5)
        })
      })
    })

    // Window planter.
    place(4,123,.14,1,()=>{
      for(let i=0;i<11;i++) {
        const x=i*14-70,y=-18+Math.sin(i*4)*9
        oval(x,y,17,18,i%2?'#7fa946':'#387e4e')
        if(i%2===0) oval(x,y-8,7,7,i%4?honey:'#ff7653')
      }
      path('M-86-11H86L75 28H-75Z',tint(0,-11,0,28,'#9e4c2b','#e07c45'))
      box(-93,-13,186,12,3,'#ffbb72')
    })

    // Roadworks at the front entrance. Lights blink in unison.
    place(-204,162,.135,1,()=>{
      for(const x of [-79,79]) {
        box(x-29,34,58,13,6,pine)
        box(x-8,-88,16,129,3,pine)
        oval(x,-88,20,20,'#ff9021',pine,5)
        oval(x,-88,12+3*Math.cos(6*t),12+3*Math.cos(6*t),'#fff28c')
      }
      lift(5,()=>box(-116,-68,232,61,5,pine))
      c.save()
      c.clip(box(-111,-63,222,51,2,honey))
      for(let i=-155;i<=90;i+=50) path('M'+i+'-10l35-55h23l-35 55Z',pine)
      c.restore()
    })
    for(const [x,y] of [[-277,220],[-69,236]]) place(x,y,.135,.94,()=>{
      box(-34,-9,68,15,6,pine)
      path('M-25-9L-9-79Q0-91 9-79L25-9Z',orange)
      path('M-14-57H14L18-39H-18Z',cream)
      box(-30,-17,60,10,4,'#cd4820')
    })

    // Follow the path past the barricade and around the right corner.
    const route='M-196 285L86 323Q155 333 206 271L303 153Q355 83 302 27'
    path(route,null,cream,50)
    path(route,null,green,36)
    c.save()
    c.setLineDash([22,25])
    c.lineDashOffset=-105*t
    path(route,null,'#b9ffb3',8)
    c.restore()
    oval(-196,285,27,27,green,cream,6)
    oval(-196,285,10,10,cream)
    path('M271-18L359 15L285 76Z',green,cream,7)
    path('M304 27L317 45',null,green,29)
    star(301,-176,28+6*wave)
    star(-301,-83,21-3*wave)
    c.restore()
  }
})()
