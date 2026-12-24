// Covers share the film's clock and origin. Keep all movement seekable.
;(() => {
  function paint(c) {
    c.lineCap = c.lineJoin = 'round'
    const grad = (x, y, u, v, ...colors) => {
      const g = c.createLinearGradient(x, y, u, v)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function draw(p, fill, edge, width = 1) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (edge) { c.lineWidth = width; c.strokeStyle = edge; c.stroke(p) }
      return p
    }
    const path = (d, ...style) => draw(new Path2D(d), ...style)
    const box = (x, y, w, h, r, ...style) => {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      return draw(p, ...style)
    }
    const dot = (x, y, r, ...style) => {
      const p = new Path2D()
      p.arc(x, y, r, 0, 2 * Math.PI)
      return draw(p, ...style)
    }
    function glow(x, y, r, color) {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, color)
      g.addColorStop(1, color.slice(0, 7) + '00')
      dot(x, y, r, g)
    }
    function star(x, y, size) {
      c.save()
      c.translate(x, y)
      c.scale(size, size)
      path('M0 -1 Q.07 -.08 .76 0 Q.07 .08 0 1 Q-.07 .08 -.76 0 Q-.07 -.08 0 -1', '#fffbe4')
      c.restore()
    }
    function label(str, x, y, size, color, width) {
      c.fillStyle = color
      c.font = '900 ' + size + 'px "Noto Sans KR", sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.letterSpacing = '-1px'
      c.fillText(str, x, y, width)
    }
    return {grad, box, path, dot, glow, star, label}
  }

  window.captions = (c, t) => {
    c.save()
    const {grad, box, path, dot, glow, star, label} = paint(c)
    const metal = grad(0, -335, 0, 336, '#eae7ff', '#554e7e', '#eeeaff', '#9687e7', '#484375', '#dcd3ff')
    c.rotate(.16 + .025 * Math.sin(t * 1.8))
    box(-199, -330, 389, 678, 66, metal, '#3c3860', 3)
    for (const y of [-171, -99]) box(-203, y, 10, 54, 5, metal, '#5b527d', 2)
    box(188, -135, 10, 87, 5, metal)
    box(-190, -340, 383, 680, 63, '#090b1b', metal, 7)
    c.save()
    c.clip(box(-175, -325, 353, 650, 48, grad(0, -325, 0, 30, '#5144b0', '#c975ed', '#ff8c96', '#ffdc99')))
    // Dusk at the end of an alley. The distant skyline drifts behind the wires.
    const sun = 22 + Math.sin(.8 * t) * 10
    glow(sun, -70, 148, '#ffa437')
    dot(sun, -70, 52, grad(0, -120, 0, -18, '#fffacf', '#ffdd99'))
    for (let i = 0; i < 24; i++) {
      const x = (i * 109 + t * 4) % 420 - 225
      const y = -251 + i * 43 % 128
      box(x, y, 7 + i % 6 * 12, i % 3 + 1, 2, '#ffecdf80')
    }
    for (let i = 0; i < 20; i++) {
      const x = i * 19 - 190
      const y = -4 - Math.abs(x) * .48 - (i * 17 % 34)
      box(x, y, 20, 65 - y, 0, '#a45b9d')
      box(x + 7, y + 7, 4, 7, 0, '#ffa997')
    }
    box(-180, 35, 360, 300, 0, grad(0, 35, 0, 315, '#ab669f', '#3c3778', '#111633'))
    path('M-176 35 H-31 L-157 244 H-176 M178 35 H42 L178 254', '#211f4a')
    path('M-18 38 L-92 255 M25 38 L105 280', null, '#ffb699a0', 4)
    for (let i = 0; i < 45; i++) {
      box((i * 47 % 184) - 105, 39 + i * 4, i % 7 * 6, 2, 1, '#ffca9d55')
    }
    for (const side of [1, -1]) {
      c.save()
      c.scale(side, 1)
      for (let i = 0; i < 4; i++) {
        const x = 43 + i * 35
        const y = -41 - (i + 1) * (i % 2 ? 45 : 36) + side * 22
        path('M' + x + ' ' + y + 'l60 -41 v' + (122 - y + i * 17) + 'l-60 -35Z',
          grad(x, 0, x + 45, 0, '#73407a', '#252053'))
        for (let j = 0; j < 4; j++) {
          box(x + 8, y + 10 + j * 24, 14, 16, 1, (j + i) % 3 ? '#393069' : '#ffb56d')
        }
      }
      path('M89 51 V-169 M70 -151 H110 M73 -159 V-152 M103 -159 V-152', null, '#312253', 6)
      path('M74 -156 Q52 -73 38 -36 M105 -156 Q91 -88 44 -19 M178 -279 Q134 -171 75 -156', null, '#312253', 2)
      box(114, -104, 32, 91, 5, '#312762', '#ffb6ca', 3)
      for (let j = 0; j < 3; j++) dot(130, -85 + 26 * j, 8, side === 1 ? '#ff89ac' : '#4bedff')
      glow(130, -59, 78, side === 1 ? '#ff579e96' : '#34e1ff86')
      c.restore()
    }
    path('M-175 -197 Q0 -80 179 -234 M-175 -245 Q-88 -118 91 -153', null, '#312253', 2)
    path('M-175 -325 H58 L-175 212Z', '#ffffff0d')
    box(-53, -309, 108, 28, 14, '#0e0b20')
    dot(37, -295, 7, '#22234b')
    dot(39, -297, 3, '#6667a1')
    const play = -57 + 54 * Math.sin(1.6 * t - 1)
    box(-99, 248, 233, 6, 3, '#efedff73')
    box(-99, 248, 99 + play + 46, 6, 3, '#fff9f4')
    dot(play + 46, 251, 9, '#fff9f4')
    path('M-133 238 L-114 251 L-133 264Z', '#fff9f4')
    box(-57, 302, 114, 6, 3, '#ffffff')
    c.restore()
    c.rotate(-.205)
    // Offset the two lines outside the glass like draggable subtitle blocks.
    for (let i = 0; i < 2; i++) {
      const x = (i ? 1 : -1) * (58 + 12 * Math.cos(t * 2.6 - i))
      const y = 61 + i * 90 + 4 * Math.sin(t * 3 - i)
      const color = i ? '#362653' : '#ffffff'
      box(x - 208, y - 33, 416, 82, 15, '#160e3580')
      box(x - 208, y - 41, 416, 82, 15, i ? '#ffe976' : '#7841ec', i ? '#fff2ac' : '#ac86ff', 3)
      label(i ? '같이 걸을까?' : '오늘 이 길을', x, y - 1, 56, color, 340)
      for (const side of [-1, 1]) box(x + 186 * side - 2, y - 13, 5, 26, 3, color + '88')
    }
    star(-254, -169, 33 + 6 * Math.sin(t * 4))
    star(-224, -207, 14)
    star(302, -49, 24 - 7 * Math.cos(t * 5))
    c.restore()
  }

  window.booth = (c, t) => {
    c.save()
    const {grad, box, path, dot, glow, star, label} = paint(c)
    const chrome = grad(-120, -225, -55, -117, '#fffef4', '#9c95b0', '#494064', '#fffbe7', '#8b8595')
    const flash = Math.pow(Math.max(0, Math.cos(3.3 * t - 2.9)), 16)
    c.translate(-49, 0)
    c.rotate(-.062)
    // Cabinet, feet and warm marquee bulbs.
    for (const x of [-191, 143]) box(x, 278, 56, 44, 9, '#514766', '#9c89ac', 3)
    box(-233, -303, 483, 602, 32, grad(0, -303, 0, 299, '#fce9ff', '#a390cb', '#514272'), '#9990ca', 3)
    box(-239, -304, 452, 601, 33, grad(-240, -302, 201, 305, '#fff5ff', '#c0a3ff', '#8c7cdb'), '#eee2ff', 4)
    box(-218, -283, 409, 102, 20, '#4f407e', '#fff0ff', 3)
    box(-210, -274, 393, 84, 15, grad(0, -276, 0, -184, '#fffdf7', '#ffe4af'))
    label('P H O T O', -13, -236, 49, '#524177', 245)
    for (const x of [-172, 146]) {
      dot(x, -232, 12, '#fc8366', '#e95b60', 2)
      dot(x - 3, -236, 4, '#fff9dc')
      glow(x, -232, 34, '#ffa45098')
    }
    box(-213, -151, 383, 414, 14, '#554788', '#eee1ff', 4)
    box(-205, -143, 368, 398, 8, grad(0, -144, 0, 254, '#1c1743', '#745b93'))
    box(-71, 111, 193, 16, 4, '#ffce95')
    box(-21, 126, 30, 119, 0, '#372956')
    box(-72, 95, 193, 27, 13, '#ff887d')
    box(-212, -149, 145, 409, 12, grad(-210, 0, -77, 0, '#b6a7ee', '#ecd7ff', '#b2a4e4'))
    box(-75, -145, 9, 400, 3, '#7364a2')
    // Scalloped folds and polished brass rail.
    for (let i = 0; i < 5; i++) {
      const x = 135 - 31 * i
      const a = 8 * Math.sin(2 * t + i * .45)
      c.save()
      c.translate(x, -131)
      path('M0 0 H31 Q' + (37 + a) + ' 185 35 358 Q18 377 -4 360 Q' + (9 + a) + ' 183 0 0',
        grad(-3, 0, 34, 0, '#096369', '#1fada4', '#53e5ca', '#169793', '#07505e'))
      c.restore()
    }
    box(-61, -141, 232, 15, 7, grad(0, -142, 0, -125, '#883e40', '#fff1bb', '#d78c69'))
    for (let i = 0; i < 5; i++) box(146 - 31 * i, -145, 9, 23, 4, '#fff4d2')
    box(-182, 44, 86, 103, 11, '#554879', '#fff2ff', 3)
    box(-167, 66, 56, 11, 5, '#211e4b')
    dot(-139, 111, 16, '#ff997e', '#ffe2cf', 4)
    dot(-139, -60, 58, chrome, '#6e6497', 3)
    dot(-139, -60, 49, '#211d3f')
    dot(-139, -60, 35, grad(-162, -90, -117, -32, '#1a958e', '#242048', '#63499f'), '#090d2a', 6)
    dot(-139, -60, 19, '#11132e')
    dot(-150, -72, 9, '#fff7de')
    dot(-128, -51, 4, '#80f8dc')
    glow(-139, -60, 133, '#fffccd' + Math.round(228 * flash).toString(16).padStart(2, '0'))
    star(-139, -60, 1 + 106 * flash)
    // Four poses on the same strip of freshly printed photos.
    c.translate(266 + 14 * Math.sin(2 * t), 57 + 35 * Math.exp(-3 * t))
    c.rotate(.277 + .045 * Math.cos(2.5 * t))
    box(-101, -244, 199, 509, 8, '#170b3e59')
    box(-94, -253, 193, 504, 7, grad(0, -250, 0, 244, '#fffffd', '#fff2de'))
    ;['#f597b6', '#b9a0f4', '#77d9c5', '#ffbe76'].forEach((color, i) => {
      c.save()
      c.translate(2, -183 + i * 115)
      c.clip(box(-82, -51, 164, 104, 3, color))
      for (const side of [-1, 1]) {
        c.save()
        c.translate(side * 35, 1 + 9 * Math.sin(i * 3 + side))
        c.rotate(side * (.23 + .22 * Math.sin(i * 2)))
        const hair = side < 0 ? '#412648' : '#9a4737'
        const skin = side < 0 ? '#ffbd8f' : '#ffe2b1'
        box(-32, -34, 64, side < 0 ? 85 : 55, 26, hair)
        dot(0, 61, 38, side < 0 ? '#fff1b2' : '#3d6794')
        dot(0, 2, 27, skin)
        path('M-29 2 Q-11 -6 -8 -20 Q-4 -9 29 -6 Q25 -36 -5 -32 Q-28 -27 -29 2', hair)
        for (const x of [-10, 10]) {
          if (i === 2 || (i === 1 && x * side < 0)) {
            path('M' + (x - 5) + ' 4 q5 -7 10 0', null, '#462636', 3)
          } else dot(x, 2, 3, '#392636')
          dot(x * 1.75, 10, 5, '#ff8479')
        }
        if (i === 3) dot(0, 13, 5, '#b04952')
        else path('M-6 11 q6 9 12 0', null, '#a94052', 3)
        c.restore()
      }
      star(i % 2 ? 66 : -64, -31, 13)
      c.restore()
    })
    for (const x of [-16, 1, 18]) dot(x, 226, 4, '#9476cf')
    c.restore()
  }
})()
