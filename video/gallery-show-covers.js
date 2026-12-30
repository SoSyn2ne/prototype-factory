// Illustrated covers and end cards only. All interactions are filmed in the demo.
;(() => {
  function brushes(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function layer(x, y, angle, paint) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      paint()
      c.restore()
    }
    function shape(p, fill, stroke, width = 6) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
      return p
    }
    const path = (d, ...colors) => shape(new Path2D(d), ...colors)
    function box(x,y,w,h,r,...colors) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      return shape(p,...colors)
    }
    function oval(x,y,rx,ry,...colors) {
      const p = new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      return shape(p,...colors)
    }
    function ramp(x,y,u,v,...colors) {
      const g = c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function sparkle(x,y,r,t,fill) {
      layer(x,y,.08*Math.sin(3*t),() => {
        const k = r*(1+.19*Math.cos(4*t+x))/24
        c.scale(k,k)
        path('M0 -28 Q3 -4 22 0 Q3 4 0 28 Q-3 4 -22 0 Q-3 -4 0 -28Z', fill, ink, 3)
      })
    }
    return {layer,path,box,oval,ramp,sparkle}
  }

  window.gallerydusk = (c,t) => {
    c.save()
    const ink = '#32214b'
    const {layer,path,box,oval,ramp,sparkle} = brushes(c,ink)
    const dusk = .5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(t-.28)/1.62)))
    const tint = (day,evening) => 'rgb('+day.map((v,i)=>Math.round(v+(evening[i]-v)*dusk)).join(',')+')'
    const wall = tint([145,197,206],[223,96,51])
    const shade = tint([53,78,105],[116,43,62])
    const light = tint([255,254,224],[255,191,81])
    oval(8,250,340,44,'#7d2d4221')
    // The timber base and the gallery back wall share a single vanishing point.
    path('M-339 221V249L-325 261H325L339 249V221Z',shade,ink)
    path('M-288 101H288L339 221L324 232H-324L-339 221Z',
      ramp(0,101,0,230,shade,wall,light),ink)
    for(let i=-4;i<=4;i++) {
      path('M'+(i*58)+' 107L'+(i*76)+' 228',null,'#49243758',3)
    }
    path('M-304 148H304M-320 186H320',null,'#43244059',3)
    box(-290,-247,580,365,10,ramp(0,-247,0,118,shade,wall,wall,shade),ink)
    path('M-286 102H286',null,ink,7)
    path('M-286 110H286',null,'#ffe4ae',3)
    // Sunlight through a tall side window travels down the wall and along the floor.
    layer(0,0,0,()=>{
      c.globalAlpha=.12+.24*dusk
      c.clip(box(-286,-243,572,343,9))
      c.translate(75-185*dusk,0)
      path('M210 -240H299L22 118H-67ZM319 -240H408L131 118H42Z','#fff8bd')
    })
    path('M-152 120H-50L-195 228H-320ZM-33 120H73L-47 228H-174Z','#fff6b952')

    // Two paintings in brass frames: a seascape and a cut-paper still life.
    function painting(x,w,h,draw) {
      layer(x,-39,0,()=>{
        box(-w/2-14+13*dusk,-h/2, w+28,h+31,4,'#41153363')
        box(-w/2-15,-h/2-15,w+30,h+30,5,'#e89739',ink,6)
        box(-w/2-8,-h/2-8,w+16,h+16,2,'#fff8dd','#874127',3)
        layer(0,0,0,()=>{
          c.clip(box(-w/2,-h/2,w,h,1))
          draw()
          c.fillStyle='rgba(255,132,49,'+(.12*dusk)+')'
          c.fillRect(-w/2,-h/2,w,h)
        })
        box(w/2-47,h/2+28,59,19,2,'#fff3d7',shade,2)
        box(w/2-38,h/2+35,32,4,1,ink)
      })
    }
    painting(-101,256,160,()=>{
      box(-130,-80,260,160,0,ramp(0,-80,0,20,'#f97c61','#ffd17d'))
      oval(38,-13,46,46,'#fff7bf')
      path('M-130 -26Q-56 23 7 4Q46 0 134 -35V81H-130Z','#a8495f')
      path('M-131 -3Q-66 -51 -5 4L129 9V80H-131Z','#275568')
      path('M-130 11H130V81H-130Z','#338c91')
      path('M-130 55Q-77 11 0 42T131 34V82H-130Z',ink)
      path('M23 20H58M15 30H49M34 40H65',null,'#fff3b5',5)
    })
    painting(159,140,192,()=>{
      box(-70,-96,140,192,0,'#ffdda4')
      oval(-52,-31,83,74,'#f55737')
      box(-70,60,140,37,0,'#d34e35')
      path('M1 17Q-20 -28 -52 -41Q-19 -56 2 -21Q-15 -72 16 -89Q28 -52 11 -20Q35 -61 65 -50Q55 -20 16 -13V21Z','#144d50')
      path('M-16 -9H30L23 13C78 31 42 84 -12 72Q-73 53 -10 14Z','#fef5d5',ink,4)
      path('M-23 32Q8 46 36 30M-29 47Q4 62 39 46',null,'#2c719d',6)
    })

    // Visible track lights shift from daylight to amber.
    box(-299,-259,598,24,9,shade,ink,5)
    path('M-273 -250H271',null,'#ffffff70',3)
    for(const x of [-104,157]) {
      layer(x,-242,0,()=>{
        const drift=12*Math.sin(1.8*t+x)
        path('M-18 29H18L'+(133+drift)+' 299H'+(-133+drift)+'Z',
          ramp(0,28,0,291,'#fffcccdf','#fff9bb40','#fff8bf00'))
        box(-7,3,14,26,3,ink)
        box(-32,14,64,33,9,ink)
        oval(0,44,27,7,light,ink,3)
      })
    }
    // A low walnut bench catches the last sliver of sunlight.
    path('M-88 179H168L82 221H-213Z','#43173561')
    for(const x of [-76,129]) box(x,135,23,57,4,shade,ink,5)
    box(-119,121,309,30,7,'#ad482e',ink,6)
    path('M-118 122L-98 94H172L190 122Z',ramp(0,94,0,122,'#fff0a8','#e78743'),ink,5)
    path('M-96 111H165',null,'#b85f39',3)
    sparkle(-300,-143,21,t,'#ffdf6c')
    sparkle(309,-66,17,t,'#fffce2')
    sparkle(44,-293,14,t,'#ffc371')
    c.restore()
  }

  window.gigdrop = (c,t) => {
    c.save()
    const ink = '#281744', yellow = '#ffe454'
    const {layer,path,box,oval,ramp,sparkle} = brushes(c,ink)
    oval(4,254,276,37,'#5528a622')
    const ticket = 'M-279 -173H141A19 19 0 0 0 179 -173H279Q300 -173 300 -152V-28A28 28 0 0 0 300 28V152Q300 173 279 173H179A19 19 0 0 0 141 173H-279Q-300 173 -300 152V28A28 28 0 0 0 -300 -28V-152Q-300 -173 -279 -173Z'
    layer(-6,-17,-.22+.036*Math.sin(2.6*t),()=>{
      layer(0,16,0,()=>path(ticket,'#924ee2',ink,8))
      path(ticket,'#fffbec',ink,8)
      layer(0,0,0,()=>{
        c.setLineDash([5,14])
        path('M160 -139V143',null,ink,5)
      })
      // Vary bar widths to suggest a concert stub, without encoding a real ticket.
      for(let i=0,y=-133;y<126;i++) {
        const h=[4,9,4,12,3,5,8][i%7]
        box(189,y,74,h,1,ink)
        y+=h+5
      }
      const show=box(-261,-147,389,294,17,ramp(0,-147,0,147,ink,'#7334d2','#fc6095'),ink,5)
      layer(0,0,0,()=>{
        c.clip(show)
        for(const side of [-1,1]) {
          const x=-66+side*139
          const center=-66-side*(34+105*Math.sin(2.3*t))
          path('M'+(x-13)+' -124h26L'+(center+101)+' 109H'+(center-101)+'Z',
            ramp(0,-130,0,103,side===1?'#fff834':'#72fff7','#f5eefd45'))
          box(x-22,-157,44,34,6,ink)
          oval(x,-124,19,6,'#fff7da')
        }
        oval(-66,91,207,24,'#ffdf6b')
        oval(-66,91,151,13,'#fff8c3')
        layer(-66,-20,.18*Math.cos(2*t),()=>{
          const star='M0 -97L26 -34L92 -30L41 13L57 78L0 43L-57 78L-41 13L-92 -30L-26 -34Z'
          layer(1,11,0,()=>path(star,'#ea6a27',ink,7))
          path(star,ramp(0,-94,0,81,'#fffbd7',yellow,'#ffac26'),ink,7)
          path('M-53 -16L-13 -20L-1 -52',null,'#fffbea',8)
        })
        for(let j=0;j<12;j++) {
          const x=-258+j*35,y=110+12*Math.sin(4*t+j)
          oval(x,y,16,17,ink)
          box(x-22,y+11,44,62,17,ink)
          if(j%3!==1) path('M'+x+' '+(y+26)+'l'+(j%2?-30:30)+' -56',null,ink,11)
        }
      })
      sparkle(-218,22,14,t,'#fffef4')
      sparkle(66,-55,18,t,yellow)
    })

    // The discount sticker settles against the lower edge after the reveal.
    const u=Math.min(1,Math.max(0,(t-.43)/.88))
    const k=1-(1-u)**3
    layer(187,33+112*k-9*Math.sin(2*Math.PI*k),.10+.035*Math.sin(3*t),()=>{
      box(-131,-66,262,144,35,'#f28b2c',ink,7)
      box(-131,-72,262,137,35,yellow,ink,7)
      path('M-109 -32Q-109 -53 -88 -53H-34',null,'#fffcc8',8)
      path('M-82 -31V30M-105 7L-82 31L-59 7',null,ink,14)
      c.fillStyle=ink
      c.font='900 90px Arial, sans-serif'
      c.textAlign='center'
      c.textBaseline='middle'
      c.fillText('20%',34,3,159)
    })
    for(let i=0;i<8;i++) {
      const x=[-292,-240,-173,-46,46,139,319,-267][i]
      const y=[-196,-253,-214,-282,-259,-300,-191,237][i]
      layer(x,y+14*Math.sin(t*3+i),i+.35*t,()=>{
        box(-7,-15,14,30,3,[yellow,'#ff6593','#6ce3ec'][i%3],ink,3)
      })
    }
    sparkle(-318,164,19,t,yellow)
    sparkle(-112,-263,19,t,'#ff8cab')
    sparkle(299,-254,26,t,yellow)
    c.restore()
  }
})()
