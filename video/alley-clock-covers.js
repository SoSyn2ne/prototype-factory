// Both covers use the film clock, including when seeking to the card frame.
;(() => {
  function pen(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function paint(p, fill, width = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (width) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    function oval(x, y, w, h, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
      paint(p, ...style)
    }
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
    }
    function wash(top, bottom, a, b) {
      const g = c.createLinearGradient(0, top, 0, bottom)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    function at(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    const line = (d, w, color) => path(d, null, w, color)
    return {oval, box, path, line, wash, at}
  }

  window.alleywalk = (c, t) => {
    c.save()
    const ink = '#233c35', paper = '#fffbe4'
    const {oval, box, path, line, wash, at} = pen(c, ink)
    oval(1, 231, 310, 33, '#8b501735', 0)
    // A three-panel walking map. The dotted route follows the paper folds.
    path('M-309 246L-257 4L-94 -43L91 7L259 -39L309 199L109 250L-106 201Z', paper, 9)
    path('M-287 224L-243 17L-110 -21L-123 188Z', '#bfe69b', 0)
    path('M-91 -26L77 19L91 228L-103 186Z', '#83cda6', 0)
    path('M104 20L246 -18L290 185L123 227Z', '#bfe69b', 0)
    line('M-255 99L-111 63L92 125L269 68M-220 207L-173 0M-75 189L18 101L-23 -5M196 211L165 99L212 -4', 20, paper)
    line('M-94 -43L-106 201M91 7L109 250', 4, '#577564')
    c.save()
    c.setLineDash([8, 18])
    c.lineDashOffset = -t * 52
    line('M-210 116Q-246 215 -130 155T-3 163Q130 237 204 103', 10)
    c.restore()

    // Rain falls behind the canopy. Each droplet fades into the next cycle.
    at(177 + 8 * Math.cos(t * 2), -170, 0, () => {
      path('M-68 31C-130 29 -119 -46 -63 -44C-39 -111 48 -101 66 -43C124 -47 130 35 71 31Z', wash(-80, 35, '#fff', '#a8dff0'))
      line('M-44 -45Q-28 -77 7 -67', 8, '#fff')
    })
    for (let i = 0; i < 13; i++) {
      const u = (t * 1.5 + i * .38) % 1
      at((i < 5 ? -245 + 47 * i : 135 + (i - 5) * 26) - u * 34, (i < 5 ? -245 : -133) + u * 139, .32, () => {
        c.globalAlpha *= Math.sin(Math.PI * u)
        line('M0 0v23', 11, '#196879')
        line('M0 0v20', 5, '#80eafe')
      })
    }
    at(-71, -96 + 6 * Math.sin(3 * t), -.19 + .055 * Math.sin(3 * t), () => {
      line('M0 -177V108Q0 137 28 137Q58 137 58 106', 20)
      line('M0 -177V108Q0 137 28 137Q58 137 58 106', 8, '#ffd052')
      path('M-199 4C-186 -202 175 -215 199 4Q152 -38 103 4Q50 -35 0 4Q-48 -35 -103 4Q-152 -38 -199 4Z', wash(-147, 0, '#ff8656', '#ed4c36'), 9)
      path('M-103 4Q-100 -110 0 -154Q97 -113 103 4Q50 -35 0 4Q-48 -35 -103 4Z', '#ffe591', 6)
      line('M0 -153V3', 6)
      line('M-156 -63Q-136 -101 -90 -117', 10, '#ffdba3')
      oval(0, -158, 14, 10, '#fea53d', 5)
    })

    for (const [x, y, roof] of [[-205, 103, '#fc6a4e'], [-4, 147, '#f9b735'], [195, 80, '#28bbae']]) {
      at(x, y, 0, () => {
        oval(3, 7, 62, 12, '#1549373b', 0)
        box(-45, -68, 90, 70, 5, paper)
        box(-31, -41, 26, 42, 3, '#a76d42', 5)
        box(8, -42, 25, 24, 3, '#89dfdf', 5)
        path('M-56 -63L-34 -96H34L56 -63V-57H-56Z', roof, 6)
        for (let j = -2; j <= 2; j++) {
          at(j * 22, -61, 0, () => {
            path('M-11 0H11V5A11 11 0 0 1 -11 5Z', j % 2 ? paper : roof, 4)
          })
        }
      })
    }
    c.restore()
  }

  window.weekenddial = (c, t) => {
    c.save()
    const ink = '#28224c', cream = '#fff6dc'
    const {oval, box, path, line, wash, at} = pen(c, ink)
    oval(0, 231, 303, 31, '#51389537', 0)
    // Twin bells and a gently moving minute hand.
    at(-72, 20, -.095, () => {
      for (const side of [-1, 1]) {
        at(side * 112, 149, -side * .44, () => box(-17, -6, 35, 73, 16, '#785acf'))
        at(side * 124, -147, .68 * side, () => {
          box(-13, -91, 26, 51, 11, '#ffbe50')
          path('M-80 -1Q-76 -75 0 -75Q77 -75 80 -1Z', wash(-70, 0, '#ece2ff', '#906dfa'), 8)
          line('M-51 -32Q-36 -56 -9 -58', 8, '#fff')
          box(-84, -11, 168, 27, 12, '#a387fa')
        })
      }
      oval(0, 0, 190, 190, wash(-155, 181, '#c8b4ff', '#7958d1'), 9)
      oval(0, 0, 158, 158, wash(-148, 149, '#fffefa', '#ffeaba'), 8)
      for (let i = 0; i < 12; i++) {
        at(0, 0, i * Math.PI / 6, () => line('M0 -135v13', i % 3 ? 7 : 12))
      }
      line('M0 0L-60 -39', 19)
      at(0, 0, t * .77, () => line('M0 21V-96', 14, '#e9595e'))
      oval(0, 0, 17, 17, '#ffbc4e')
    })

    // A sleeping phone rests in front of the clock.
    at(162, 61, .135, () => {
      box(-100, -164, 202, 333, 36, '#7b5fbb', 9)
      box(-107, -175, 204, 334, 36, '#beb1fc', 8)
      box(-90, -155, 170, 293, 23, wash(-139, 135, '#2c2865', '#785bb5'), 6)
      box(-37, -143, 63, 12, 6, ink, 0)
      line('M-34 119h57', 7, cream)
      const drift = 4 * Math.sin(t * 2.9)
      at(-5, 22 + drift, 0, () => {
        line('M-53 -11q14 23 31 0M22 -11q14 23 31 0', 8, cream)
        oval(-50, 13, 13, 7, '#fa9caa', 0)
        oval(50, 13, 13, 7, '#fa9caa', 0)
        oval(0, 23, 8, 8 + drift, cream, 0)
      })
    })
    at(181 + 5 * Math.sin(2.9 * t), -152 + 6 * Math.cos(2.9 * t), .17, () => {
      path('M0 -91A99 99 0 1 0 91 43A95 95 0 0 1 0 -91Z', wash(-90, 103, '#fff489', '#ffae39'), 8)
      line('M-77 -29Q-67 -55 -46 -63', 9, cream)
      line('M-53 7q11 17 24 0', 6)
      oval(-54, 27, 13, 7, '#fb885b', 0)
    })
    for (const [x, y, size] of [[259, -231, 1.2], [208, -179, .7], [-267, -208, .84], [-274, 177, 1]]) {
      at(x, y, .1 * Math.sin(t * 4), () => {
        const scale = size * (1 + .15 * Math.sin(t * 5 + x))
        c.scale(scale, scale)
        path('M0 -31Q4 -4 25 0Q4 5 0 31Q-4 5 -25 0Q-4 -4 0 -31Z', '#ffe775', 5)
      })
    }
    c.restore()
  }
})()
