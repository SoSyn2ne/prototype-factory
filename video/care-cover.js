// The bear holds the calendar still while its head gently tips toward the heart.
window.care = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const group = (x, y, angle, draw) => {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p, fill, line, width) {
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (line) { c.strokeStyle = line; c.lineWidth = width; c.stroke(p) }
  }
  const path = (d, ...colors) => paint(new Path2D(d), ...colors)
  function oval(x, y, w, h, ...colors) {
    const p = new Path2D()
    p.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    paint(p, ...colors)
  }
  function rect(x, y, w, h, r, ...colors) {
    const p = new Path2D()
    p.roundRect(x, y, w, h, r)
    paint(p, ...colors)
  }
  function tint(g, colors) {
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  const wash = (x, y, a, b, ...colors) => tint(c.createLinearGradient(x, y, a, b), colors)
  const glow = (x, y, r, ...colors) => tint(c.createRadialGradient(x, y, 0, x, y, r), colors)
  const sway = Math.sin(t * 2.45)
  const heart = 'M0 34C-10 26-49 4-40-21Q-29-47 0-24Q25-47 39-23C54 0 14 28 0 34Z'
  const chocolate = '#673830'
  const fur = radius => glow(-radius * .28, -radius * .49, radius * 1.55, '#ffe5ac', '#efb469', '#d68845', '#91452c')

  // A downy rim and short strands, seeded by position to stay steady between frames.
  function plush(w, h, count) {
    const coat = fur(w)
    for (let i = 0; i < count; i++) {
      const a = Math.PI * 2 * i / count
      oval((w - 8) * Math.cos(a), (h - 8) * Math.sin(a), 9 + i * 13 % 5, 10 + i * 19 % 4, coat)
    }
    oval(0, 0, w, h, coat)
    for (let i = 1; i <= count * 3; i++) {
      const r = Math.sqrt((i * .71828) % 1) * .99
      const x = r * w * Math.sin(i * 2.4), y = r * h * Math.cos(i * 2.4)
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x + (i % 4) - 1, y - 2, x + i % 7 - 3, y - 4)
      c.lineWidth = 1.6
      c.strokeStyle = i % 3 ? '#fff4ca6b' : '#a5582d48'
      c.stroke()
    }
  }
  group(5, 260, -.06, () => {
    c.scale(1, .155)
    oval(0, 0, 347, 347, glow(0, 0, 347, '#843d3373', '#b2624540', '#923e3200'))
  })

  // Body and knitted scarf behind the desk calendar.
  group(-107, -8, -.14, () => {
    oval(0, 0, 103, 60, fur(97))
  })
  group(113, 87, -.18, () => {
    oval(0, 0, 157, 170, fur(162))
    oval(-12, 27, 108, 126, '#ffdfb0')
    group(122, 8, -.31, () => plush(54, 103, 44))
    path('M46-65Q128-47 162 18L122 49Q89-14 28-21Z', '#a42b3d')
    path('M88-40Q116-25 139 12', null, '#ff9167', 17)
    oval(-3, -61, 139, 47, wash(0, -80, 0, -14, '#86313b', '#c83d40', '#ff7861'))
    path('M-87-42Q10-12 111-54', null, '#ffbb83', 5)
  })

  group(75, -143 + 3 * sway, .105 + .035 * sway, () => {
    for (const side of [-1, 1]) {
      group(side * 128, -91, side * .36, () => {
        plush(62, 66, 45)
        oval(0, 4, 42, 45, wash(0, -39, 0, 43, '#9b482f', '#ec9473', '#fac990'), '#ffe0a3', 5)
      })
    }
    plush(177, 146, 130)
    c.setLineDash([5, 7])
    path('M-4-144Q-12-117-3-76T-2-32', null, '#a75b3475', 3)
    path('M0-144Q-8-117 1-76T2-32', null, '#fff5ccbf', 2)
    c.setLineDash([])
    for (const side of [-1, 1]) {
      group(106 * side, 45, .05, () => {
        c.scale(1, .64)
        oval(0, 0, 43, 43, glow(0, 0, 43, '#ed7365da', '#f389659c', '#fa855900'))
      })
      group(75 * side, -2, 0, () => {
        const blink = Math.exp(-Math.pow((t - 1.64) * 13, 2))
        c.scale(1, 1 - .92 * blink)
        oval(0, 2, 17, 20, '#bf6d40')
        oval(0, 0, 16, 19, glow(-7, -14, 34, '#976552', '#3e2130', '#271621'), '#6b3933', 2)
        oval(-5, -8, 5, 5, '#fffef9')
        oval(6, 6, 2, 2, '#ffdca5')
      })
    }
    oval(0, 57, 68, 55, '#9e4a274d')
    oval(0, 52, 68, 55, glow(-18, 29, 89, '#fffbe3', '#ffecbf', '#edb579'))
    path('M0 41V57Q-13 78-29 58M0 57Q14 78 29 58', null, chocolate, 5)
    path('M-24 26C-24 12 20 10 24 25C27 39 6 50 0 50S-24 40-24 26', wash(0, 13, 0, 45, '#95513d', '#49242c', '#592e2d'))
    oval(-9, 24, 7, 3.5, '#ffd8ae')
    for (const side of [-1, 1]) {
      for (const [x, y] of [[36, 38], [46, 47], [35, 50]]) oval(x * side, y, 2, 2, '#a5644277')
    }
  })

  group(-91, 124, -.106, () => {
    path('M140-141Q175-146 185-109L240 147H147Z', '#953743')
    rect(-211, -137, 409, 294, 25, '#9b363b')
    rect(-213, -147, 408, 293, 25, wash(0, 10, 0, 147, '#ef654d', '#bc3b40'))
    for (let i = 3; i >= 0; i--) {
      rect(-196 + 2 * i, -132 + 6 * i, 377, 247, 16, i ? '#ffe2b7' : '#fffcf1', '#e8b084', 1.8)
    }
    path('M-196-60V-118Q-196-137-178-137H164Q181-137 181-118V-60Z',
      wash(-130, -139, -124, -60, '#ffb685', '#ff7558', '#e75449'))
    for (let x = -162; x <= 151; x += 44) {
      oval(x, -106, 10, 10, '#a32b33')
      path('M'+x+' -106c-8 -57 2 -67 15 -49', null, '#713340', 12)
      path('M'+(x-2)+' -110q-5-58 11-50', null, '#ffe3ad', 5)
    }
    // Large heart replaces one date on the tear-off sheet.
    for (let col = -2; col <= 2; col++) {
      for (let row = -1; row <= 1; row++) {
        if (!row && !col) continue
        rect(col * 68 - 30, row * 49 + 10, 44, 32, 9, col === 2 ? '#ffc6ae' : '#f7e3cb')
      }
    }
    group(-8, 28, -.04, () => {
      const beat = 1 + .052 * Math.sin(t * 5)
      c.scale(beat, beat)
      path(heart, '#c6363e', '#fffbee', 9)
      c.translate(0, -4)
      path(heart, wash(-4, -32, 4, 35, '#ff8b70', '#f44c49', '#cc2c3e'))
      path('M-31-14Q-28-27-16-25', null, '#ffdbb4', 5)
    })
  })
  group(-196, -8, -.29, () => {
    oval(-6, 15, 68, 44, '#8c30284a')
    plush(62, 47, 44)
    for (const x of [-15, 9]) path('M'+x+' 44q-7-9 -2-15', null, '#ad5b3b', 3)
  })

  // Two wooden blocks anchor the corner of the sheet.
  function block(x, y, angle, colors, emblem) {
    group(x, y, angle, () => {
      const [light, middle, dark] = colors
      oval(-4, 55, 74, 14, '#8b3b332c')
      rect(-42, -69, 115, 115, 15, dark)
      path('M-59-48L-37-67Q-33-71-25-71H58Q67-71 71-65L49-43Z', light)
      rect(-65, -51, 116, 113, 16, wash(-45, -45, 8, 62, light, middle, dark))
      rect(-55, -42, 97, 94, 11, middle, light, 4)
      group(-7, 6, 0, () => {
        c.scale(.8, .8)
        path(emblem, '#fff6cf')
      })
    })
  }
  block(236, 169, .107, ['#a9ebd6', '#4ab9ad', '#1f747f'], 'M0-44L13-16L43-13L21 10L26 40L0 25L-26 40L-21 10L-43-13L-13-16Z')
  block(115, 211, -.09, ['#ffe390', '#ffb443', '#d47231'], 'M-37-8A37 37 0 1 0 37-8A37 37 0 1 0 -37-8')
  c.restore()
}
