// The finder and card numbers follow the examples in the two interactive demos.
;(() => {
  const turn = Math.PI * 2
  const ease = t => (1 - Math.cos(Math.PI * Math.max(0, Math.min(t, 1)))) / 2

  function tools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function layer(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p, fill, stroke, width = 6) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    const path = (d, ...colors) => paint(new Path2D(d), ...colors)
    function oval(x, y, rx, ry, ...colors) {
      const p = new Path2D()
      p.ellipse(x,y,rx,ry,0,0,turn)
      paint(p, ...colors)
    }
    function panel(x, y, w, h, r, ...colors) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p, ...colors)
    }
    function tint(x, y, w, h, ...colors) {
      const g = c.createLinearGradient(x, y, x+w, y+h)
      colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function gleam(x, y, r, color, outline) {
      layer(x, y, 0, () => {
        c.scale(r, r)
        path('M0 -1 Q.14 -.12 .85 0 Q.14 .12 0 1 Q-.14 .12 -.85 0 Q-.14 -.12 0 -1Z', color, outline && ink, 3/r)
      })
    }
    return {layer, path, oval, panel, tint, gleam}
  }

  window.scopefive = (c, t) => {
    c.save()
    const ink = '#102646', brass = '#ffc252', frost = '#b4eafc'
    const {layer, path, oval, panel, tint, gleam} = tools(c, ink)
    const progress = ease((t-.35)/1.44)
    // The center star stays fixed while the other four line up with the crosshair map.
    layer(106, -94, 0, () => {
      oval(1, 9, 207, 207, '#10264625')
      oval(0, 0, 206, 206, tint(-160,-164,298,303,'#fff8d2',brass,'#b26a18'), ink)
      oval(0, 0, 192, 192, tint(0,-180,0,362,'#081834','#203e84','#26649b'), ink, 5)
      for (let i=0; i<60; i++) layer(0,0,turn*i/60, () => {
        path(i%5 ? 'M0 -184 v6' : 'M0 -184 v16', null, i%5 ? '#97c9ed' : brass, i%5 ? 2 : 4)
      })
      oval(0,0,147,147,null,'#69a3c9',2)
      path('M0 -165 V165 M-165 0 H165',null,'#5384b1',2)
      const stars = [[-103,-80],[-58,-109],[0,0],[82,-23],[109,68]]
      for (const [x,y] of stars) oval(-x,-y,19,19,null,'#78f1dd',3)
      layer(0,0,Math.PI*progress, () => {
        path('M'+stars.join(' L'),null,'#f9e9a4',5)
        for (const [i,[x,y]] of stars.entries()) {
          oval(x,y,13,13,brass,ink,3)
          gleam(x,y,24+Math.cos(t*4+i)*4,'#fffde8')
        }
      })
      // Rotation marker on the brass rim.
      layer(0,0,Math.PI * progress, () => {
        path('M-15 -201 H15 L0 -178Z','#ff7957',ink,4)
      })
    })
    layer(127, -96, .09, () => {
      path('M99 235 Q132 219 151 183 L130 179 L189 152 L194 218 L178 202 Q155 232 99 235Z',brass,ink,5)
    })

    // A small refractor on a folding tripod.
    oval(-124,281,193,22,'#14264b23')
    layer(-128,68,0, () => {
      for (const a of [0,.58,-.58]) layer(0,0,a, () => {
        const length = a ? 254 : 190
        panel(-14,0,28,length,10,'#4176a5',ink,6)
        panel(-6,12,5,length-27,2,frost)
        panel(-21,length-22,42,33,8,'#233858',ink,5)
        panel(-23,17,46,86,9,brass,ink,5)
        panel(-14,24,8,70,2,'#ffefaf')
      })
      panel(-50,-59,100,80,19,'#4766a9',ink,6)
    })
    layer(-139,61,-.42+.04*(1-progress),() => {
      c.scale(.85,.87)
      const gold = tint(0,-54,0,110,'#ffa025','#fff7ba','#ffbe4b','#cf7318')
      panel(-211,-23,104,46,9,'#acc9dc',ink)
      panel(-218,-31,35,62,9,'#214780',ink)
      panel(-136,-47,221,94,12,gold,ink)
      panel(-121,-29,187,9,4,'#fff9df')
      panel(-33,-54,43,108,9,'#3c5897',ink)
      panel(52,-66,122,132,18,tint(0,-66,0,132,'#2856ab','#6097eb','#233e80'),ink)
      panel(65,-46,86,12,6,'#acdcff')
      panel(121,-65,13,130,3,brass,ink,4)
      oval(171,0,38,66,brass,ink,6)
      oval(172,0,24,52,tint(157,-44,23,89,'#61e8ef','#2456af','#102646'),ink,5)
      oval(173,-20,10,18,'#dbffff')
      gleam(186,10,15,'white')
      oval(-13,28,29,29,'#d7ebf9',ink)
      oval(-13,28,13,13,brass,ink,4)
    })
    gleam(-188,-180,32+4*Math.sin(t*4),brass,true)
    gleam(-248,-92,17,frost,true)
    gleam(135,231,20,'#fff3cf',true)
    c.restore()
  }

  window.swapdeck = (c,t) => {
    c.save()
    const ink = '#372451', cream = '#fffbe7'
    const {layer, path, oval, panel, tint, gleam} = tools(c, ink)
    const open = ease((t-.2)/1.05)
    const pulse = Math.sin(3*t)
    // No. 2 is a cherry pair. No. 3 is a little ringed planet.
    function cherries() {
      path('M-61 26 Q2 11 23 -84 Q15 -30 62 33',null,ink,13)
      path('M-61 26 Q2 11 23 -84 Q15 -30 62 33',null,'#57a481',6)
      path('M21 -83 Q-37 -104 -83 -43 Q-17 -23 21 -83Z','#67db91',ink,6)
      path('M-58 -53 Q-29 -69 8 -79',null,'#265942',4)
      for (const side of [-1,1]) layer(54*side,42+7*side,side*-.29,() => {
        path('M0 -46 C54 -69 75 24 18 48 C-54 73 -76 -68 0 -46Z',
          tint(-31,-49,51,100,'#ff9eb5','#ff456b','#ca245d'),ink,7)
        path('M-27 -8 Q-30 -27 -17 -28',null,'#fff6da',10)
        path('M-9 -48 Q0 -42 10 -49',null,ink,4)
      })
    }
    function globe() {
      layer(0,0,-.44+.04*pulse,() => {
        oval(0,0,113,27,'#ffe585',ink,6)
        oval(0,0,78,78,tint(-38,-61,70,120,'#fff3b5','#ffab74','#ed6045'),ink,7)
        path('M-60 -43 Q-11 -18 60 -42 M-56 47 Q0 68 56 46',null,'#f47c59',9)
        oval(-18,-49,21,10,'#fff2c2')
        path('M-113 0 C-109 38 109 38 113 0 Q105 53 0 51 Q-105 53 -113 0Z','#ffdd70',ink,6)
        gleam(79,34,21,cream)
      })
    }
    for(const side of [-1,1]) layer(side*(82+68*open),side*(10+7*pulse),side*(.075+.115*open),() => {
      const cherry = side<0
      panel(-137,-185,282,390,27,'#371d5330')
      panel(-141,-195,282,390,27,'#fff8ec',ink,7)
      const sky = cherry ? ['#58d9c7','#c6ffd7'] : ['#6247a2','#c1a8ff']
      panel(-127,-181,254,362,17,tint(-122,-120,242,265,...sky),ink,4)
      for(const [x,y,r] of [[-84,-91,13],[75,-125,17],[92,109,16],[-85,135,12],[19,136,16]]) {
        gleam(x,y,r+2.5*Math.sin(t*5+x),cream)
      }
      oval(-87,-140,42,42,cherry?'#ffdc66':'#ffc6dd',ink,5)
      c.textAlign='center'
      c.textBaseline='middle'
      c.font='900 62px Arial, sans-serif'
      c.fillStyle=ink
      c.fillText(cherry?'2':'3',-87,-138)
      layer(0,7,0,cherry ? cherries : globe)
      path('M-103 164 h51 M52 164 h51',null,cream,4)
      for(const x of [-17,0,17]) oval(x,164,4,4,cream)
    })
    for(const a of [0,Math.PI]) layer(0,0,a,() => {
      layer(10*pulse,-224+32*(1-open),0,() => {
        path('M-152 -2 Q-46 -85 83 -42 L81 -73 L155 7 L48 20 L67 -10 Q-37 -43 -149 19Z',
          a?'#2cbda4':'#ffb65d',ink,8)
        path('M-94 -21 Q-19 -46 39 -39',null,cream,6)
      })
    })
    c.restore()
  }
})()
