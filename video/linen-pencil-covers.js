// Original canvas scenes. series.js supplies the camera, titles and transitions.
;(() => {
  function brushes(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function layer(x, y, angle, paint) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      paint()
      c.restore()
    }
    function draw(shape, fill, stroke, width = 5) {
      if (fill) { c.fillStyle = fill; c.fill(shape) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(shape) }
      return shape
    }
    const path = (d, ...style) => draw(new Path2D(d), ...style)
    function oval(x, y, a, b, ...style) {
      const p = new Path2D()
      p.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
      return draw(p, ...style)
    }
    function box(x, y, w, h, r, ...style) {
      const p = new Path2D()
      p.roundRect(x, y, w, h, r)
      return draw(p, ...style)
    }
    function ramp(x, y, u, v, ...colors) {
      const g = c.createLinearGradient(x, y, u, v)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function glint(x, y, size, t, fill = '#ffcb5a') {
      layer(x, y, .1 * Math.sin(2 * t), () => {
        const factor = size * (1 + .22 * Math.cos(4 * t + x)) / 20
        c.scale(factor, factor)
        path('M0 -24 Q3 -3 18 0 Q3 3 0 24 Q-3 3 -18 0 Q-3 -3 0 -24Z', fill, ink, 2)
      })
    }
    return {layer, path, oval, box, ramp, glint}
  }

  window.linenweek = (c, t) => {
    c.save()
    const ink = '#522921'
    const {layer, path, oval, box, ramp, glint} = brushes(c, ink)
    oval(4, 275, 300, 34, '#9e4a2821')
    oval(-13, 274, 246, 22, '#9e4a2829')
    for (const sign of [-1, 1]) {
      layer(-20 + 158 * sign, 190, -.145 * sign, () => {
        box(-23, -69, 46, 156, 10, ramp(-23,0,23,0,'#8c4130','#df9461','#803a2d'), ink, 6)
        path('M-10 48V72', null, '#ffbf86', 6)
      })
    }

    // Keep the gingham continuous across the tabletop and the hanging folds.
    const hem = 'M-285 -47 Q-281 51 -310 170 Q-279 213 -228 188 Q-185 237 -131 204 Q-67 257 -9 218 Q54 259 105 211 Q166 245 214 194 Q267 216 287 160 Q250 67 253 -47Z'
    layer(0, 0, 0, () => {
      c.clip(path(hem, '#fff0d7'))
      for (let y = -46; y < 240; y += 88) {
        path(`M-320 ${y-80} Q-18 ${y+86} 300 ${y-80} v44 Q-18 ${y+130} -320 ${y-36}Z`, '#d6342ed1')
      }
      for (let x = -276; x < 260; x += 79) {
        const lean = (x+20) * .20
        path(`M${x} -50 l${lean} 300 h46 l${-lean-7} -300Z`, '#d3332cb3')
      }
      for (const x of [-228, -131, -9, 105, 214]) {
        const neck = (x+20)*.79 - 20
        path(`M${neck} -31 Q${x+16} 159 ${x-36} 248 L${x+55} 248Z`,
          ramp(x-27,180,x+37,180,'#77222200','#6d181c84','#fff4ce73'))
      }
      path(hem, ramp(0,-38,0,217,'#7c141779','#ffb59100','#69211520'))
      c.translate(0, -13)
      c.setLineDash([8,7])
      path(hem, null, '#fff5d8', 3)
    })
    path(hem, null, ink, 7)
    layer(-16, -53, 0, () => {
      const surface = oval(0, 0, 269, 102, '#fff8e7')
      c.clip(surface)
      for (let x=-260; x<260; x+=79) box(x,-109,39,218,0,'#ed5756ac')
      for (let y=-102; y<103; y+=35) box(-280,y,560,18,0,'#e53633b8')
      oval(0,0,267,99,null,'#fff2d4be',10)
    })
    oval(-16,-53,269,102,null,ink,6)

    // A small pitcher, springy stems and daisies.
    oval(-155,-81,73,17,'#6f231f54')
    layer(-158, -168, .065 * Math.sin(t * 2.8), () => {
      for (const [x,y] of [[-65,-44],[5,-104],[60,-62]]) {
        path(`M0 25 Q${x/2} -24 ${x} ${y}`, null, '#37694b', 7)
        layer(x,y,.1 * Math.sin(3*t+x),()=>{
          for(let i=0;i<6;i++) layer(0,0,Math.PI*i/3,()=>oval(0,-19,13,20,'#fff8e5',ink,3))
          oval(0,0,15,15,'#ffb52d',ink,4)
        })
      }
      path('M-17 10 Q-96 5 -92 -37 Q-41 -47 -17 10 M13 6 Q25 -39 91 -29 Q77 12 13 6','#7aab5b','#285437',4)
    })
    path('M-194 -143 C-255 -173 -260 -96 -191 -104', null,ink,21)
    path('M-194 -143 C-255 -173 -260 -96 -191 -104', null,'#75c8ae',11)
    path('M-189 -174 L-123 -174 Q-141 -141 -119 -130 C-62 -68 -224 -46 -207 -114 Q-201 -139 -185 -145Z',
      ramp(-210,0,-105,0,'#298886','#8ae3bd','#308c88','#16565d'),ink,6)
    box(-193,-183,76,19,8,'#82dec2',ink,5)
    path('M-183 -128 Q-195 -111 -184 -102',null,'#fff7db',8)

    // Two folded linens with hem stitching.
    layer(86,-77,-.065,()=>{
      for(let j=0;j<2;j++) layer(-9*j,-34*j,0,()=>{
        box(-98,-15,197,54,21,ramp(0,-14,0,38,'#fff9de','#fff2cd','#dc9971'),ink,5)
        path('M79 21H-57 Q-72 21 -72 12 Q-72 4 -58 4 H76',null,'#ac6d52',4)
        box(-9,-13,14,49,2,'#b83229')
        box(13,-13,5,49,1,'#e65440')
      })
    })
    // Gold coins settle into the pile. The won mark uses strokes, not a font.
    layer(205, 131, 0, () => {
      oval(0,49,115,33,'#54221853')
      for(let i=0;i<3;i++){
        const y=30-i*26
        box(-79,y-16,158,36,16,ramp(-79,0,79,0,'#d57423','#ffd35a','#fff1aa','#dc8620'),ink,5)
        for(let x=-60;x<70;x+=15) path(`M${x} ${y}v13`,null,'#9a491a',3)
        oval(0,y-13,79,17,'#ffc94b',ink,5)
      }
      const drop = Math.max(0,Math.sin(3*t-1.6))
      layer(3,-106-drop*46,.16*Math.cos(t*3),()=>{
        oval(6,4,76,76,'#ca7421',ink,6)
        oval(0,0,75,75,ramp(-45,-56,54,63,'#fff299','#ffce40','#f19b24'),ink,6)
        oval(0,0,60,60,null,'#bb601d',4)
        path('M-40 -27 L-22 32 L0 -25 L22 32 L40 -27 M-48 -10H48 M-47 7H47',null,'#8a431e',8)
        path('M-53 -40 Q-39 -61 -14 -65',null,'#fffad8',8)
      })
    })
    glint(279,-160,19,t)
    glint(-290,-189,18,t)
    glint(-61,-220,12,t,'#fff7c0')
    c.restore()
  }

  window.pencilpairs = (c,t) => {
    c.save()
    const ink='#103c39'
    const {layer, path, oval, box, ramp, glint} = brushes(c, ink)
    oval(0,255,319,45,'#13514120')
    function bag(x,y,tilt,light,mid,dark,items,patch) {
      layer(x,y,tilt,()=>{
        oval(0,161,135,25,'#0d493735')
        box(-61,-199,122,82,38,null,ink,27)
        box(-61,-199,122,82,38,null,'#ffc34d',15)
        box(-147,-128,294,289,60,ramp(-143,0,145,0,mid,dark,mid),ink,7)
        box(-127,-157,254,184,84,dark,ink,7)
        items()
        box(-126,-110,252,273,[64,64,39,39],ramp(-30,-106,35,162,light,mid,dark),ink,7)
        path('M-106 -51 Q-102 -94 -59 -93 H50',null,'#fffce58a',7)
        path('M-123 -24 Q-21 -39 124 -24',null,ink,13)
        layer(0,0,0,()=>{c.setLineDash([4,8]);path('M-120 -24 Q-21 -39 120 -24',null,'#ffe096',5)})
        layer(74,-25,.14*Math.sin(t*4+x),()=>{
          box(-12,-6,24,47,9,'#ffbe4f',ink,5)
          oval(0,28,4,5,ink)
        })
        box(-101,36,202,108,24,dark,ink,5)
        box(-100,27,200,104,23,ramp(0,27,0,131,'#ffda73','#ffb436','#f28e28'),ink,5)
        layer(0,0,0,()=>{
          c.setLineDash([7,7])
          box(-89,38,178,82,16,null,'#b35628',3)
        })
        layer(0,80,0,patch)
      })
    }

    bag(-150,65,-.10,'#8de4d4','#19aaa2','#116474',()=>{
      // A fan of pencils lifts out of the open pack.
      const colors=['#ff6c55','#ffbf32','#73b55d','#55b7f9','#b582eb']
      colors.forEach((color,i)=>{
        const j=i-2
        layer(j*29,-110,j*.126,()=>{
          const y=-195+Math.abs(j)*25+10*Math.sin(t*3+i)
          path(`M-19 9 V${y} L0 ${y-47} L19 ${y} V9Z`,color,ink,5)
          path(`M-18 ${y} L0 ${y-43} L18 ${y} Q9 ${y-10} 0 ${y} Q-10 ${y-10} -18 ${y}`,'#ffe3ad')
          path(`M-8 ${y-28} L0 ${y-44} L8 ${y-28}Z`,ink)
          box(-11,y+8,7,-y,2,'#fffcee88')
          box(6,y+4,9,-y,2,'#1228302e')
        })
      })
    },()=>{
      path('M0 -37 L12 -13 L39 -11 L19 8 L24 35 L0 23 L-24 35 L-19 8 L-39 -11 L-12 -13Z','#fff9db',ink,4)
    })
    bag(146,95,.098,'#9feab2','#38b98b','#11766a',()=>{
      // Steel scissor blades point down into the bag.
      layer(0,-161,-.12,()=>{
        for(const sign of [-1,1]) layer(0,0,sign*(.43+.07*Math.cos(3.5*t)),()=>{
          path('M-14 -59 L14 -59 L14 78 Q4 133 -14 135Z',ramp(-12,0,14,0,'#91afb4','#fffef2'),ink,5)
          box(-19,-77,38,56,12,'#ff7754',ink,5)
          oval(0,-123,45,60,null,ink,33)
          oval(0,-123,45,60,null,'#fc6a4a',22)
          path('M-44 -120 Q-43 -170 -12 -181',null,'#ffbc83',7)
        })
        oval(0,0,15,15,'#f6d674',ink,5)
        path('M-5 4L5 -4',null,ink,4)
      })
    },()=>{
      path('M0 32 C-69 -5 -18 -54 0 -23 C20 -54 69 -5 0 32Z','#ff755c',ink,4)
    })
    glint(27,-252,18,t)
    glint(-29,-320,12,t,'#fff7cc')
    glint(304,-129,22,t)
    glint(-299,-122,14,t,'#fff7cc')
    c.restore()
  }
})()
