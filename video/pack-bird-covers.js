// Original drawings in the centred coordinate system used by series.js.
;(() => {
  function brushes(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function paint(p, fill, stroke = ink, width = 7) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
      return p
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    const line = (d, ...style) => path(d, null, ...style)
    function box(x,y,w,h,r,...style) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function circle(x,y,r,...style) {
      const p = new Path2D()
      p.arc(x,y,r,0,2*Math.PI)
      return paint(p,...style)
    }
    function at(x,y,a,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function wash(x,y,u,v,...colors) {
      const g = c.createLinearGradient(x,y,u,v)
      colors.forEach((k,i) => g.addColorStop(i/(colors.length-1),k))
      return g
    }
    function glint(x,y,r,t) {
      at(x,y,.14*Math.sin(3*t),() => {
        const s = r*(1+.16*Math.sin(4*t+x))
        c.scale(s,s)
        path('M0 -28Q4 -3 23 0Q4 4 0 28Q-3 5 -23 0Q-4 -4 0 -28Z','#ffdb58',ink,4)
      })
    }
    return {path,line,box,circle,at,wash,glint}
  }

  window.packpairs = (c,t) => {
    c.save()
    const ink = '#442126'
    const {path,line,box,circle,at,wash,glint} = brushes(c,ink)
    const lift = .5+.5*Math.sin(t*3.5)
    // Rounded, hard-sided carry-on. The inner lining curves around the folded layers.
    at(0,252,0,() => {
      c.scale(1,.11)
      circle(0,0,290,'#9c382329',null)
    })
    at(-6,90,-.062,() => {
      for (const x of [-178,178]) box(x-22,119,44,51,15,'#6b4343')
      box(-257,-106,514,253,52,'#b24046',ink,9)
      box(-257,-137,514,249,49,wash(0,-125,0,100,'#fff3ce','#ffad8f','#e86667'),ink,8)
      box(-236,-116,472,204,35,'#713742',ink,6)
      // The denim, with one embroidered back pocket.
      at(-113,-24,-.08,() => {
        box(-102,-80,214,175,19,wash(-95,-75,85,104,'#8dcbec','#4975a1'))
        box(-102,-80,214,30,9,'#6da3c8',ink,5)
        box(-78,-83,22,39,4,'#93d4ed',ink,4)
        circle(53,-66,7,'#ffcc74',ink,4)
        path('M-67 -23H39V38L-14 63L-67 38Z','#578bb4',ink,5)
        line('M-55 -9L-14 12L28 -9M-55 6L-14 27L28 6','#ffe1a3',5)
      })
      at(110,-8,.065,() => {
        box(-96,-98,203,182,24,wash(-60,-80,33,80,'#ffdc82','#ff9660'))
        line('M-90 -43H102M-91 -27H102M-90 22H102M-90 38H102','#ffeed0',9)
        path('M-47 -97Q-5 -23 41 -97Z','#bc5741',ink,5)
        line('M-61 -95Q-4 -2 55 -95','#fff1b1',8)
      })
      for (const side of [-1,1]) {
        at(side*200,0,0,() => {
          c.scale(side,1)
          path('M19 91H-93Q-95 50 -39 50Q19 51 19 -6H41V57Q41 90 19 91Z','#fb8a82',ink,6)
          circle(11,62,9,'#ffd567',ink,4)
        })
      }
      box(-59,95,118,32,10,'#ffb375',ink,6)
      path('M-40 122V150Q-40 167 -23 167H23Q40 167 40 150V122H17V142H-17V122Z','#784038',ink,6)
      at(182,115,-.31+.05*Math.sin(3*t),() => {
        line('M0 -21V31',ink,6)
        path('M-27 25L-11 9H11L27 25V87H-27Z','#ffdd76',ink,6)
        circle(0,24,5,ink,null)
        line('M-11 49H11M-11 63H4','#935735',4)
      })
    })
    // The one shirt taken out of the case.
    at(-41,-129-25*lift,-.17+.06*lift,() => {
      const d = 'M-51 -104L-115 -86L-180 -7L-121 37L-92 7L-91 123Q1 139 91 123L92 7L121 37L180 -7L115 -86L51 -104Z'
      const shirt = path(d,wash(-80,-94,74,116,'#80edb4','#49c29e','#147b70'),null)
      c.save()
      c.clip(shirt)
      for (let y=-77;y<=115;y+=39) line('M-183 '+y+'q175 13 366 0','#fff7df',14)
      line('M-88 -67Q-80 -9 -93 45M88 -67Q80 -9 93 45','#196451',6)
      line('M-67 104V-23M69 104V59','#14725c4a',10)
      line('M-116 19L-162 -16M116 19L162 -16',ink,5)
      c.restore()
      line(d,ink,9)
      path('M-50 -105Q-2 -132 50 -105L3 -39Z','#17635b')
      box(-10,-48,20,175,4,'#51b195',ink,4)
      for (const y of [-12,28,68,108]) circle(0,y,5,'#fff8df',ink,3)
      path('M-53 -111L-2 -53L-52 -29L-76 -80ZM53 -111L2 -53L52 -29L76 -80Z','#abf5cc',ink,6)
      path('M29 -5H70V32L49 44L29 32Z','#30aa8d',ink,5)
      line('M35 8H63','#fff8e3',5)
    })
    at(183,-132-9*lift,.055,() => {
      circle(0,7,70,'#b94042',ink,8)
      circle(0,0,70,wash(-38,-60,33,49,'#ff926d','#e73d45'),ink,8)
      box(-43,-12,86,24,10,'#fff8df',ink,5)
      line('M-39 -37Q-24 -52 -5 -52','#ffd3ba',7)
    })
    glint(-238,-209,.91,t)
    glint(287,-51,.89,t)
    glint(-299,90,.7,t)
    c.restore()
  }

  window.birdsight = (c,t) => {
    c.save()
    const ink = '#102a42'
    const {path,line,circle,at,wash,glint} = brushes(c,ink)
    const beat = Math.sin(5.8*t)
    const blue = wash(-110,-130,53,58,'#305e8f','#113757','#1b3250')
    // A round field of view, with drifts of cloud and a low sun.
    const sky = circle(-2,1,242,wash(0,-244,0,240,'#62c4da','#b9f3e9','#fff9d9'),ink,8)
    c.save()
    c.clip(sky)
    circle(139,-123,88,'#fff1a7',null)
    circle(139,-123,71,'#ffce5f',null)
    for (const [x,y,s] of [[-129,-100,.84],[154,136,1.12],[-81,193,.85]]) {
      at(x+18*Math.sin(t+x),y,0,() => {
        c.scale(s,s)
        path('M-154 14Q-152 -21 -97 -18C-88 -93 -6 -97 18 -45C49 -67 91 -45 91 -17Q142 -23 148 14Z','#fffef3dd',null)
        line('M-117 28H45M67 28H95','#fffdf5',7)
      })
    }
    c.restore()
    circle(-2,1,242,null,ink,8)
    // The long fork and pointed wings remain distinct even at the lowest wing beat.
    at(-5,1+8*Math.sin(3*t),-.13+.035*Math.cos(t*3),() => {
      at(34,-10,.08*beat,() => {
        c.scale(1,.94+.075*beat)
        path('M-79 -4Q-34 -155 156 -239Q100 -183 69 -100Q56 -50 54 -11Z',blue,ink,8)
        line('M-26 -42Q9 -121 92 -186M1 -44Q39 -132 102 -192','#517dad',6)
      })
      at(-82,13,.08*Math.cos(4*t),() => {
        path('M31 -32Q-77 -50 -220 -134Q-172 -59 -67 0Q-154 26 -229 82Q-83 49 17 44L72 32Z',blue,ink,8)
        line('M-49 21L-104 32M-44 -14L-95 -41','#76b5cc',7)
      })
      // Cream breast, rust throat and black cap of a barn swallow.
      path('M-143 16Q-92 -55 79 -53C137 -118 222 -91 220 -27Q198 19 136 38Q44 99 -143 16Z','#fff6d8',ink,8)
      path('M-143 16Q-92 -55 79 -53C137 -118 222 -91 220 -27Q172 -13 135 32Q37 -19 -143 16Z',blue,ink,7)
      path('M207 -52Q182 -67 153 -55L160 -17Q135 4 98 -4Q116 22 136 38Q208 15 220 -27Z','#f27147',ink,6)
      path('M213 -47L278 -25L212 -16Z','#ffcc5b',ink,7)
      circle(171,-47,15,'#fcffff',ink,5)
      circle(175,-47,9,ink,null)
      circle(178,-51,3,'white',null)
      line('M112 -58Q130 -73 151 -71','#71b2cc',7)
      at(31,8,.105*beat,() => {
        c.scale(1,.97+.09*beat)
        path('M35 -15Q-29 69 -61 90Q-136 146 -183 226Q-169 145 -114 68Q-90 29 -102 6Q-42 -30 35 -15Z',blue,ink,9)
        path('M-76 5Q-47 -10 9 -6Q-21 8 -61 37Z','#528ca9',null)
        line('M-49 39Q-84 68 -133 138M-70 35Q-107 81 -144 147','#396489',6)
        line('M-69 5Q-51 0 -32 -1','#9adaea',6)
      })
    })
    glint(-242,-174,1.02,t)
    glint(240,155,1.16,t)
    glint(300,73,.66,t)
    c.restore()
  }
})()
