// Miniatures for the subscription and award-flight films. The stage adds all type.
;(() => {
  function tools(c) {
    c.lineJoin=c.lineCap='round'
    function group(x,y,a,s,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,w) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.strokeStyle=stroke; c.lineWidth=w; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shade(y,blur,draw) {
      c.save()
      c.shadowOffsetY=y
      c.shadowBlur=blur
      c.shadowColor='#112f6352'
      draw()
      c.restore()
    }
    function glint(x,y,r) {
      group(x,y,0,r,()=>path('M0-1Q.09-.09.81 0Q.09.09 0 1Q-.09.09-.81 0Q-.09-.09 0-1','#ffffe7'))
    }
    return {group,path,oval,box,tint,shade,glint}
  }

  window.submonth=(c,t)=>{
    c.save()
    const {group,path,oval,box,tint,shade,glint}=tools(c)
    const wave=Math.sin(2.6*t)
    const navy='#122c54', cream='#fffdf3'
    const metal=(x,y,u,v)=>tint(x,y,u,v,'#56748d','#f9fffb','#9ebed0','#f5ffff','#517391')
    const gold=(x,y,u,v)=>tint(x,y,u,v,'#c25f14','#ffd454','#ffffb7','#ffb51e','#c35a12')
    group(-23,-21,-.108,1,()=>{
      // A thick tear-off pad with polished steel wire loops.
      shade(20,28,()=>box(-229,-191,481,431,46,navy))
      box(-234,-201,479,430,44,tint(-234,0,245,0,'#19536b','#0b2754','#28728d'))
      for(let j=3;j>=0;j--) {
        box(-233,-190+7*j,463,386,37,j?'#d5eaf0':tint(-184,-95,161,177,'#fff','#fffef6','#d9f4ef'),'#92c3cf',2)
      }
      box(-237,-211,472,126,[42,42,7,7],'#05647a')
      box(-237,-216,472,120,[42,42,7,7],tint(-100,-221,-79,-88,'#78ffde','#15c8ad','#029a9f'))
      path('M-221-178Q-218-203-187-205H195',null,'#dbfff599',6)
      for(const x of [-159,-88,88,159]) {
        group(x,-167,0,1,()=>{
          oval(0,0,24,21,'#56efcd')
          oval(0,-3,21,18,navy)
          const ring='M14-42C13-97-21-103-17-57L-12-13Q-11-4 0-6'
          box(4,-58,21,23,7,'#05647a')
          path(ring,null,'#154e6e',23)
          path(ring,null,metal(-23,0,2,0),18)
          path('M-17-61L-13-22',null,'#fff',4)
        })
      }
      for(let row=0;row<3;row++) {
        for(let col=-2;col<=2;col++) {
          const x=col*79, y=40+79*(row-1)
          if(col===0 && row===1) continue
          box(x-27,y-24,54,51,13,'#a6c8d4')
          box(x-27,y-27,54,50,13,tint(x,y-27,x,y+22,'#b7dbe2','#deeff1'))
        }
      }
      group(0,40,1.2*t,1,()=>{
        oval(0,0,48,48,tint(0,-46,0,50,'#26e9be','#019696'),cream,6)
        for(const angle of [0,Math.PI]) group(0,0,angle,1,()=>{
          path('M-25-4A25 25 0 0 1 21-13',null,cream,8)
          path('M8-11L27-6L28-26Z',cream,cream,3)
        })
      })
    })

    // A little pair of enamel notes above the binding.
    group(236,-164+10*wave,.14+.08*wave,1,()=>{
      const note='M-52 29V-54Q-52-66-42-69L43-93Q58-97 58-82V21C58 56-2 63-2 32Q-2 6 36 6V-50L-30-31V43C-30 79-91 85-91 56Q-91 27-52 29Z'
      shade(9,13,()=>path(note,navy,cream,9))
      path(note,tint(-24,-81,9,52,'#448cba','#1c416d',navy))
      path('M-42-53L41-77M-78 51Q-74 44-61 43M10 29Q15 22 26 22',null,'#8acbdc',5)
    })

    // Film ticket. Its foil corner flexes independently of the paper.
    group(-164,159+5*wave,.21+.028*wave,1,()=>{
      const fold=48+9*wave
      const ticket='M-145-66Q-145-84-127-84H127Q145-84 145-66V-18A18 18 0 0 0 145 18V'+(84-fold)+'L'+(145-fold)+' 84H-127Q-145 84-145 66V18A18 18 0 0 0-145-18Z'
      shade(12,19,()=>path(ticket,navy,cream,10))
      path(ticket,tint(-76,-85,-52,85,'#274d75','#10254a'))
      for(const y of [-65,65]) for(let i=0;i<8;i++) box(-122+i*23,y-7,14,14,3,cream)
      for(let y=-66;y<71;y+=19) box(66,y,4,10,2,'#eef5ff')
      for(const x of [88,98,107,121]) box(x,-49,x===107?8:4,70,2,'#8daec9')
      oval(-34,3,45,44,'#9c2742')
      oval(-34,-2,45,44,tint(-49,-46,-20,42,'#ff9975','#ff614c','#e94150'))
      path('M-44-22L-11-2L-44 18Z',cream,cream,6)
      group(145,84,0,fold/50,()=>{
        path('M-50 0Q-50-47-37-47L0-50Z',tint(-46,-48,-23,-25,'#50b4c6','#fffdf6','#bcdbe8'))
      })
    })

    // Milled gold edges and a loose coin catching the light.
    group(181,227,0,1,()=>{
      shade(6,15,()=>oval(0,7,109,31,'#a56429'))
      for(let i=0;i<5;i++) group([0,2,-5,0,4][i],-i*28,0,1,()=>{
        path('M-103-21V0A103 33 0 0 0 103 0V-21Z',gold(-103,0,103,0),'#b65a14',3)
        for(let j=-9;j<=9;j++) {
          const a=j*.15
          box(103*Math.sin(a),32*Math.cos(a)-19,3,15,1,'#a854156f')
        }
        oval(0,-23,103,32,tint(0,-56,0,9,'#fff9a4','#ffc03e'),'#ffe991',4)
        oval(0,-23,86,23,null,'#e89726',4)
      })
      group(-79,-25,-.3+.04*wave,1,()=>{
        shade(8,12,()=>oval(9,4,72,80,'#b76118'))
        oval(4,1,73,80,gold(-41,-64,51,68))
        oval(-4,0,72,80,tint(-47,-57,44,68,'#fff591','#ffcd3c','#ffa31c'),'#fff6ac',5)
        oval(-4,0,59,66,null,'#e89b21',5)
        path('M-5-45L7-16L37-12L15 10L21 42L-5 27L-32 42L-26 10L-47-12L-18-16Z','#ffed86','#da8523',4)
      })
      glint(70,-134,26+7*wave)
    })
    c.restore()
  }

  window.awardseat=(c,t)=>{
    c.save()
    const {group,path,oval,box,tint,shade,glint}=tools(c)
    const wave=Math.sin(2.1*t), navy='#162d69', white='#fffeff'
    const blue=(x,y,u,v)=>tint(x,y,u,v,'#639aff','#355ada','#192978')
    const orange=(x,y,u,v)=>tint(x,y,u,v,'#ffda68','#ff9546','#e75330')
    const steel=(x,y,u,v)=>tint(x,y,u,v,'#fff','#b6dcff','#7194d2')
    function cloud(x,y,s) {
      group(x,y,0,s,()=>{
        const bank='M-128 48C-189 48-191-28-126-32Q-107-60-78-49C-65-131 59-133 70-42Q114-49 123-13C176-15 182 48 130 48Z'
        path(bank,tint(0,-75,0,48,'#ffffff','#f6fbff','#b7d9fc'))
        path('M-78-47Q-40-44-29-12Q5-60 59-22Q121-37 124 22Q99-11 65 8Q32-29-10 13Q-44-14-78-5Q-109-13-137 9Q-115-25-78-19Z','#fff9')
      })
    }
    cloud(168+14*wave,-166,.88)
    cloud(-163+16*wave,42,.92)
    cloud(169-12*wave,80,.94)

    // Torn boarding pass with a stamped globe, flight path and detachable stub.
    group(41,187+4*wave,.115+.018*wave,1,()=>{
      const ticket='M-202-81H106A15 15 0 0 0 136-81H200Q223-81 223-58V60Q223 81 200 81H136A15 15 0 0 0 106 81H-202Q-223 81-223 60V-58Q-223-81-202-81Z'
      shade(13,19,()=>path(ticket,white,'#7894cd',2))
      c.clip(new Path2D(ticket))
      box(-224,-82,454,164,0,tint(0,-81,0,82,'#fff','#fffdf5','#dcedff'))
      box(-224,-82,454,35,0,blue(0,-81,0,-46))
      box(121,-82,104,164,0,orange(121,-81,241,116))
      for(let y=-56;y<65;y+=20) box(119,y,4,11,2,navy)
      for(const y of [-54,-46,-33,-27,-18,-6,1,15,22,35,44,50]) box(144,y,54,y%3?4:7,1,navy)
      group(-147,13,.31,1,()=>{
        oval(0,0,46,46,'#d6f4ff','#3760bc',6)
        oval(0,0,23,46,null,'#3760bc',4)
        path('M-45 0H45M-38-25Q0-15 38-25M-38 25Q0 15 38 25',null,'#3760bc',4)
      })
      c.setLineDash([8,12])
      c.lineDashOffset=-28*t
      path('M-65 37Q-8-32 62 26',null,'#2847a2',6)
      c.setLineDash([])
      oval(-67,37,10,10,navy)
      group(69,17,.08,1,()=>{
        path('M0 27C-5 19-28-8-28-22A28 28 0 1 1 28-22Q28-7 0 27Z',orange(-9,-49,9,24))
        oval(0,-22,11,11,white)
      })
    })

    group(8*wave,-79-10*wave,-.25+.034*wave,1,()=>{
      // Light on the far wing runs from the leading edge to the swept tip.
      path('M-68-36L-178-178L-172-198L-145-192L64-42Z',steel(-42,-143,-121,-29),'#5b82c2',3)
      path('M-159-151L-187-201Q-190-215-179-209L-146-191L-126-168Z',blue(-163,-199,-155,-155))
      path('M-145-185L-13-85',null,white,5)
      path('M-237-4L-281-144Q-283-154-268-154H-234Q-223-154-216-145L-116-22Z',blue(-251,-148,-176,-7),'#334b9e',3)
      path('M-260-76L-200-126L-181-103L-251-48Z',orange(-240,-101,-225,-62))
      path('M-255-59L-188-111',null,'#ffe597',4)
      path('M-265-7L-307-46Q-312-52-303-54H-281L-202-22Z',steel(-269,-53,-270,-9))

      const hull='M-276-17Q-275-27-241-31C-104-51 73-72 165-62Q213-56 245-22C267-11 293 5 292 24Q289 60 208 73C133 83-36 64-129 37Q-271 0-276-17Z'
      shade(12,20,()=>path(hull,white,'#7ea3d9',3))
      group(0,0,0,1,()=>{
        c.clip(new Path2D(hull))
        box(-280,-72,580,158,0,tint(0,-60,-8,78,'#fff','#fffefc','#daedff','#8baee0','#597dc4'))
        path('M-282-16C-117 19 10 31 119 32Q251 37 299 13L296 100H-275Z',blue(123,23,136,86))
        path('M-272-19C-117 12 39 31 153 28Q260 26 299 12',null,'#ffac42',8)
        path('M-108-41Q44-60 137-52',null,white,6)
        const visor='M160-35Q197-46 242-32L264-10Q222-18 181-6Q174-5 170-12L156-27Q152-32 160-35Z'
        path(visor,tint(0,-39,0,-5,'#3c6686','#0c1b4b'),white,4)
        path('M184-38L195-12M223-37L232-15',null,'#d6edff',5)
        path('M162-30L176-32M193-35L211-36',null,'#7dd8ff',4)
        for(let j=0;j<12;j++) {
          const x=-151+j*23, y=-26-6*Math.sin(.14*j)
          box(x,y,13,20+j*.25,7,tint(x,y,x,y+22,'#10174b','#377dbc'),'#cbdef1',2)
        }
        box(133,-37,20,52,8,null,'#779bd1',2)
        box(138,-28,10,13,5,navy)
        path('M266 14L279 11',null,white,5)
      })

      // Near stabilizer, wing panels, and a fan spinning inside the engine nacelle.
      path('M-243-9L-286 31Q-291 37-276 37L-241 37L-154-1Z',steel(-206,-13,-221,39),'#819fd4',2)
      path('M-54 56L12 9L44 8L48 67Z',steel(30,15,18,61))
      path('M-141 21L46 7L-155 142Q-161 148-181 147L-233 138Z','#4264a5')
      path('M-130 12L50 4L-156 134Q-168 141-180 140L-235 132Z',steel(-105,26,-54,104),'#7096ce',3)
      path('M-187 115L-83 16M-158 123L-93 75M-153 47L-37 43',null,'#6381bb',3)
      path('M-159 130L42 5',null,white,6)
      path('M-235 133L-250 91Q-253 81-243 84L-219 96L-179 140Z',blue(-242,88,-204,136))
      group(22,72,.08,1,()=>{
        const pod='M-59-26L17-46Q55-48 57-4Q58 51 17 48L-55 34Q-86 28-80 0Q-79-20-59-26Z'
        shade(8,12,()=>path(pod,blue(0,-39,0,48)))
        path('M-63-19L5-36',null,'#92beff',6)
        oval(24,1,40,48,steel(14,-47,26,48))
        oval(25,1,32,39,navy,'#fafdff',4)
        group(25,1,0,1,()=>{
          c.scale(.82,1)
          for(let j=0;j<10;j++) group(0,0,j*Math.PI/5+3*t,1,()=>{
            path('M-3-6Q-13-18-3-34Q-1-20 6-8Z','#6688c3')
          })
          oval(0,0,10,10,steel(-6,-6,7,7))
        })
      })
      glint(153,-60,20+6*wave)
    })
    c.restore()
  }
})()
