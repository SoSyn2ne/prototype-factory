// The two worksheets use the word bank and example grid in their demos.
;(() => {
  const turn = Math.PI * 2
  const ease = (x) => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)))

  function tools(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function layer(x, y, angle, fn) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      fn()
      c.restore()
    }
    function paint(p, color, line, width = 5) {
      if (color) { c.fillStyle = color; c.fill(p) }
      if (line) { c.strokeStyle = line; c.lineWidth = width; c.stroke(p) }
    }
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      paint(p, ...style)
    }
    function dot(x, y, r, ...style) {
      const p = new Path2D()
      p.arc(x, y, r, 0, turn)
      paint(p, ...style)
    }
    function label(s, x, y, size, color) {
      c.font = '800 ' + size + 'px "Noto Sans KR", sans-serif'
      c.letterSpacing = '-1px'
      c.fillStyle = color
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(s, x, y)
    }
    const shape = (d, ...style) => paint(new Path2D(d), ...style)
    function twinkle(x, y, size, angle) {
      layer(x, y, angle, () => {
        c.scale(size / 25, size / 25)
        shape('M0 -31 Q4 -4 26 0 Q4 5 0 31 Q-4 5 -26 0 Q-4 -4 0 -31Z', '#ffe174', ink, 3)
      })
    }
    return { layer, shape, box, dot, label, twinkle, paint }
  }

  window.wordgrid = (c, t) => {
    c.save()
    const ink = '#153e31'
    const { layer, shape, box, dot, label, twinkle, paint } = tools(c, ink)
    const words = ['사과', '구름', '나비', '우산', '고래', '바다', '토끼', '연필', '기차', '모자', '별', '꽃']
    const fan = ease((t - .15) / .8)
    layer(-24, 12, 0, () => {
      layer(19, 5, .1 + .11 * fan, () => {
        box(-227,-238,478,512,25,'#16321f32')
        box(-239,-259,478,512,23,'#239d76',ink,6)
        box(-223,-242,446,478,12,null,'#91dbad',4)
      })
      layer(-5, 6, .035 + .048 * fan, () => {
        box(-240,-258,480,510,20,'#ffc351',ink,6)
        box(-222,-240,444,473,12,null,'#fff5ae',4)
      })
      layer(-21,-21,-.095 + .012 * Math.sin(t * 2), () => {
        box(-238,-242,480,504,21,'#174f3f30')
        box(-240,-252,480,504,21,'#fffdf3',ink,6)
        box(-212,-225,424,81,14,'#14654b',ink,4)
        label('낱말 빙고',0,-185,53,'#fffef3')
        for (const x of [-165,165]) {
          dot(x,-185,11,'#ffc350')
          dot(x-3,-188,3,'#fffdf0')
        }
        const colors = ['#ffd3bd','#d5eef8','#f8e893','#d5f0cf','#faf8e9','#e2dbfa','#ffedb2','#ffd4d0','#c9ecd8']
        for (let i=0; i<9; i++) {
          const x = (i%3-1) * 142
          const y = Math.floor(i/3) * 115 - 72
          // Flip from the bottom so a word leaves its old square before reappearing.
          const mix = ease((t - .12 - (8-i)*.078) / .46)
          layer(x,y,0,() => {
            c.scale(1, Math.max(.025,Math.abs(Math.cos(Math.PI*mix))))
            box(-66,-52,132,104,12,mix < .5 ? '#faf8e9' : colors[i],ink,4)
            label(words[(i + (mix < .5 ? 0 : 3)) % words.length],0,-2,45,ink)
          })
        }
        // Mark the diagonal as the new board settles.
        for (let i=0; i<3; i++) {
          const amount = ease((t-1.12-.21*i)/.31)
          if (!amount) continue
          const p = new Path2D()
          p.ellipse((i-1)*142, i*115-72, 58, 40, -.16, -.85, -.85 + amount*turn)
          paint(p, null, '#e34c39', 7)
        }
      })
    })

    const mark = ease((t-1.1)/.8)
    layer(171 - mark * 14,177 + 47 * mark + 9 * Math.sin(t*4),-1.2 + .035 * Math.cos(t*3),() => {
      // Pencil points left in its own coordinate system.
      shape('M0 0 L91 -31 H444 Q466 -31 466 -9 V9 Q466 31 444 31 H91Z','#fbb4a8',ink,6)
      shape('M0 0 L91 -31 V31Z','#ffe7bb',ink)
      shape('M0 0 L28 -10 V10Z',ink)
      box(91,-31,298,62,3,'#ffb723',ink)
      box(94,-27,293,14,2,'#ffe47d')
      box(94,14,293,13,2,'#d37925')
      box(378,-33,42,66,4,'#b7dcd5',ink)
      shape('M391 -30 V30 M404 -30 V30',null,ink,3)
    })
    twinkle(-302,-235,25+4*Math.cos(t*4),-.12)
    twinkle(295,167,20+4*Math.sin(t*3),.14)
    c.restore()
  }

  window.heartpixel = (c, t) => {
    c.save()
    const ink = '#482136'
    const { layer, shape, box, dot, label, twinkle } = tools(c, ink)
    const press = ease((t-.35)/.57)
    const lift = ease((t-.96)/.52)
    const filled = t >= .93
    const rows = [filled ? '01010' : '00010', '11111', '11111', '01110', '00100']
    const clue = (s) => s.split(/0+/).filter(Boolean).map(group=>group.length).join(' ')
    layer(-4,22,.044 + .012*Math.sin(t*2),() => {
      box(-260,-246,546,547,37,'#67183029')
      box(-273,-256,546,545,37,'#d44263',ink,7)
      box(-273,-272,546,539,37,'#fff8ea',ink,7)
      box(-249,-248,498,491,22,'#ffdbe0',ink,5)
      box(-166,-165,406,406,11,'#fffaf3',ink,4)
      // Clues update at the same instant as the button in row 1, column 2.
      for (let i=0;i<5;i++) {
        const pos = -123 + i*80
        label(clue(rows[i]),-207,pos-2,37,ink)
        label(clue(rows.map(row=>row[i]).join('')),pos,-206,38,ink)
        for(let j=0;j<5;j++) {
          const x = -123 + j*80
          const spot = i===0 && j===1
          if(rows[i][j]==='1') {
            layer(x,pos,0,() => {
              const scale = spot ? 1 + .13*Math.sin(lift*Math.PI) : 1
              c.scale(scale,scale)
              box(-37,-37,74,74,8,'#be2853',ink,4)
              box(-35,-35,70,60,6,spot?'#ff765a':'#f64c68')
              shape('M-25 -11 V-24 H9',null,'#ffad9d',6)
            })
          } else if (spot) {
            layer(x,pos,0,() => {
              c.setLineDash([8,9])
              box(-34,-34,68,68,7,'#fff0ee','#a72853',5)
            })
          } else {
            box(x-37,pos-37,74,74,6,null,'#dbb7bd',2)
            dot(x,pos,4,'#debaba')
          }
        }
      }
      shape('M-206 -232 V-184 M-230 -208 H-182',null,'#a72853',8)
      if (lift<1) {
        layer(-43-26*(1-press)-22*lift,-120,-1.35,() => {
          c.scale(.74,.74)
          c.globalAlpha*=1-lift
          shape('M0 0 L-35 -73 L-11 -67 V-112 H11 V-67 L35 -73Z','#ffda53',ink,5)
        })
      }
    })
    twinkle(287,-189,35+4*Math.cos(t*4),.19)
    twinkle(-301,167,23+5*Math.sin(t*4),.12)
    if(filled) twinkle(-68,-138,15+6*Math.cos(t*6),0)
    c.restore()
  }
})()
