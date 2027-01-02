// A shared charging port powers both appliances. Only the film clock drives the drawing.
window.partsplit = (c, t) => {
  c.save()
  c.lineJoin = c.lineCap = 'round'
  const ink = '#142e56', white = '#fffdf3', gold = '#ffce53', mint = '#44edbf'
  const halted = t >= 1 && t < 12
  const signal = halted ? '#ff735a' : mint
  function paint(p, fill, w = 8, stroke = ink) {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (w) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(p) }
  }
  const path = (d, ...style) => paint(new Path2D(d), ...style)
  const line = (d, stroke, w = 7) => path(d, null, w, stroke)
  function box(x, y, w, h, r, ...style) {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    paint(p, ...style)
  }
  function dot(x, y, r, ...style) {
    const p = new Path2D()
    p.arc(x, y, r, 0, Math.PI * 2)
    paint(p, ...style)
  }
  function shade(y, end, a, b) {
    const g = c.createLinearGradient(0, y, 0, end)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  function shadow(x, y, rx) {
    c.beginPath()
    c.ellipse(x, y, rx, 14, 0, 0, Math.PI * 2)
    c.fillStyle = '#285b9c33'
    c.fill()
  }

  // One line splits at the junction. Both circuits go dark together.
  for (const y of [-131, 131]) {
    const wire = 'M-106 0H6V' + y + 'H160'
    line(wire, ink, 29)
    line(wire, halted ? '#8caac8' : mint, 14)
    if (!halted) {
      c.save()
      c.setLineDash([16, 81])
      c.lineDashOffset = -t * 175
      line(wire, white, 10)
      c.restore()
    }
  }

  // The factory has a sawtooth roof, illuminated windows and a cutaway USB-C socket.
  shadow(-187, 169, 135)
  path('M-289 5L-279 -171H-230L-220 5Z', shade(-168, -57, '#cce6ff', '#548fd9'))
  box(-286, -181, 63, 22, 6, white, 7)
  line('M-274 -132H-232M-276 -108H-230', '#2b66ca', 11)
  for (let i = 0; i < 3; i++) {
    const a = (t * .64 + i / 3) % 1
    c.save()
    c.globalAlpha *= 1 - a ** 3
    dot(-255 + 41 * a ** 2, -199 - 61 * a, 6 + 9 * a, white, 4, '#3665a3')
    c.restore()
  }
  path('M-305 -34L-185 -108V-38L-67 -108V152H-305Z', shade(-98, 165, '#7dd1ff', '#3874dd'))
  line('M-312 -36L-185 -114V-45L-67 -114', ink, 18)
  line('M-312 -36L-185 -114V-45L-67 -114', white, 6)
  for (const x of [-282, -231, -180, -129]) {
    box(x, -17, 35, 42, 5, shade(-16, 24, '#fffdca', gold), 6)
    line('M' + (x + 5) + ' -7h25', white, 4)
  }
  box(-315, 144, 257, 21, 7, '#2452a1')
  box(-284, 48, 195, 101, 13, '#1b467a')
  for (const x of [-253, -220, -187, -154, -121]) box(x - 6, 111, 12, 28, 4, gold, 3)
  box(-270, 59, 166, 62, 29, shade(57, 121, white, '#93b3d5'), 6)
  box(-253, 75, 132, 30, 15, ink, 0)
  box(-241, 86, 108, 8, 4, gold, 0)

  // The warning gives way to a working connection in the closing shot.
  c.save()
  c.translate(6, 0)
  const pulse = halted ? 1 + .055 * Math.sin(t * 8) : 1
  c.scale(pulse, pulse)
  dot(0, 0, 54, signal, 9)
  line('M-39 -13Q-32 -33 -10 -40', white, 5)
  line(halted ? 'M-17 -17L17 17M-17 17L17 -17' : 'M-26 0L-7 19L27 -19', ink, 15)
  c.restore()

  // The desk fan coasts to a stop after the supply is interrupted.
  shadow(195, -43, 83)
  box(177, -121, 36, 62, 10, '#75a4cc')
  box(128, -67, 134, 24, 12, white)
  dot(195, -155, 96, shade(-248, -58, '#fdffff', '#8fd5ff'), 9)
  dot(195, -155, 80, '#2358a0', 6)
  c.save()
  c.translate(195, -155)
  const turn = halted ? 1 + .2 * (1 - Math.exp(-5 * (t - 1))) : t
  c.rotate(turn * 3.8)
  for (let i = 0; i < 3; i++) {
    path('M0 -9C-15 -35 -12 -67 18 -70C39 -73 70 -35 46 -24Q18 -15 8 5Z',
      shade(-70, 0, white, '#85ebdb'), 5)
    c.rotate(2 * Math.PI / 3)
  }
  c.restore()
  dot(195, -155, 21, gold, 6)
  dot(189, -162, 5, white, 0)
  dot(232, -55, 6, signal, 3)

  // Portable speaker with two moving cones and a live status light.
  shadow(188, 220, 121)
  box(121, 23, 133, 73, 21, '#ec8c39')
  box(140, 41, 95, 46, 8, '#aacfff', 6)
  box(74, 74, 235, 145, 25, '#ed8641')
  box(68, 63, 235, 145, 25, shade(70, 205, '#fff19e', '#ffb638'))
  line('M80 98Q80 76 102 76H222', white, 5)
  dot(271, 85, 9, signal, 5)
  for (const x of [133, 239]) {
    dot(x, 142, 47, ink, 0)
    dot(x, 142, 37, shade(105, 179, '#6b9bdd', '#204887'), 4, '#c1e1f5')
    dot(x, 142, halted ? 18 : 19 + 4 * Math.sin(16 * t), white, 7)
  }
  c.restore()
}
