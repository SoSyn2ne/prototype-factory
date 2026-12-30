// TV home and salon appointment. Both scenes are drawn in local coordinates.
;(() => {
  function studioTools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function at(x, y, turn, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(turn)
      draw()
      c.restore()
    }
    function paint(p, fill, stroke, width = 6) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
      return p
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    function rect(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      return paint(p, ...style)
    }
    function oval(x, y, a, b, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
      return paint(p, ...style)
    }
    function shade(x, y, a, b, ...colors) {
      const g = c.createLinearGradient(x, y, a, b)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function glint(x, y, r, t) {
      at(x, y, .09 * Math.sin(t * 3), () => {
        const k = r * (1 + .18 * Math.cos(t * 4 + y)) / 24
        c.scale(k, k)
        path('M0 -28Q3 -3 21 0Q3 3 0 28Q-3 3 -21 0Q-3 -3 0 -28Z', '#fff5a6', ink, 3.5)
      })
    }
    return {at, path, rect, oval, shade, glint}
  }

  window.tvtiles = (c, t) => {
    c.save()
    const ink = '#113844'
    const {at, path, rect, oval, shade, glint} = studioTools(c, ink)
    const tidy = .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (t - .52) / .85)))
    oval(-2, 282, 296, 31, '#146f7029')
    oval(-15, 281, 210, 17, '#146f7024')

    // Mid-century console and screen.
    for (const sign of [-1, 1]) {
      at(-22 + sign * 198, 233, -.21 * sign, () => {
        rect(-13, -6, 26, 58, 7, '#c06c3f', ink)
      })
      at(-22 + sign * 179, 143, -.58 * sign, () => {
        rect(-10, -37, 20, 69, 8, '#426570', ink)
      })
    }
    rect(-275, 170, 510, 78, 15, '#b96e40', ink)
    rect(-266, 180, 232, 58, 9, shade(0,166,0,239,'#e99d5b','#ffd392'), ink, 4)
    path('M-174 207h50', null, ink, 10)
    rect(-23, 182, 246, 53, 8, '#643e34', ink, 4)
    rect(-7, 211, 133, 21, 6, '#fff7d9', ink, 4)
    rect(1, 194, 124, 16, 5, '#5ad3b6', ink, 4)
    rect(-299, 154, 558, 27, 11, '#ffd28a', ink)
    path('M-281 163H231', null, '#fff3c9', 4)
    rect(-321, -241, 602, 367, 31, '#102b39', ink, 8)
    rect(-321, -247, 602, 359, 31, shade(-300,-235,66,154,'#538a91','#265364','#20354b'), ink, 7)
    rect(-301, -227, 562, 311, 18, shade(-279,-230,216,87,'#169b98','#185669','#112d48'), '#0e2f3d', 5)
    path('M-281 -217H56L-224 74H-281Q-291 74 -291 62V-204Q-291 -217 -281 -217Z','#ffffff0f')
    rect(-48, 94, 55, 6, 3, '#7399a1')
    oval(-284, 97, 5, 5, '#7effb1')

    // The four corner tiles move inward as the six recommendations fold away.
    const colors = ['#ff605a','#7b78ce','#43a9c3','#61be93','#ffa520',
      '#479df1','#d7608b','#f08354','#b37fca','#29ba98']
    for (const i of [1,2,3,6,7,8,0,4,5,9]) {
      const col = i % 5 - 2, row = i < 5 ? -1 : 1
      const keep = Math.abs(col) === 2
      if (!keep && tidy === 1) continue
      const x = -20 + col * (104 - tidy * 51)
      at(x, -72 + row * (58 + tidy * 9), 0, () => {
        const width = keep ? 90 + tidy * 108 : 90
        if (!keep) {
          c.globalAlpha *= 1 - tidy
          c.scale(1 - tidy, 1 - tidy)
        }
        rect(-width/2, -49, width, 104 + tidy * 12, 17, '#091f328c')
        rect(-width/2, -51 - tidy * 8, width, 102 + tidy * 16, 17, colors[i], '#ffffff8f', 3)
        rect(-width/2+8, -43-tidy*8, width-16, 35, 11, '#ffffff16')
        if (keep) {
          const scale = 1 + tidy * .34
          c.scale(scale, scale)
        }
        if (i === 0) path('M-17 -21Q-17 -29 -10 -25L25 -5Q33 0 25 5L-10 25Q-17 29 -17 21Z','#fff')
        else if (i === 4) {
          oval(-8, -5, 18, 18, '#fffce0')
          oval(9, 9, 13, 13, 'white')
          oval(-11, 13, 16, 11, 'white')
          rect(-26, 11, 54, 13, 6, 'white')
        } else if (i === 5) {
          path('M-26 25V-4L0 -25L26 -4V25H8V5H-8V25Z','white')
        } else if (i === 9) {
          path('M-13 13V-16L18 -23V7', null, 'white', 8)
          oval(-20, 16, 11, 9, 'white')
          oval(11, 10, 11, 9, 'white')
        } else {
          oval(0,-10,20,20,'#ffffff8f')
          rect(-22,18,44,7,3,'#ffffffb0')
        }
      })
    }

    // The thumb pad lights up at the instant the layout changes.
    at(237, 105 + 5 * Math.sin(t * 3), .29 + .04 * Math.sin(2*t), () => {
      rect(-53,-145,115,327,54,'#0d3443',ink,7)
      rect(-60,-152,112,318,51,shade(-60,0,50,0,'#b2d7da','#fff','#d1eae9'),ink,6)
      oval(-5,-113,17,17,'#ff6b55',ink,4)
      path('M-5 -122v8',null,'white',4)
      oval(-5,-37,46,46,'#2f5263',ink,5)
      oval(-5,-37,26,26,tidy > 0 ? '#68f4bd' : '#effafa',ink,4)
      path('M-15 -37l7 7 15 -16',null,ink,6)
      for (const x of [-25,15]) {
        rect(x-12,34,24,70,12,'#f3ffff',ink,4)
        at(x,51,0,()=>path('M-5 0H5M0 -5V5M-5 35H5',null,ink,4))
      }
      rect(-22,128,34,7,4,ink)
    })
    glint(-302,-272,21,t)
    glint(-343,90,24,t)
    glint(314,-203,31,t)
    c.restore()
  }

  window.salonseat = (c, t) => {
    c.save()
    const ink = '#53283e'
    const {at, path, rect, oval, shade, glint} = studioTools(c, ink)
    const gold = shade(-205,0,144,0,'#d88551','#fff4b4','#e79650','#ffc772')
    const chrome = shade(-97,0,15,0,'#b88ba5','#ffe9d8','#fff9ed','#95657d','#f4c8be')
    oval(-17,277,288,35,'#a3455a29')
    oval(-38,275,180,22,'#a3455a30')

    // Brass vanity arch, mirror and warm dressing lights.
    path('M-280 100V-94A190 190 0 0 1 100 -94V100Z',gold,ink,7)
    path('M-248 78V-91A158 158 0 0 1 68 -91V78Z',
      shade(-217,-251,42,72,'#c898b8','#ffeddf','#f5d3dc','#c498b5'),ink,5)
    path('M-226 -63L-70 -222M-173 -68L-31 -211',null,'#ffffff8f',18)
    path('M-155 -55L-15 -195',null,'#fff6ef',7)
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * i / 10
      oval(-90 + Math.cos(a)*174,-94-Math.sin(a)*174,9,9,'#fff8c9',ink,3)
    }
    rect(-301,71,423,32,10,'#d27660',ink)
    rect(-306,64,433,18,9,'#ffe2a2',ink,5)
    // Small pump bottle on the vanity.
    rect(-288,-5,40,67,11,'#f49873',ink,5)
    rect(-280,-17,24,12,4,'#ffeabd',ink,4)
    path('M-268 -17V-31H-292',null,ink,6)
    rect(-281,12,26,27,4,'#ffeaca')

    // Calendar, four missed appointments marked in sequence.
    at(178,-142+6*Math.sin(2*t),.13+.025*Math.cos(2*t),()=>{
      rect(-119,-102,245,216,22,'#b25b63',ink,7)
      rect(-123,-109,244,211,20,'#fff9e9',ink,6)
      path('M-123 -55V-89Q-123 -109 -103 -109H101Q121 -109 121 -89V-55Z','#c9435c',ink,6)
      for (const x of [-73,-25,23,71]) rect(x-8,-126,16,38,8,'#ffdc9a',ink,5)
      for (let i = 0; i < 12; i++) {
        const missed = [1,4,7,10].indexOf(i)
        at((i%4-1.5)*54, -23+Math.floor(i/4)*46, 0, ()=>{
          rect(-20,-17,40,34,8,missed===-1?'#f0d9d2':'#ffcec6')
          if (missed !== -1) {
            const p = Math.max(0, Math.min(1, (t-.18-missed*.28)*4))
            if (p) {
              c.scale(p,p)
              path('M-12 -12L12 12M12 -12L-12 12',null,'#bd2b4e',8)
            }
          }
        })
      }
    })

    // Swivel chair, hydraulic column, piping and padded arms.
    oval(-45,265,138,29,'#965e7a',ink,7)
    oval(-45,256,137,25,chrome,ink,5)
    rect(-82,175,74,84,18,chrome,ink)
    rect(-91,168,92,37,11,'#895271',ink)
    path('M-7 232L70 219L91 233',null,ink,11)
    rect(71,223,51,18,7,'#ffa979',ink,5)
    at(-44,74,.022*Math.sin(2*t),()=>{
      rect(-45,-217,90,57,11,chrome,ink)
      rect(-88,-243,176,68,29,'#b03f63',ink,7)
      rect(-88,-249,176,62,27,shade(0,-249,0,-183,'#ffaba4','#e16b84'),ink)
      path('M-64 -236H47',null,'#ffdbbc',5)
      path('M-139 21L-166 -118Q-175 -179 -114 -179H114Q175 -179 166 -118L139 21Z',
        shade(0,-177,0,30,'#ffac9f','#e45979','#a63158'),ink,8)
      path('M-133 -44L-145 -123Q-148 -159 -111 -159H111Q148 -159 145 -123L133 -44',
        null,'#ffc2ad',5)
      for (const x of [-79,0,79]) {
        at(x,-98,0,()=>{
          path('M-17 -22L0 0L18 22M-17 22L0 0L18 -22',null,'#ca526e',4)
          oval(0,1,8,8,'#ffc6ac','#a5365b',4)
        })
      }
      rect(-174,14,348,89,32,'#a43255',ink,7)
      path('M-180 33L-141 -24Q-133 -35 -109 -35H109Q133 -35 141 -24L180 33Z','#ff9c93',ink,6)
      rect(-184,22,368,63,26,shade(0,21,0,86,'#ff9f9e','#d34c71'),ink,7)
      path('M-158 36H158',null,'#ffc3af',5)
      for (const sign of [-1,1]) {
        at(171*sign,-24,.08*sign,()=>{
          rect(-16,-21,32,95,9,chrome,ink)
          rect(-40,-47,80,51,23,'#a4345c',ink,7)
          rect(-41,-56,82,44,20,'#f5868c',ink)
          path('M-22 -44H12',null,'#ffd3bb',5)
        })
      }
    })

    // Floating shears close around their brass pivot.
    at(235,127+6*Math.cos(3*t),.32,()=>{
      for (const sign of [-1,1]) {
        at(0,0,sign*(.25+.15*Math.cos(t*4)),()=>{
          path('M-7 84V-48Q-7 -96 7 -143L10 81Z',shade(-9,0,10,0,'#efb69d','#fff9df','#ce8892'),ink,5)
          oval(0,103,24,34,'#f3b366',ink,6)
          oval(0,103,12,21,'#fff3e5',ink,4)
        })
      }
      oval(0,0,12,12,'#ffe291',ink,5)
    })
    glint(-290,-212,27,t)
    glint(288,-22,19,t)
    glint(-270,196,26,t)
    c.restore()
  }
})()
