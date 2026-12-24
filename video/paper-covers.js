// Local coordinates, shared by the full-size opener and the small end card.
;(() => {
  const tau = Math.PI * 2
  function studio(c) {
    c.lineCap = c.lineJoin = 'round'
    function at(x, y, r, paint) {
      c.save()
      c.translate(x, y)
      c.rotate(r)
      paint()
      c.restore()
    }
    function grad(x, y, u, v, ...colors) {
      const g = c.createLinearGradient(x, y, u, v)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function shape(p, fill, stroke, w = 1) {
      if (typeof p === 'string') p = new Path2D(p)
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(p) }
    }
    function box(x, y, w, h, radius, ...colors) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, radius)
      shape(p, ...colors)
    }
    function oval(x, y, rx, ry, ...colors) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, tau)
      shape(p, ...colors)
    }
    function shadow(paint, lift = 17) {
      const scale = Math.hypot(c.getTransform().a, c.getTransform().b)
      c.save()
      c.shadowColor = '#42210e55'
      c.shadowBlur = 1.55 * lift * scale
      c.shadowOffsetY = lift * scale
      paint()
      c.restore()
    }
    function star(x, y, size, color, points = 4) {
      const p = new Path2D()
      for (let i = 0; i < points * 2; i++) {
        const a = i * Math.PI / points
        const r = i % 2 ? size * (points === 4 ? .3 : .5) : size
        p.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r)
      }
      p.closePath()
      shape(p, color)
    }
    return {at, grad, shape, box, oval, shadow, star}
  }

  window.ballot = (c, t) => {
    c.save()
    const {at, grad, shape, box, oval, shadow, star} = studio(c)
    function book(rose) {
      const edge = rose ? '#862e43' : '#0a3935'
      const foil = grad(-122, -158, 116, 174, '#ca8b43', '#ffefac', '#e0a85a', '#fff2bd')
      const cloth = rose ? ['#feab98', '#d45861', '#9b3149'] : ['#368579', '#11584f', '#082d32']
      shadow(() => box(-146, -176, 304, 430, 13, edge))
      box(-138, -193, 290, 439, 10, grad(0, 196, 0, 247, '#a5784e', '#ffefc8', '#c89e72'))
      for (let i = 0; i < 6; i++) box(-117, 218 + i * 4, 259, 1, 0, '#8e623d59')
      shape('M-92 228h36v69l-18-16-18 16Z', grad(-92, 0, -56, 0, '#9a353a', '#ff7461', '#ae323d'))
      box(-158, -212, 312, 433, 12, edge)
      box(-158, -218, 312, 432, 12, grad(-130, -198, 130, 211, ...cloth), '#ffffff56', 2)
      box(-158, -217, 39, 431, 10, grad(-158, 0, -119, 0, edge, '#ffffff28', edge, '#00000000'))
      for (const y of [-186, -175, 166, 177]) box(-156, y, 28, 5, 2, foil)
      at(14, -2, 0, () => {
        box(-119, -194, 238, 388, 7, null, foil, 2)
        box(-112, -187, 224, 374, 5, null, foil, 1)
        for (const y of [-165, 165]) {
          star(0, y, 11, foil)
          for (const s of [-1, 1]) box(s * 50 - 28, y - 1, 56, 2, 1, foil)
        }
        oval(0, -6, 94, 131, null, foil, 2)
        if (rose) {
          at(0, -38, .04 * Math.sin(t * 2), () => {
            for (let i = 0; i < 24; i++) at(0, 0, i * tau / 24, () =>
              box(-1.5, -84, 3, i % 2 ? 16 : 24, 1.5, foil))
            oval(0, 0, 48, 48, foil)
            oval(0, 0, 40, 40, null, '#b35447', 2)
          })
          for (let j = 0; j < 5; j++) at(0, 24 + j * 14, 0, () =>
            shape('M-81 7Q-39-22 0 4T81 0', null, foil, 3))
        } else {
          shape('M21-101A52 52 0 1 0 59-24A56 56 0 0 1 21-101Z', foil)
          for (const [x, y, r] of [[-69,-52,6],[43,-74,12],[63,-48,4],[4,-119,6],[13,20,8],[-59,-4,11]])
            star(x, y, r * (1 + .24 * Math.sin(5 * t + x)), foil)
          shape('M-86 37L-42 13L-6 46L44 16L86 44L70 67Q-1 48-67 71Z', '#588978', foil, 2)
          shape('M-72 72Q-38 39 16 70T69 76Q5 172-72 72Z', '#0c413f')
          shape('M15 62Q-33 71 3 84T-33 114Q46 99 17 84T15 62', foil)
          for (const x of [-69, -45, 55]) at(x, x === -45 ? 55 : 49, 0, () =>
            shape('M0-33L-11-10H-6L-15 5H-8L-19 22H-2V30H2V22H19L8 5H15L6-10H11Z', foil))
        }
      })
    }
    at(136, -52 + 6 * Math.sin(t * 2), .27 + .02 * Math.cos(t * 2), () => book(true))
    at(-131, 6 + 6 * Math.cos(t * 2), -.24 + .018 * Math.sin(t * 2), () => book(false))
    at(130 + 9 * Math.sin(t * 2), 182 + 12 * Math.cos(t * 3), .12 * Math.cos(t * 2) - .18, () => {
      shadow(() => box(-155, -86, 310, 172, 15, grad(-151, -60, 150, 86, '#fffef2', '#ffedc9')))
      box(-143, -74, 286, 148, 10, null, '#bc8453', 2)
      for (let i = -6; i <= 6; i++) box(76, i * 12 - 4, 2, 7, 1, '#ac784e')
      for (let i = -5; i <= 5; i++) box(96, i * 10 - 2, 27, i % 3 ? 3 : 6, 0, '#8a5c3e')
      oval(-31, 0, 52, 52, '#16705d')
      shape('M-59 1L-39 21L-3-21', null, '#fffce5', 13)
    })
    c.restore()
  }

  window.stamps = (c, t) => {
    c.save()
    const {at, grad, shape, box, oval, shadow, star} = studio(c)
    const cycle = (t + .16) % 2.3
    const lift = 114 * Math.min(1, Math.pow((cycle - .87) * 3.3, 2))
    function card(dark) {
      const ink = dark ? '#ffcf78' : '#863c1d'
      const paper = dark ? ['#84472e', '#371c13'] : ['#fff4cf', '#ffc463']
      shadow(() => box(-280, -157, 560, 323, 29, dark ? '#3a1d14' : '#ae632f'))
      box(-280, -161, 560, 320, 28, grad(-223, -141, 180, 152, ...paper), '#fffad970', 3)
      box(-263, -144, 526, 286, 17, null, ink, 2)
      for (let x = -2; x <= 2; x++) for (const y of [-70, 31]) {
        const filled = y < 0 || x < 0 || (x === 0 && cycle >= .87)
        at(x * 99, y, .23 * Math.sin(x + y), () => {
          oval(0, 0, 39, 39, dark ? '#31170e76' : '#fffae6bf', ink, 2)
          if (filled) {
            oval(0, 0, 32, 32, null, ink, 4)
            star(0, 0, 25, ink, 5)
          }
        })
      }
      for (let i = -2; i <= 2; i++) at(25 * i, 107, .5, () => {
        oval(0, 0, 8, 12, ink)
        shape('M0-11C-7-3 7 1 0 11', null, paper[1], 2)
      })
      for (const x of [-224, 80]) box(x, 106, 144, 2, 1, ink)
    }
    at(-32, -100 + 5 * Math.cos(t * 2), -.24, () => card(true))
    at(35, 98, .15, () => card(false))

    // Glazed ceramic cup on a matching saucer, seen from above.
    at(-229, 200 + 5 * Math.sin(t * 2), -.42, () => {
      const glaze = grad(-75, -112, 82, 116, '#fff', '#f6eddd', '#c5a78d')
      shadow(() => oval(0, 0, 129, 129, glaze))
      oval(0, 0, 118, 118, null, '#d7bf97', 3)
      shadow(() => box(54, -21, 96, 42, 21, glaze), 8)
      shadow(() => oval(0, -5, 94, 94, '#fffdf0'), 10)
      oval(0, -5, 83, 83, grad(-64, -63, 63, 65, '#4b1e0d', '#b45a20', '#e49a4a'), '#d4baa0', 3)
      oval(0, -5, 76, 76, null, '#f7b765', 3)
      for (let i = 0; i < 4; i++) at(0, 20 - i * 15, 0, () => {
        c.scale(1 - i * .19, 1 - i * .19)
        shape('M0 29C-86-20-45-58 0-14C45-58 86-20 0 29', '#fff2c9', '#bf762f', 4)
      })
      shape('M0 54Q-8 17 0-31Q7 16 0 54', '#fff5d7')
    })

    // The eighth star appears only at the instant the rubber meets the card.
    at(30 + lift * 1.39, 129 - lift * 1.57, .09 + lift * .002, () => {
      const brass = grad(-78, 0, 78, 0, '#92501a', '#fff2ac', '#d68728', '#f6ce73', '#8f461a')
      const wood = grad(-71, 0, 68, 0, '#401809', '#a95123', '#6c270c', '#35170d')
      shadow(() => oval(0, 0, 86, 31, '#341716'), 8 + lift * .12)
      box(-91, -52, 182, 47, 11, brass)
      oval(0, -9, 91, 30, brass)
      oval(0, -50, 91, 31, '#f5bd61', '#ffecaa', 3)
      oval(0, -52, 69, 23, '#b16a28')
      shape('M-57-62C-20-102-29-129-55-160C-111-254 111-254 55-160C29-129 20-102 57-62Q0-36-57-62', wood)
      oval(0, -208, 49, 15, '#ffc9894d')
      box(-54, -85, 108, 24, 10, brass)
      oval(0, -65, 54, 12, brass)
    })
    c.restore()
  }
})()
