// Paper cut-outs drawn around the origin so they can be reused on the closing card.
;(() => {
  function stationery(c) {
    c.lineCap = c.lineJoin = 'round'
    function layer(x, y, angle, draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p, fill, stroke, width = 1) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    function gradient(x,y,u,v,...colors) {
      const g = c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function box(x,y,w,h,r,...colors) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...colors)
    }
    function circle(x,y,r,...colors) {
      const p = new Path2D()
      p.arc(x,y,r,0,2*Math.PI)
      paint(p,...colors)
    }
    function shadow(color,blur,y,draw) {
      c.save()
      c.shadowColor=color; c.shadowBlur=blur; c.shadowOffsetY=y
      draw()
      c.restore()
    }
    const shape = (d,...colors) => paint(new Path2D(d),...colors)
    return {layer,gradient,box,circle,shadow,shape}
  }

  window.radar = (c,t) => {
    const {layer,gradient,box,circle,shadow,shape} = stationery(c)
    layer(-37,-6,-.105+.02*Math.sin(t),() => {
      // A folder with indexed sections under a printed report.
      shadow('#02091dbc',42,23,() => layer(-5,0,-.065,() => {
        box(-214,-256,434,549,22,gradient(-214,-220,200,280,'#5f8eac','#304777'))
        for (let i=0;i<3;i++) box(187,-192+i*74,63,64,11,['#ff7b66','#ffc26e','#7dd1c4'][i])
      }))
      box(-201,-272,405,548,16,'#a5bacf')
      box(-205,-283,405,548,16,gradient(-180,-266,71,245,'#fffff9','#e3e6e7','#f9edd6'))
      box(-175,-245,14,67,4,'#ed6145')
      c.font='bold 86px Georgia,serif'
      c.fillStyle='#173452'
      c.fillText('10-K',-145,-181)
      for (let i=0;i<5;i++) box(53+i*26,-176-[32,44,36,61,74][i],18,[32,44,36,61,74][i],3,'#54859c')
      shape('M-174 -149H171',null,'#173452',3)
      const paragraph = () => {
        const widths=[338,302,216,331,291,306,162,312,250,284,334,204]
        widths.forEach((w,i) => {
          const y=-116+i*26+(i>=3?17:0)+(i>=7?18:0)
          if (i===3 || i===6) box(-164,y-7,194,23,4,'#ffcb76')
          box(-173,y,w,8,4,i===3||i===6?'#a3452d':'#7895a7')
        })
      }
      paragraph()
      // Move the lens over the page and magnify its actual lines.
      const x=45+68*Math.sin(t*1.95), y=35+48*Math.cos(t*1.95)
      layer(x,y,0,() => {
        const metal=gradient(-111,-114,82,133,'#fff5bd','#d49247','#ffd17d','#a76022','#ffe6a4')
        shadow('#11243c77',26,18,()=>circle(0,0,147,'#193651'))
        layer(0,0,-.74+.06*Math.sin(t),() => {
          box(-19,129,38,58,6,metal)
          shadow('#06163388',15,13,()=>box(-28,167,56,181,25,gradient(-29,0,28,0,'#081e35','#40637f','#163653','#091d35')))
          box(-29,164,58,22,5,metal)
          box(-27,311,54,12,5,metal)
        })
        circle(0,0,145,metal,'#ffdb9b',2)
        circle(0,0,130,'#152a45','#784927',3)
        circle(0,0,121,'#f4f3e7')
        c.beginPath(); c.arc(0,0,121,0,2*Math.PI); c.clip()
        layer(0,0,0,() => { c.scale(1.5,1.5); c.translate(-x,-y); paragraph() })
        circle(0,0,121,gradient(-98,-78,94,92,'#ffffffb8','#b1f8fa30','#147a933e'))
        shape('M-97 -27Q-84 -83 -20 -99M17 -100L31 -96',null,'#ffffffd5',10)
      })
    })
  }

  window.nudge = (c,t) => {
    const {layer,gradient,box,circle,shadow,shape} = stationery(c)
    function heart(x,y,k,color) {
      layer(x,y,0,() => {
        c.scale(k,k)
        shape('M0 31C-18 15 -42 2 -33 -18Q-19 -40 0 -19Q19 -40 33 -18C42 2 18 15 0 31Z',color)
      })
    }
    function sprig(x,y,angle,scale) {
      layer(x,y,angle,() => {
        c.scale(scale,scale)
        shape('M0 0Q18 -84 0 -204',null,'#557f62',3)
        for (let i=0;i<7;i++) {
          layer(7,-38-i*24,i===6?-.1:(i%2?1:-1),() => {
            shape('M0 0Q-29 -25 0 -72Q33 -33 0 0Z',gradient(-20,0,20,-22,'#32725d','#82aa7e'))
            shape('M0 1V-55',null,'#f6e8b9a8',1.6)
          })
        }
      })
    }
    layer(-10,23,-.128+.02*Math.sin(t*1.4),() => {
      sprig(-158,112,-.78+.06*Math.sin(t*2),1.12)
      sprig(200,161,.62+.06*Math.sin(t*2.3),1)
      const fold='M-247 -54L-18 -232Q0 -245 18 -232L247 -54V205Q247 226 226 226H-226Q-247 226 -247 205Z'
      shadow('#35573e59',42,26,()=>shape(fold,'#285c53'))
      shape('M-247 -54L-17 -232Q0 -245 17 -232L247 -54L0 144Z',gradient(0,-228,0,74,'#90b794','#255548'))
      layer(0,-94-26*Math.sin(2*t-2.3),.053,() => {
        shadow('#23463c69',16,5,()=>box(-194,-151,388,365,13,'#fffdf2'))
        box(-180,-137,360,331,8,null,'#d4b577',2)
        sprig(-65,-40,-.77,.34)
        sprig(65,-40,.77,.34)
        heart(0,-69,1.04,'#d96068')
        c.font='italic 52px Georgia,serif'
        c.textAlign='center'; c.fillStyle='#346451'
        c.fillText('Invitation',0,11)
        for (const dy of [40,61,82]) box(-113,dy,226,4,2,'#dfc8a2')
      })
      shape('M-247 -54L24 113L-236 224Q-247 218 -247 205Z',gradient(-61,177,-229,4,'#266153','#79ac8e'))
      shape('M247 -54L-24 113L236 224Q247 218 247 205Z',gradient(-5,104,244,27,'#205348','#598f74'))
      shadow('#1c483e6e',9,-4,()=>shape('M-246 214L-17 65Q0 55 17 65L246 214Q241 227 223 227H-223Q-240 227 -246 214Z',gradient(0,59,0,222,'#78a989','#417a62')))
      shape('M-222 209L0 72L222 209',null,'#f8d58f',2)
      shadow('#5422336e',12,8,()=>circle(0,97,52,gradient(-22,53,25,133,'#f69481','#ae374e','#882540')))
      circle(0,97,41,null,'#ffb99b',2)
      heart(0,98,.73,'#ffe1ad')
    })
    // A chat reply appears above the invitation.
    layer(216,-192+12*Math.sin(t*2.8),.095,() => {
      shadow('#954c5242',23,14,()=>shape('M-36 -62H36A62 62 0 0 1 36 62H-14L-72 94L-61 57A62 62 0 0 1 -36 -62Z',gradient(0,-62,0,62,'#ef8584','#be445c')))
      for (let i=-1;i<=1;i++) circle(i*43,-7*Math.sin(t*5-i*1.5),10,'#fff9df')
    })
  }
})()
