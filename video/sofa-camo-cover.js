// The two moving fabric swatches leave the last patch in a contrasting colour.
window.sofacamo = (c, t) => {
  c.save()
  c.lineJoin = c.lineCap = 'round'
  const ink = '#372445', cream = '#fff0c9'
  const paint = (p, fill, width = 8, stroke = ink) => {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (width) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    return p
  }
  const shape = (d, ...style) => paint(new Path2D(d), ...style)
  const box = (x, y, w, h, r, ...style) => {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    return paint(p, ...style)
  }
  const oval = (x, y, w, h, ...style) => {
    const p = new Path2D()
    p.ellipse(x, y, w, h, 0, 0, 2 * Math.PI)
    return paint(p, ...style)
  }
  const shade = (y, h, top, bottom) => {
    const g = c.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, top)
    g.addColorStop(1, bottom)
    return g
  }
  const both = fn => {
    for (const side of [-1, 1]) {
      c.save()
      c.scale(side, 1)
      fn(side)
      c.restore()
    }
  }

  // Upholstered bench and contrasting throw cushions.
  oval(0, 223, 303, 28, '#6a285c2a', 0)
  both(() => shape('M193 168H249L253 219Q254 231 243 231H225Q219 231 216 222Z', '#c47a55'))
  box(-245, -113, 490, 239, 66, shade(-105, 214, '#b5ffdb', '#40b7a9'), 10)
  box(-225, -95, 450, 198, 48, null, 5, '#228e8e')
  both(() => {
    for (const y of [-54, 14]) {
      for (const x of [51, 153]) {
        oval(x, y + 4, 9, 10, '#e5ffe0', 0)
        oval(x, y, 8, 8, '#319f90', 3, '#25645d')
      }
    }
  })
  box(-266, 48, 532, 147, 40, shade(125, 60, '#62d3be', '#25847c'), 9)
  box(-225, 67, 450, 85, 30, shade(71, 76, '#baffda', '#65debc'), 8)
  shape('M-204 129H204', null, 5, '#2f9d89')
  both(side => {
    c.save()
    c.translate(157, 7)
    c.rotate(.18)
    const pillow = shape('M-53 -57Q-2 -45 58 -61Q48 -8 58 54Q7 43 -55 57Q-43 0 -53 -57Z',
      side === 1 ? '#ffc067' : '#c89aff', 7)
    c.clip(pillow)
    for (let j = -100; j <= 100; j += 37)
      shape('M' + j + ' -61l-38 122', null, 11, '#ffffff78')
    c.restore()
    box(200, -18, 91, 185, 42, shade(-14, 159, '#afffd6', '#41bca8'), 9)
    oval(246, 28, 45, 43, '#8bf2ce', 8)
    shape('M224 25Q229 7 248 6', null, 9, '#f6fff1')
  })
  oval(0, 102, 125, 20, '#17547250', 0)

  // The little seedling squints briefly as its colours settle.
  const phase = t >= 12 ? t - 12 : t
  const bounce = Math.sin(t * 4)
  c.save()
  c.translate(0, 4 * bounce)
  both(() => {
    oval(52, 85, 29, 23, cream)
    oval(85, 13, 25, 29, cream)
  })
  c.save()
  c.clip(box(-78, -71, 156, 149, 28, '#ff8278', 0))
  const mint = '#6deac3'
  for (const [x, y, color, start] of [[-78,-71,mint,0],[0,-71,'#ffa741',.83],[-78,4,'#c384ff',1.21],[0,4,'#ff798a',4]]) {
    c.fillStyle = color
    c.fillRect(x, y, 78, 75)
    const amount = Math.min(1, Math.max(0, (Math.min(t, 3) - start) / .36))
    c.fillStyle = mint
    c.fillRect(x, y, 78 * amount, 75)
  }
  shape('M0 -71V80M-80 4H80', null, 6)
  c.restore()
  box(-78, -71, 156, 149, 28, null, 9)
  c.translate(0, -120)
  c.rotate(.055 * bounce)
  shape('M0 -52Q-3 -122 -65 -110Q-62 -62 0 -52Z', '#6ee1a3', 7)
  shape('M0 -52Q-12 -130 65 -128Q65 -62 0 -52Z', '#b6e853', 7)
  box(-107, -72, 214, 143, 52, shade(-65, 133, '#fffef3', '#ffdc96'), 9)
  shape('M-84 -34Q-76 -53 -53 -54', null, 10, '#fff')
  const blink = Math.max(0, 1 - Math.abs(phase - 1.65) / .10)
  both(() => {
    oval(63, 27, 19, 11, '#ff9493', 0)
    oval(42, 0, 11, 19 - blink * 16, ink, 0)
    if (blink < .4) oval(39, -7, 4, 5, '#fff', 0)
  })
  shape('M-16 17Q0 42 16 17', null, 7)
  c.restore()

  both(side => {
    c.translate(181, side * 26 - 178)
    const r = 1 + .18 * Math.cos(5 * t + side)
    c.scale(r, r)
    shape('M0 -32Q6 -6 29 0Q6 7 0 32Q-6 6 -29 0Q-6 -6 0 -32Z', '#ffce48', 6)
  })
  c.restore()
}
