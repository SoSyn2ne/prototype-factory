// Table settings and parcel geometry for the two title sequences in series.js.
;(() => {
  function paint(c) {
    c.lineJoin = c.lineCap = 'round'
    function layer(x, y, a, fn) {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      fn()
      c.restore()
    }
    function draw(p, fill, line, width = 4) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (line) { c.lineWidth = width; c.strokeStyle = line; c.stroke(p) }
    }
    const path = (d, ...style) => draw(new Path2D(d), ...style)
    function oval(x, y, rx, ry, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI)
      draw(p, ...style)
    }
    function rect(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      draw(p, ...style)
    }
    function shade(x, y, dx, dy, ...colors) {
      const g = c.createLinearGradient(x, y, dx, dy)
      colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
      return g
    }
    function label(s, x, y, size, color) {
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.letterSpacing = '-1px'
      c.font = 'bold ' + size + 'px "Noto Sans KR", sans-serif'
      c.fillStyle = color
      c.fillText(s, x, y)
    }
    return {layer, path, oval, rect, shade, label}
  }
  const ease = u => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, u)))

  window.seatpair = (c, t) => {
    c.save()
    const {layer, path, oval, rect, shade, label} = paint(c)
    const ink = '#253e32', brass = '#ae7430', coral = '#bd4532'
    const settled = ease((t - .5) / 1.1)
    const arc = Math.PI / 6
    oval(5, 16, 262, 261, '#78251625')

    // Two highlighted chairs slide in together. The place cards follow their seats.
    function chair(i, card) {
      const focus = Math.abs(i) === 1
      const angle = arc * i + (focus ? i * (1 - settled) * .33 : 0)
      const radius = focus ? 266 + (1 - settled) * 49 : 260
      const x = Math.sin(angle) * radius, y = Math.cos(angle) * radius
      if (card) {
        if (!focus) return
        layer(x, y + 11, -.08 * i, () => {
          rect(-73, -37, 146, 78, 12, '#5c27184d')
          rect(-73, -42, 146, 77, 12, coral, ink, 5)
          rect(-65, -34, 130, 61, 7, null, '#ffcf9c', 2)
          label(i < 0 ? '민지' : '수아', 0, -4, 41, '#fffef2')
        })
        return
      }
      layer(x, y, -angle, () => {
        rect(-65, -48, 132, 123, 37, '#733d2030')
        rect(-65, -58, 130, 123, 36, focus ? '#ef8b6a' : '#337561', ink, 6)
        rect(-55, -49, 110, 100, 28, null, '#ffdf9d', 3)
        path('M-64 19 Q0 58 64 19 L63 48 Q0 92 -63 48Z', focus ? '#ffbb88' : '#194e41', ink, 5)
        path('M-52 39 Q0 66 52 39', null, '#f8c76c', 5)
      })
    }
    const seats = [-5, -3, -1, 1, 3, 5]
    seats.forEach(i => chair(i, false))
    oval(0, 6, 240, 240, '#cea162', ink, 6)
    oval(0, 0, 240, 240, shade(-135,-185,163,190,'#ffffff','#fff9ec','#fae2bd'), ink, 6)
    oval(0, 0, 227, 227, null, '#ebc98e', 3)
    for (const i of seats) layer(0, 0, -i * arc, () => {
      oval(0, 160, 61, 61, '#7c492333')
      oval(0, 154, 58, 58, shade(-46,114,46,192,'#d69d3f','#ffeb9c','#c58630'), brass, 3)
      oval(0, 154, 48, 48, '#fffef6', brass, 2)
      oval(0, 154, 37, 37, '#fff6e7', '#d7ab6d', 2)
      // Fanned linen, gold napkin ring, fork and knife.
      path('M-22 115 Q0 106 22 115 L12 156 L20 191 H-20 L-12 156Z', '#ffac87', '#a45538', 3)
      path('M-10 115 L-4 151 L-9 189 M10 115 L4 151 L9 189', null, '#d66044', 3)
      rect(-17, 146, 34, 14, 5, '#ffe599', brass, 3)
      path('M-70 121 V143 Q-62 157 -54 143 V121 M-62 121 V188 M66 188 V121 Q51 130 56 156 H66', null, brass, 5)
    })

    layer(0, 0, Math.sin(2 * t) * .045, () => {
      for (let k = 0; k < 12; k++) layer(0, 0, k * arc + .2, () => {
        path('M0 27 Q-40 56 3 92 Q33 57 0 27', k % 2 ? '#418062' : '#24583c', ink, 3)
        path('M0 36 L2 75', null, '#afd089', 3)
      })
      for (const [x,y,r,fill] of [[-35,-24,32,'#ffb592'],[30,-34,29,'#fff6dc'],[36,31,33,'#ffbf9c'],[-32,34,28,'#fff6dc'],[1,0,34,'#f76554']]) {
        layer(x, y, x, () => {
          for (let k=0; k<6; k++) layer(0,0,k*arc*2, () => oval(0, -r*.56, r*.45, r*.55, fill, '#a14c34', 2))
          oval(0,0,r*.38,r*.38,'#ffce56',brass,3)
        })
      }
    })
    chair(-1, true)
    chair(1, true)
    layer(0, 252 - 15 * Math.sin(t * 3), 0, () => {
      c.scale(settled, settled)
      path('M0 33 C-85 -9 -25 -56 0 -21 C25 -56 85 -9 0 33Z', coral, '#fff9d8', 6)
      path('M-26 -8 Q-24 -20 -15 -18', null, '#ffc7af', 5)
    })
    c.restore()
  }

  window.cartonfit = (c, t) => {
    c.save()
    const {layer, path, oval, rect, shade, label} = paint(c)
    const ink = '#112b4c', blue = '#1356b1'
    const cm = 30 - 10 * ease((t - .62) / 1.12)
    const h = cm * 9
    oval(-26, 206, 292, 66, '#3f5e881e')
    path('M-300 136 L22 274 L250 174 L-72 33Z', '#22456927')

    // The bottom edges stay fixed. Each face uses its own local coordinates.
    layer(10, 249, 0, () => {
      c.transform(1, .41, 0, 1, 0, 0)
      rect(-310, -h, 310, h, 0, shade(-310,-h,0,0,'#e59f51','#ffd78b','#e9a452'), ink, 6)
      rect(-185,-h,60,h,0,'#ffe8afb8')
      for (let n=0; n<7; n++) rect(-295+n*9,-h+7,4, h-14,2,'#7c461510')
      rect(-254,-h/2-65,196,130,9,'#fffdf3',ink,4)
      rect(-236,-h/2-48,65,15,3,blue)
      rect(-236,-h/2-25,110,7,3,ink)
      rect(-236,-h/2-11,81,7,3,ink)
      rect(-107,-h/2-48,32,32,4,'#ffb853',ink,3)
      let offset=-236
      for (const w of [4,9,2,4,7,3,3,8,5,3,3,7,2,3,9,5,2,5,8,3]) {
        rect(offset,-h/2+11,w,36,0,ink)
        offset+=w+4
      }
    })
    layer(10,249,0,()=>{
      c.transform(1,-.44,0,1,0,0)
      rect(0,-h,212,h,0,shade(0,-h,212,0,'#bd6728','#d98636','#b35624'),ink,6)
      for (let n=0;n<14;n++) rect(8+n*15,-h+6,2,h-12,0,'#6133171f')
      layer(106,-h/2,0,()=>{
        rect(-63,-61,126,122,12,'#ffcb70',ink,5)
        for(const x of [-26,26]) layer(x,0,0,()=>{
          path('M0 21 V-34 M-16 -14 L0 -34 L16 -14',null,ink,10)
        })
        path('M-43 36 H43',null,ink,9)
      })
    })
    layer(10,249-h,0,()=>{
      c.transform(1,.41,1,-.44,0,0)
      rect(-310,0,310,212,0,shade(-310,0,0,212,'#ffd587','#ffe8ae'),ink,6)
      rect(-185,0,60,212,0,'#fff3d0','#ad7735',2)
      path('M-155 0 V212',null,'#ba8549',3)
      for(const x of [-177,-166,-145]) rect(x,8,4,196,2,'#f5cd78ab')
    })
    // A dashed outline shows the space removed above the new lid.
    if (cm < 29.5) layer(0,0,0,()=>{
      c.setLineDash([12,12])
      path(`M-300 ${122-h} V-148 L-88 -241 L222 -114 V${156-h} M-300 -148 L10 -21 L222 -114 M10 -21 V${249-h}`,null,blue+'ab',4)
    })
    const top = 156 - h
    path(`M239 ${top} H323 M239 156 H323`,null,blue,5)
    path(`M286 ${top+9} V147 M271 ${top+28} L286 ${top+9} L301 ${top+28} M271 128 L286 147 L301 128`,null,blue,8)
    layer(276,156-h/2,0,()=>{
      rect(-79,-34,158,68,15,blue,ink,4)
      label(Math.round(cm) + ' cm',0,-2,40,'#fff')
    })
    c.restore()
  }
})()
