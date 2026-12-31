// The opener and sign-off share these small animated illustrations.
;(() => {
  function tools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function paint(p, fill, stroke=ink, width=6) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function rect(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function ellipse(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      paint(p,...style)
    }
    function place(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function gradient(y,h,...colors) {
      const g=c.createLinearGradient(0,y,0,y+h)
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
      return g
    }
    function glint(x,y,s,t) {
      place(x,y,.1*Math.sin(4*t+y),()=>{
        const r=s*(1+.25*Math.sin(t*5+x))
        c.scale(r,r)
        path('M0 -24 Q3 -3 20 0 Q3 4 0 24 Q-4 4 -20 0 Q-3 -3 0 -24Z','#ffe066',ink,3)
      })
    }
    return {path,line,rect,ellipse,place,gradient,glint}
  }

  window.holidaycare=(c,t)=>{
    c.save()
    const ink='#18375b'
    const {path,line,rect,ellipse,place,gradient,glint}=tools(c,ink)
    ellipse(0,256,294,36,'#72452219',null)
    ellipse(0,255,244,22,'#59362224',null)
    place(99,-189+6*Math.sin(2*t),.34*t,()=>{
      for(let i=0;i<12;i++) place(0,0,i*Math.PI/6,()=>line('M0 -79V-97','#f59326',11))
      ellipse(0,0,61,61,gradient(-60,120,'#ffeb70','#ffad2e'),ink,7)
      line('M-38 -13 Q-31 -37 -9 -39','#fff8bd',9)
    })
    // The tent and pine trees grow out of the planner's blue binding.
    for(const [x,y,s] of [[-224,26,.91],[206,20,1.05],[266,41,.66]]) {
      place(x,y,.026*Math.sin(t*2+x),()=>{
        c.scale(s,s)
        rect(-10,-100,20,124,8,'#ad693b')
        path('M-77 -37L-40 -110H-61L-26 -169H-44L0 -258L46 -169H28L64 -110H42L80 -37Z',
          gradient(-260,220,'#b8e787','#3dc589','#119076'),ink,7)
        line('M0 -44V-182M0 -90L-31 -114M0 -121L22 -146','#176755',8)
      })
    }
    path('M-289 46Q-337 2 -281 -8Q-261 -39 -233 -16Q-202 -37 -169 -11L180 -10Q218 -56 247 -17Q305 -36 304 12Q336 34 289 47Z','#a5d86a',ink,6)
    line('M-67 -175V-277',ink,8)
    const wave=8*Math.sin(t*3)
    path(`M-67 -266 Q-29 ${-279+wave} 28 ${-249+wave} Q-8 ${-247+wave} -67 -210Z`,'#ff6552')
    ellipse(-67,-280,9,9,'#ffd968')
    line('M-242 41L-67 -199L237 36',ink,4)
    path('M-212 49L-75 -188Q-69 -199 -58 -196L107 -169Q119 -168 124 -156L230 48Z',
      gradient(-158,180,'#ff9762','#f0552d'),ink,8)
    path('M-212 49L-74 -190Q-68 -201 -60 -187L67 49Z',gradient(-185,230,'#ffe587','#ffab38'),ink,7)
    path('M-160 47L-67 -120L20 47Z','#773d3d')
    path('M-160 47L-67 -120Q-60 -32 -101 47Z','#fff3b3')
    path('M20 47L-67 -120Q-59 -26 -37 47Z','#ffd86b')
    line('M-93 19H-46','#ed7953',13)
    line('M-24 -161L122 -136','#ffca93',8)
    path('M79 -90L129 -82L151 -37L100 -42Z','#714541')
    line('M105 -85L125 -39M91 -65L140 -59','#ffdb99',5)
    rect(-250,36,500,232,34,'#23559d',ink,8)
    rect(-250,27,500,221,32,'#fffef6',ink,8)
    path('M-250 94V60Q-250 27 -216 27H216Q250 27 250 60V94Z',gradient(28,60,'#65b6fe','#3376dc'),ink,7)
    for(const x of [-186,-93,0,93,186]) {
      ellipse(x,64,14,14,ink,null)
      rect(x-10,3,20,64,10,'#e7f3ff',ink,5)
    }
    // The second of five weekdays is covered, leaving Thursday open.
    for(let i=0;i<5;i++) {
      place(91*(i-2),169,0,()=>{
        if(i===1||i===3) {
          c.setLineDash([10,9])
          rect(-36,-43,72,86,14,'#ffded3','#e75944',5)
          c.setLineDash([])
          line('M0 -16V16M-15 0H15','#e75944',8)
        }
        if(i===3)return
        const u=i===1?Math.max(0,Math.min(1,(t-.58)/.48)):1
        if(!u)return
        const z=1-(1-u)**3+.15*Math.sin(u*Math.PI)
        c.translate(0,-54*(1-u)**2)
        c.scale(z,z)
        rect(-36,-43,72,86,14,i===1?'#64e3a6':'#d9eeff',i===1?'#187f63':'#5a9cdd',5)
        line('M-18 0L-5 14L19 -15',i===1?'#0a634a':'#2664ae',10)
      })
    }
    glint(-145,-235,1.12,t)
    glint(293,-118,.86,t)
    glint(-294,146,.96,t)
    c.restore()
  }

  window.ricebowl=(c,t)=>{
    c.save()
    const ink='#163c36'
    const {path,line,rect,ellipse,place,gradient,glint}=tools(c,ink)
    ellipse(-3,230,294,44,'#11442a1c',null)
    ellipse(0,231,230,29,'#11312622',null)
    // A deep lacquered takeout tray with a white rolled lip.
    path('M-292 37L-246 188Q-237 232 -178 233H175Q234 230 245 186L291 37Z',
      gradient(85,155,'#ad3522','#ff6641','#de3d29'),ink,9)
    for(const x of [-195,-143,-91,-39,13,65,117,169]) {
      line(`M${x} 136 l${-x*.05} 61`,'#ab3522',14)
    }
    path('M-217 -126Q-207 -164 -158 -164H156Q206 -164 218 -126L291 19Q330 110 231 115H-226Q-328 111 -291 20Z',
      '#ecbb81',ink,8)
    path('M-219 -149Q-205 -184 -155 -184H154Q203 -184 218 -149L291 -2Q328 90 228 91H-228Q-329 90 -291 -2Z',
      '#fff2c4',ink,8)
    const well=new Path2D('M-198 -128Q-186 -157 -151 -157H150Q181 -157 195 -128L263 3Q287 65 214 65H-213Q-287 65 -263 3Z')
    c.save()
    c.clip(well)
    rect(-290,-180,580,270,5,'#fffcde',null)
    for(let i=0;i<32;i++) place(222*Math.cos(i*2.14),-42+95*Math.sin(i*2.14),i,()=>ellipse(0,0,10,5,'#fff','#edcb90',2))
    // Spinach, carrots, pickled radish, beef and zucchini surround the egg.
    for(const [x,y,color,edge,a] of [[-151,-29,'#63c960','#1e6947',-.58],[-69,-105,'#ff9730','#c1481b',.3],[95,-96,'#ffd64d','#d68016',-.35],[174,-35,'#9ece49','#2f8039',.62]]) {
      place(x,y,a,()=>{
        for(let i=-2;i<=2;i++) place(0,20*i,.11*Math.sin(i*3+x),()=>{
          rect(-67,-12,134,24,12,color,edge,5)
          line('M-49 -4H-20','#fff9b9',4)
        })
      })
    }
    for(let i=0;i<6;i++)place(56+24*i,35-13*(i%2),i*.71,()=>{
      rect(-34,-16,68,32,12,'#a65532','#63342c',5)
      ellipse(-13,-2,6,3,'#ffdc91',null)
    })
    c.restore()
    c.strokeStyle=ink;c.lineWidth=6;c.stroke(well)
    place(-10,-39,-.18,()=>{
      path('M-76 37C-144 39 -146 -29 -98 -44Q-89 -81 -36 -69C0 -99 48 -93 64 -63C132 -62 141 -6 110 19Q125 65 56 62C14 99 -47 85 -76 37Z','#fffef5','#6a472b',6)
      ellipse(-5,0,60,48,gradient(-48,95,'#ffe754','#ffa009','#eb7114'),'#aa4518',5)
      line('M-41 -11Q-33 -28 -14 -29','#fff7b1',11)
    })
    // Paired chopsticks lift a small bundle in one smooth arc.
    const lift=(1-Math.cos(Math.min(t,1.6)*Math.PI/1.6))/2
    place(95+15*lift,-102-95*lift+6*Math.sin(3*t),-.04*lift,()=>{
      for(const y of [0,31]) {
        const rod=`M-19 ${y}L209 ${y*1.95-95}`
        line(rod,ink,23)
        line(rod,'#bc6222',14)
        line(rod,'#ffb956',7)
      }
      for(const [i,color] of ['#68c557','#ff8e2b','#ffe576'].entries()) {
        place(-12+i*17,19,-.18+i*.15+.07*Math.sin(3*t+i),()=>{
          const d='M-5 49Q-13 12 -6 -7Q-1 -22 9 -1L12 28'
          line(d,'#734524',20)
          line(d,color,12)
        })
      }
      line('M-19 31L67 7',ink,22)
      line('M-19 31L67 7','#ffb956',11)
    })
    // The coupon swings from the rim as the serving is lifted.
    place(44,93,-.29+.095*Math.sin(t*3),()=>{
      path('M0 2H178L215 39V130Q215 146 198 146H0Q-18 146 -18 128V20Q-18 2 0 2Z',
        gradient(0,146,'#ffe684','#ffb52c'),ink,8)
      ellipse(12,25,9,9,ink,null)
      line('M12 25Q-47 34 -46 -14',ink,6)
      line('M64 112L139 37',ink,15)
      ellipse(67,50,16,16,'#fff8d7',ink,9)
      ellipse(136,100,16,16,'#fff8d7',ink,9)
    })
    glint(-244,-211,1.18,t)
    glint(-92,-258,.83,t)
    glint(299,149,.9,t)
    c.restore()
  }
})()
