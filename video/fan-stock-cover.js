// Handheld fans on a shop counter. Keep the hubs still as the rotors turn.
window.fanstock = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const ink = '#183c3b', cream = '#fff9e4'
  const mint = ['#b6f9df', '#48d8b6', '#15997f', '#056a62']
  const butter = ['#fff3b0', '#ffdb57', '#f7a926', '#a75b18']
  const coral = ['#ffceaf', '#ff896f', '#ec5347', '#ab3730']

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
  function shade(from, to, ...colors) {
    const g = c.createLinearGradient(0, from, 0, to)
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
  function fan(x, y, angle, size, colors, phase) {
    const [light, body, rotor, dark] = colors
    const lift = Math.sin(t * 2.5 + phase)
    place(x, y + 5 * lift, angle + .02 * lift, () => {
      c.scale(size, size)
      path('M-40 87H40L37 275Q36 295 19 295H-20Q-38 295 -38 274Z', body, ink, 8)
      line('M-27 122L-26 260', light, 11)
      line('M27 120L25 252', rotor, 13)
      path('M-38 142Q0 155 38 142V121H-38Z', dark, null)
      oval(0, 180, 17, 17, light, ink, 6)
      line('M-6 175A9 9 0 1 0 6 175 M0 170V178', dark, 4)
      for (let i = 0; i < 3; i++) oval(0, 216 + 13 * i, 3.7, 3.7, i ? dark : cream, null)
      oval(0, 10, 132, 132, rotor, ink, 8)
      oval(0, 0, 132, 132, shade(-128, 120, light, body), ink, 8)
      oval(0, 0, 111, 111, dark, ink, 6)
      oval(0, 4, 107, 103, shade(-104, 110, '#ffecc8', '#fffaf1', light), null)
      line('M-109 -47A120 120 0 0 1 -19 -118 M3 -119L16 -118', '#fffdf0', 7)
      for (let i = 0; i < 5; i++) {
        place(0, 0, i * Math.PI * .4 + phase + t * (1.28 + phase * .29), () => {
          path('M-6 -15Q-71 -88 -22 -98C19 -106 54 -82 35 -66Q4 -48 15 -22Z',
            shade(-100, -22, body, rotor), ink, 5)
          line('M-29 -83Q-15 -93 12 -85', light, 7)
        })
      }
      oval(0, 2, 36, 36, rotor, ink, 6)
      oval(0, -2, 35, 34, cream, ink, 5)
      for (const k of [-1, 1]) {
        oval(k * 13, -6, 4, 6, ink, null)
        oval(k * 21, 5, 6, 4, '#ff9775', null)
      }
      line('M-8 5Q0 16 8 5', ink, 4)
    })
  }

  oval(4, 266, 288, 28, '#4b38222c', null)
  path('M-256 95L-202 24H212L258 95V181H-256Z', '#ac663a', ink, 8)
  path('M-249 90L-194 37H201L247 90Z', '#734326', null)
  fan(-204, -62, -.32, .83, butter, 1.7)
  fan(199, -73, .33, .85, coral, 3.1)
  fan(-6, -147, -.035, 1.05, mint, .25)

  // Kraft display tray and the striped shop trim.
  path('M-250 102H250L240 247Q239 261 224 261H-224Q-239 261 -240 247Z',
    shade(117, 260, '#f1a560', '#ffd595', '#edaa61'), ink, 8)
  path('M-244 116H246L244 161H-244Z', '#a04f304a', null)
  line('M-224 162L-219 235Q-218 243 -209 243H40', '#ffe7ad', 6)
  path('M-246 79H246L273 114H-273Z', '#fffae3', ink, 8)
  for (let i = -4; i <= 4; i += 2) {
    place(i * 60, 0, 0, () => {
      const dx = -i * 6
      path(`M-30 115H30L${dx+27} 81H${dx-27}Z`, '#17ac94', null)
    })
  }
  for (let i = -4; i <= 4; i++) {
    place(i * 60, 0, 0, () => {
      path('M-30 114H30V122Q30 149 0 149Q-30 149 -30 122Z',
        i % 2 ? cream : shade(114, 148, '#36c4a0', '#098773'), ink, 5)
      line('M-18 123Q-17 134 -7 136', i % 2 ? '#ebc993' : '#92e8c7', 4)
    })
  }
  path('M-161 184H-39Q-22 184 -22 201Q-22 218 -39 218H-161Q-178 218 -178 201Q-178 184 -161 184Z',
    '#724528', ink, 6)
  line('M-164 209H-37', '#ae7041', 7)

  // Vector lettering keeps the quantity legible on thumbnail-sized exports.
  place(139, 177 + Math.sin(3 * t) * 4, -.13 + .018 * Math.sin(t * 3), () => {
    const tag = 'M-88 -72H88Q105 -72 105 -54V52Q105 72 88 72H-88Q-105 72 -105 52V-54Q-105 -72 -88 -72Z'
    place(2, 9, 0, () => path(tag, '#6c3b2766', null))
    path(tag, shade(-65, 70, '#fff6b7', '#ffdc5b'), ink, 8)
    line('M-91 -31V-49Q-91 -58 -82 -58H79', cream, 6)
    line('M-74 2H-15 M-44 -27V31', ink, 17)
    oval(41, -20, 26, 20, null, ink, 16)
    oval(41, 22, 30, 23, null, ink, 16)
  })
  for (const [x, y, s] of [[-231, -216, 1.04], [185, -237, .77], [292, 42, .64]]) {
    place(x, y, 0, () => {
      const k = s * (1 + .12 * Math.sin(t * 4 + x))
      c.scale(k, k)
      path('M0 -31Q4 -6 25 0Q4 5 0 31Q-4 6 -25 0Q-5 -6 0 -31Z', '#ffdf60', ink, 5)
    })
  }
  c.restore()
}
