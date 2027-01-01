// The tile rows share a centre line. The lower row starts half a tile earlier.
;(() => {
  function kit(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function draw(p, fill, width = 7, color = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (width) { c.strokeStyle = color; c.lineWidth = width; c.stroke(p) }
      return p
    }
    const shape = (d, ...args) => draw(new Path2D(d), ...args)
    const line = (d, color, width) => shape(d, null, width, color)
    function box(x, y, w, h, r, ...args) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      return draw(p, ...args)
    }
    function circle(x, y, r, ...args) {
      const p = new Path2D()
      p.arc(x, y, r, 0, Math.PI * 2)
      return draw(p, ...args)
    }
    function at(x, y, a, fn) {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      fn()
      c.restore()
    }
    function tint(y, h, a, b) {
      const gradient = c.createLinearGradient(0, y, 0, y + h)
      gradient.addColorStop(0, a)
      gradient.addColorStop(1, b)
      return gradient
    }
    function spark(x, y, t) {
      at(x, y, .12 * Math.sin(t * 4), () => {
        const size = 1 + .15 * Math.cos(t * 5 + x)
        c.scale(size, size)
        shape('M0 -26Q4 -5 23 0Q4 5 0 26Q-4 5 -23 0Q-4 -5 0 -26Z', '#ffdb54', 4)
      })
    }
    return {shape, line, box, circle, at, tint, spark}
  }

  window.tileedge = (c, t) => {
    c.save()
    const ink = '#432c21', blue = '#235797'
    const {shape, line, box, circle, at, tint, spark} = kit(c, ink)
    box(-292, -97, 593, 318, 22, '#a4572428', 0)
    box(-300, -121, 600, 327, 19, '#b77945', 9)
    box(-300, -129, 600, 318, 19, '#fff3da', 8)
    // 4.4 units per cm, with a drawn gap between each ceramic face.
    function ceramic(x, y, w, end) {
      at(x, y, 0, () => {
        const half = w / 2 - 3
        const face = box(-half, -63, 2 * half, 126, 8,
          end ? tint(-63, 126, '#ffce82', '#ed753a') : tint(-63, 126, '#ffffff', '#aedbef'), 5)
        c.clip(face)
        if (end) {
          for (let a = -150; a <= 110; a += 24) line('M' + a + ' 64l80 -128', '#b3371438', 8)
          if (w > 60) {
            const spread = 25 + 4 * Math.sin(t * 5)
            for (const side of [-1, 1]) at(0, 0, side < 0 ? Math.PI : 0, () => {
              line('M0 0H' + spread + 'm-13 -15l13 15l-13 15', ink, 7)
            })
          }
        } else {
          for (let k = 0; k < 4; k++) at(0, 0, k * Math.PI / 2, () => {
            shape('M0 -10Q-33 -30 0 -53Q33 -30 0 -10Z', blue, 0)
            shape('M21 -21Q23 -45 44 -44Q45 -23 21 -21Z', '#4cacc0', 0)
            circle(55, 55, 11, blue, 0)
          })
          circle(0, 0, 11, '#f6ad41', 4, blue)
        }
        line('M' + (-half + 7) + ' -39v-15h' + Math.min(38, w - 20), '#ffffffaf', 5)
      })
    }
    for (const [y, count] of [[-44, 4], [104, 3]]) {
      const edge = (572 - count * 132) / 2
      for (let n = 0; n < count; n++) ceramic((n - (count - 1) / 2) * 132, y, 132, false)
      for (const side of [-1, 1]) ceramic(side * (286 - edge / 2), y, edge, true)
    }
    // A retractable tape stays hooked to the wall's left edge.
    const end = 175 + 30 * Math.sin(t * 3.5)
    box(-279, -193, 295 + end, 51, 4, '#ffdb68', 6)
    for (let x = -266; x < end; x += 14) {
      const high = (x + 266) % 70 === 0
      line('M' + x + ' -149v-' + (high ? 29 : 14), ink, high ? 5 : 3)
    }
    box(-290, -202, 17, 72, 4, '#afbfc4', 5)
    at(end, -195, 0, () => {
      box(-37, -82, 72, 27, 9, '#644c41', 6)
      shape('M-91 40V-1Q-91 -71 -10 -71H13Q85 -71 85 -2V42Q85 68 59 68H-63Q-91 68 -91 40Z',
        tint(-72, 143, '#ffbc50', '#ef6724'), 8)
      circle(0, -2, 47, '#fff3d7')
      circle(0, -2, 32, blue, 0)
      at(0, -2, end * .024, () => line('M0 -17V17M-17 0H17', '#effcff', 8))
      line('M-76 12v20M-60 18v14M54 19v12M68 9v22', '#ab4120', 6)
    })
    for (const side of [-1, 1]) at(side * 242, 248 + 5 * Math.cos(t * 4), 0, () => {
      shape('M-32 2L0 -28L32 2H15V29H-15V2Z', '#ff9d3a', 6)
    })
    spark(-201, -248, t)
    spark(18, -223, t)
    spark(-12, 246, t)
    c.restore()
  }

  window.shotline = (c, t) => {
    c.save()
    const ink = '#162546', gold = '#ffb83c', mint = '#69e2d3'
    const {shape, line, box, circle, at, tint, spark} = kit(c, ink)
    box(-274, -190, 566, 304, 32, '#17254524', 0)
    box(-283, -206, 566, 304, 30, '#334876', 9)
    for (const y of [-192, 65]) for (let i = -5; i <= 5; i++) {
      box(i * 48 - 14, y, 28, 19, 5, '#d7edff', 3)
    }
    at(0, 0, 0, () => {
      const frame = box(-262, -160, 524, 212, 9, tint(-160, 212, '#77c6ef', '#e8fcff'), 6)
      c.clip(frame)
      line('M-224 -163L-387 42M-180 -163L-343 42M237 -163L74 42', '#fff4', 22)
      // Each profile follows the speaker on the other side of the cut.
      function actor(red, side) {
        at(side * 142, 2 + Math.sin(t * 4 + side) * 4, 0, () => {
          c.scale(-side, 1)
          const skin = red ? '#ffbd8a' : '#e99565'
          const hair = red ? '#953f34' : '#233456'
          const coat = red ? '#ff7851' : '#3181e6'
          shape('M-92 66Q-83 7 -14 6Q46 8 61 67Z', coat)
          line('M-75 46Q-66 26 -43 24', '#ffffff91', 7)
          box(-26, -57, 41, 80, 20, skin)
          if (red) circle(-57, -112, 34, hair)
          shape('M-66 -83Q-65 -138 -6 -137Q53 -132 54 -82L67 -64L54 -57Q55 -15 15 -15Q-52 -14 -66 -83Z', skin)
          shape(red
            ? 'M-48 -30Q-83 -55 -72 -105C-61 -151 7 -163 48 -126Q62 -116 58 -94Q19 -94 4 -112Q-6 -79 -28 -70L-31 -37Z'
            : 'M-42 -30Q-89 -75 -58 -123L-67 -143L-36 -136Q-1 -158 56 -132L70 -145Q79 -86 13 -98L-5 -71L-21 -72L-19 -32Z', hair)
          line('M-49 -102Q-42 -121 -17 -124', '#fff5', 7)
          circle(-21, -55, 14, skin, 5)
          if (red) circle(-23, -38, 8, gold, 4)
          else circle(29, -73, 21, '#f1fbff55', 5)
          circle(31, -75, 6, ink, 0)
          line('M53 -39Q40 -37 36 -44', ink, 5)
        })
      }
      const swap = Math.cos(t * Math.PI) < 0
      actor(true, swap ? 1 : -1)
      actor(false, swap ? -1 : 1)
      const cut = (t + .5) % 1
      if (cut < .22) box(-280 + 575 * cut / .22 - 54, -162, 108, 222, '#ffffffaa', 0)
    })
    // Opposing curved arrows and a hand-cranked film camera.
    for (const side of [-1, 1]) at(side * (154 + 7 * Math.sin(t * 4)), 165, 0, () => {
      c.scale(side, 1)
      shape('M0 44Q58 44 77 3L48 -4L114 -45L139 23L112 15Q84 83 0 81Z', side < 0 ? gold : mint)
    })
    at(0, 176, .08 * Math.sin(t * 3), () => {
      line('M-41 97L-11 42L16 97M-11 42V97', ink, 11)
      shape('M55 -1L108 -26V50L55 29Z', mint)
      for (const x of [-49, 28]) at(x, -59, t * 2, () => {
        circle(0, 0, 38, '#f3fcff')
        for (let i = 0; i < 5; i++) at(0, 0, i * Math.PI * .4, () => circle(21, 0, 8, ink, 0))
      })
      box(-85, -26, 149, 85, 18, tint(-26, 85, '#597fbd', '#24416f'))
      circle(-55, 4, 11, '#ff5d52', 4)
      line('M-25 0H36M-25 18H14', '#b2daff', 8)
    })
    at(0, -250, 0, () => {
      const reach = 8 * Math.sin(t * 4)
      for (const side of [-1, 1]) at(side * (28 + reach), 0, 0, () => {
        c.scale(side, 1)
        shape('M-55 -12H35V-32L85 0L35 32V12H-55Z', gold, 6)
      })
      box(-45, -9, 90, 18, 0, gold, 0)
    })
    spark(-216, -250, t)
    spark(212, -255, t)
    c.restore()
  }
})()
