// Wedding hotel and visiting vet. All motion follows the film clock in seconds.
;(() => {
  function pen(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function draw(p, fill, w = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (w) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(p) }
    }
    const path = (d, ...style) => draw(new Path2D(d), ...style)
    const line = (d, color, w) => path(d, null, w, color)
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      draw(p, ...style)
    }
    function dot(x, y, rx, ry, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      draw(p, ...style)
    }
    function shade(y, end, a, b) {
      const g = c.createLinearGradient(0, y, 0, end)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    function group(x, y, angle, paint) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      paint()
      c.restore()
    }
    function sparkle(x, y, t) {
      group(x, y, .16 * Math.cos(t * 3 + x), () => {
        const s = 1 + .17 * Math.sin(t * 5 + x)
        c.scale(s, s)
        path('M0 -27 Q4 -4 22 0 Q4 4 0 27 Q-4 4 -22 0 Q-4 -4 0 -27Z', '#ffe881', 4)
      })
    }
    return {path, line, box, dot, shade, group, sparkle}
  }

  window.guestfloors = (c, t) => {
    c.save()
    const ink = '#532a29', ivory = '#fff4d6', gold = '#ffbd48'
    const {path, line, box, dot, shade, group, sparkle} = pen(c, ink)
    dot(0, 233, 309, 23, '#a03c242e', 0)
    // Mansard roof, two chimney stacks and an illuminated heart crest.
    for (const x of [-166, 130]) {
      box(x, -208, 36, 88, 5, '#d77954')
      box(x - 6, -219, 48, 20, 5, ivory, 6)
    }
    path('M-214 -118 L-179 -180 Q-174 -193 -160 -193 H160 Q174 -193 179 -180 L214 -118Z', shade(-195, -118, '#ef7963', '#af3041'), 8)
    line('M-178 -133L-157 -177H-75M178 -133L157 -177H75', '#ffb583', 6)
    box(-205, -123, 410, 349, 5, shade(-120, 209, '#ffdcad', '#f69267'), 9)
    for (const x of [-194, 181]) box(x, -124, 13, 337, 0, ivory, 0)
    box(-221, -141, 442, 25, 6, ivory)
    path('M-71 -120 V-165 A71 71 0 0 1 71 -165 V-120Z', ivory)
    dot(0, -175, 48, 48, '#cd4855', 6)
    group(0, -176, 0, () => {
      const beat = 1 + .085 * Math.sin(6 * t)
      c.scale(beat, beat)
      path('M0 28 C-10 19 -34 4 -31 -12 C-29 -28 -10 -32 0 -16 C10 -32 29 -28 31 -12 C34 4 10 19 0 28Z', ivory, 0)
    })

    // Twenty rooms. Three more windows light up, leaving one to reach sixteen.
    for (let i = 0; i < 20; i++) {
      const on = i < 12 || (i < 15 && t >= .65 + (i - 12) * .42)
      const needed = !on && i < 16
      group((i % 5 - 2) * 70, -81 + Math.floor(i / 5) * 54, 0, () => {
        if (on) dot(0, 0, 35, 29, '#fff19b60', 0)
        box(-22, -20, 44, 40, [14, 14, 2, 2], on ? shade(-20, 20, '#fffddc', '#ffbf39') : '#564254', 5)
        line('M0 -18V17', on ? '#e48936' : '#998697', 4)
        if (needed) line('M-10 0H10 M0 -10V10', ivory, 5)
        box(-27, 16, 54, 8, 4, ivory, 4)
      })
    }

    // Striped hotel canopy, glazed doors, entry steps and clipped evergreens.
    box(-64, 133, 128, 91, 5, '#834048')
    for (const x of [-48, 6]) {
      box(x, 139, 42, 82, 4, shade(145, 219, '#bc6042', gold), 5)
      line('M' + (x + 9) + ' 172l14 -13', ivory, 5)
    }
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 30, u = (i - 3) * 24
      path(`M${u-12} 111h24L${x+15} 144q-1 30 -30 0Z`, i % 2 ? ivory : '#df4150', 5)
    }
    box(-91, 212, 182, 17, 5, ivory, 6)
    box(-111, 226, 222, 16, 6, '#e99168', 6)
    for (const x of [-238, 238]) group(x, 200, 0, () => {
      path('M-13 -175Q0 -205 13 -175Q98 8 0 -15Q-98 8 -13 -175Z', shade(-179, 0, '#80cf9e', '#23866e'))
      line('M-24 -73Q-18 -121 -4 -147', '#c1ebae', 7)
      line('M0 -71V-4M0 -48l21 -21', ink, 6)
      path('M-34 -9H34L26 34H-26Z', '#e37552', 6)
      box(-41, -13, 82, 16, 5, ivory, 6)
    })
    sparkle(-264, -135, t)
    sparkle(240, -201, t)
    c.restore()
  }

  window.pawroute = (c, t) => {
    c.save()
    const ink = '#163d41', white = '#fffdf0', amber = '#ffad42', mint = '#3eceae'
    const {path, line, box, dot, shade, group, sparkle} = pen(c, ink)
    dot(0, 226, 301, 25, '#16696030', 0)
    // Folds, streets and the four stops on the illustrated town map.
    group(-15, -103, -.08, () => {
      path('M-253 -122L-89 -164L78 -122L233 -164V106L78 148L-89 106L-253 148Z', '#c3efc1', 9)
      path('M-89 -160L78 -118V143L-89 102Z', '#92d8ad', 0)
      line('M-243 -23H221M-241 50H222M-193 -126V103M-10 -127V105M167 -131V110', white, 21)
      line('M-89 -158V100M78 -116V141', '#317d725e', 5)
      group(0, 0, 0, () => {
        c.setLineDash([15, 16])
        c.lineDashOffset = -t * 42
        line('M-193 50V-23H167V50Z', '#007e7b', 9)
      })
      for (const [x, y] of [[-193, -38], [-193, 63], [-10, -38], [-10, 63]]) group(x, y, 0, () => {
        box(-28, -33, 56, 43, 4, white, 5)
        path('M-39 -30L0 -60L39 -30V-24H-39Z', '#fb8055', 6)
        box(-9, -13, 18, 23, 2, amber, 4)
      })
    })
    // Paw-print location pin.
    group(159, -161 + 6 * Math.sin(4 * t), .1, () => {
      path('M0 117C-23 88 -90 33 -90 -10A90 90 0 0 1 90 -10C90 34 22 91 0 117Z', shade(-100, 109, '#ffcb58', '#f57137'), 8)
      dot(0, -10, 65, 65, white, 6)
      for (const x of [-36, -13, 13, 36]) dot(x, Math.abs(x) - 49, 10, 14, ink, 0)
      path('M-32 20C-32 7 -11 -12 0 -12C11 -12 32 7 32 20C32 44 11 30 0 30C-11 30 -32 44 -32 20Z', ink, 0)
    })

    // A veterinary van drives in with a dog peeking out of its side window.
    group(19 + 12 * Math.sin(2.4 * t), 132 + 2.5 * Math.cos(8 * t), 0, () => {
      box(40, -147, 54, 41, 17, '#ff8b40')
      line('M66 -161V-177M95 -154l12 -13M36 -154l-12 -13', '#f48d2f', 6 + 2 * Math.sin(8 * t))
      path('M-222 57V-78Q-222 -118 -182 -118H112Q141 -118 153 -89L183 -28L221 -16Q241 -9 241 19V61H-222Z', shade(-118, 60, white, '#c3eadf'), 9)
      box(-194, -95, 151, 99, 16, '#73c8c6')
      path('M111 -94Q124 -94 130 -80L154 -29H74V-94Z', '#89d6df', 6)
      line('M86 -56l24 -25M103 -47l16 -17', white, 6)
      path('M-220 12H238V60H-220Z', mint, 6)
      box(-231, 50, 482, 21, 9, '#289f8f')
      box(201, 5, 38, 27, 8, '#ffe568', 5)
      line('M18 -80V-24M-10 -52H46', '#138173', 20)
      group(-118, -53, .06 * Math.sin(t * 5), () => {
        dot(0, 0, 54, 50, amber, 6)
        for (const side of [-1, 1]) {
          group(side * 39, -32, -side * (.58 + .1 * Math.cos(t * 6)), () => {
            box(-15, -8, 30, 57, 15, '#9b552e', 6)
          })
          dot(side * 19, -5, 5, 8, ink, 0)
          dot(side * 31, 57, 16, 13, white, 5)
        }
        box(-10, 22, 20, 22, 10, '#ff8486', 5)
        dot(0, 17, 25, 16, white, 4)
        dot(0, 10, 11, 7, ink, 0)
        line('M0 14V22', ink, 4)
      })
      for (const x of [-141, 152]) group(x, 63, t * 4, () => {
        dot(0, 0, 46, 46, ink, 0)
        dot(0, 0, 27, 27, white, 0)
        line('M-19 0H19M0 -19V19', '#91cbc4', 8)
        dot(0, 0, 9, 9, ink, 0)
      })
      line('M-281 -33H-242M-296 -4H-252M-276 28H-244', '#198e85', 7)
    })
    sparkle(-271, -197, t)
    sparkle(281, -78, t)
    c.restore()
  }
})()
