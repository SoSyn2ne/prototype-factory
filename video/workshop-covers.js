// A carpenter's cut list and a market-day pottery stall.
;(() => {
  function paints(c,t) {
    c.lineJoin=c.lineCap='round'
    function at(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function fill(p,color,line,w) {
      if(color) { c.fillStyle=color; c.fill(p) }
      if(line) { c.lineWidth=w; c.strokeStyle=line; c.stroke(p) }
    }
    const path=(d,...style)=>fill(new Path2D(d),...style)
    const oval=(x,y,w,h,...style)=>{
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      fill(p,...style)
    }
    const box=(x,y,w,h,r,...style)=>{
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      fill(p,...style)
    }
    function ramp(g,colors) {
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const tint=(x,y,u,v,...colors)=>ramp(c.createLinearGradient(x,y,u,v),colors)
    const glow=(x,y,r,...colors)=>ramp(c.createRadialGradient(x,y,0,x,y,r),colors)
    const shadow=(color,blur,dy,draw)=>{
      c.save()
      c.shadowColor=color
      c.shadowOffsetY=dy
      c.shadowBlur=blur
      draw()
      c.restore()
    }
    const sparkle=(x,y,s)=>at(x,y,0,s*(1+.24*Math.sin(x+4*t)),()=>{
      path('M0 -29Q2 -2 22 0Q2 2 0 29Q-2 2 -22 0Q-2 -2 0 -29','#fffff4')
    })
    return {at,path,oval,box,tint,glow,shadow,sparkle}
  }

  window.timber=(c,t)=>{
    c.save()
    const {at,path,oval,box,tint,glow,shadow,sparkle}=paints(c,t)
    const bark='#89411e'
    const wave=Math.sin(2.4*t)
    shadow('#9a450c55',32,22,()=>path('M-302 114L114 -108L311 -14L-118 218Z','#8b4f206d'))

    // In the local plane of each beam the grain runs horizontally.
    function face(u,v,x,y,h,top,seed) {
      c.save()
      c.transform(u,v,x,y,0,0)
      const texture=top?['#ffda89','#fff1bc','#ffc06a']:['#c27735','#f6a956','#c96521']
      box(0,0,418,h,4,tint(14,0,30,h,...texture),bark,4)
      c.clip(new Path2D('M0 0H418V'+h+'H0Z'))
      for(let i=0;i<14;i++){
        const a=(seed*13+i*47)%h
        const b=(i*5+seed)%12-6
        const grain='M-3 '+a+'q60 '+b+' 143 0t129 -1t157 2'
        path(grain,null,i%3?'#a540144a':'#fff6c588',1+i%2)
      }
      at(76+(seed*164+111)%251,h*.53,0,1,()=>{
        const knot='M-104 -1C-57 -3 -37 -22 -9 -18S51 -2 93 2Q60 3 26 9Q-16 21 -37 10T-104 -1'
        path(knot,top?'#ffdb8a':'#efa557','#a5482459',2)
        oval(-11,0,33,10,null,'#ac5e356e',2)
        oval(-7,-2,16,6,'#8c411b88')
        path('M-24 -4Q-13 -11 6 -5',null,'#fff9b594',3)
      })
      c.restore()
    }
    function beam(i) {
      const size=64
      face(1,-.46,1,.49,size,true,i)
      at(size,size*.49,0,1,()=>face(1,-.46,0,1,79,false,8+i))
      c.save()
      c.transform(1,.49,0,1,0,0)
      box(0,0,size,79,4,tint(0,0,35,84,'#ffe8af','#ffbd6f','#e88a42'),bark,4)
      box(3,3,58,73,3,null,'#fff6b8',2)
      c.clip(new Path2D('M4 4H60V75H4Z'))
      for(let j=1;j<10;j++) {
        oval(i%2?2:52,13+i*7,10*j,11*j,null,j%2?'#c267296e':'#ffdf8496',2)
      }
      c.restore()
    }
    for(let row=1;row>=0;row--) for(let i=0;i<3;i++){
      at(-307+i*65,-37+row*81+i*32,0,1,()=>beam(i+3*row))
    }

    const steel=tint(0,-22,0,23,'#45403d','#fffef5','#b6b7b6','#575351','#fff')
    // A sharpened carpenter's pencil, with a flattened lacquered shaft.
    at(-76,-161+wave*5,-.44,.93,()=>{
      shadow('#61311069',18,14,()=>path('M-225 0L-151 -24H182Q208 -20 208 0T182 24H-151Z',bark))
      path('M-225 0L-150 -23V23Z',tint(0,-21,0,21,'#ffe8b2','#f5bd7c','#b86536'))
      path('M-225 0L-204 -7V7Z','#31312f')
      box(-154,-23,341,46,4,tint(0,-22,0,21,'#ffd233','#ffae00','#b6420d'),'#aa3c0e',3)
      path('M-152 -14H142V8H-157Q-147 -2 -152 -14Z','#fc7e16')
      path('M-141 -16H142',null,'#fff193',4)
      box(152,-22,57,44,12,tint(0,-22,0,23,'#ffc4ac','#ed5b41','#af252a'),'#9c3a23',3)
      box(128,-25,46,50,4,steel,'#403634',3)
      for(const x of [135,141,161,167])path('M'+x+' -23v45',null,'#625d5aa6',3)
    })

    // The yellow blade retracts into the opening in the rubber casing.
    at(141,177,-.221,1,()=>{
      const length=336+20*wave
      shadow('#8d440f72',14,12,()=>box(-length,-24,length+15,52,5,tint(0,-25,0,25,'#dfa113','#ffeb71','#ffe13f','#ed8e00'),'#b26915',3))
      for(let x=0;x<length-8;x+=7){
        const h=x%35?12:x%70?22:30
        box(x-length+5,-22,x%35?2.6:4,h,1,'#352e28')
      }
      box(-length-6,-26,16,75,4,steel,'#4e4439',3)
      for(const y of [-8,12])oval(17-length,y,5,5,'#f9fcf9','#635846',3)
    })
    at(183,88,-.102,1,()=>{
      const rubber=tint(-91,-60,61,130,'#484540','#231f1f','#171818')
      const shell='M-103 99L-101 -19Q-99 -119 1 -120Q114 -118 114 2V62Q113 115 40 115H-80Q-103 115 -103 99Z'
      at(-30,-7,0,1,()=>{
        shadow('#4c261877',21,18,()=>path(shell,rubber,'#1b1414',4))
        box(-122,50,62,34,7,rubber)
        for(let i=0;i<7;i++)box(-103,3-i*12,30,6,2,'#776955')
      })
      path(shell,rubber,'#272423',5)
      const amber='M-91 30V-10Q-85 -108 1 -108Q99 -99 99 -4V49Q95 77 48 80H-84Z'
      path(amber,glow(-47,-70,188,'#fff374','#ffb700','#ed790d','#cd4b01'),'#ed7c0a',3)
      path('M-80 -31Q-62 -100 7 -98',null,'#fff491',6)
      for(let i=0;i<8;i++)box(-75+i*17,92,10,12,3,'#635644')
      oval(1,-12,76,76,rubber,'#63300c',4)
      oval(1,-12,65,65,null,'#ffce27',4)
      oval(1,-12,45,45,glow(-17,-41,66,'#5a5551','#302923','#090808'),'#817667',4)
      for(const a of [-1,1]) {
        oval(80*a,58,8,8,'#dddad3','#412b20',3)
        path('M'+(80*a-4)+' 61l8 -7',null,'#443632',3)
      }
      path('M-23 -35L-20 12H23V-1H-7V-35Z','#ffd048','#ffeb6d',3)
      path('M-22 -21h6M-21 -11h8M-21 -1h6M-6 12V7M5 12V5M15 12V7',null,'#222022',2)
      sparkle(55,-84,.78)
    })
    c.restore()
  }

  window.market=(c,t)=>{
    c.save()
    const {at,path,oval,box,tint,glow,shadow,sparkle}=paints(c,t)
    const wood='#794123'
    const pine=tint(-133,-95,145,82,'#f3be72','#c68443','#e8a964')
    const wave=Math.sin(t*3)
    // Wood deck, uprights and folding trestles.
    shadow('#5267335e',24,14,()=>path('M-280 200L-124 97L271 160V180L116 285L-280 220Z','#815339',wood,4))
    path('M-280 200L-124 97L271 160L116 266Z',tint(0,120,0,260,'#e5b777','#ffe8b7'),'#c48147',4)
    for(let i=0;i<9;i++)path('M'+(-249+i*42)+' '+(204+i*7)+'l149 -101',null,'#c38a5277',3)
    function post(x,y) {
      at(x,y,0,1,()=>{
        box(-11,-328,22,328,5,tint(-11,0,11,0,'#a95528','#ffd994','#b66b30'),wood,3)
        box(-13,-36,26,36,4,'#b46c33',wood,2)
        oval(0,-17,4,4,'#edd695')
      })
    }
    post(-109,114)
    post(247,162)
    at(-149,-112,0,1,()=>{
      path('M0 0Q196 173 393 0',null,wood,4)
      for(let i=0;i<9;i++) {
        const x=26+42*i
        at(x,.00224*x*(393-x),.88-.00448*x+.073*wave,1,()=>{
          path('M-18 0H18L0 40Z',['#efa71b','#25735a','#e9643d','#fffada'][i%4],'#985629',2)
        })
      }
    })
    for(const side of [-1,1]) {
      at(-16+side*117,171+side*20,0,1,()=>{
        path('M-27 48L54 -102M51 8L-28 -60',null,'#4e3021',19)
        path('M-27 48L54 -102M51 8L-28 -60',null,'#bd7748',12)
        oval(11,-23,9,9,'#f9ce81',wood,3)
      })
    }
    path('M-193 70L-102 14L214 65L126 129V149L-193 96Z',pine,wood,4)
    path('M-193 70L-102 14L214 65L126 129Z','#ffe6ac','#ad6a35',3)
    path('M-190 83L125 140L213 76V110L125 178L-189 120Z','#ecca94',wood,2)
    path('M125 140L213 76V110L125 178Z','#c49055')
    for(let i=0;i<11;i++)at(-177+27*i,98+5*i,0,1,()=>{
      path('M0 -3L7 13L15 -1',null,'#fff6d2',5)
    })
    // Painted ceramics, each with a pinched lip and two-tone glaze.
    function pot(x,y,s,clay,light) {
      at(x,y,0,s,()=>{
        oval(0,1,44,11,'#6842196b')
        const body='M-27 0Q-58 -37 -36 -65L-19 -85V-98H19V-85L36 -65Q58 -37 27 0Z'
        path(body,glow(-21,-69,85,light,clay,'#674023'),wood,3)
        path('M-42 -49Q0 -36 42 -49M-40 -30Q0 -17 40 -30',null,'#fff0bf',5)
        oval(0,-99,23,8,'#754326',light,6)
        for(let i=-2;i<=2;i++)oval(14*i,-33-i*i*.7,3,3,'#fff2ba')
        oval(-25,-56,5,9,'#fffffb99')
      })
    }
    function plant(x,y,s) {
      at(x,y,0,s,()=>{
        for(let i=0;i<9;i++)at(0,-60,(i-4)*.359+.037*wave,1,()=>{
          const h=64+31*(1+Math.cos(i*5))
          path('M0 3Q-41 -60 1 -'+h+'Q40 -55 0 3',tint(-13,0,22,0,'#216248','#8bba52'),'#216248',2)
          path('M0 0L0 -'+h*.78,null,'#c1d779',3)
        })
        path('M-50 -69H50L33 0Q0 13 -33 0Z',tint(-49,0,45,0,'#cc5429','#feac6b','#ad3b1c'),wood,4)
        box(-54,-74,108,19,6,'#f58445',wood,3)
        path('M-37 -38L-22 -18L-9 -38L6 -18L21 -38L34 -18',null,'#ffe8a3',5)
      })
    }
    plant(-127,63,.65)
    pot(11,61,1.05,'#228174','#96dfc4')
    pot(-55,78,.76,'#db5831','#ffb187')
    pot(81,84,.83,'#ee9825','#ffe1a0')
    pot(64,101,.58,'#528faf','#c6e7fc')
    post(-237,202)
    post(125,246)
    plant(-216,223,.89)
    at(204,219,0,1,()=>{
      c.scale(-1,1)
      plant(0,0,.95)
    })
    // Each awning stripe rolls over its own soft scalloped valance.
    path('M119 -90L210 -215L292 -172L289 -133L123 -55Z',tint(164,-192,258,-112,'#9c321f','#c45b37'),'#842e22',4)
    path('M117 -82L292 -166',null,'#ffb171',7)
    at(-266,-156,0,1,()=>{
      c.transform(1,.172,0,1,0,0)
      for(let i=0;i<9;i++)at(i*44,0,0,1,()=>{
        const cloth=i%2?tint(16,-140,8,6,'#efc987','#fff8da','#ffe9b0','#f6ca8b'):
          tint(16,-140,8,6,'#ac3417','#f67841','#d74022','#b92c13')
        path('M0 0L80 -141H124L44 0Z',cloth,i%2?'#f8da9b':'#d45328',2)
        at(0,0,.022*Math.sin(t*3+i*.71),1,()=>{
          path('M0 0H44V22C44 55 0 55 0 22Z',i%2?'#fff6d8':'#dd4924',i%2?'#d5a96b':'#9a2c1b',2)
          path('M3 13Q24 15 41 13',null,i%2?'#fff':'#ffa177',3)
        })
      })
      path('M1 0L80 -141H476',null,'#ffb66d',5)
      path('M0 0H396',null,'#fff2bf',4)
    })
    sparkle(-141,-168,.83)
    sparkle(25,6,.55)
    c.restore()
  }
})()
