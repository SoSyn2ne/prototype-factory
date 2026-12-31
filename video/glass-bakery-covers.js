// The opening and closing share each illustration. All dimensions are local to the artboard.
;(() => {
  function tools(c,ink) {
    c.lineJoin=c.lineCap='round'
    function paint(shape,fill,stroke=ink,width=6) {
      if(fill) { c.fillStyle=fill; c.fill(shape) }
      if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(shape) }
      return shape
    }
    function box(x,y,w,h,r,...colors) {
      const shape=new Path2D()
      shape.roundRect(x,y,w,h,r)
      return paint(shape,...colors)
    }
    function oval(x,y,w,h,...colors) {
      const shape=new Path2D()
      shape.ellipse(x,y,w,h,0,0,2*Math.PI)
      return paint(shape,...colors)
    }
    function gradient(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function spark(x,y,size) {
      c.save()
      c.translate(x,y)
      c.scale(size,size)
      path('M0 -28 Q4 -5 22 0 Q4 4 0 28 Q-4 4 -22 0 Q-4 -5 0 -28Z','#ffdc54',ink,4)
      c.restore()
    }
    const path=(d,...colors)=>paint(new Path2D(d),...colors)
    return {box,oval,gradient,path,spark}
  }

  window.sunpanels=(c,t)=>{
    c.save()
    const ink='#14384a'
    const {box,oval,gradient,path,spark}=tools(c,ink)
    const arch='M-246 219 V-14 A246 198 0 0 1 246 -14 V219Z'
    function glass() {
      c.save()
      c.clip(new Path2D(arch))
      // Each sheet cuts out its own section of this continuous landscape.
      for(let i=0;i<13;i++) {
        const pt=n=>[550*Math.cos(n*Math.PI/13),-25-550*Math.sin(n*Math.PI/13)]
        path('M0 -25 L'+pt(i)+' L'+pt(i+1)+'Z',['#ffc353','#ffeb99','#ffaf40','#ffde79'][i%4])
      }
      oval(0,-25,106,106,'#fff7b3')
      oval(0,-25,82,82,gradient(0,-105,0,54,'#ffb229','#ff6234'))
      path('M-56 -56 Q-42 -84 -9 -86',null,'#ffec99',9)
      path('M-254 -73 L-154 -122 L-74 -33 L7 35 L85 -28 L181 -109 L260 -81 V250 H-254Z','#4790b6')
      path('M-154 -122 L-106 -67 L-132 -67 L-147 -48 L-172 -80 L-202 -73Z','#e4ffff')
      path('M181 -109 L224 -94 L245 -70 L200 -79 L173 -48 L138 -72Z','#daf9f2')
      path('M-254 -59 L-154 -5 L-88 -39 L-14 49 L102 -9 L141 15 L261 -58 V250 H-254Z','#1c6f8c')
      path('M-254 38 Q-157 -25 -50 30 Q123 126 261 29 V250 H-254Z','#41cfbd')
      path('M-272 66 Q-105 171 32 66 Q123 -8 262 19 V250 H-272Z','#009f93')
      path('M-266 126 Q-106 16 58 114 Q155 179 270 104 V250 H-266Z','#8adb74')
      path('M-268 135 Q-132 111 -19 161 Q119 224 270 133 V254 H-268Z','#1c9586')
      path('M15 67 C158 81 100 125 31 145 Q-77 179 81 240 H-54 Q-130 181 10 128 Q133 86 15 67Z','#97ecfc')
      path('M-250 185 L-167 154 L-64 221 H-250Z M248 162 L161 181 L106 220 H248Z','#135773')
      // Moving reflected light is clipped to the glass rather than the paper.
      const dx=-425+((t*222)%960)
      c.translate(dx,0)
      path('M-162 250 L22 -260 H82 L-105 250Z M-84 250 L104 -260 H123 L-64 250Z','#ffffff38',null)
      c.restore()
      path(arch,null,ink,12)
    }
    const spread=6+21*(1-Math.cos(Math.min(1,Math.max(0,(t-.36)/1.18))*Math.PI))/2
    c.rotate(-.055)
    oval(0,277,277,29,'#12686e24',null)
    for(let i=0;i<6;i++) {
      const col=i%3-1, row=i<3?-.5:.5
      const x=col*177-88.5, y=row*250-125
      c.save()
      c.translate(col*spread,row*spread)
      box(x+3,y+6,177,250,8,'#16888a46',null)
      box(x,y,177,250,8,'#fffef6',ink,5)
      c.save()
      c.beginPath()
      c.rect(x+2,y+2,173,246)
      c.clip()
      glass()
      c.restore()
      if(i<3)path('M'+(x+13)+' '+(y+24)+'v-11h11 M'+(x+153)+' '+(y+13)+'h11v11',null,'#46858b',3)
      else path('M'+(x+12)+' '+(y+235)+'h22 M'+(x+143)+' '+(y+235)+'h22',null,'#46858b',3)
      c.restore()
    }
    spark(-312,-149,.94+.18*Math.sin(5*t))
    spark(308,116,1+.16*Math.cos(4*t))
    c.restore()
  }

  window.doughbatch=(c,t)=>{
    c.save()
    const ink='#43302e'
    const {box,oval,gradient,path,spark}=tools(c,ink)
    const chrome=gradient(-224,0,57,0,'#87a6ac','#ebfeff','#acc9cd','#6e929b')
    const enamel=gradient(0,-274,0,-140,'#aff8e0','#42c8bb','#1b9288')
    oval(0,241,324,40,'#97452427',null)
    // Countertop mixer with an enamel casing and a rotating wire whisk.
    path('M75 -201 H203 L221 41 Q226 86 257 110 H33 Q86 14 75 -201Z',gradient(84,0,225,0,'#178880','#54d4bc','#289a94'),ink,8)
    box(-225,65,480,78,30,enamel,ink,8)
    box(-144,-186,94,66,15,chrome,ink,7)
    const axis=-97+8*Math.sin(7*t)
    box(axis-13,-123,26,71,6,'#b8d0d5')
    for(const phase of [0,Math.PI/3,2*Math.PI/3]) {
      const width=65*Math.sin(5*t+phase)
      path('M'+axis+' -94 c'+width+' 25 '+width+' 100 0 111 c'+(-width)+' -12 '+(-width)+' -86 0 -111',null,ink,5)
    }
    path('M-229 -143 V-191 Q-229 -274 -142 -274 H139 Q223 -274 223 -190 Q223 -151 184 -143Z',enamel,ink,9)
    path('M-205 -218 Q-190 -258 -135 -256 H97',null,'#e0fff6',10)
    box(-242,-181,464,38,17,'#fef0ca',ink,7)
    box(-36,-184,95,43,14,'#ef6950',ink,6)
    for(let i=0;i<3;i++)box(-14+22*i,-172,7,17,3,ink,null)
    oval(146,-193,42,42,'#ffefc8',ink,7)
    oval(146,-193,28,28,'#f5843f',ink,5)
    c.save()
    c.translate(146,-193)
    c.rotate(.72+.09*Math.sin(t*5))
    path('M0 -9V-22',null,ink,6)
    c.restore()
    path('M-219 -33 C-300 -64 -305 50 -199 36',null,ink,30)
    path('M-219 -33 C-300 -64 -305 50 -199 36',null,'#c5d9d9',15)
    box(-178,43,163,36,12,'#79969a')
    path('M-235 -53 Q-223 37 -164 56 H-29 Q28 42 40 -53Z',chrome,ink,8)
    path('M-178 -31 Q-172 17 -140 29',null,'#ffffffd4',13)
    box(-248,-72,298,27,13,'#e8fdff',ink,7)
    spark(-305,-140,.83+.15*Math.sin(4*t))
    spark(291,-77,1.12+.18*Math.cos(5*t))
    spark(259,-117,.47)
    function loaf(x,y,phase) {
      c.save()
      c.translate(x,y-4*Math.sin(4*t+phase))
      c.rotate(-.36)
      oval(0,4,27,22,'#9b471f',ink,4)
      oval(0,-1,27,21,gradient(0,-20,0,22,'#ffe195','#ffaf38','#df681f'),ink,4)
      path('M-16 -11q6 1 9 10 M-5 -14q7 2 10 12 M7 -14q6 2 9 10',null,'#fff0bf',5)
      c.restore()
    }
    // Fourteen loaves spread across the same three batches as the demonstration.
    for(let i=0;i<3;i++){
      c.save()
      c.translate((i-1)*210,172+8*Math.cos(i*2+3*t))
      c.rotate((i-1)*.075)
      box(-99,-77,198,157,24,'#8e5635',ink,7)
      box(-99,-85,198,155,24,'#f7bf69',ink,7)
      box(-84,-68,168,123,15,'#fff0c9',ink,4)
      const upper=i===2?[-33,33]:[-55,0,55]
      for(const x of upper)loaf(x,-34,x*.01+i)
      for(const x of [-31,31])loaf(x,18,x*.01+i)
      c.restore()
    }
    c.restore()
  }
})()
