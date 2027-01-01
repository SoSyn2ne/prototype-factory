// A bird's-eye view of the reception, and a two-car repair queue.
;(() => {
  function tools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    const paint = (p, fill, stroke = ink, width = 7) => {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    const line = (d, color = ink, w = 5) => path(d, null, color, w)
    function rect(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
    }
    function circle(x, y, r, ...style) {
      const p = new Path2D()
      p.arc(x, y, r, 0, Math.PI * 2)
      paint(p, ...style)
    }
    function place(x, y, angle, fn) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      fn()
      c.restore()
    }
    function wash(top, bottom, a, b) {
      const g = c.createLinearGradient(0, top, 0, bottom)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    return { path, line, rect, circle, place, wash }
  }

  window.seatswap = (c, t) => {
    c.save()
    const wine = '#642e3c', rose = '#db4568', gold = '#c58942'
    const { path, line, rect, circle, place, wash } = tools(c, wine)
    const pulse = Math.sin(t * 3)
    function bouquet() {
      for (let i = 0; i < 7; i++) {
        place(0, 0, i * .898 + .04 * pulse, () => {
          path('M-7 -7 Q-27 -26 0 -47 Q22 -18 4 -6Z', i % 2 ? '#53826a' : '#86ab78', '#355847', 3)
          line('M0 -19L-1 -35', '#e4ebbe', 2)
        })
      }
      for (const [x,y,r,color] of [[-13,-9,18,'#ef7090'],[16,-5,15,'#ffc39a'],[3,14,17,'#f08898']]) {
        circle(x, y, r, color, wine, 3.5)
        place(x, y, 0, () => line('M-11 0 Q-10 -13 1 -10 Q14 -8 8 3 Q2 10 -3 4 Q-6 -2 0 -3', '#a42a49', 3))
      }
      for (const [x,y] of [[-24,10],[8,-27],[24,14]]) circle(x, y, 6, '#fffbe7', gold, 2)
    }
    function table(x, y, selected) {
      place(x, y, 0, () => {
        circle(3, 13, 119, '#ae4b5125', null)
        for (let i=0; i<4; i++) {
          const lit = i === selected
          place(0, 0, Math.PI * i / 2, () => {
            if (lit) c.translate(0, -3 - pulse * 3)
            rect(-42,-163,84,76,23,lit ? '#ac2952' : '#dda475')
            rect(-37,-156,74,66,18,lit ? rose : '#ffe3ba',wine,4)
            line('M-28 -139Q-26 -149 -13 -149H17', lit ? '#ffc5cc' : '#fff9e8', 5)
            for (const x of [-25,25]) circle(x,-130,3, lit ? '#972244' : '#c99160',null)
          })
        }
        circle(0,5,113,'#e8b8a1')
        circle(0,0,113,wash(-112,112,'#fffef4','#ffe5d6'))
        circle(0,0,103,null,'#d49764',3)
        for (let i=0; i<4; i++) {
          place(0,0,i*Math.PI/2,()=>{
            circle(0,-72,24,'#fffaf3',gold,3)
            circle(0,-72,17,'#fffbf4','#e5c8ae',2)
            path('M-10 -72 L0 -85 L10 -72 L0 -59 Z',i===selected ? rose : '#ecb5a1',null)
            line('M-34 -89V-56 M-40 -64 V-56 Q-34 -48 -28 -56 V-64 M31 -88 V-54 Q39 -56 37 -70 H31',wine,3.5)
            circle(51,-61,8,'#ffe6e2',gold,2.5)
          })
        }
        bouquet()
        place(selected === 1 ? 148 : -148,0,0,()=>{
          const s = 1 + .052 * pulse
          c.scale(s,s)
          path('M0 19C-7 12 -30 -2 -19 -16 Q-10 -25 0 -13 Q11 -25 20 -15 C29 -2 7 14 0 19Z','#fff8ed',wine,4)
        })
      })
    }
    table(-143,-112,1)
    table(143,112,3)
    for (let i=0; i<2; i++) {
      place(0,0,i*Math.PI,()=>{
        c.translate(4*pulse,5*pulse)
        path('M64 -174 Q145 -258 225 -136 L244 -151 L240 -80 L173 -106 L195 -117 Q145 -203 64 -174Z',rose,wine,7)
        line('M116 -197 Q164 -208 201 -165','#ff9ca9',6)
        place(267,-179,.18*pulse,()=>{
          path('M0 -24Q3 -3 20 0Q3 2 0 24Q-3 2 -20 0Q-3 -3 0 -24Z','#ffcd67',wine,3)
        })
      })
    }
    c.restore()
  }

  window.bayorder = (c, t) => {
    c.save()
    const ink='#223248', silver='#a5bdd0', white='#fffaf0'
    const { path, line, rect, circle, place, wash } = tools(c, ink)
    const pulse = Math.sin(t*2.6)
    function car(x,y,blue) {
      place(x,y,0,()=>{
        if (blue) c.scale(.88,.88)
        const paint=blue ? '#419df1' : '#ff782a'
        const light=blue ? '#81dfff' : '#ffbc54'
        const shadow=blue ? '#2f64ba' : '#e34923'
        path('M-197 9 L-196 -25 Q-192 -49 -157 -54 L-110 -63 L-67 -110 Q-46 -128 16 -126 L62 -123 Q85 -123 101 -101 L139 -55 L175 -45 Q194 -38 197 -8 L197 14 Q196 24 180 25 H-178 Q-199 25 -197 9Z',wash(-123,24,light,paint),ink,8)
        path('M-190 4 H189 L189 19 H-186Z',shadow,null)
        path('M-90 -63 L-53 -103 Q-37 -113 4 -112 L47 -110 Q68 -110 82 -96 L116 -57Z',wash(-102,-59,'#48749a','#bceffa'),ink,6)
        line('M-47 -76L-25 -99M48 -74L67 -94','#d9fcff',8)
        line('M16 -110L13 -61',ink,10)
        line('M-79 -50H30 M-156 -41L-125 -48',white,5)
        line('M12 -54L10 -11H65 M-76 -56L-71 -15H-29',shadow,4)
        line('M-17 -38H-1 M91 -36H106',ink,5)
        rect(-201,-8,42,22,7,silver,ink,5)
        rect(162,-5,41,20,7,silver,ink,5)
        path('M-193 -18Q-192 -39 -164 -40L-153 -22Z','#fff6ab',ink,5)
        path('M162 -43L184 -33L192 -16H169Z','#f74e49',ink,5)
        for (const x of [-115,119]) {
          circle(x,15,43,ink,ink,4)
          circle(x,15,31,'#43546a',ink,3)
          circle(x,15,21,silver,ink,4)
          circle(x,15,9,white,ink,4)
          place(x,15,0,()=>line('M-28 -12Q-16 -33 6 -31','#cad7da',4))
        }
      })
    }
    // The lift travels with the blue car and the front bay stays still.
    rect(-271,-196,380,388,13,wash(-190,180,'#3d5d76','#91a6ad'))
    for (let i=0;i<10;i++) line('M-244 '+(-149+i*34)+' H94','#ffffff34',3)
    for (const x of [-287,86]) {
      rect(x,-182,44,380,5,wash(-150,145,'#fecd66','#e78d27'))
      rect(x+8,-158,15,284,5,ink,null)
      rect(x-14,165,72,32,5,silver)
    }
    rect(-307,-226,459,57,11,wash(-219,-174,'#adcedd','#7296ad'))
    line('M-286 -213H124','#e0f4fa',7)
    for (let i=0;i<7;i++) {
      const x = -266+i*34
      line('M'+x+' -195l-6 12',ink,9)
    }
    const lift=-54 + pulse*7
    rect(-295,lift+43,416,22,6,'#ffc23e')
    line('M-275 '+(lift+51)+'H103','#fff2bd',4)
    car(-79,lift-8,true)
    line('M-304 205H310',ink,8)
    line('M-245 226H-108 M-79 226H-58 M5 226H250','#b08e68',5)
    car(97,143,false)
    place(189,-145,0,()=>{
      circle(0,5,113,'#496f89',ink,8)
      circle(0,0,111,silver,ink,7)
      circle(0,0,93,white,ink,6)
      for (let i=0;i<12;i++) place(0,0,i*Math.PI/6,()=>line(i%3?'M0 -75V-80':'M0 -65V-80',ink,i%3?4:8))
      line('M-37 -27L0 0L43 -46',ink,12)
      place(0,0,2.2+t*1.6,()=>line('M0 11V-68','#ed5d2d',5))
      circle(0,0,10,'#ffb23b',ink,4)
      line('M-85 -54Q-75 -73 -49 -89','#edf9ff',6)
    })
    place(-202,107,-.7+.035*pulse,()=>{
      path('M-16 -15C-65 -39 -42 -93 -20 -94L-20 -57L0 -45L21 -57L21 -94C51 -85 57 -36 18 -15L23 75Q21 100 0 100Q-25 99 -21 74Z',wash(-90,100,'#deedf5','#7399ad'),ink,8)
      line('M-7 -3V50','#f7faff',6)
      circle(0,77,9,white,ink,5)
    })
    c.restore()
  }
})()
