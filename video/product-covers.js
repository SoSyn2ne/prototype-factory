// Seekable product drawings for the opening and closing frames.
;(() => {
  const tau = 2 * Math.PI
  function brushes(c) {
    c.lineCap = c.lineJoin = 'round'
    const tint = (g, colors) => {
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    const grad = (x, y, u, v, ...colors) => tint(c.createLinearGradient(x, y, u, v), colors)
    function paint(p, fill, edge, width = 1) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (edge) { c.strokeStyle = edge; c.lineWidth = width; c.stroke(p) }
      return p
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    function oval(x, y, a, b, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, a, b, 0, 0, tau)
      return paint(p, ...style)
    }
    function shade(x, y, a, b, color) {
      c.save()
      c.translate(x, y)
      c.scale(a, b)
      oval(0, 0, 1, 1, tint(c.createRadialGradient(0, 0, 0, 0, 0, 1), [color, color.slice(0, 7) + '00']))
      c.restore()
    }
    function glint(x, y, r, color) {
      c.save()
      c.translate(x, y)
      c.scale(r, r)
      path('M0 -1 Q.08 -.09 .81 0 Q.08 .09 0 1 Q-.08 .09 -.81 0 Q-.08 -.09 0 -1', color)
      c.restore()
    }
    return { grad, path, oval, shade, glint }
  }

  window.ramp = (c, t) => {
    c.save()
    const { grad, path, oval, shade } = brushes(c)
    const mint = '#80ffec'
    const orange = '#ff8840'
    // Printed wedge. The three projection edges describe run, width and rise.
    c.translate(0, -29)
    shade(2, 121, 364, 154, '#000521e0')
    path('M-25 238 L329 -15 V120 L-25 249Z', grad(4, 137, 294, 172, '#008e9b', '#07566f', '#043349'), '#35cad3', 3)
    path('M-314 87 L-25 238 V249 L-314 98Z', '#046579', '#40c8cd', 2)
    path('M-314 87 L40 -166 L329 -15 L-25 238Z', grad(-166, -97, 108, 175, '#178399', '#11c7bf', '#5df8d4', '#0da8a9'), mint, 4)
    for (let i = 1; i <= 18; i++) {
      const x = -314 + i * 354 / 19, y = 87 - i * 253 / 19
      path('M' + x + ' ' + y + 'l289 151', null, '#05627680', 5)
      path('M' + x + ' ' + (y + 3) + 'l289 151', null, '#a6ffebaa', 2)
    }
    path('M-314 87 L-25 238 L329 -15', null, '#c6fff6', 5)
    // Cutaway on the side exposes the diagonal bracing.
    path('M93 176 L304 27 V109Z', '#07283f', '#0da6b0', 4)
    path('M137 159 L176 119 L211 131 L243 71 L283 115 L304 62', null, '#118792', 7)
    path('M-25 264 V310 M329 134 V188 M341 -15 H386 M341 120 H386', null, '#5aebeb99', 3)
    path('M-22 290 L324 163 M365 -13 V118', null, mint, 4)
    path('M-25 290 l18 -17 6 16Z M329 161 l-17 17 -6 -16Z M365 -15 l-10 20 h20Z M365 120 l-10 -20 h20Z', mint)
    const run = 50 * Math.sin(1.47 * t - 1.23)
    c.translate(-6 + run, -85 - run * 253 / 354)
    c.rotate(-.16)
    shade(0, 116, 251, 148, '#013246fe')
    oval(0, 99, 202, 107, '#0c3855ba')
    // The sweeping brush spins on the plane of the floor.
    c.save()
    c.translate(-128, 151)
    c.scale(1, .57)
    c.rotate(5 * t)
    for (let i = 0; i < 3; i++) {
      c.rotate(tau / 3)
      path('M0 0 L65 0', null, '#253948', 13)
      for (let j = -2; j <= 2; j++) path('M44 0 L96 ' + j * 5, null, '#314d5c', 3)
    }
    c.restore()
    const shell = grad(-218, 0, 218, 0, '#7c9bb5', '#ddedf4', '#faffff', '#d6e2ed', '#a3bbd5', '#7790af', '#425778')
    oval(0, 95, 214, 112, '#21384d')
    path('M-220 0 H220 V83 A220 115 0 0 1 -220 83Z', shell, '#a6cbde', 2)
    path('M-220 15 A220 115 0 0 0 220 15', null, '#688699', 4)
    path('M-220 19 A220 115 0 0 0 220 19', null, '#ffffffaa', 2)
    for (let i = 0; i < 21; i++) {
      const a = 2.05 + i * .036
      const x = 218 * Math.cos(a), y = 114 * Math.sin(a)
      path('M' + x + ' ' + (y + 39) + 'v32', null, '#4b677f', 3.5)
    }
    path('M12 137 Q147 130 207 62 Q215 56 215 66 V91 Q161 169 13 180 Q0 180 0 169 V146 Q0 137 12 137',
      grad(92, 115, 121, 179, '#182839', '#345975', '#0d2339', '#091d32'), '#587995', 3)
    path('M26 145 Q102 139 164 106', null, '#d8f5ff80', 3)
    for (const [x, y] of [[35, 158], [146, 132]]) {
      oval(x, y, 12, 14, '#081626', '#526e8a', 3)
      oval(x - 3, y - 4, 4, 5, '#b2f3ff')
    }
    oval(95, 148, 6, 6, mint)
    shade(95, 148, 23, 23, '#69fff1bd')
    oval(0, 0, 220, 115, grad(-104, -118, 34, 113, '#f6fcff', '#fff', '#dcecf4', '#b8cfe4'), '#d2ecff', 3)
    oval(0, 0, 206, 105, null, '#99aebf', 2)
    oval(0, 2, 203, 104, null, '#f6ffff', 2)
    path('M-30 -104 L158 67', null, '#93aab9', 2)
    path('M-33 -103 L155 68', null, '#fff', 3)
    // Recessed power switch and raised orange laser turret.
    oval(100, -28, 36, 21, '#f8fdff', '#97b3c8', 2)
    path('M94 -34 C77 -30 85 -18 100 -18 C116 -18 122 -29 107 -34 M100 -39 V-29', null, '#008788', 4)
    shade(-45, 20, 112, 55, '#1f3a5999')
    oval(-58, 16, 72, 39, shell, '#a3bed0', 2)
    path('M-126 -18 H10 V13 A68 36 0 0 1 -126 13Z', '#182d3e')
    path('M-126 -15 V8 A68 36 0 0 0 10 8 V-15', grad(-122, 0, 10, 0, '#e25f1e', '#ffae45', '#ff742c', '#cd411e'))
    path('M-125 -26 H9 V-15 A67 36 0 0 1 -125 -15Z', shell)
    oval(-58, -26, 67, 35, '#fbffff', '#fff', 2)
    oval(-58, -26, 48, 24, '#eef6fc', '#c2d8e3', 2)
    oval(-58, -26, 13, 7, orange)
    c.restore()
  }

  window.deal = (c, t) => {
    c.save()
    const { grad, path, oval, glint } = brushes(c)
    const chrome = grad(-236, -130, 234, 0, '#3e3078', '#b3a2f6', '#fffeff', '#beb0ff', '#53439c')
    c.rotate(-.17 + .035 * Math.sin(2 * t))
    // The suspension band has an inner cushion and a polished outer shell.
    const band = 'M-231 60 C-270 -168 -201 -286 -16 -286 C164 -286 251 -164 222 59'
    path(band, null, '#51418b', 90)
    path(band, null, grad(0, -260, -35, 31, '#7963d6', '#4b338c', '#321e72', '#c9c5f6'), 78)
    path('M-211 -79 C-196 -291 165 -324 214 -70', null, '#34206e', 52)
    path('M-209 -79 C-194 -291 167 -324 216 -70', null, grad(-180, -170, 188, -79, '#614bad', '#ae98ff', '#b9a2ff', '#4e349a'), 46)
    path('M-249 -38 C-249 -231 -138 -312 -10 -311 C127 -310 236 -219 240 -40', null, chrome, 57)
    path('M-246 -51 C-246 -231 -138 -312 -10 -311 C127 -310 236 -219 240 -56', null,
      grad(-245, -264, 244, -154, '#8670e2', '#d4beff', '#faf0ff', '#d0baff', '#ae8dff', '#6548c9'), 46)
    path('M-260 -98 C-259 -223 -170 -328 -22 -329 C77 -329 147 -281 175 -247', null, '#ffffffaf', 4)
    for (const side of [-1, 1]) {
      c.save()
      c.scale(side, 1)
      c.translate(173, 104)
      c.rotate(.29)
      // A deep well and pleated rim on each oval cushion.
      oval(-1, 0, 113, 169, grad(0, -155, 0, 177, '#b7a5ff', '#7660c8', '#31186e'), '#5e42ac', 3)
      oval(-19, -2, 95, 158, grad(-110, -82, 16, 120, '#e0cbff', '#9981ef', '#6143b4', '#391d77'))
      for (let i = 0; i < 72; i++) {
        const a = tau * i / 72
        const x = Math.cos(a), y = Math.sin(a)
        const depth = (1 + Math.sin(28 * a)) * 6
        path('M' + (-19 + x * 94) + ' ' + y * 157 + 'l' + -x * (8 + depth) + ' ' + -y * (15 + depth), null, '#37185e33', 2)
      }
      oval(-27, -5, 62, 114, grad(-29, -105, -78, 87, '#8065c7', '#4d3186', '#301864'), '#c8aaff88', 3)
      oval(-22, -1, 53, 98, grad(-27, -84, -26, 95, '#160f37', '#28194f', '#504192'))
      // Near side of the headset exposes more of the control housing.
      if (side === 1) c.translate(-30, 0)
      oval(89, -5, 72, 150, grad(0, -155, -16, 144, '#f1dcff', '#af8bf8', '#6542c6', '#381c94'), '#8062cb', 3)
      oval(107, -8, 57, 129, grad(88, -137, 143, 125, '#fff7ff', '#e7dbff', '#9a7aff', '#7850da', '#4b2eac'), '#cdb9ff', 3)
      oval(110, -6, 47, 112, null, '#5c3bae77', 3)
      oval(113, -4, 45, 111, null, '#ffffff73', 2)
      path('M14 -150 Q12 -185 55 -187 Q84 -187 84 -156 V-53 Q85 1 111 6', null, '#42258983', 47)
      path('M14 -153 Q12 -188 55 -190 Q84 -190 84 -159 V-56 Q85 -4 111 1', null, grad(50, -172, 97, -19, '#b592ff', '#9373e8', '#e3d0ff', '#7652d6'), 41)
      oval(112, -1, 30, 36, grad(89, -23, 132, 17, '#5f43aa', '#fff', '#8a72c8'))
      oval(113, -1, 22, 28, '#b49afd', '#e0ccff', 3)
      if (side === -1) {
        for (let j = 0; j < 5; j++) oval(101 + j * 8, 75, 2, 4, '#37217b')
        oval(110, 92, 3, 4, '#98ffe3')
      }
      c.restore()
    }
    c.restore()
    c.save()
    // A punched discount tag oscillates from the right-hand pivot.
    const sway = .14 * Math.sin(3.1 * t + .3)
    c.translate(246, 84)
    c.rotate(.37 + sway)
    path('M-3 -32 C-32 -36 -43 -4 -16 61 L0 110 Q47 -21 7 -35', null, '#6e351d7f', 7)
    path('M-3 -35 C-32 -39 -43 -7 -16 58 L0 107 Q47 -24 7 -38', null, '#ffc552', 5)
    c.translate(0, 89)
    c.rotate(.34 + sway * .35)
    const tag = 'M-14 -33 Q0 -44 14 -33 L79 16 Q92 25 92 37 V153 Q92 174 70 174 H-70 Q-92 174 -92 153 V37 Q-92 25 -79 16Z'
    c.save()
    c.translate(5, 12)
    path(tag, '#6120675e')
    c.restore()
    path(tag, grad(-88, -25, 61, 162, '#ffbb42', '#ff8727', '#ff5f3d', '#f33669'), '#ffdd85', 5)
    oval(0, 0, 14, 14, '#733754', '#fff7b3', 6)
    path('M-2 -5 L-12 -44', null, '#ffd264', 6)
    c.translate(0, 88)
    c.rotate(-.55)
    path('M-43 42 L43 -42', null, '#fffbed', 15)
    oval(-33, -34, 17, 17, null, '#fffbed', 12)
    oval(33, 34, 17, 17, null, '#fffbed', 12)
    c.restore()
    glint(269, -193, 36 + 8 * Math.cos(3.3 * t), '#9666f0')
    glint(312, -240, 15, '#fe9940')
    glint(-293, 257, 26 + 6 * Math.cos(3 * t), '#fe9940')
  }
})()
