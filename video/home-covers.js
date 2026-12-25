// Illustrated cutaways for the rent and takeaway price films.
;(() => {
  function brush(c,t) {
    c.lineJoin = c.lineCap = 'round'
    const at = (x,y,angle,s,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (line) { c.lineWidth=width; c.strokeStyle=line; c.stroke(p) }
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    const oval = (x,y,w,h,...style) => {
      const p = new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      paint(p,...style)
    }
    const rect = (x,y,w,h,r,...style) => {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    const shade = (g,colors) => {
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const light = (x,y,a,b,...colors) => shade(c.createLinearGradient(x,y,a,b),colors)
    const glow = (x,y,r,...colors) => shade(c.createRadialGradient(x,y,0,x,y,r),colors)
    const cast = (blur,offset,color,draw) => {
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=offset
      draw()
      c.restore()
    }
    const star = (x,y,s) => at(x,y,0,s*(1+.26*Math.sin(4*t+y)),()=>{
      path('M0 -30Q2 -3 22 0Q2 3 0 30Q-2 3 -22 0Q-2 -3 0 -30','#fffef0')
    })
    return {at,path,oval,rect,light,glow,cast,star}
  }

  window.rent = (c,t) => {
    c.save()
    const {at,path,oval,rect,light,glow,cast,star} = brush(c,t)
    const jade = '#114942'
    const gold = light(-60,-50,50,50,'#fff5a1','#ffba18','#ffe581','#ca6509')
    const brass = light(-50,0,50,0,'#984410','#ffbc3a','#ee8d06','#b95000')
    cast(27,12,'#24463566',()=>oval(0,169,285,64,'#59703542'))
    // Left and right walls share a corner. Horizontal lines follow the eaves.
    path('M60 -40L241 -97V141L60 207Z',light(50,6,238,80,'#15594a','#4cb388'),'#14554b',6)
    at(60,207,0,1,()=>{
      c.transform(1,-.36,0,1,0,0)
      for(let i=1;i<11;i++)path('M0 '+(-i*22)+'h180',null,'#15392242',3)
      rect(0,-29,182,29,2,'#164d49')
      for(const x of [23,101]) {
        rect(x,-179,60,108,5,'#0f433d','#0f433d',10)
        rect(x,-181,60,107,4,light(x,-180,x,-73,'#fd9d24','#fff3a5'),'#f9f4c8',7)
        path('M'+(x+30)+' -179v103m-30 -61h60',null,'#fff8da',5)
        rect(x-6,-78,72,11,4,'#cda677')
        rect(x-6,-81,72,8,3,'#fffce9')
      }
    })
    at(-86,187,0,1,()=>{
      c.transform(1,.137,0,1,0,0)
      path('M-146 0V-248L0 -425L146 -248V0Z',light(-100,-255,120,-5,'#eec48b','#fff9de','#f7d396'),'#c29758',4)
      for(let i=1;i<12;i++)path('M-144 '+(-i*22)+'h287',null,'#b4854733',2)
      rect(-145,-30,292,30,2,jade)
      rect(-146,-233,12,208,3,'#faffef')
      rect(134,-233,12,208,3,'#fff7d3')
      // Warm arched door and brass hardware.
      path('M15 0V-145a50 50 0 0 1 100 0V0',light(18,-66,110,-51,'#0b4842','#13785b','#104439'),'#b57a46',8)
      oval(65,-134,29,29,'#ffcc63','#eedea4',6)
      oval(65,-134,20,20,glow(65,-127,27,'#fffa9e','#ffa635'))
      path('M65 -161v54M38 -134h54',null,'#f9f2c7',4)
      rect(33,-89,63,72,4,null,'#60ad80',3)
      oval(35,-81,10,10,brass)
      oval(33,-84,7,7,'#ffec82')
      rect(5,-6,120,17,3,'#a77848')
      rect(5,-9,120,11,3,'#ffdea1')
      rect(-116,-178,105,115,8,jade,jade,9)
      rect(-109,-171,91,101,4,light(-91,-169,-56,-77,'#f18c22','#ffda5c','#fff9b3'),'#fffcdf',6)
      path('M-64 -169V-70M-110 -126H-17',null,'#fffbdf',8)
      rect(-123,-72,117,17,5,'#c88858')
      rect(-126,-75,122,12,4,'#fff9d9')
      oval(0,-266,46,46,jade,'#fff4c4',7)
      oval(0,-266,34,34,glow(0,-254,47,'#fff99d','#ffb225','#ff832d'))
      path('M0 -301v70M-34 -266h68',null,'#fdf7ce',6)
    })
    // Slate tiles and overhanging bevelled trim.
    path('M-90 -250L85 -302L277 -113V-90L93 -29Z','#0d3939',jade,7)
    path('M-90 -250L85 -302L277 -113L93 -55Z',light(51,-298,123,-68,'#44ad82','#157457','#0d483e'),jade,5)
    for(let i=1;i<=8;i++) {
      const x=-90+i*23, y=-250+i*24
      path('M'+x+' '+y+'l177 -54',null,'#0c4537',5)
      path('M'+x+' '+(y-4)+'l177 -54',null,'#8bdb9c92',3)
      for(let j=0;j<3;j++) at(x+j*50+12+(i%2)*21,y-(j*50+12+(i%2)*21)*.306,0,1,()=>{
        path('M0 -2l-21 -22',null,'#15583d9c',3)
      })
    }
    path('M-264 -100L-90 -253L93 -56V-32L-90 -220L-264 -71Z',light(-132,-193,45,-59,'#23996a','#0f4e47'),jade,6)
    path('M-262 -100L-90 -253L93 -56L274 -112',null,'#91e3a7',5)
    path('M-239 -83L-90 -215L63 -53',null,'#ffe6a7',7)
    // A brass key rests in front of the door.
    at(229,119+6*Math.sin(t*2.4),-.51+.034*Math.sin(3*t),1,()=>{
      const shape='M-69 -34H-181V-12H-212V12H-240V-33H-270V-58H-241V-70H-207V-58H-69Z'
      at(0,0,-.08,1,()=>{
        c.translate(0,48)
        cast(14,10,'#58361877',()=>path(shape,brass,'#aa5b0b',9))
        path(shape,light(0,-68,0,12,'#fffb9b','#ffd047','#efa11d'),'#ffdb55',3)
        path('M-241 -51H-69',null,'#fffcc9',5)
        path('M-172 -40H-51',null,'#bf7207',5)
      })
      for (const [y,color,w] of [[6,'#a05b09',40],[0,gold,38],[-8,'#ffed7c',12],[-13,'#fff6c8',3]]) oval(0,y,64,64,null,color,w)
      star(43,-51,.94)
    })
    // A stack of coins and a tilted fifth coin.
    at(-194,183,0,1,()=>{
      for(let i=0;i<4;i++) {
        const y=-i*21
        rect(-103,y-3,206,26,11,brass,'#ab5b13',3)
        oval(0,y+14,102,26,brass,'#b86111',3)
        for(let j=-9;j<=9;j++)rect(j*10.5,y+25-j*j*.2,3,11,1,'#ffc74c')
        oval(0,y-4,103,28,gold,'#ffe680',4)
      }
      oval(0,-70,80,18,null,'#c3750d',3)
    })
    at(-122,175+5*Math.sin(2*t),-.18+.045*Math.cos(3*t),1,()=>{
      c.scale(.94,1)
      oval(7,5,84,84,brass,'#ae6418',6)
      oval(0,0,83,83,gold,'#fff188',5)
      oval(0,0,67,67,light(-40,-48,47,44,'#ffc63b','#fda10d','#ffd355'),'#c37313',4)
      oval(1,3,63,63,null,'#ffe890',3)
      path('M-41 -34L-23 34L0 -16L22 34L41 -34M-49 -5H49',null,'#ba6511',10)
      path('M-41 -38L-23 30L0 -20L22 30L41 -38M-49 -9H49',null,'#fff5a0',9)
      star(-48,-60,1)
    })
    c.restore()
  }

  window.pickup = (c,t) => {
    c.save()
    const {at,path,oval,rect,light,glow,cast,star} = brush(c,t)
    const red = light(-230,-96,11,181,'#ff5b2e','#e43117','#b82211')
    cast(30,12,'#9e370658',()=>oval(-5,196,300,61,'#8934164a'))
    // Folded back panel and rope handle.
    at(-99,0,-.085,1,()=>{
      path('M-186 -115L-110 -171L165 -166L155 144L-145 110Z','#c27a3f','#9f451f',5)
      path('M-50 -148Q-56 -302 40 -302Q127 -302 131 -143',null,'#b53915',19)
      path('M-50 -149Q-56 -303 40 -303Q127 -303 131 -146',null,'#ff7a46',8)
      // Individually cut fries at different angles.
      for(let i=0;i<21;i++) {
        const x=(i*87)%222-114
        at(x,-65,x*.0027+.14*Math.sin(i*5)+.018*Math.sin(t*4+i),1,()=>{
          const h=114+(i*i*11+29*i+41)%103
          const cut = light(-14,0,14,0,'#ec7811','#ffdb46','#ffb81a','#d4710e')
          rect(-14,-h,28,h,4,cut,'#c96d19',2)
          rect(-12,-h+2,19,h-4,3,light(0,-h,0,-28,'#ffdc53','#ffba15','#d26207'))
          path('M-10 '+(-h+6)+'v'+(h*.46),null,'#fff389',4)
          rect(-12,-h,23,8,3,'#ffe988')
          for(let j=0;j<4;j++)oval(-5+13*Math.sin(i+j),-h+17+(27*j+i)%66,1.5,2,'#c6611980')
        })
      }
      path('M-185 -112L94 -102L163 -165L158 149L98 209L-180 191Z',light(-182,-104,91,150,'#fff3c7','#ffe6aa','#f2b976'),'#bb4415',4)
      path('M93 -102L162 -165L157 147L98 209Z',light(91,0,162,0,'#d65718','#ab2914','#fb8426'))
      path('M96 207L125 140L125 -119L161 -163L158 147Z','#7a220c4d')
      for(let i=0;i<5;i++) {
        const x=-183+56*i
        path('M'+x+' '+(-111+i*2)+'l28 1l4 305l-28 -2Z',red)
      }
      path('M-183 -112L94 -102L162 -166',null,'#ffedb9',5)
      path('M-182 -95L94 -85M-179 169L93 188',null,'#902c1640',3)
      for(const x of [-130,35]) oval(x,-64,14,14,'#7d3016','#fed488',5)
      const handle='M-130 -64C-129 99 36 99 35 -64'
      cast(5,8,'#76170070',()=>path(handle,null,'#ae3211',18))
      path(handle,null,'#f04f21',12)
      path('M-132 -59Q-127 27 -73 50M-61 53L-53 54',null,'#ff9f67',5)
    })

    // Cheeseburger, assembled from the bottom bun up.
    at(103,100,.055,.96,()=>{
      cast(18,14,'#5d220d94',()=>oval(0,113,214,63,'#7f2605'))
      path('M-211 64Q-219 131 -176 148C-104 188 111 187 178 145Q216 126 211 62Z',
        light(0,67,0,171,'#bc4a0a','#ffcc58','#f79521','#a9440c'),'#b64e0d',5)
      oval(0,68,212,61,'#ffdc7b','#e7801b',5)
      function lettuce(y) {
        oval(0,y,223,53,'#387e19')
        for(let i=0;i<17;i++) {
          const x=-199+i*25
          at(x,y+34-x*x*.001+.5*Math.cos(i*8),Math.cos(i)*.3,1,()=>{
            oval(0,0,36,22,glow(-8,-9,36,'#c8f34d','#83c517','#388317'))
            path('M-25 9Q-6 22 16 14L30 8',null,'#d8f975',5)
          })
        }
      }
      lettuce(56)
      oval(0,40,215,55,'#5f210d')
      rect(-214,-12,428,68,30,light(0,-12,0,57,'#50180c','#ad4717','#641b0d'))
      for(let i=0;i<100;i++){
        const x=(i*79)%409-205
        oval(x,(i*17)%33+34-x*x*.0009,4+i%7,4+i%4,['#c56224','#67180a','#8a2c0b','#46150a'][i%4])
      }
      path('M-221 -28L-10 -61L220 -23L200 17L149 22L91 72Q84 79 76 72L-14 28L-119 42L-146 26L-208 19Z',
        light(0,-16,8,77,'#e68204','#ffc414','#fff179'),'#ef9211',4)
      path('M-4 25L78 66Q84 73 96 62L129 35',null,'#fffba0',5)
      for(const x of [-94,88])at(x,-25,-x*.001,1,()=>{
        oval(0,6,121,39,'#b2170b')
        rect(-120,-22,240,38,18,light(0,-20,0,19,'#b11c0a','#fa370e','#ed1906'))
        oval(0,-17,120,34,'#ff6131')
        path('M-96 -6Q-55 12 51 5',null,'#ff9770',5)
      })
      lettuce(-72)
      const top='M-211 -100C-198 -256 187 -267 211 -102Q221 -55 168 -42C98 -22 -138 -27 -187 -53Q-220 -64 -211 -100Z'
      cast(7,8,'#84330861',()=>path(top,glow(-61,-184,227,'#fff397','#ffbb33','#f1820e','#ac3606'),'#ca5208',4))
      path('M-201 -82Q-194 -47 -32 -43T200 -76',null,'#ffbd42',8)
      for(let i=0;i<40;i++) {
        const x=(i*113)%390-195, y=-193+(i*51)%130
        if((x/207)**2+((y+116)/90)**2>1)continue
        at(x,y,i*.41,1,()=>{
          oval(2,3,10,4,'#ad50166b')
          oval(0,0,10,4,'#fff4c1')
          oval(-2,-1,6,1.8,'#ffffe8')
        })
      }
      star(127,-180,.88)
    })
    star(-235,-192,.95)
    c.restore()
  }
})()
