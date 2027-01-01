// Café help and order fees. The film renderer supplies the clock in seconds.
;(() => {
  function tools(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function paint(p, fill, w = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (w) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(p) }
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    const line = (d, color, w = 7) => path(d, null, w, color)
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
    }
    function dot(x, y, rx, ry, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      paint(p, ...style)
    }
    function tinted(y, end, a, b) {
      const g = c.createLinearGradient(0, y, 0, end)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    function group(x, y, a, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function spark(x, y, t) {
      group(x, y, .1 * Math.sin(t * 5 + y), () => {
        const s = 1 + .2 * Math.sin(t * 4 + x)
        c.scale(s, s)
        path('M0 -29 Q3 -4 23 0 Q3 5 0 29 Q-4 6 -23 0 Q-4 -4 0 -29Z', '#ffe675', 4)
      })
    }
    return {path, line, box, dot, tinted, group, spark}
  }

  window.counterhelp = (c, t) => {
    c.save()
    const ink = '#40261f', cream = '#fff8df', skin = '#ffc795'
    const {path, line, box, dot, tinted, group, spark} = tools(c, ink)
    dot(0, 236, 302, 27, '#9e4c1d33', 0)
    // The terminal, its café menu and the payment slot.
    box(-199, 59, 122, 165, 12, tinted(150, 207, '#c47d52', '#ffe3af'))
    box(-271, 196, 259, 40, 14, '#fcad56')
    line('M-258 207h216', cream, 5)
    box(-266, -232, 285, 394, 34, '#c56126', 9)
    box(-277, -243, 282, 391, 32, tinted(-243, 148, '#ffcf72', '#ff853b'), 9)
    line('M-263 -193v-14q0 -21 23 -21h106', cream, 7)
    box(-247, -197, 220, 238, 16, '#583c32')
    box(-235, -184, 196, 212, 10, tinted(-170, 45, '#fffbec', '#ffdeb2'), 4)
    dot(-137, -219, 7, 7, ink, 0)
    dot(-138, -45, 69, 8, '#9f411c43', 0)
    path('M-99 -123h13c34 0 29 45 -10 45', cream, 7)
    path('M-185 -129h93v34q0 43 -47 43q-46 0 -46 -43Z', '#fffaf4', 6)
    dot(-139, -127, 46, 11, '#90532d', 5)
    line('M-175 -110v14q0 21 18 28', '#ffce91', 6)
    for (const x of [-153, -124]) group(x, -158 + Math.sin(t * 4 + x) * 4, 0, () => {
      line('M0 13C-13 0 13 -2 0 -16', '#bd6b34', 6)
    })
    box(-206, -16, 137, 23, 11, '#4dba91', 4)
    box(-233, 68, 139, 30, 12, ink, 0)
    line('M-217 81h108', '#b0a39b', 5)
    dot(-60, 83, 13, 13, '#fff0ca', 5)

    // A contactless card bobs below the failed payment indicator.
    group(-192 + 8 * Math.cos(4 * t), 124 + 6 * Math.sin(4 * t), -.24, () => {
      box(-105, -62, 210, 129, 16, tinted(-62, 68, '#82ead4', '#20998c'), 8)
      line('M-94 -21v-20q0 -10 10 -10h92', '#dffff1', 6)
      box(-80, -26, 46, 35, 7, '#ffdf79', 5)
      line('M-57 -25V8M-80 -9h46', '#925e27', 3)
      line('M-78 38h26m16 0h25m16 0h25', ink, 6)
      dot(61, 33, 13, 13, '#fff0c1', 3)
      dot(76, 33, 13, 13, '#ff8c55', 3)
      for (const x of [0, 13, 26]) line('M' + (44 + x) + ' -35q10 11 0 22', ink, 5)
    })
    group(-59, 122, .07 * Math.sin(t * 5), () => {
      dot(0, 0, 46, 46, '#ec5340')
      line('M-16 -16l32 32m0 -32l-32 32', '#fff9e8', 13)
    })

    // Apron, waving hand, face, then the shop counter.
    group(170, 48, 0, () => {
      path('M-74 107L-101 39L-53 17Q0 -3 54 17Q108 41 106 124H-70Z', cream)
      group(-75, 69, .15 * Math.sin(4.2 * t) - .16, () => {
        path('M0 -23L-33 -31L-33 -57Q-52 -70 -46 -102Q-44 -112 -34 -105V-123Q-30 -136 -19 -128Q-7 -145 0 -126Q15 -133 15 -114L15 -97Q41 -116 26 -84L11 -56L17 -39Z', skin, 6)
        line('M-19 -127v20M0 -127v20M14 -96Q-5 -93 -6 -77', ink, 4)
        path('M32 -37L18 -51L-38 -47L-31 -10Q-23 17 17 5', cream, 7)
      })
      path('M-58 118V48H-46V18L-27 12V51H30V12L49 19V51H63V118Z', '#b24f27', 6)
      box(-32, 69, 66, 26, 6, '#ffeab7', 4)
      dot(3, -39, 85, 84, ink, 6)
      dot(74, -24, 20, 19, skin, 5)
      path('M-65 -86Q-82 -36 -63 -6Q-26 41 32 9Q62 -10 62 -51L42 -88Z', skin)
      path('M-76 -51Q-44 -55 -20 -83Q-1 -57 57 -49L66 -87L0 -112L-70 -86Z', ink, 4)
      for (const x of [-37, 18]) {
        dot(x, -36, 6, 9, ink, 0)
        dot(x * 1.37, -19, 10, 6, '#f18e69', 0)
      }
      line('M-22 -14q11 14 25 0', ink, 5)
      path('M-81 -86Q-74 -168 3 -158Q80 -154 87 -80Z', '#e04a27')
      line('M-56 -118Q-38 -144 1 -144', '#ffb967', 6)
      box(-108, -96, 192, 28, 12, '#ff8b39')
      dot(-7, -124, 11, 14, cream, 4)
    })
    box(29, 178, 252, 59, 8, '#cc763a')
    box(16, 153, 280, 43, 13, '#ffbd6d')
    line('M30 163h249', cream, 6)
    for (const x of [67, 112, 157, 202, 247]) line('M' + x + ' 208v17', '#923c1d', 5)
    group(127 + 9 * Math.sin(t * 4), -195, 0, () => {
      path('M-78 -23H21V-53L90 0L21 53V23H-78Z', '#4cce9d', 8)
      line('M-64 -10H32V-26', '#c6ffe3', 6)
    })
    spark(272, -155, t)
    spark(-273, -268, t)
    c.restore()
  }

  window.takeoutfee = (c, t) => {
    c.save()
    const ink = '#153b3b', white = '#fffcf1'
    const {path, line, box, dot, tinted, group, spark} = tools(c, ink)
    dot(-5, 223, 309, 34, '#14524d33', 0)
    // A folded carrier with a scooter printed on its front.
    group(-117, 10 + 5 * Math.sin(3 * t), -.045, () => {
      for (const x of [28, -22]) group(x, 0, 0, () => {
        line('M-67 -110V-157A67 62 0 0 1 67 -157V-110', ink, 34)
        line('M-67 -110V-157A67 62 0 0 1 67 -157V-110', '#49bc94', 19)
      })
      path('M-165 -114L-112 -140H165L187 172L128 207H-174Z', '#108775', 9)
      path('M-165 -114H109L128 207H-174Z', tinted(-115, 200, '#8eeed0', '#2cb698'), 9)
      line('M-151 45l5 -143H85', '#dcffde', 7)
      line('M109 -114l56 -26M135 -126l21 277l-28 56m28 -56l31 21', ink, 5)
      for (const x of [-88, 44]) dot(x, -84, 9, 9, ink, 0)
      dot(-22, 43, 113, 111, white)
      group(-23, 46, 0, () => {
        for (const x of [-50, 54]) {
          dot(x, 32, 25, 25, ink, 0)
          dot(x, 32, 13, 13, '#a4d4cb', 0)
        }
        path('M-84 19Q-77 -20 -51 -20H-15L-6 7H13Q39 -4 21 -48H43L59 4Q25 5 21 27H-32Q-48 3 -84 19Z', '#ff9b3d', 6)
        line('M12 -53h27l10 28M-51 -25h42', ink, 9)
        box(-78, -58, 49, 38, 4, '#59ccb6', 5)
        line('M-72 -43h37', white, 5)
        dot(47, -42, 13, 14, '#ffe374', 5)
      })
      line('M-143 178H38', '#148a79', 7)
    })

    // A paper receipt feeds upwards. Two rows represent the two ordering routes.
    group(163, -13 - 7 * Math.cos(3.8 * t), .11, () => {
      path('M-116 -179Q-116 -216 -78 -216H80Q117 -216 117 -179V174L94 156L70 174L46 156L22 174L-2 156L-26 174L-50 156L-74 174L-95 156L-116 174Z', tinted(-195, 176, '#fffdf3', '#ffeaba'), 8)
      path('M-82 -216Q-46 -216 -46 -172H-144Q-143 -216 -108 -216Z', '#ffbb62')
      line('M-78 -135H82', ink, 8)
      for (let i = 0; i < 8; i++) line('M' + (i * 22 - 80) + ' 31h9', '#a99572', 5)
      for (const [y, w, fill] of [[-94, 152, '#ff8e40'], [-36, 34, '#43bea0']]) {
        box(-82, y - 12, 164, 31, 10, '#ecd8af', 0)
        box(-82, y - 12, w, 31, 10, fill, 5)
      }
      line('M-80 64H-28M9 64H78M-80 87H-45M9 87H78', '#506660', 8)
    })
    function coin(x, y) {
      box(x - 73, y - 14, 146, 34, 15, '#ed9533', 6)
      for (let i = -3; i <= 3; i++) line('M' + (x + 17 * i) + ' ' + (y + 2) + 'v14', '#ba6623', 4)
      dot(x, y - 7, 73, 15, '#ffdf69', 6)
    }
    for (let n = 0; n < 3; n++) coin(39, 201 - n * 29)
    group(148 + 4 * Math.cos(3 * t), 145, .12 * Math.sin(3.4 * t), () => {
      dot(9, 6, 86, 86, '#d78821')
      dot(0, 0, 86, 86, tinted(-85, 85, '#ffec87', '#ffb32e'), 8)
      dot(0, 0, 68, 68, '#ffda55', 5, '#b56814')
      line('M-49 -39Q-30 -61 1 -61', white, 7)
      line('M-41 -32L-22 34L0 -19L22 34L41 -32M-48 -7H48M-44 5H44', ink, 9)
    })
    spark(11, -245, t)
    spark(-276, -183, t)
    spark(284, 191, t)
    c.restore()
  }
})()
