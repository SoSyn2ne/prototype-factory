// Both subjects use the local origin of the opening and closing shots in series.js.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function glint(x,y,r) {
      group(x,y,0,()=>{
        c.scale(r,r)
        path('M0-1Q.1-.11.82 0Q.09.1 0 1Q-.1.12-.82 0Q-.1-.1 0-1','#fffef2')
      })
    }
    return {group,paint,path,oval,tint,glint}
  }

  window.resalenote=(c,t)=>{
    c.save()
    const {group,paint,path,oval,tint,glint}=tools(c)
    const ink='#101d35', white='#fffef1', red='#fa4827', wave=Math.sin(2.4*t)
    const metal=['#718ba0','#fcfff8','#b6c8db','#fcfaf2','#8098b0']
    const steel=(x,w)=>tint(x,0,x+w,0,...metal)
    function plate(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function dial(x,r) {
      group(x,-187,0,()=>{
        plate(-r,-19,2*r,38,6,steel(-r,r*2),ink,4)
        for(let i=5;i<2*r;i+=7) plate(i-r,-16,3,28,1,'#162b4980')
        oval(0,-19,r,8,'#dfedf2',ink,4)
        oval(0,-20,r*.77,5,'#839fb4')
      })
    }

    group(11,-5,-.145+.025*wave,()=>{
      // Shutter release, knurled dials and two bare strap lugs.
      dial(-239,41)
      dial(219,54)
      plate(-175,-208,42,40,10,red,ink,5)
      plate(-181,-190,54,28,8,steel(-181,54),ink,4)
      for(const side of [-1,1]) {
        oval(303*side,-59,22,20,null,ink,13)
        oval(303*side,-59,22,20,null,'#8facca',6)
      }
      c.save()
      c.shadowColor='#0b356655'; c.shadowOffsetY=21; c.shadowBlur=30
      plate(-306,-177,612,398,40,ink)
      c.restore()
      plate(-304,-175,608,382,38,steel(-304,608),ink,5)
      path('M-286-153Q-278-164-249-164H256Q275-164 286-150',null,white,5)
      plate(-305,-73,610,247,13,tint(-298,0,301,70,'#0a182b','#334c69','#122039','#2f4663','#15223e'),ink,6)
      for(const side of [-1,1]) group(232*side,-55,0,()=>{
        const grip=plate(-55,0,110,211,14,'#0e19344d')
        c.clip(grip)
        for(let i=-5;i<25;i++){
          path('M-56 '+(i*13)+'l112-52m-112 0l112 52',null,'#b5d6fb19',2)
        }
      })
      plate(-52,-265,104,18,4,ink)
      path('M-133-98L-99-217Q-93-250-68-250H68Q94-250 100-217L133-98Z',steel(-133,266),ink,6)
      path('M-115-114L-82-219Q-79-235-60-235H60Q79-235 82-219L115-114Z',tint(-10,-235,-15,-118,white,'#bdcfdb'))
      plate(-63,-213,126,45,9,ink)
      plate(-53,-206,106,30,5,tint(-33,-204,42,-178,'#72dbe2','#21659a','#071832'))
      path('M-32-203L-43-181M-17-203L-28-181',null,'#ffffff76',5)
      group(-240,3,-.56,()=>{
        oval(0,0,29,29,ink,'#d3dfe7',4)
        plate(-9,-12,18,66,9,steel(-9,18),ink,2)
        oval(0,-2,6,6,red)
      })
      for(let j=0;j<4;j++)plate(164+j*16,-126,10,32,5,ink)
      oval(252,-111,12,12,ink)
      oval(252,-111,6,6,'#73e7ec')

      // A rotating focus scale surrounds a coated lens and a closing iris.
      group(0,43,0,()=>{
        const ring=(r,...style)=>oval(0,0,r,r,...style)
        oval(1,19,191,188,'#0d1a33ad')
        ring(191,steel(-191,382),ink,6)
        ring(181,ink)
        ring(172,null,'#607e9e',3)
        group(0,0,.19*wave,()=>{
          for(let i=0;i<72;i++) group(0,0,i*Math.PI/36,()=>{
            plate(-1.7,-168,3.4,i%6?8:18,1,i%6?'#7b93ac':white)
          })
        })
        path('M-9-178H9L0-161Z',red)
        ring(141,tint(-123,-95,99,138,'#a2daed','#0b1c3d','#446486','#b7dcea'))
        ring(131,ink)
        ring(120,tint(-78,-85,83,98,'#66ece3','#0678c4','#293275','#7149a5','#ff9a8c'))
        ring(102,'#06163694','#c3fff68c',2)
        group(0,0,.34*wave,()=>{
          c.clip(ring(96,ink))
          const aperture=43+15*wave
          for(let i=0;i<8;i++) group(0,0,i*Math.PI/4,()=>{
            const x=aperture*Math.SQRT1_2
            path('M0 '+(-aperture)+'L'+x+' '+(-x)+'L118 15L102-88Z',
              tint(19,0,72,-80,'#2c3974','#42a9ba'),'#131f49',2)
          })
          ring(aperture,'#091630')
        })
        group(-38+8*wave,-53,-.55,()=>{
          oval(0,0,49,24,'#b2f2ff92')
          oval(-15,-5,21,12,'#fffefaed')
        })
        oval(47,60-7*wave,16,16,'#fecea5a1')
        oval(25,82,7,7,'#fff8daaf')
        glint(-84,-71,20+6*wave)
      })

      // Chipped paint is fixed to the casing as the inspection mark is drawn.
      group(-259,-126,-.07,()=>{
        path('M-37 19L-10-9L-13 3L24-21L-6 11L-2 0ZM-17 33L26 7L7 27Z',ink)
        const circle=new Path2D('M9-68C-66-72-100 22-32 56C15 82 74 47 72-5Q67-71-24-63')
        c.setLineDash([442,442])
        c.lineDashOffset=442*(1-Math.min(1,t/.93))
        paint(circle,null,white,22)
        paint(circle,null,red,14)
        c.setLineDash([])
        if(t>.87) {
          const u=Math.min(1,(t-.87)*4)
          group(-17,-102-6*wave,-2.48,()=>{
            c.scale(u,u)
            path('M-9 11L-2 36M12-2L32 14M18-21L39-21',null,red,10)
          })
        }
      })
    })
    glint(260,-271,33-8*wave)
    c.restore()
  }

  window.boxfit=(c,t)=>{
    c.save()
    const {group,path,oval,tint,glint}=tools(c)
    const cream='#fffcdf', edge='#ab5419', ink='#65330e', teal='#006b77'
    const wave=Math.sin(t*2.6)
    const lift=11*Math.cos(t*2.6)
    function cushion(x,y,a) {
      group(x,y,a,()=>{
        path('M-44-9C-36-39-20-39 0-32C28-49 48-30 45-11C65 16 32 42 9 29C-19 40-61 33-44-9Z',
          tint(0,-28,0,30,cream,'#fff7d8','#e5b97c'),'#ba783b',3)
        path('M-29-14Q-24-27-8-19M12-19Q27-26 32-12',null,'#fff',8)
      })
    }

    // A cutaway view through the open flaps, with raised fold lines.
    c.save()
    c.shadowColor='#aa521a4a'; c.shadowBlur=33; c.shadowOffsetY=17
    path('M-264 209L-28 107L268 213L34 337Z','#c77926')
    c.restore()
    path('M-264-49L-332-181L-96-287L-28-155Z',tint(-276,-245,-218,-78,'#ffdd94','#ffb956'),edge,4)
    path('M-28-155L35-285L331-179L268-49Z',tint(200,-245,160,-80,'#ffc569','#d67a27'),edge,4)
    path('M-318-176L-107-271M51-269L318-174',null,'#ffe3a3',5)
    path('M-264-49L-28-155L268-49L34 85Z',tint(-59,-138,-75,58,'#813704','#9e4913','#cd7527'),ink,6)
    for(const side of [-1,1]) {
      for(let i=0;i<3;i++)cushion(side*(67+55*i),-105+23*i,side*(i*.44-.5))
    }

    // Turquoise pressed glass. The foot descends behind the front row of packing.
    group(0,-1+lift,0,()=>{
      const glass=path('M-127-268L-100-14C-94 44 94 44 100-14L127-268Z',
        tint(-123,0,123,0,teal,'#6be2e0','#b4f7e5','#55c9cd','#21a2ac',teal),teal,6)
      c.save()
      c.clip(glass)
      for(let i=-4;i<=4;i++) {
        const x=i*24, y=-144-1.9*i*i
        path('M'+(x-12)+' '+y+'q16-56 32 0l-9 189h-20Z',
          tint(x-11,0,x+15,0,'#0676848f','#f5fff9a5','#21979986'),teal+'63',2)
      }
      path('M-110-54C-100 29 100 29 110-54L109 42H-109Z','#18828d9d')
      path('M-102-45C-96 18 96 18 102-45',null,'#b8ffea',7)
      path('M-148-201Q-51-177 142-275V-214Q-24-111-138-123Z','#fffef444')
      c.restore()
      oval(0,-268,127,47,'#c6fff4',teal,6)
      oval(0,-267,114,36,tint(-96,-300,38,-222,'#096672','#159399','#69d6cc','#c8fff1'))
      path('M-105-261Q-115-278-76-288M33-235Q86-239 105-259',null,'#ffffffaa',6)
      path('M-103-218L-94-136M-92-118L-90-94',null,'#fffef6df',11)
      path('M95-209L87-131',null,'#76ebdc',7)
      glint(-85,-303,29+5*wave)
    })
    for(const [x,y,a] of [[-177,-14,.68],[169,-8,-.67],[-116,-3,-.32],[112,12,.34],[-51,15,.48],[48,39,-.54]]) {
      cushion(x,y,a)
    }
    // Double-ended dimension arrows mark the free space on both sides.
    for(const side of [-1,1]) group(0,-143,0,()=>{
      c.scale(side,1)
      const x=136+3*wave, right=247-3*wave
      const d='M'+x+' 0H'+right+'M'+(x+22)+'-22l-22 22 22 22M'+(right-22)+'-22l22 22-22 22'
      path(d,null,cream,23)
      path(d,null,teal,12)
    })

    // The fragile symbol and arrows are printed on different faces of the carton.
    path('M-264-49L34 85V337L-264 209Z',tint(-191,98,-248,243,'#dd812d','#ffb556','#ffce79'),edge,4)
    path('M34 85L268-49V213L34 337Z',tint(38,138,249,239,'#b65a16','#db7a1d','#e59639'),edge,4)
    path('M-264 78L-89 212L34 116L268 87V-9L34 86L-263 8Z','#8030003b')
    group(-187,190,0,()=>{
      c.transform(1,.43,0,1,0,0)
      c.scale(.83,.83)
      path('M-45-40H45V52H-45Z','#b03815')
      path('M-22-26H22V-12Q22 8 4 11V30H19V36H-19V30H-4V11Q-22 8-22-12Z',cream)
      path('M4-26L-4-14L2-12L-3-3',null,'#b03815',5)
    })
    group(181,212,0,()=>{
      c.transform(1,-.53,0,1,0,0)
      c.scale(.8,.8)
      path('M-43 30H43M-23 14V-38M-42-19L-23-38L-4-19M23 14V-38M4-19L23-38L42-19',null,ink,10)
    })
    path('M-264-49L34 85L-49 196L-347 56Z',tint(-109,20,-167,160,'#ffd782','#ffb751'),edge,5)
    path('M34 85L268-49L348 54L114 191Z',tint(113,26,158,159,'#ffdc91','#ef9e41'),edge,5)
    path('M-260-43L34 90L265-42M-341 50L-51 187M115 183L341 51',null,'#ffe6a3',5)
    glint(257,-244,22-4*wave)
    c.restore()
  }
})()
