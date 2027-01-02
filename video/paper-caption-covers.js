// The stencil and subtitle layers are drawn on the film clock for seekable previews.
;(() => {
  function tools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function paint(p, fill, weight = 7, edge = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (weight) { c.lineWidth = weight; c.strokeStyle = edge; c.stroke(p) }
    }
    const shape = (d, ...style) => paint(new Path2D(d), ...style)
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
      return p
    }
    function oval(x, y, a, b, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, a, b, 0, 0, 2 * Math.PI)
      paint(p, ...style)
    }
    function gradient(y, end, a, b) {
      const fill = c.createLinearGradient(0, y, 0, end)
      fill.addColorStop(0, a)
      fill.addColorStop(1, b)
      return fill
    }
    function at(x, y, rotation, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(rotation)
      draw()
      c.restore()
    }
    return {shape, box, oval, gradient, at}
  }

  window.paperjoins = (c, t) => {
    c.save()
    const ink = '#10423a', cream = '#fff7d7'
    const {shape, box, oval, gradient, at} = tools(c, ink)
    oval(-9, 229, 279, 34, '#146b502c', 0)
    at(-35, 1, -.115, () => {
      box(-235, -216, 467, 456, 26, '#118873', 9)
      box(-235, -231, 467, 456, 26, '#35ceae', 9)
      for (let i = -192; i <= 192; i += 48) {
        shape(`M${i} -217V211M-220 ${i}H217`, null, 3, '#a0f3ce')
      }
    })

    // A sheet with its folded corner and two islands inside the cutout.
    at(-44, -3, .065, () => {
      const page = 'M-185 -204H115L188 -131V202H-185Z'
      at(3, 10, 0, () => shape(page, '#297961'))
      shape(page, gradient(-203, 200, '#fffdf0', cream), 8)
      shape('M115 -204V-131H188Z', '#f4cf7b', 6)
      shape('M-122 -151H-66V-121H66V-151H122V150H-122Z', '#115e54')
      shape('M-114 -137H-74V-107H74V-137H114V142H-114Z', '#1a9075', 0)
      for (const side of [-1, 1]) {
        const y = side < 0 ? -45 : 72
        const phase = Math.min(1, Math.max(0, (t - (side < 0 ? .4 : .9)) * 2))
        const u = 1 - (1 - phase) ** 3
        at(0, y + 14 * (1 - u), side * (1 - u) * .14, () => {
          box(-66, -27, 132, 64, 4, '#d88935', 6)
          box(-66, -35, 132, 64, 4, '#ffbd57', 6)
          shape('M-49 -19H39', null, 7, '#ffde98')
          at(side * 63, 1, 0, () => {
            c.scale(side * u, 1)
            shape('M-4 -14H66V14H-4', '#ff9141', 0)
            shape('M-4 -14H66M-4 14H66', null, 6)
          })
        })
      }
      c.setLineDash([10, 13])
      shape('M-147 -174H78M-147 -174V172H116', null, 4, '#688574')
    })

    // The blades rotate independently around their common pin.
    at(197, 87 + 10 * Math.cos(t * 4), -.32, () => {
      for (const side of [-1, 1]) {
        at(0, 0, side * (.515 + .105 * Math.sin(t * 5)), () => {
          shape('M-12 71L-20 -140Q-19 -183 1 -203L14 -50L12 73Z', gradient(-150, 30, '#fff', '#96c8ca'), 8)
          oval(0, 91, 39, 52, '#ff7645', 8)
          oval(0, 94, 17, 28, '#fbe9c8', 5)
        })
      }
      oval(0, 0, 16, 16, '#ffdb63', 6)
    })
    c.restore()
  }

  window.captionlift = (c, t) => {
    c.save()
    const ink = '#27254f', white = '#fffdf7'
    const {shape, box, oval, gradient, at} = tools(c, ink)
    oval(0, 262, 235, 23, '#46317d2b', 0)
    at(-12, 0, .065, () => {
      box(-159, -274, 343, 555, 51, '#7960c9', 9)
      box(-173, -285, 343, 555, 51, '#c8b5ff', 9)
      box(-183, -138, 11, 66, 5, '#806ad7', 5)
      const frame = box(-151, -262, 299, 507, 35, gradient(-252, -8, '#8bd5ff', '#ffdbab'), 0)
      c.save()
      c.clip(frame)
      oval(-36, -117, 67, 67, '#ff9343', 0)
      shape('M-147 -166H-53M2 -142H102M47 -166H67', null, 9, '#fff7d5')
      shape('M-152 -72L-111 -101L-62 -48H-153ZM150 -121L77 -68H150Z', '#617ead', 0)
      box(-152, -68, 301, 269, 0, gradient(-68, 160, '#0088bb', '#7ae8e4'), 0)
      for (let n = 0; n < 6; n++) {
        const x = -34 + 8 * Math.sin(t * 3 + n)
        const y = -58 + 10 * n
        const dx = 41 - n * 5
        shape(`M${x-dx} ${y}h${dx * 2}`, null, 5, '#ffe9a5')
      }
      shape('M-161 90Q0 15 162 119V260H-161Z', '#ffe29a', 11, white)
      at(-89, 37, -.21, () => {
        shape('M0 -64V50', null, 9, ink)
        shape('M-51 -8Q-36 -65 2 -65Q42 -65 55 -8Z', '#ff6450', 6)
        shape('M-15 -9Q-14 -57 2 -65Q16 -54 18 -9Z', white, 4)
      })
      box(-151, 162, 299, 85, 0, '#403473', 0)
      box(-124, 178, 187, 12, 6, '#e9ddff', 0)
      box(-124, 201, 114, 11, 5, '#b8a0f9', 0)
      const lift = 1 - Math.min(1, Math.max(0, 1.5 - t)) ** 3
      at(-5 - 32 * lift, 109 - 87 * lift, 0, () => {
        box(-102, -65, 204, 135, 20, ink, 6, white)
        for (let i = 0; i < 3; i++) box(-77, -42 + i * 34, i === 2 ? 115 : 154, 17, 8, i === 1 ? '#ffdb5e' : white, 0)
      })
      c.restore()
      box(-151, -262, 299, 507, 35, null, 7)
      box(-47, -249, 94, 19, 10, ink, 0)
      box(-55, 253, 107, 7, 3, ink, 0)
      const path = 'M102 0C52 -31 75 -60 102 -40C129 -60 152 -31 102 0Z'
      shape(path, '#ff675c', 6)
      shape('M79 58Q63 16 105 17Q146 21 126 56L129 71L110 64Q92 68 79 58Z', white, 6)
      shape('M77 126Q82 96 105 96V81L134 110L105 138V121Q90 120 77 126Z', white, 6)
    })
    at(-224, 51 + 14 * Math.sin(t * 3.8), -.08, () => {
      shape('M0 -139L76 -53H32V65H-32V-53H-76Z', gradient(-117, 70, '#fff597', '#ffb437'), 10)
      shape('M-36 -70L-2 -108', null, 10, white)
      shape('M-27 92H27M-14 115H14', null, 11)
    })
    at(213, -166 + 6 * Math.sin(t * 3.4), .135, () => {
      box(-82, -55, 164, 110, 24, '#fefeef', 9)
      shape('M-37 -19H-57V19H-37M29 -19H9V19H29', null, 15)
      shape('M47 -19V-7M47 12V19', null, 11, '#ff6447')
    })
    c.restore()
  }
})()
