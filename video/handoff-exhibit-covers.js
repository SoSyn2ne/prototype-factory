// The covers use the same centred, time-driven canvas as series.js.
;(() => {
  function pens(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function paint(p, fill, weight = 7, edge = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (weight) { c.strokeStyle = edge; c.lineWidth = weight; c.stroke(p) }
      return p
    }
    const path = (d, ...args) => paint(new Path2D(d), ...args)
    const line = (d, color, width) => path(d, null, width, color)
    function box(x, y, w, h, r, ...args) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      return paint(p, ...args)
    }
    function oval(x, y, rx, ry, ...args) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI)
      return paint(p, ...args)
    }
    function place(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function blend(x, y, u, v, ...colors) {
      const g = c.createLinearGradient(x, y, u, v)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function glint(x, y, time) {
      place(x, y, .11 * Math.sin(time * 4), () => {
        const s = 1 + .19 * Math.sin(time * 5 + y)
        c.scale(s, s)
        path('M0 -25 Q4 -4 23 0 Q4 4 0 25 Q-4 4 -23 0 Q-4 -4 0 -25Z', '#ffda48', 4)
      })
    }
    return { box, oval, path, line, place, blend, glint }
  }

  window.nextowner = (c, t) => {
    c.save()
    const ink = '#142f57', gold = '#ffc046', mint = '#46d9ab'
    const { box, oval, path, line, place, blend, glint } = pens(c, ink)
    // Bound notebook, with one tick for each of the four accounts.
    place(-78, 7, -.095, () => {
      box(-177, -206, 366, 467, 34, '#16346c21', 0)
      box(-189, -238, 370, 478, 32, '#2757ae', 9)
      box(-166, -229, 330, 448, 23, '#a4c8ff', 6)
      box(-174, -240, 332, 443, 23, '#fffdf1')
      box(-175, -240, 334, 90, [23, 23, 0, 0], blend(0, -240, 0, -150, '#6dcaff', '#3084ed'))
      for (let i = 0; i < 5; ++i) {
        const x = i * 61 - 131
        oval(x, -211, 12, 12, ink, 0)
        box(x - 8, -259, 16, 53, 8, '#f8fcff', 5)
      }
      line('M-130 -174H10M43 -174H72', '#fafdfd', 10)
      for (let i = 0; i < 4; i++) {
        place(-111, -101 + i * 79, 0, () => {
          const on = i < 3 || t >= 1.4
          box(-24, -24, 48, 48, 12, on ? mint : '#ffcd67', 5)
          line(on ? 'M-12 0L-3 10L14 -12' : 'M0 -10V0 M0 11v1', ink, 8)
          line('M50 -10h' + [116, 152, 101, 122][i], ink, 11)
          line('M50 11h' + [75, 105, 66, 92][i], '#85a4c0', 8)
          if (i < 3) line('M-25 40H186', '#d3e3eb', 3)
        })
      }
      path('M-124 204V259L-101 243L-78 259V204Z', '#ff8054', 6)
    })
    // An arrow links the list to the new owner's badge.
    place(88 + 9 * Math.sin(4 * t), -211, 0, () => {
      path('M-69 29Q-41 -49 43 -38L42 -69L115 -8L39 33L41 3Q-19 -10 -69 29Z', gold)
      line('M-28 -9Q-1 -28 23 -24', '#fff4be', 7)
    })
    place(159, 45 + 6 * Math.sin(t * 3), .12 + .02 * Math.cos(3 * t), () => {
      box(-105, -160, 233, 345, 28, '#182f5624', 0)
      box(-117, -176, 232, 348, 26, blend(0, -100, 0, 180, '#ffffff', '#cde6ff'), 9)
      box(-49, -155, 98, 15, 7, ink, 0)
      box(-27, -197, 54, 49, 10, gold, 6)
      line('M-12 -183h22', '#fff4bf', 6)
      const portrait = oval(0, -24, 88, 88, '#82ceff', 6)
      place(0, 0, 0, () => {
        c.clip(portrait)
        path('M-84 71Q-68 1 0 8Q67 1 84 71Z', '#326ede', 5)
        path('M-33 12L0 55L33 12L17 5H-17Z', '#fff', 5)
        box(-18, -11, 36, 38, 15, '#f3a071', 5)
        box(-53, -48, 106, 31, 16, '#ffbd8b', 5)
        box(-44, -87, 88, 94, 40, '#ffc998', 5)
        path('M-43 -41Q-68 -92 -14 -94Q32 -112 42 -81Q60 -76 44 -45L29 -61L20 -77Q3 -56 -33 -56Z', '#4c3546', 5)
        line('M-31 -76Q-22 -85 -9 -84', '#ffffff5c', 5)
        for (const x of [-18, 18]) oval(x, -38, 4, 6, ink, 0)
        line('M-10 -19Q0 -11 10 -19', ink, 4)
      })
      line('M-73 93H36', ink, 13)
      line('M-73 125H10', '#6697bc', 9)
      place(88, 121, -.12, () => {
        const scale = 1 + .05 * Math.sin(3.3 * t)
        c.scale(scale, scale)
        oval(0, 0, 64, 64, '#f6fffa')
        oval(0, 0, 51, 51, mint, 0)
        line('M-24 1L-6 18L26 -19', ink, 15)
      })
    })
    glint(-276, -198, t)
    glint(268, -152, t)
    glint(49, 246, t)
    c.restore()
  }

  window.tinyexhibit = (c, t) => {
    c.save()
    const ink = '#173e30', green = '#62bb38', cream = '#fffee1'
    const { box, oval, path, line, place, blend, glint } = pens(c, ink)
    function lime(x, y, radius, angle) {
      place(x, y, angle, () => {
        c.scale(radius / 100, radius / 100)
        oval(0, 0, 100, 100, green, 8)
        oval(0, 0, 86, 86, cream, 4)
        for (let k = 0; k < 8; k++) place(0, 0, k * Math.PI / 4, () => {
          path('M-3 -10Q0 -4 3 -10L26 -65Q31 -79 0 -78Q-31 -79 -26 -65Z',
            k % 2 ? '#c7ee45' : '#9ed733', 0)
          oval(-6, -58, 4, 10, '#fff9a7', 0)
        })
      })
    }
    // Recessed arch and a striped, cylindrical turntable.
    path('M-226 173V-31A226 226 0 0 1 226 -31V173Z', '#70c8a0', 9)
    path('M-200 177V-29A200 200 0 0 1 200 -29V177Z',
      blend(0, -240, 0, 161, '#fffcda', '#fbfca2', '#86d9ab'), 6)
    line('M-183 -77Q-167 -138 -121 -171', '#fff', 11)
    oval(1, 242, 266, 36, '#2962352b', 0)
    const side = path('M-268 154V200A268 64 0 0 0 268 200V154Z', '#257e63', 8)
    place(0, 0, 0, () => {
      c.clip(side)
      for (let i = -4; i <= 4; ++i) {
        const phi = (i + .26 * Math.sin(2 * t)) * Math.PI / 9
        const x = 268 * Math.sin(phi)
        box(x - 16, 146, 32 * Math.cos(phi), 120, 2, '#8adba4', 0)
      }
    })
    oval(0, 154, 268, 64, '#fbffcb', 8)
    oval(0, 152, 242, 48, '#a5da65', 4)
    oval(2, 152, 158 + 6 * Math.cos(3 * t), 33, '#14563467', 0)
    // The product floats a little in front of its backdrop.
    place(2, -37 + 6 * Math.cos(3 * t), -.15 + .05 * Math.sin(2 * t), () => {
      const silver = blend(-96, 0, 96, 0, '#729c9c', '#ffffff', '#bdd7dd', '#f3ffff', '#83a7ae')
      oval(0, 154, 89, 21, silver, 7)
      const body = path('M-86 -168Q-87 -146 -105 -124V123Q-105 152 -83 154Q0 174 83 154Q105 152 105 123V-124Q87 -146 86 -168Z',
        blend(-104, 0, 105, 0, '#399247', '#a1e62c', '#d5fa4c', '#91db31', '#289c52'), 8)
      place(0, 0, 0, () => {
        c.clip(body)
        path('M-126 -65Q-12 -128 118 -81V39Q32 116 -124 90Z', '#167354', 5)
        path('M-117 85Q-49 142 119 29V69Q-13 168 -117 110Z', cream, 0)
        line('M-78 -119V126', '#ffffff59', 15)
        line('M-57 -121V-65M72 102v22', '#fff9', 6)
      })
      oval(0, -168, 94, 22, silver, 7)
      oval(0, -169, 70, 13, '#aac1c0', 4)
      oval(32, -167, 20, 8, ink, 0)
      oval(-8, -170, 23, 8, '#f2fffc', 4)
      lime(0, -3, 74, t * .25)
      path('M-3 -70Q1 -122 68 -124Q62 -64 -3 -70Z', '#3eac55', 5)
      line('M9 -77L42 -101', '#abe868', 5)
      for (const x of [-31, 0, 31]) oval(x, 135, 6, 6, cream, 2)
    })
    // Exposed lime slices, leaves and rising carbonation.
    place(-180, 114, .03 * Math.sin(3 * t), () => {
      path('M4 -26Q-102 -35 -100 -130Q-3 -121 4 -26Z', green, 7)
      line('M-78 -104L-10 -37', '#ceef58', 7)
      lime(0, 0, 85, -.3 + .16 * Math.sin(t * 3))
    })
    lime(178, 81 + 7 * Math.sin(3 * t), 65, .3 - t * .4)
    for (let i = 0; i < 6; i++) {
      const phase = (t * .43 + i / 3) % 1
      const x = (i % 2 ? 1 : -1) * (153 + Math.sin(i + t * 3) * 17)
      const y = -14 - phase * 184
      const r = (i % 2 ? 16 : 12) * Math.sin(Math.PI * phase)
      if (r > 2) {
        oval(x, y, r, r, '#d4fff7', 4)
        oval(x - .3 * r, y - .3 * r, .28 * r, .28 * r, '#fff', 0)
      }
    }
    glint(-245, -160, t)
    glint(211, -183, t)
    glint(271, 4, t)
    c.restore()
  }
})()
