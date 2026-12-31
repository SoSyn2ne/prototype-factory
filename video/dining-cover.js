// A forkful over a shallow pasta plate, with the extra charge on the check.
window.mealbill = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const ink = '#422720', green = '#145644', tomato = '#ca3220'
  const bob = Math.sin(t * 2.8)
  function paint(p, fill, stroke = ink, width = 6) {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
  }
  const path = (d, ...style) => paint(new Path2D(d), ...style)
  const line = (d, color, width) => path(d, null, color, width)
  function oval(x, y, rx, ry, ...style) {
    const p = new Path2D()
    p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    paint(p, ...style)
  }
  function shade(top, bottom, ...colors) {
    const g = c.createLinearGradient(0, top, 0, bottom)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  function place(x, y, angle, draw) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function basil(x, y, a, size) {
    place(x, y, a, () => {
      c.scale(size, size)
      path('M0 0 Q-8 -46 65 -32 Q54 17 0 0Z', shade(-32, 6, '#92d442', '#158644'), '#1c4726', 5)
      line('M0 0 Q17 -14 49 -25 M19 -12 L24 -23 M29 -16 L43 -12', '#1c5d2c', 3.4)
    })
  }
  function cherry(x, y, a) {
    place(x, y, a, () => {
      oval(0, 2, 31, 28, shade(-26, 26, '#ff8535', '#ff4523', '#ba1a16'), '#7b2015', 5)
      oval(0, -8, 29, 20, '#ff7240', '#a82414', 4)
      for (const s of [-1, 1]) {
        oval(s * 12, -8, 8, 12, '#d92515', null)
        for (const v of [-1, 1]) oval(s * 12, -8 + v * 5, 3.8, 2.6, '#ffe98c', null)
      }
      line('M-19 -19 Q-13 -24 -6 -23', '#ffebbf', 4)
    })
  }
  function strand(d, width = 17) {
    line(d, '#9a3818', width + 7)
    line(d, '#ffa323', width)
    c.save()
    c.translate(0, -3)
    line(d, '#ffe476', width * .34)
    c.restore()
  }

  // Enamel rim and the tomato sauce showing through the noodles.
  oval(-20, 236, 287, 30, '#732e1326', null)
  oval(-79, 216, 148, 34, '#d79f73', ink, 7)
  path('M-317 89 C-298 298 126 304 162 89Z', shade(144, 242, '#f2d2a4', '#b69a74'), ink, 8)
  oval(-78, 89, 241, 137, shade(-15, 214, '#fffcde', '#fffdf1'), ink, 8)
  oval(-78, 89, 224, 122, null, green, 8)
  oval(-78, 86, 193, 96, shade(-3, 166, '#baa383', '#fff9d5'), '#9a6845', 4)
  oval(-78, 79, 178, 92, '#e4431b', '#8f2410', 5)
  path('M-252 79 C-238 36 -235 16 -187 18 C-158 -39 -119 -15 -73 -28 Q-21 -53 23 5 Q84 5 95 81Z',
    shade(-18, 76, '#ff6b28', '#ce2710'), '#8e2e15', 6)
  strand('M-238 71 C-228 14 -117 -13 -36 34 S36 103 79 62')
  strand('M-240 88 C-207 18 -182 74 -91 13 C-4 -44 115 61 38 99')
  strand('M-216 113 C-275 61 -133 12 -70 44 S-8 142 70 80')
  strand('M-193 64 C-149 -13 6 40 -25 76 C-67 122 -234 61 -190 127')
  strand('M-237 88 C-208 159 -50 56 -17 97 S41 122 61 96')
  strand('M-181 133 C-144 88 -74 158 -24 119 S31 87 60 96')
  strand('M-168 130 Q-73 175 -12 132')
  cherry(-198, 52, -.54)
  basil(-202, 102, 3.95, .81)
  cherry(-108, 127, .23)
  basil(-100, 109, -.02, .78)
  cherry(25, 50, .63)

  // Suspended strands follow the fork while their lower ends stay in the plate.
  const rise = 9 * bob
  strand(`M-140 ${-153 + rise} C-185 -91 -114 -32 -169 13 Q-193 44 -152 59`, 15)
  strand(`M-76 ${-139 + rise} C-45 -126 -101 -23 -24 5 Q20 20 -13 45`, 15)
  strand(`M-110 ${-145 + rise} C-61 -83 -180 -39 -87 29 Q-39 64 -111 70`, 19)
  strand(`M-132 ${-144 + rise} C-77 -112 -118 -5 -61 11 Q-9 30 -59 59`, 16)
  place(-108, -158 + rise, .26, () => {
    const steel = shade(-27, 31, '#fffcda', '#accccb', '#5e898f')
    path('M-218 -23 Q-249 0 -218 23 C-173 30 -145 12 -85 11 Q-71 11 -60 24 Q-50 35 -31 35 L83 30 Q97 22 83 15 L-9 14 L82 8 Q94 1 83 -6 L-10 -8 L82 -16 Q91 -25 79 -31 L-35 -33 Q-55 -33 -67 -17 Q-74 -9 -93 -10 C-154 -10 -190 -33 -218 -23Z',
      steel, ink, 7)
    line('M-216 -10 Q-202 -18 -148 -7', '#fff', 7)
    for (let i = 0; i < 4; i++) {
      const x = -36 + i * 22
      strand(`M${x} 37 C${x - 15} 21 ${x - 11} -36 ${x + 9} -37 Q${x + 18} -39 ${x + 17} -32`, 17)
    }
  })
  basil(-145, 11, 3.97, 1)
  basil(-134, 11, 2.49, .62)
  basil(-20, 24, -.53, 1.14)
  for (const [x, y] of [[-159, 36], [-208, 93], [-56, 91], [-152, 97], [-5, 129], [28, 78]]) {
    line(`M${x} ${y}l7 -4`, '#fff4bb', 6)
  }

  // A serrated paper check. The amount is drawn in paths to avoid font substitution.
  place(192, 30 - 7 * bob, .135 + .02 * Math.cos(t * 3), () => {
    const check = 'M-110 -164 Q-110 -176 -98 -176 H98 Q110 -176 110 -164 V168 l-22 -17 -22 17 -22 -17 -22 17 -22 -17 -22 17 -22 -17 -22 17 -22 -17 -22 17Z'
    place(0, 13, 0, () => path(check, '#88421e44', null))
    path(check, shade(-170, 170, '#fffef5', '#fff3d5'), ink, 8)
    line('M-78 -135H3 M47 -135H78 M-78 -104H-30 M39 -104H78', green, 11)
    c.setLineDash([8, 10])
    line('M-82 -70H82 M-82 63H82', '#997960', 5)
    c.setLineDash([])
    line('M-87 -3h26 M-74 -16v26 M-4 -34H-40L-43 -3C-10 -23 13 19 -19 29Q-35 33 -47 22 M25 29L73 -34', tomato, 12)
    oval(28, -22, 10, 12, null, tomato, 9)
    oval(70, 17, 10, 12, null, tomato, 9)
    line('M-76 105H-45 M-7 105H75', green, 14)
  })
  for (const [x, y, s] of [[-272, -92, 1], [133, -221, 1.1], [199, -196, .55]]) {
    place(x, y, 0, () => {
      const k = s * (1 + .13 * Math.sin(5 * t + x))
      c.scale(k, k)
      path('M0 -29 Q3 -5 23 0 Q3 4 0 29 Q-3 4 -23 0 Q-3 -5 0 -29Z', '#ffcc41', ink, 4)
    })
  }
  c.restore()
}
