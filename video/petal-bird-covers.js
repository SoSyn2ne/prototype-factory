// The same drawing functions are used for the gallery poster and both film scenes.
;(() => {
  const turn = Math.PI * 2
  function shapes(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function at(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p, fill, width = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (width) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    function circle(x, y, r, ...style) {
      const p = new Path2D()
      p.arc(x, y, r, 0, turn)
      paint(p, ...style)
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    const line = (d, w, color) => path(d, null, w, color)
    return {at, circle, path, line}
  }

  window.petalrepeat = (c, t) => {
    c.save()
    const ink = '#562439', cream = '#fff9de'
    const {at, circle, path, line} = shapes(c, ink)
    // Each piece is an identical equilateral triangle, seen from its inner corner.
    const wedge = 'M0 0L-136 -235.56H136Z'
    const rotate = -.13 + .065 * Math.sin(2.2 * t)
    const gap = 4 + 18 * Math.pow(Math.cos(t * 2.25), 6)
    for (let i = 0; i < 6; i++) {
      at(0, 0, rotate + i * turn / 6, () => {
        c.translate(0, -gap)
        at(12 * Math.sin(rotate + i * turn / 6), 12 * Math.cos(rotate + i * turn / 6), 0,
          () => path(wedge, '#87304230', 9, '#87304230'))
        path(wedge, cream, 8)
        c.setLineDash([11, 10])
        line('M0 -26L-113 -222H113Z', 4, '#bf7d6b')
        c.setLineDash([])
        // Deep teal foliage and a coral silk petal with a lighter inner petal.
        for (const sign of [-1, 1]) {
          c.save()
          c.scale(sign, 1)
          path('M16 -153Q24 -215 92 -205Q78 -145 16 -153Z', '#3db9a2', 5)
          line('M23 -158L71 -193', 4, '#14594e')
          circle(76, -162, 7, '#fa985c', 3)
          c.restore()
        }
        path('M0 -18C-7 -56 -84 -143 -30 -156Q-9 -160 0 -142Q9 -160 30 -156C84 -143 7 -56 0 -18Z', '#fa5467', 6)
        path('M0 -38Q-38 -111 -20 -124Q-6 -125 0 -109Q6 -125 20 -124Q38 -111 0 -38Z', '#ffaf90', 0)
        line('M0 -34V-89', 5)
        circle(0, -96, 8, '#ffda51', 4)
        circle(0, -191, 14, '#ffba31', 5)
        circle(-4, -196, 4, '#fff', 0)
      })
    }
    circle(0, 0, 33, '#ffb035', 7)
    circle(-5, -6, 18, '#ffe66e', 0)
    for (let i = 0; i < 4; i++) at(0, 0, rotate + i * turn / 4, () => circle(10, 0, 4, ink, 0))
    // A threaded needle trails beside the patch.
    at(-215, 165 + 6 * Math.sin(t * 3), .1 + .045 * Math.sin(2 * t), () => {
      path('M-56 66Q-65 72 -69 63Q-73 59 -66 52L68 -62Z', '#a6d9e7', 5)
      circle(-57, 56, 4, '#fff', 2)
      line('M-57 56C-102 95 -9 139 10 100S-59 104 48 115Q76 117 99 101', 6, '#c72c56')
    })
    c.restore()
  }

  window.orbitbird = (c, t) => {
    c.save()
    const ink = '#392549', cream = '#fff9db'
    const {at, circle, path, line} = shapes(c, ink)
    function bird(lift) {
      path('M-49 -2L-92 -24L-84 0L-95 11L-46 25Z', '#f66c32', 6)
      path('M-68 -3Q-23 -1 -9 -29C7 -69 68 -56 65 -5C61 56 -36 68 -68 -3Z', '#ff9e22', 7)
      path('M-40 24Q8 29 18 11Q30 -6 56 1Q42 46 -9 39Q-24 36 -40 24Z', cream, 0)
      path('M63 -19L89 -6L63 3Z', '#ffe869', 5)
      circle(35, -20, 8, ink, 0)
      circle(37, -23, 2.8, '#fff', 0)
      circle(24, -4, 8, '#f26c40', 0)
      at(-10, 2, lift, () => {
        path('M0 0Q-22 -40 -87 -18Q-61 40 -12 15Q-2 11 0 0Z', '#f56c24', 6)
        line('M-57 -12Q-33 -10 -20 -1', 5, '#ffcb53')
      })
    }
    at(-29, -13, .14 + .64 * t, () => {
      circle(0, 0, 263, '#9368bd', 9)
      circle(0, 0, 245, cream, 6)
      for (let i = 0; i < 12; i++) {
        const a = turn * i / 12
        at(0, 0, a - turn / 24, () => line('M0 -246V-118', 4, '#bf99c6'))
        at(0, 0, a, () => {
          circle(0, -254, 5, '#ffdb6a', 0)
          c.translate(0, -180)
          c.scale(.46, .46)
          bird(1.12 * Math.sin(a))
        })
      }
      circle(0, 0, 117, '#f6dcff', 6)
      circle(0, 0, 94, '#9a65c4', 5)
      for (let i = 0; i < 8; i++) at(0, 0, turn * i / 8, () => {
        path('M0 -81L7 -68L0 -54L-7 -68Z', '#ffe776', 0)
      })
      circle(0, 0, 35, '#ffb335', 7)
      circle(-7, -8, 15, '#ffeb8f', 0)
    })
    // One enlarged frame shows how wing angle changes around the printed wheel.
    at(163, 160 + 10 * Math.sin(t * 4), -.23, () => {
      c.scale(1.58, 1.58)
      bird(.6 + .49 * Math.sin(t * 4.4))
    })
    at(221, -180, .08 * Math.cos(3 * t), () => {
      const s = 1 + .15 * Math.sin(t * 5)
      c.scale(s, s)
      path('M0 -40Q4 -3 32 0Q4 4 0 40Q-4 4 -32 0Q-4 -3 0 -40Z', '#fff6a4', 5)
    })
    c.restore()
  }
})()
