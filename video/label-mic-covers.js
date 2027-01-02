// Original illustrations in film-local coordinates. Motion follows playback time.
;(() => {
  function tools(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function draw(p, fill, weight = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (weight) { c.lineWidth = weight; c.strokeStyle = stroke; c.stroke(p) }
    }
    function oval(x, y, rx, ry, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      draw(p, ...style)
    }
    function rect(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      draw(p, ...style)
    }
    function place(x, y, turn, paint) {
      c.save()
      c.translate(x, y)
      c.rotate(turn)
      paint()
      c.restore()
    }
    function shade(y, h, a, b) {
      const g = c.createLinearGradient(0, y, 0, y + h)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    const path = (s, ...style) => draw(new Path2D(s), ...style)
    const line = (s, w, color) => path(s, null, w, color)
    return {path, line, rect, oval, shade, place}
  }

  window.labelgaps = (c, t) => {
    c.save()
    const ink = '#4e2a22', cream = '#fffdf0'
    const {path, line, rect, oval, shade, place} = tools(c, ink)
    const wave = Math.sin(t * 3)
    oval(-20, 253, 262, 26, '#93461532', 0)
    place(-58, -9, -.145, () => {
      rect(-180, -232, 382, 489, 23, '#e0a15d', 9)
      rect(-186, -248, 380, 490, 23, shade(-246, 477, cream, '#ffe3a8'), 9)
      // The four positions already peeled off match the example sheet.
      for (let i = 0; i < 12; i++) {
        place(-111 + i % 3 * 115, -169 + Math.floor(i / 3) * 112, 0, () => {
          const used = [1, 3, 5, 9].includes(i)
          if (used) {
            c.setLineDash([11, 10])
            rect(-48, -45, 96, 90, 13, '#f2cd94', 4, '#976940')
            c.setLineDash([])
            line('M-14 -14L14 14M-14 14L14 -14', 8, '#bd6644')
          } else {
            const color = ['#f39855', '#83d9c6', '#ffc641'][i % 3]
            rect(-48, -45, 96, 90, 13, cream, 5)
            path('M-45 -20V-31Q-45 -42 -32 -42H32Q45 -42 45 -31V-20Z', color, 0)
            if (i < 9) {
              oval(-23, 10, 11, 11, color, 0)
              line('M-2 4H31M-2 18H18', 5)
            }
          }
        })
      }
    })
    // Large self-adhesive name tag lifted from the lower corner.
    place(116 + 7 * wave, 121 - 13 * wave, .19 + .04 * wave, () => {
      const tag = 'M-150 -97H126Q151 -97 151 -71V22L79 96H-150Q-176 96 -176 70V-71Q-176 -97 -150 -97Z'
      place(2, 11, 0, () => path(tag, '#58251e40', 0))
      path(tag, shade(-97, 193, cream, '#ffe5b7'), 9)
      path('M-171 -45V-70Q-171 -92 -149 -92H125Q146 -92 146 -70V-45Z', '#ff7844', 0)
      line('M-139 -67H-105', 8, cream)
      oval(-96, 22, 39, 39, '#ffcb46', 6)
      for (const x of [-108, -84]) oval(x, 13, 4, 7, ink, 0)
      line('M-111 31Q-96 48 -81 31', 6)
      line('M-30 5H94M-30 38H40', 12)
      path('M151 22L80 96V50Q80 22 106 22Z', '#ffaf43')
    })
    place(212, -117 + 12 * Math.cos(t * 3), .43, () => {
      rect(-30, -142, 60, 68, 19, '#fe8872')
      rect(-30, -82, 60, 174, 4, '#ffb51c')
      line('M-12 -67V73', 11, '#ffea91')
      rect(-33, -108, 66, 40, 5, '#9ce2da')
      path('M-30 91L0 152L30 91L15 82L0 91L-15 82Z', '#ffddb4')
      path('M-11 128H11L0 152Z', ink, 3)
    })
    c.restore()
  }

  window.miccue = (c, t) => {
    c.save()
    const ink = '#301d3e', gold = '#ffcb69', light = '#fffce8'
    const {path, line, rect, oval, shade, place} = tools(c, ink)
    const wave = Math.sin(2.7 * t)
    oval(0, 253, 277, 24, '#81244236', 0)
    // Theater arch, moving follow spot and side drapes.
    const arch = 'M-262 163V-122C-262 -338 262 -338 262 -122V163Z'
    path(arch, shade(-252, 415, '#292047', '#66458c'), 11)
    c.save()
    c.clip(new Path2D(arch))
    place(-28, -233, .1 * wave, () => {
      path('M-20 0H20L210 384H-158Z', shade(0, 384, '#ffedb0ba', '#f9cfe92a'), 0)
    })
    oval(15 + wave * 31, 112, 176, 27, '#fff6c568', 0)
    for (const s of [1, -1]) {
      c.save()
      c.scale(s, 1)
      path('M-269 -254H-101Q-123 -74 -213 -4Q-172 61 -160 159H-269Z', shade(-219, 378, '#fd688d', '#b32158'), 8)
      line('M-234 -138Q-228 -77 -219 -58M-175 -169Q-181 -90 -212 -43M-228 33L-212 112', 10, '#ac204c')
      line('M-193 -167Q-193 -112 -209 -79M-242 48L-237 94', 8, '#ff9ba7')
      rect(-269, -25, 74, 31, 11, gold)
      c.restore()
    }
    c.restore()
    path(arch, null, 9)
    for (let i = -5; i <= 5; i++) {
      const x = i * 42
      oval(x, -248 + .00135 * x * x, 9, 9, i % 2 ? light : gold, 0)
    }
    // A large retro vocal microphone, with a fixed stand and pivot.
    rect(-13, 33, 26, 122, 9, '#91b7d7')
    place(0, -56, .09 + .08 * wave, () => {
      line('M-114 -7V12C-114 139 114 139 114 12V-7', 34)
      line('M-114 -7V12C-114 139 114 139 114 12V-7', 18, gold)
      for (const x of [-114, 114]) oval(x, -11, 20, 20, gold)
      rect(-81, -154, 162, 230, 77, shade(-154, 224, '#fffce7', '#87badd'), 9)
      for (let j = 0; j < 5; j++) {
        const w = j === 0 || j === 4 ? 49 : 62
        line(`M-${w} ${-103 + 31*j}H-20M20 ${-103 + 31*j}H${w}`, 14)
      }
      line('M-29 -132Q-4 -144 22 -135', 9, light)
      oval(0, 42, 13, 13, '#ff5068', 5)
    })
    rect(-260, 130, 520, 118, 32, ink, 8)
    rect(-260, 121, 520, 111, 30, '#634b78', 9)
    // Initially four open channels. 1 and 4 close on cue, 3 and 5 stay open.
    for (let n = 1; n <= 5; n++) {
      const on = n === 3 || n === 5 || (n !== 2 && t < 1.8)
      const x = (n - 3) * 97
      rect(x-40, 136, 80, 77, 18, on ? '#7bf0cd' : '#392748', 6)
      c.font = '900 47px Arial,sans-serif'
      c.fillStyle = on ? ink : '#e6cfe8'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(String(n), x, 177)
      rect(x-15, 143, 30, 7, 3, on ? light : '#ba94ae', 0)
    }
    c.restore()
  }
})()
