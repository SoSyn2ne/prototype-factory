// Workshop still lifes, drawn in the same centred coordinates as the other PF covers.
;(() => {
  const turn = Math.PI * 2
  function studioTools(c) {
    c.save()
    c.lineCap = c.lineJoin = 'round'
    function layer(x, y, angle, draw) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function shade(x, y, a, b, ...colors) {
      const g = c.createLinearGradient(x, y, a, b)
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
      return g
    }
    function paint(d, fill, stroke, width = 1) {
      const p = typeof d === 'string' ? new Path2D(d) : d
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
      return p
    }
    function oval(x, y, w, h, ...args) {
      const p = new Path2D()
      p.ellipse(x, y, w, h, 0, 0, turn)
      return paint(p, ...args)
    }
    function cast(draw, blur = 35) {
      c.save()
      c.shadowColor = '#5a1b16' + '52'
      c.shadowOffsetX = blur * .25
      c.shadowOffsetY = blur * .59
      c.shadowBlur = blur
      draw()
      c.restore()
    }
    return {layer, shade, paint, oval, cast}
  }

  function clay(c, t = 0) {
    const {layer, shade, paint, oval, cast} = studioTools(c)
    const rim = '#b94820', slip = '#fff3d5'
    layer(-88, -64 + 5*Math.sin(t*2), -.3 + .04*Math.sin(t), () => {
      c.scale(1, .97)
      cast(() => oval(0, 6, 286, 286, '#99411e'))
      oval(0, 0, 286, 286, shade(-175,-210,165,235,'#fff5dc','#f1d2ab','#bb7453'), rim, 4)
      oval(0, 0, 277, 277, shade(-120,-250,120,250,'#fffcf1','#f7e7c9','#e5bd8b'), '#fffbe6', 3)
      oval(0, 0, 264, 264, null, rim, 4)
      oval(0, 0, 222, 222, null, rim, 2)
      for (let i=0; i<48; i++) layer(0,0,i*turn/48, () => {
        paint('M-10 -233 Q-15 -248 9 -255 Q16 -243 -10 -233', i%2 ? rim : '#db7135')
      })
      oval(0, 0, 213, 213, shade(-120,-170,110,160,'#c38b64','#fff1d2','#fffdf5'))
      oval(0, 0, 187, 187, shade(0,-190,0,180,'#f4dbb5','#fff9e9'))
      // A hand-painted citrus sprig in the well of the platter.
      paint('M-61 141 Q-5 106 -16 -4 Q-31 -89 48 -136 M-18 -47 Q-69 -81 -104 -58 M-14 26 Q25 -29 96 6',null,'#344b36',9)
      for (const [x,y,a] of [[-16,-40,-.8],[-15,84,-2],[10,-100,1.72],[74,1,-.63]]) {
        layer(x,y,a,() => {
          paint('M0 0 Q-51 -63 0 -111 Q55 -50 0 0', '#42613e')
          paint('M0 0 Q-51 -63 0 -111 Q-8 -37 0 0', '#628454')
          paint('M0 0 Q-5 -32 0 -92', null, '#e4cf94', 3)
        })
      }
      for (const [x,y,r] of [[-95,-7,56],[61,62,68]]) {
        oval(x,y,r,r,shade(x-r,y-r,x+r,y+r,'#ffac37','#ec611c','#bc3619'))
        oval(x-10,y-r+7,12,6,'#495932')
        for (let i=0;i<13;i++) oval(x-r*.47+17*Math.cos(i*4),y-r*.27+18*Math.sin(i*3),2.6,3,'#ffdf8c')
      }
      paint('M-243 -132 Q-215 -192 -145 -234', null, '#ffffffa0', 7)
    })

    // Measuring stick and its brass ferrules.
    layer(-106, 246, .36 + .015*Math.sin(t*1.8), () => {
      const bar = new Path2D()
      bar.roundRect(-266,-34,532,68,6)
      cast(() => paint(bar,'#855128','#805027',2),16)
      layer(0,-6,0,() => {
        paint(bar,shade(0,-34,0,34,'#ffdda1','#efb46c','#d8954d'))
        for (let i=-23; i<=23; i++) {
          const len = i%5 === 0 ? 35 : i%2 === 0 ? 21 : 14
          paint('M'+i*10+' -34 v'+len,null,'#613217',2)
        }
        oval(-248,3,9,9,'#563317','#ffe6ae',3)
        paint('M249 -34h13q4 0 4 4v60q0 4 -4 4h-13Z',shade(249,0,266,0,'#8e5628','#ffea9e','#c3904f'))
      })
    })

    layer(159, 53 + 5*Math.sin(1.65*t+.5), .055 + .018*Math.cos(t*1.4), () => {
      const body = 'M-91 -241 C-65 -130 -69 -123 -142 -70 C-247 5 -231 157 -110 237 Q0 276 110 237 C231 157 247 5 142 -70 C69 -123 65 -130 91 -241Z'
      const glaze = shade(-214,-5,207,45,'#a44024','#ee7844','#df5629','#ba3716','#692610')
      cast(() => oval(0,244,111,29,'#843a22'),33)
      paint('M-111 220V247C-99 282 99 282 111 247V220Z',shade(-112,0,111,0,'#9f4c25','#ffbb7b','#9a421b'))
      cast(() => paint(body,glaze),23)
      c.clip(new Path2D(body))
      paint(body,shade(0,-227,0,263,'#53200d75','#ffbe7600','#ffcb7229','#5f12099c'))
      paint('M-124 -182 Q0 -149 124 -182 M-130 -165 Q0 -132 130 -165 M-200 -72 Q0 -15 200 -72 M-225 147 Q0 217 225 147 M-208 164 Q0 234 208 164',null,slip,6)
      for (let i=-6; i<=6; i++) {
        const a=i*.26, k=Math.cos(a)
        layer(207*Math.sin(a),26+65*k,-.25*Math.sin(a),() => {
          c.scale(k,1)
          paint('M0 70 Q-7 -9 0 -100',null,slip,5)
          for (let j=0;j<3;j++) layer(-2,51-j*42,0,() => {
            paint('M0 0 Q-23 -6 -24 -39 Q0 -30 0 0 M0 -11 Q22 -16 23 -47 Q0 -37 0 -11', slip)
          })
          oval(0,-111,8,14,slip)
        })
      }
      paint('M-176 93 C-220 -61 -46 -78 -56 -165',null,'#fff3ce45',19)
      paint('M-158 -26 Q-148 -42 -128 -53',null,'#fffbe5ab',9)
      paint('M-177 24 Q-177 33 -175 44',null,'#fffbe5ab',7)
    })
    layer(159, 53 + 5*Math.sin(1.65*t+.5), .055 + .018*Math.cos(t*1.4), () => {
      oval(0,-237,100,35,shade(-91,0,95,0,'#973316','#ff9354','#942c10'))
      oval(0,-244,100,30,shade(0,-275,0,-213,'#f9ab69','#ffd699','#fa8d4a'))
      oval(0,-244,81,21,shade(0,-265,0,-223,'#87391d','#45160e','#361511'))
      paint('M-78 -255 Q-50 -267 -10 -267',null,'#fff9d9',5)
    })
    c.restore()
  }

  function knit(c, t = 0) {
    const {layer, shade, paint, oval, cast} = studioTools(c)
    const wool = shade(-300,-270,240,250,'#cf194d','#ff5a85','#e5265f','#ae0e42')
    const sweater = 'M-99 -263 Q-145 -257 -202 -220 Q-230 -202 -255 -118 L-351 119 Q-315 151 -240 166 L-157 -2 L-172 232 Q-42 265 174 232 L158 -2 L240 166 Q306 154 351 119 L255 -118 Q230 -202 202 -220 Q145 -257 99 -263Z'
    function rib(x,y,w,h,angle) {
      layer(x,y,angle,() => {
        const cuff = new Path2D()
        cuff.roundRect(-w/2,-h/2,w,h,9)
        paint(cuff,shade(-w*.5,0,w*.5,h,'#bd174c','#f44777','#cf1958'),'#af1748',3)
        for (let i=8; i<w-3; i+=11) {
          const d='M'+(i-w/2)+' '+(5-h/2)+'v'+(h-10)
          paint(d,null,'#a30b4270',6)
          paint(d,null,'#ff99ab99',3)
        }
      })
    }
    layer(-8, -34+4*Math.sin(1.9*t), -.115+.023*Math.sin(t), () => {
      cast(() => paint(sweater,wool,'#b32352',3))
      layer(0,0,0,() => {
        c.clip(new Path2D(sweater))
        const stitches = new Path2D()
        for (let y=-275;y<260;y+=15) for (let x=-347;x<353;x+=14) {
          stitches.moveTo(x-5,y)
          stitches.quadraticCurveTo(x-5,y+6,x,y+11)
          stitches.quadraticCurveTo(x+5,y+6,x+5,y)
        }
        paint(stitches,null,'#930e3e56',5)
        c.translate(-1,-2)
        paint(stitches,null,'#ffacc955',3)
        for (const side of [-1,1]) layer(0,0,0,() => {
          c.scale(side,1)
          paint('M155 28 Q174 -134 102 -264 L183 -229 Q149 -152 203 -10Z',shade(142,0,202,0,'#87082e00','#830d428c','#830d4200'))
          paint('M109 -260 Q144 -140 252 -180',null,'#b30b423d',7)
          paint('M195 -220 Q217 -143 160 -20',null,'#ffabc680',6)
        })
        // Offset the crossings on adjacent columns like a braided cable pattern.
        for (let i=-2;i<=2;i++) layer(i*59,0,0,() => {
          for (let y=-284+Math.abs(i%2)*39;y<=245;y+=78) {
            layer(0,y,0,() => {
              for (const side of [1,-1]) layer(0,0,0,() => {
                c.scale(side,1)
                const strand='M-14 0 C-14 31 14 47 14 78'
                paint(strand,null,'#95113e83',25)
                paint(strand,null,'#e93166',20)
                paint(strand,null,'#ff6689',13)
                paint('M-17 0 C-17 31 11 47 11 78',null,'#ff9fb17d',5)
              })
            })
          }
        })
      })
      rib(0,242,350,67,0)
      for (const s of [-1,1]) rib(s*304,162,111,69,-s*.4)
      cast(() => oval(0,-253,114,69,'#c91d54'),13)
      for (let i=0;i<52;i++) {
        const a=turn*i/52
        layer(Math.cos(a)*92,-254+Math.sin(a)*48,a,() => {
          paint('M-22 0H22',null,'#a01546',11)
          paint('M-22 -1H22',null,'#fc5281',8)
          paint('M-20 -2H20',null,'#ff99af',3)
        })
      }
      oval(0,-255,73,30,shade(0,-281,0,-221,'#6d0930','#aa1841'))
    })

    layer(209, 220 + 3*Math.sin(t*2.2), .025*Math.cos(t*2), () => {
      const thread='M2 104 C-58 178 -189 115 -251 84 C-391 14 -398 146 -307 125 C-204 98 -332 14 -500 59'
      paint(thread,null,'#9a1f46',13)
      paint(thread,null,'#ed5570',9)
      for (const a of [-.45,.49]) layer(0,0,a,() => {
        paint('M-9 -295L-8 106L0 139L8 106L9 -295Z', shade(-9,0,9,0,'#974523','#ffdb93','#bf6731'),'#a76631',2)
        oval(0,-294,20,19,shade(-8,-310,12,-282,'#fffbdc','#df993d','#a75417'))
      })
      cast(() => oval(0,0,136,136,'#8c1738'))
      c.clip(oval(0,0,134,134,'#b93256'))
      for (const [angle,lo,hi,offset] of [[-.65,-174,156,0],[.88,-118,19,87],[-.78,-139,-32,115],[2.38,-162,-62,-110]]) {
        layer(0,0,angle,() => {
          for (let y=lo;y<=hi;y+=12) {
            const d='M-165 '+y+' Q0 '+(y+offset)+' 165 '+y
            paint(d,null,'#ae193e',15)
            paint(d,null,'#f85a79',11)
            paint(d,null,'#ffa1ac',5)
          }
        })
      }
      const depth=c.createRadialGradient(-54,-69,6,-20,-34,163)
      depth.addColorStop(0,'#fff0c644')
      depth.addColorStop(.57,'#ff878b00')
      depth.addColorStop(1,'#6d042a92')
      oval(0,0,136,136,depth)
    })
    c.restore()
  }

  Object.assign(window, {clay, knit})
})()
