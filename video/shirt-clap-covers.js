// Two cut-paper illustrations. The waveforms are schematic and do not use audio samples.
;(() => {
  const ink = '#172844', cream = '#fff8e9'
  const ease = u => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)))
  function kit(c) {
    c.lineJoin = c.lineCap = 'round'
    function layer(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p, fill, line, width = 5) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (line) { c.strokeStyle = line; c.lineWidth = width; c.stroke(p) }
    }
    const path = (s, ...style) => paint(new Path2D(s), ...style)
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
      return p
    }
    function dot(x, y, r, ...style) {
      const p = new Path2D()
      p.arc(x, y, r, 0, Math.PI * 2)
      paint(p, ...style)
    }
    function glint(x, y, scale) {
      layer(x, y, 0, () => {
        c.scale(scale, scale)
        path('M0 -30 Q3 -4 24 0 Q3 4 0 30 Q-3 4 -24 0 Q-3 -4 0 -30Z', '#ffcb5c', ink, 4)
      })
    }
    return { layer, path, box, dot, glint }
  }

  window.shirtbatch = (c, t) => {
    c.save()
    const { layer, path, box, dot, glint } = kit(c)
    function jersey(long, size) {
      const tint = long ? '#ff785a' : '#3073de'
      const shadow = long ? '#ca4635' : '#164697'
      const light = long ? '#ffae7b' : '#689fff'
      const outline = long
        ? 'M-60 -170 Q0 -148 60 -170 L146 -134 Q160 -129 168 -99 L225 117 L160 135 L102 -20 L108 165 Q0 184 -108 165 L-102 -20 L-160 135 L-225 117 L-168 -99 Q-160 -129 -146 -134Z'
        : 'M-60 -170 Q0 -148 60 -170 L142 -129 L224 -33 L151 29 L100 -28 L108 164 Q0 184 -108 164 L-100 -28 L-151 29 L-224 -33 L-142 -129Z'
      const wire = 'M-12 -225 C-13 -253 27 -250 20 -228 Q18 -220 4 -215 L3 -190 L-122 -140 H122 L3 -190'
      path(wire, null, ink, 12)
      path(wire, null, '#f7cb7b', 5)
      layer(8, 15, 0, () => path(outline, '#17284436'))
      path(outline, tint, ink, 7)
      layer(0, 0, 0, () => {
        c.clip(new Path2D(outline))
        for (const side of [-1, 1]) layer(0, 0, 0, () => {
          c.scale(side, 1)
          path('M135 -132 Q102 -107 100 -25 L110 171 H89 L80 72 L92 -28 Q92 -103 135 -132', shadow)
          path('M100 -25 Q123 -65 127 -87 L116 -32 L197 147 L158 146Z', shadow)
          path('M125 -120 Q108 -98 104 -57', null, ink, 3)
          path('M58 -161 L120 -132 M146 -113 L163 -78', null, light, 9)
          if (long) {
            path('M148 75 L224 54 M155 95 L230 74', null, cream, 11)
            path('M150 110 L233 88 L248 137 L156 161Z', shadow, ink, 4)
          } else {
            path('M125 1 L202 -65 M133 12 L211 -53', null, cream, 9)
          }
        })
        if (long) {
          path('M-110 42 H110 M-110 80 H110', null, cream, 24)
          path('M15 -66 H76 V-21 L45 -7 L15 -21Z', light, shadow, 5)
          path('M17 -54 H74', null, shadow, 3)
        } else {
          // A varsity patch against the blue jersey.
          path('M-66 -64 H66 V1 Q66 50 0 76 Q-66 50 -66 1Z', cream, ink, 6)
          path('M-30 58 L-61 93 L-68 75 L-93 76 L-59 30 M30 58 L61 93 L68 75 L93 76 L59 30', '#ffbd43', ink, 4)
          path('M0 -44 L15 -14 L49 -9 L24 14 L31 47 L0 32 L-31 47 L-24 14 L-49 -9 L-15 -14Z', '#ffbd43', ink)
        }
        path('M-67 -179 C-58 -94 58 -94 67 -179Z', cream, ink)
        path('M-53 -182 C-52 -113 52 -113 53 -182Z', shadow, ink, 4)
        box(-16, -152, 32, 12, 3, cream)
        path('M-112 144 Q0 163 112 144', null, shadow, 4)
        c.setLineDash([6, 8])
        path('M-112 153 Q0 172 112 153', null, cream, 3)
      })
      const sx = long ? 120 : -113
      dot(sx + 4, 128, 48, '#17284450')
      dot(sx, 121, 48, '#ffcd55', ink, 5)
      dot(sx, 121, 39, null, cream, 3)
      c.fillStyle = ink
      c.font = '900 56px Arial,sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(size, sx, 124)
    }
    const spread = ease((t - .18) / 1.03)
    layer(18 + 70 * spread, -57 + Math.cos(t * 3) * 6, .15 + .047 * Math.sin(t * 3), () => jersey(true, 'L'))
    layer(-24 - 84 * spread, 116 + 7 * Math.sin(t * 3), -.14 - .043 * Math.cos(t * 3), () => jersey(false, 'M'))
    glint(-247, -120, .93 + .23 * Math.sin(t * 4))
    glint(188, 223, .91 + .24 * Math.cos(t * 5))
    c.restore()
  }

  window.claptrack = (c, t) => {
    c.save()
    const { layer, path, box, dot, glint } = kit(c)
    const amber = '#ffb557', mint = '#6befcf'
    const shut = ease((t - .2) / .42)
    const aligned = ease((t - .62) / 1.15)
    const lift = .27 * (1 - shut) + .19 * ease((t - .79) / .65)
    const marker = 65
    function bar(dir) {
      layer(0, 0, 0, () => {
        c.clip(box(-290, -31, 580, 62, 8, '#253850', '#101d30', 8))
        for (let x = -260; x < 340; x += 121) {
          layer(x, 0, 0, () => {
            c.transform(1, 0, dir * .77, 1, 0, 0)
            box(-31, -36, 60, 72, 0, cream)
          })
        }
        path('M-291 23 H292', null, '#101d3045', 13)
        path('M-291 -28 H292', null, '#ffffff72', 6)
      })
    }
    layer(-4, 12, -.064, () => {
      box(-270, -84, 564, 382, 28, '#00394438')
      box(-280, -108, 560, 387, 22, '#38536c', ink, 8)
      box(-267, -100, 534, 361, 14, '#101e32', ink, 5)
      for (let i = -8; i <= 8; i++) box(i * 29, -41, 4, i % 2 ? 11 : 20, 1, '#c5daef')
      // The second transient reaches the common edit point after the clap.
      for (const lane of [0, 1]) {
        const y = 49 + lane * 129
        const offset = lane * (1 - aligned) * 114
        const color = lane ? '#8bbfff' : mint
        box(-248, y - 53, 496, 106, 12, lane ? '#253c61' : '#0b484c', color, 3)
        for (let i = 0; i <= 46; i++) {
          const x = -230 + i * 10
          const phase = x - marker - offset
          const env = Math.exp(-Math.abs(phase) / 20)
          const variation = .5 + .5 * Math.cos(phase * .223 + lane)
          const h = 3 + 41 * env + 18 * variation * (.64 + .36 * Math.sin(phase * .061)) * (1 - env)
          box(x - 3, y - h, 6, 2 * h, 3, color)
        }
      }
      path('M65 -12 V238', null, '#131d28', 11)
      path('M65 -12 V238', null, amber, 5)
      path('M46 -41 H84 V-23 L65 -3 L46 -23Z', amber, ink, 4)
      layer(0, -89, 0, () => bar(1))
      layer(-260, -151, -lift, () => layer(260, 0, 0, () => bar(-1)))
      path('M-259 -184 H-235 L-178 -85 Q-172 -58 -204 -58 H-270 Q-290 -58 -290 -78 V-148 Q-290 -184 -259 -184Z', '#536e88', ink, 6)
      for (const [x,y] of [[-257,-151],[-256,-88],[-211,-87]]) {
        dot(x, y, 12, cream, ink, 4)
        path('M'+(x-4)+' '+(y+4)+' l8 -8', null, '#516077', 3)
      }
      const flash = .8 + .2 * Math.cos(5*t)
      layer(242, -168 - 483 * Math.sin(lift), .06, () => {
        c.scale(flash, flash)
        path('M-24 -44 L-35 -77 M12 -44 L33 -82 M44 -26 L78 -38', null, '#be5c20', 12)
      })
    })
    glint(-313, -212, .95 + .18 * Math.sin(t * 3))
    glint(313, 221, .76 + .19 * Math.cos(t * 4))
    c.restore()
  }
})()
