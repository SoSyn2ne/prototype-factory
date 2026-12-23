// Hero illustrations. Coordinates are relative to the centre of the product.
;(() => {
  const tau = Math.PI * 2
  function tools(c) {
    c.lineCap = c.lineJoin = 'round'
    function group(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(path, fill, stroke, width = 1) {
      if (fill) { c.fillStyle = fill; c.fill(path) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(path) }
    }
    function oval(x, y, rx, ry, ...colors) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, tau)
      paint(p, ...colors)
    }
    function ramp(g, colors) {
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    const path = (d, ...colors) => paint(new Path2D(d), ...colors)
    const linear = (x, y, a, b, ...colors) => ramp(c.createLinearGradient(x, y, a, b), colors)
    const halo = (x, y, r, color) => oval(x, y, r, r, ramp(c.createRadialGradient(x, y, 0, x, y, r), [color, color.slice(0,7)+'00']))
    return {group, path, oval, linear, halo}
  }

  function gpu(c, t) {
    c.save()
    const {group, path, oval, linear, halo} = tools(c)
    const mint = '#91ffe1', cyan = '#1fcfe8'
    halo(0, 0, 369, '#13decc5c')
    group(0, 6 * Math.sin(t * 2), -.41 + .016 * Math.sin(t), () => {
      // Moving traces outside the board.
      for (let i = 0; i < 8; i++) {
        const side = i < 4 ? 1 : -1
        const x = 36 + 110 * Math.sin(i * 5 + t * 2.2)
        group(x * side, (196 + (i % 4) * 26) * side, side === 1 ? 0 : Math.PI, () => {
          path('M-115 0H90', null, linear(-115,0,90,0,'#39e5f100','#27b9db91',mint), i % 3 ? 2 : 4)
          oval(98,0,3,3,mint)
        })
      }
      // I/O bracket, PCIe fingers and heatsink in profile.
      const steel = linear(0,-152,0,160,'#f2ffff','#70859a','#314359','#a6c2d4','#4e667b')
      path('M-331 -138H-303V171H-315V148H-324V-125H-331Z',steel,'#899fad',2)
      for (const y of [-94,-33,28,89]) {
        group(-329,y,0,() => path('M0 -21H8V21H0Z','#5a7187','#abc6d7',1.6))
      }
      path('M-270 122H226V151H67V177H-175V155H-184V177H-253V155H-270Z','#18464b','#71a39e',2)
      for (let x=-250; x<64; x+=7) {
        if (x > -188 && x < -175) continue
        c.fillStyle = linear(0,154,0,177,'#ad621d','#ffe687','#ce8636')
        c.fillRect(x,154,5,22)
      }
      path('M-300 -108L-274 -134H274L316 -91V115L280 151H-266L-300 120Z','#080e1e','#6893ad',3)
      for (let x=-254; x<275; x+=6) {
        c.fillStyle = '#42566a'
        c.fillRect(x,125,2,21)
      }
      path('M274 -124L316 -88V112L278 151L265 131L289 83Z',steel)
      for (let y=-72;y<100;y+=10) {
        c.fillStyle = '#142338'
        c.fillRect(298,y,15,6)
      }
      const face = 'M-305 -111L-267 -149H-44L-24 -135H24L44 -149H263L302 -108V98L263 137H43L22 119H-22L-43 137H-267L-305 101Z'
      path(face,linear(-129,-174,10,172,'#6d8aa1','#23364c','#101a2f','#4b657b','#1f3444'),steel,6)
      path('M-301 -48L-301 -108L-265 -144H-64L-93 -119H-235Z M299 17V95L260 133H54L101 103H217Z','#a8dae927')
      path('M-300 -113L-266 -146H-46 M266 132L296 100 M300 -104L263 -146H49',null,'#d4f8ff',3)
      path('M-291 40V97L-261 124H-172 M291 -50V-104L261 -134H172',null,cyan,7)
      path('M-291 40V97L-261 124H-172 M291 -50V-104L261 -134H172',null,mint,3)
      for (const x of [-268,265]) for (const y of [-110,100]) {
        oval(x,y,7,7,'#182e42','#7890a3',2)
        path('M'+(x-3)+' '+(y+3)+'l6 -6',null,'#b8d4e4',1.5)
      }
      for (const x of [-147,147]) group(x,-6,0,() => {
        const circle = (r,...colors) => oval(0,0,r,r,...colors)
        const edge = linear(-97,-102,88,95,'#d8fdff','#6e90aa','#183248','#658299','#a0bac9')
        circle(131,'#0a1122',edge,5)
        circle(123,'#040918','#233747',5)
        for (let i=-10;i<=10;i++) {
          const h = Math.sqrt(119**2 - (i*11)**2)
          c.fillStyle='#21394c'
          c.fillRect(i*11,-h,2,h*2)
        }
        circle(118,null,linear(-95,-100,66,100,cyan,'#245170',mint),3)
        // Each moving blade crosses a stationary highlight from above.
        const face = linear(-45,-106,40,99,'#b4d9e8','#3e637d','#18283e','#29475c','#89c1ce')
        const blade = 'M-14 -32Q-47 -62 -29 -107Q-5 -120 23 -111Q-18 -81 8 -33Z'
        for (let i=0;i<13;i++) {
          const a = tau*i/13 + (x<0 ? 3.1 : 2.8)*t
          group(0,0,a,() => {
            path(blade,linear(-90*Math.sin(a),-90*Math.cos(a),90*Math.sin(a),90*Math.cos(a),
              '#8fbacb','#304961','#132439','#345268'),'#071729',2)
            path('M-29 -106Q-6 -117 21 -111Q-19 -81 7 -34',null,'#9cdeeb87',2)
            path('M-13 -34Q-44 -70 -29 -105Q-39 -59 -3 -32Z','#a8ebf53b')
          })
        }
        circle(39,'#101829',face,4)
        circle(33,edge,'#0c1929',2)
        circle(30,linear(-22,-22,20,24,'#244c60','#0b1c31'))
        path('M2 -21L-14 3H-3L-9 21L15 -5H3L10 -21Z',mint)
      })
      path('M-20 -115H20L9 -16L21 102H-21L-9 -16Z','#0c192a')
      for (let i=0;i<3;i++) group(0,-94+i*22,0,() => path('M-9 -6L0 2L9 -6',null,mint,4))
      halo(0,-70,64,'#16ffe86a')
      halo(-254,118,48,'#20e9ed55')
      halo(254,-135,58,'#20e9ed55')
    })
    c.restore()
  }

  function margin(c, t) {
    c.save()
    const {group, path, oval, linear, halo} = tools(c)
    const jade='#086344', paper='#fffcf0'
    function coin(x,y,r,a) {
      group(x,y+10*Math.sin(2.6*t+a),a+.16*Math.sin(2*t+a),()=>{
        c.scale(r/58,r/58)
        oval(0,7,55,55,linear(-57,0,57,0,'#ea9624','#ffcb46','#bf6b24'))
        oval(0,0,55,55,linear(0,-55,0,55,'#fff49d','#ffb826'),'#ce7e25',2)
        oval(0,0,46,46,linear(-27,-37,27,37,'#ffb926','#ffde54','#fff4ad'),'#e59b27',3)
        const won='M-26 -20L-14 21L0 -14L14 21L26 -20M-31 -3H31'
        path(won,null,'#fff5b9',10)
        path(won,null,'#be7518',6)
      })
    }
    // The shadow stays on the counter as the bag floats.
    group(-2,284,0,()=>{c.scale(1,.16);halo(0,0,325,'#34522563')})
    coin(213,-251,71,.43)
    group(-67,-4+5*Math.sin(t*2),-.105,()=>{
      const handle='M-102 -137V-198C-102 -320 95 -320 95 -198V-137'
      group(44,-21,0,()=>path(handle,null,'#ad6624',19))
      path('M-188 -151L-119 -188H230L175 -151Z','#8d4d24','#a76123',3)
      path('M171 -151L230 -188L270 224L191 265Z',linear(174,0,263,0,'#834019','#d38935','#e7ab54'))
      path('M209 -159L219 169L268 222L191 264L216 170Z','#9953229c')
      path('M-189 -152H172L192 264H-217Z',linear(-197,-164,133,257,'#ffdfa4','#f7bf68','#f7b759','#df9639'),'#b37232',2)
      path('M-189 -152H172L173 -117H-190Z','#ffe4a1')
      path('M-193 -116H175',null,'#b97132',3)
      path('M-195 -97H174L174 -84H-196Z M-214 211H190L192 265H-217Z',jade)
      path('M-215 205H181',null,jade,4)
      for(let i=0;i<13;i++) {
        c.fillStyle='#ffdf9c'
        c.fillRect(-212+i*31,219+(i%2)*16,31,16)
      }
      path('M-186 -148L-212 260 M168 -148L187 257',null,'#fff0b18f',5)
      for(const x of [-102,95]) oval(x,-132,16,11,'#733f21','#d79b42',3)
      path(handle,null,'#ae6323',22)
      path(handle,null,linear(-110,0,108,0,'#d8953d','#ffdc8a','#df9d47'),16)
      path('M-107 -156V-200Q-107 -275 -21 -289',null,'#ffecb5',4)
      // Burger stamp on the folded paper.
      group(-41,55,-.04,()=>{
        oval(0,0,109,109,jade)
        oval(0,0,99,99,null,'#b7d480',2)
        path('M-71 -14C-67 -91 67 -91 71 -14Z M-71 30H71Q70 60 45 60H-45Q-70 60 -71 30Z',paper)
        path('M-64 1Q-48 -10 -32 1T0 1T32 1T64 1 M-62 17H62',null,paper,9)
        path('M-31 -36l5 -3M-5 -49l6 3M19 -33l6 -4',null,jade,5)
      })
    })
    // Receipt cast shadow, perforation, ticked line items and subtotal.
    group(163,79+8*Math.sin(1.8*t+.8),.224+.028*Math.sin(1.9*t),()=>{
      let receipt='M-119 -185'
      for(let i=0;i<14;i++) receipt+='l8.5 9l8.5 -9'
      receipt+='V181'
      for(let i=0;i<14;i++) receipt+='l-8.5 -9l-8.5 9'
      receipt+='Z'
      group(1,11,.01,()=>path(receipt,'#6f4a222c'))
      path(receipt,linear(-111,-166,119,157,'#fffdf3','#fff','#fff7de'),'#cfbc8e',1.5)
      oval(0,-106,39,39,jade)
      path('M-18 -106L-6 -94L18 -118',null,paper,9)
      c.setLineDash([6,8])
      path('M-89 -47H89M-89 63H89',null,'#9eb19e',3)
      c.setLineDash([])
      for(let i=0;i<3;i++) group(0,-22+i*29,0,()=>{
        path('M-83 0H'+(-19+i*14)+'M55 0H83',null,'#9cb3a5',9)
      })
      path('M-83 98l9 26l9 -24l9 24l9 -26M-86 109H-44 M-10 111H83',null,jade,7)
    })
    coin(-270,165,77,-.31)
    coin(-265,-245,44,-.67)
    for (const [x,y] of [[310,-166],[-326,-90],[111,-299],[-179,286]]) {
      group(x,y,0,()=>{
        const s=.8+.19*Math.sin(4*t+x)
        c.scale(s,s)
        path('M0 -28Q2 -3 21 0Q2 3 0 28Q-2 3 -21 0Q-2 -3 0 -28',jade)
      })
    }
    c.restore()
  }

  Object.assign(window, {gpu, margin})
})()
