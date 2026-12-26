// A fruit stand and a kitchen counter for the shared product-film camera.
;(() => {
  function counter(c) {
    c.lineCap = c.lineJoin = 'round'
    const group = (x,y,a,s,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      c.scale(s,s)
      draw()
      c.restore()
    }
    const paint = (p,fill,line,w) => {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (line) { c.strokeStyle=line; c.lineWidth=w; c.stroke(p) }
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    const oval = (x,y,w,h,...style) => {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      paint(p,...style)
    }
    const rect = (x,y,w,h,r,...style) => {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    const shade = (g,colors) => {
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
      return g
    }
    const light = (x,y,u,v,...colors) => shade(c.createLinearGradient(x,y,u,v),colors)
    const glow = (x,y,r,...colors) => shade(c.createRadialGradient(x,y,0,x,y,r),colors)
    const shadow = (x,y,w,h,color) => group(x,y,0,1,()=>{
      c.scale(1,h/w)
      oval(0,0,w,w,glow(0,0,w,color,color.slice(0,7)+'00'))
    })
    return {group,path,oval,rect,light,glow,shadow}
  }

  window.citrusshare = (c,t) => {
    c.save()
    const {group,path,oval,rect,light,glow,shadow} = counter(c)
    const leaf = (x,y,a,s) => group(x,y,a,s,()=>{
      path('M0 0Q21 -42 85 -26Q51 20 0 0Z',light(25,-36,51,9,'#c4df42','#519b34','#126433'),'#266831',2)
      path('M0 0Q35 -15 85 -26Q48 16 0 0','#00533160')
      path('M0 0Q28 -14 68 -22M28 -11L39 -24M45 -16L57 -11',null,'#def18a9e',2.5)
    })
    const orange = (x,y,a,s,side) => group(x,y,a,s,()=>{
      const peel='M0 -52C89 -66 88 57 1 57C-86 57 -89 -67 0 -52Z'
      group(2,5,0,1,()=>path(peel,'#9c361c65'))
      path(peel,glow(-22,-27,88,'#ffe069','#ffb019','#ff7910','#db3a0d'),'#dc5d11',2)
      path('M-44 -18Q-40 -29 -27 -32M-17 -34L-14 -34',null,'#fff3b0dd',7)
      path('M-40 33Q-4 74 47 26',null,'#ffba3990',3)
      for (let i=0;i<32;i++) {
        const u=8.5*Math.sqrt(i)*Math.sin(i*13), v=7*Math.sqrt(i)*Math.cos(i*13)
        oval(u,v+4,1.8,1.5,'#c73d0a46')
        oval(u,v+6,1.4,1,'#ffef8187')
      }
      oval(2,-42,17,5,'#c45e147d')
      path('M-18 -41L-6 -46L-11 -53L0 -48L11 -54L8 -47L19 -43L6 -42L2 -36L-4 -42Z','#437328')
      path('M1 -45Q0 -57 5 -63',null,'#495825',7)
      if (side) {
        c.scale(side,1)
        leaf(1,-55,-.16+.08*Math.sin(4*t+x),.93)
      }
    })
    const crate = (x,y,a,s,cloth) => group(x,y,a,s,()=>{
      path('M-162 -15L-124 -80H124L162 -15L141 138H-141Z','#833d20','#ac5626',7)
      orange(-42,-88,-.26,.94,-1)
      orange(59,-81,.23,.97,1)
      orange(-97,-27,-.35,.94,0)
      orange(99,-20,.28,.9,0)
      orange(-4,-25,cloth?-.12:.23,1.08,1)
      path('M-158 -6H157L139 157Q139 168 128 168H-130Q-140 168 -140 158Z','#823b20')
      for (const row of [0,1]) group(0,row*84,0,1-row*.061,()=>{
        const board='M-160 -8H160L152 64Q151 71 143 71H-143Q-151 71 -152 64Z'
        path(board,light(0,-8,0,72,'#ffdda0','#f3b461','#dd873c'),'#ae5524',3)
        path('M-155 -4H154M-141 64H136',null,'#fff1b490',5)
        path('M-114 16Q-73 24 -50 16T53 18T119 15M-93 43Q-70 38 -44 43T19 45T86 42',null,'#ad541e55',2)
        for(const dx of [-137,137]) {
          rect(dx-11,-5,22,72,2,'#97532f2e')
          oval(dx,29,6,6,'#fff0a0')
          oval(dx,27,5,5,'#7b482c')
        }
      })
      rect(-60,15,120,32,17,'#ffdf96')
      rect(-60,11,120,32,17,light(0,11,0,43,'#562a19','#ae521e'))
      if (cloth) {
        group(106,-12,-.04,1,()=>{
          const towel='M-38 6Q-38 -9 -45 -17Q26 -27 39 -14Q51 -6 47 18L39 107Q4 117 -39 106Z'
          path(towel,'#fff8e0','#e8ac5a',3)
          c.clip(new Path2D(towel))
          for(let n=-1;n<=4;n++){
            rect(-49+n*24,-20,12,140,1,'#06875c72')
            rect(-53,-8+n*25,109,13,1,'#06875c72')
          }
          rect(-51,-20,102,140,0,light(0,-20,0,40,'#12442866','#ffffff4a','#ffffff00'))
        })
      } else {
        group(-1,116,-.16,1,()=>{
          oval(1,3,39,39,'#ad451d88')
          oval(0,0,37,37,'#fff1b3','#ee6613',6)
          for(let i=0;i<8;i++) group(0,0,i*Math.PI/4,1,()=>{
            path('M-9 -28Q0 -31 9 -28L0 -4Z','#ff8816')
          })
          leaf(18,-28,-.14,.5)
        })
      }
    })
    shadow(-135,216,201,40,'#a04c2388')
    shadow(146,261,195,40,'#a04c2388')
    crate(-145,32,-.083,1.05,false)
    crate(147,101,.064,.94,true)
    // The airborne mandarin crosses the centre at the 2.1-second poster frame.
    const u=Math.sin((t-2.1)*Math.PI/1.23)
    const height=1-u*u
    orange(143*u,-143+26*u-86*height,.37*u-.17,1.04+.18*height,1)
    for (const side of [-1,1]) group(139*side,-204,-.46*side,1,()=>{
      c.scale(side*height,height)
      path('M0 0L32 0M-9 -26L16 -38',null,'#e77318',7)
    })
    c.restore()
  }

  window.pantrymerge = (c,t) => {
    c.save()
    const {group,path,oval,rect,light,glow,shadow} = counter(c)
    const teal='#007a68'
    shadow(6,260,336,61,'#16615391')
    // Scalloped order slip. The ticks write themselves in shopping order.
    group(98,-70,.135+.018*Math.sin(3*t),1,()=>{
      rect(-164,-211,337,442,18,'#24736364')
      rect(-168,-218,333,439,17,light(-54,-218,108,211,'#fffefa','#fffbe8','#e2ebcb'),'#75b8a3',4)
      for(let i=-5;i<=5;i++) oval(i*27,-209,6,6,'#a5d8bd')
      rect(-137,-170,272,17,9,teal)
      for(let i=0;i<3;i++) group(0,-105+i*60,0,1,()=>{
        rect(-132,-13,160-i*14,13,7,'#64978c')
        rect(-132,12,105-i*12,8,4,'#a5c8b8')
        rect(74,-23,48,48,11,'#e6f4d9','#8bc2aa',4)
        c.setLineDash([95,95])
        c.lineDashOffset=95*(1-Math.min(1,Math.max(0,(t%4-.23-i*.49)*2.8)))
        path('M77 -4L97 14L137 -34',null,teal,14)
      })
      path('M-133 66H130',null,'#a4bf9c',3)
      for(let i=0;i<21;i++) rect(-131+i*8,86,i%3===0?5:2,36,1,'#629285')
      path('M-99 -222V-239Q-99 -257 -80 -257Q-60 -257 -60 -239V-166Q-60 -154 -73 -154Q-86 -154 -86 -166V-212',null,'#b16424',11)
      path('M-101 -222V-239Q-101 -259 -81 -259Q-62 -259 -62 -239V-166Q-62 -157 -73 -157Q-88 -157 -88 -166V-212',null,'#ffd671',6)
    })
    // Folded gable and cap above the blue-green carton.
    group(-176,0,-.085,1,()=>{
      path('M-106 -134L-40 -210H115V174L43 202H-106Z','#17685f','#1c6e65',6)
      path('M43 -134L115 -156V174L43 202Z',light(43,-10,115,-10,'#128780','#035762'))
      path('M-106 -134H43V202H-106Z',light(-106,0,43,0,'#fffef3','#e2faf5','#b0dcd1'))
      path('M-106 -134L-44 -214H112L43 -134Z',light(0,-214,0,-134,'#52dec8','#16988e','#107369'))
      path('M43 -134L112 -214L115 -156Z','#a4e5d3')
      path('M54 -142L103 -188L109 -162Z','#318f85')
      rect(-46,-244,160,32,5,light(0,-244,0,-212,'#faffef','#9adacf'),'#287b72',3)
      path('M-32 -229H101',null,'#5db8a3',4)
      oval(-4,-166,36,20,'#174f54ab')
      oval(-8,-173,34,20,'#d6efdf','#337b73',3)
      oval(-14,-183,34,18,'#fffef3','#c2ebdb',2)
      oval(-14,-183,25,12,'#c4eee4')
      path('M-106 -86Q-76 -62 -32 -76T43 -74V171H-106Z',light(-112,-73,60,161,'#18bfaf','#008c8e','#005969'))
      path('M43 -74L115 -96V-134L43 -112Z','#b2e2d7')
      path('M-33 -52C-38 -28 -78 3 -78 34A45 45 0 0 0 12 34C12 8 -25 -27 -33 -52Z',light(-47,-43,-19,85,'#fffef6','#fffef6','#a3e4dc'))
      path('M-64 35Q-62 55 -44 59',null,'#81d8cd',7)
      path('M-103 -125H37M-99 -110V142',null,'#ffffff83',5)
      for(let i=0;i<5;i++) rect(60,-43+i*15,37-i%2*13,5,2,'#a0dcd06f')
    })
    // Slender green tips, papery stripes and fine roots distinguish the onion.
    group(191,112,.2,.98,()=>{
      path('M-4 107Q-6 124 -29 130M-5 106L-8 136M0 107Q1 120 20 131M7 101Q14 120 39 123',null,'#af612d',4)
      path('M-17 -75Q-14 -102 -43 -116Q-17 -118 -4 -104Q-2 -124 -15 -135Q7 -132 15 -110Q22 -125 48 -128Q27 -110 25 -83Z',light(1,-132,0,-89,'#6c9d31','#bcad38','#b55b22'))
      const onion='M-7 -102Q-18 -76 -67 -52C-181 10 -105 116 1 116C129 116 161 1 76 -51Q29 -78 19 -102Z'
      path(onion,glow(-41,-22,164,'#ffed9b','#ffc05c','#e17c31','#a3451b'),'#b76222',3)
      for(const i of [-2,-1,0,1,2]) {
        const spread=68*i
        path('M4 -91C'+spread*.27+' -48 '+spread+' -61 '+spread*.69+' 39Q'+spread*.55+' 94 0 114',null,'#aa531d67',4)
      }
      path('M-97 8Q-91 -14 -63 -31M-49 -38L-44 -41',null,'#fff6cecb',10)
      path('M36 93Q87 56 75 4',null,'#ffce6577',5)
    })
    shadow(-32,209,207,85,'#58372486')
    group(-38,187,.055,1,()=>{
      rect(-175,-15,350,87,27,'#125953')
      for(let i=-1;i<=1;i++) group(i*111,-15,-.12+.21*i,.98,()=>{
        const egg='M-53 7C-53 -33 -32 -84 0 -84C31 -84 53 -32 53 7A53 54 0 1 1 -53 7Z'
        path(egg,i===0 ? glow(-16,-45,111,'#fffefd','#fff5de','#caa47c') :
          glow(-16,-44,113,'#ffefc1','#efa667','#9c4d2c'),'#b16e40',2)
        for(let j=0;j<17;j++) oval(32*Math.cos(7*j),-19+38*Math.sin(j*17),1+j%3*.6,1.7,'#a4563154')
        path('M-30 -37Q-24 -51 -18 -54',null,'#fffde38f',7)
      })
      const tray='M-180 -11Q-178 -21 -166 -12Q-106 48 -70 -10Q-57 -37 -43 -12Q0 50 43 -12Q57 -37 70 -10Q106 48 166 -12Q178 -21 180 -11L160 70Q158 81 145 81H-145Q-158 81 -160 70Z'
      path(tray,light(0,2,0,84,'#79d7b4','#46ad91','#197664'),'#236654',4)
      for (const x of [-55,55]) group(x,0,0,1,()=>{
        path('M0 -8L15 77H-15Z','#15644d6e')
        path('M1 -8L17 72',null,'#c4efd476',4)
      })
      path('M-166 -3Q-106 56 -70 -2M-43 -4Q0 58 43 -4M70 -2Q106 56 166 -3',null,'#b6ebc8',6)
    })
    c.restore()
  }
})()
