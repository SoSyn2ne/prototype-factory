// Floral wedding arch and hand-pulled espresso for the opening and closing shots.
;(() => {
  function paints(c,t) {
    c.lineJoin=c.lineCap='round'
    function at(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function fill(p,color,line,w) {
      if(color) { c.fillStyle=color; c.fill(p) }
      if(line) { c.lineWidth=w; c.strokeStyle=line; c.stroke(p) }
    }
    const path=(d,...style)=>fill(new Path2D(d),...style)
    const oval=(x,y,w,h,...style)=>{
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      fill(p,...style)
    }
    const box=(x,y,w,h,r,...style)=>{
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      fill(p,...style)
    }
    function ramp(g,colors) {
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const tint=(x,y,u,v,...colors)=>ramp(c.createLinearGradient(x,y,u,v),colors)
    const glow=(x,y,r,...colors)=>ramp(c.createRadialGradient(x,y,0,x,y,r),colors)
    const shadow=(color,blur,dy,draw)=>{
      c.save()
      c.shadowColor=color
      c.shadowOffsetY=dy
      c.shadowBlur=blur
      draw()
      c.restore()
    }
    const sparkle=(x,y,s)=>at(x,y,0,s*(1+.24*Math.sin(x+4*t)),()=>{
      path('M0 -29Q2 -2 22 0Q2 2 0 29Q-2 2 -22 0Q-2 -2 0 -29','#fffff4')
    })
    return {at,path,oval,box,tint,glow,shadow,sparkle}
  }

  window.rainplan=(c,t)=>{
    c.save()
    const {at,path,oval,tint,glow,shadow,sparkle}=paints(c,t)
    const gold=tint(-225,55,164,-15,'#ae7136','#ffd588','#b57d38','#ffdc94','#ae7136')
    const wave=Math.sin(2.6*t)
    shadow('#4971ad33',19,7,()=>oval(-24,235,265,36,'#86b6d569'))
    oval(48,261,158,27,null,'#ffffff',4)
    for(let i=0;i<27;i++){
      const x=-287+(i*127)%591
      const y=(17+i*137+145*t)%534-265
      at(x,y,.32,.55+.11*(i%5),()=>{
        path('M0 -16Q19 13 0 13Q-16 13 0 -16Z','#549fcdab')
        path('M-3 0Q-7 7 -2 8',null,'#fff',3)
      })
    }
    // Double wedding arch, soft silk and gathered tails.
    for(const n of [0,32]) {
      const d='M'+(-241+n)+' 227V-43a'+(198-n)+' '+(198-n)+' 0 0 1 '+(396-2*n)+' 0V227'
      path(d,null,'#955827',15)
      path(d,null,gold,11)
      path(d,null,'#fff7c5',3)
    }
    const silk=tint(0,-234,8,-40,'#a7c2e2','#e9f7ff','#fff','#afc5e7','#ffffff','#d6e2f3')
    path('M-237 -143Q-45 -27 151 -166Q-22 48 -237 -143',silk,'#fff',5)
    path('M-240 -148Q-51 -13 139 -149',null,'#fff',6)
    for(const x of [-225,139]) at(x,-3,0,1,()=>{
      if(x>0)c.scale(-1,1)
      path('M-16 -159Q96 -51 12 45Q77 151 32 235Q4 250 -25 235Q-58 106 -9 44Q14 -39 -39 -125Z',
        tint(-26,75,56,75,'#dae5f7','#fff','#a5c8e2','#fff','#dce8f7'),'#fff',4)
      path('M-6 -125Q60 -26 6 42Q41 163 8 224',null,'#ffffffed',7)
      path('M-5 48Q-44 82 -49 161L-34 142L-25 152Q-34 100 2 57M1 48Q44 98 61 127L62 111L77 108Q56 96 7 45','#f493a5','#b85876',2)
      path('M-11 48H17',null,gold,17)
    })
    const petals=[['#fff4e6','#ffadb3','#e45d78'],['#fffcff','#fffaf2','#ffd9a2'],['#ffa9be','#f2637d','#bb2b53']]
    function rose(x,y,r,s,j) {
      const [edge,body,heart]=petals[j%3]
      at(x,y,r+.025*wave,s,()=>{
        oval(0,3,37,36,'#57372833')
        for(let i=0;i<6;i++) at(0,0,i*Math.PI/3,1,()=>{
          oval(0,-17,21,22,tint(0,-40,0,0,edge,body,heart),edge,2)
        })
        oval(0,0,22,21,glow(-2,-5,28,heart,body,edge),edge,2)
        path('M-13 7Q-5 20 12 10Q24 -4 3 -11Q-11 -14 -11 -2Q-9 8 1 4Q7 2 2 -3',null,edge,4)
      })
    }
    function sprig(x,y,r,s,j) {
      at(x,y,r+wave*.035,s,()=>{
        path('M0 7Q-32 -15 -3 -58Q25 -20 0 7',j%2?'#3b8569':'#65aa86','#21655c',1)
        path('M0 7L-3 -44',null,'#bacea1',2.5)
      })
    }
    // Leaves follow the curvature. Blossoms grow in asymmetrical clusters.
    for(let i=0;i<54;i++){
      const a=i*.069-.27
      const x=-43-195*Math.cos(a), y=-43-195*Math.sin(a)
      sprig(x,y,a-1.16+(i%3)*1.35,.61+(i%4)*.14,i)
    }
    for(const [x,y,s] of [[-218,-133,1.1],[-126,-220,1.06],[83,-187,.95],[145,-90,.72],[-231,200,.72],[128,200,.8]]){
      for(let i=0;i<12;i++)sprig(x,y,i*.53,.8*s+i%3*.25,i)
      rose(x+34*s,y-17*s,2,.81*s,1)
      rose(x-29*s,y-19*s,1,.73*s,2)
      rose(x+6*s,y+12*s,0,s,0)
      rose(x-29*s,y+25*s,-1,.43*s,1)
    }
    // Tilt the umbrella at the grip. Its edges are joined by scalloped ribs.
    at(40+5*wave,208,.272+.038*wave,.96,()=>{
      const hook='M0 -257V14C0 84 -79 81 -79 28'
      path(hook,null,'#98402d',22)
      path(hook,null,'#f19a4d',15)
      path('M-3 -230V24Q-8 54 -34 54',null,'#ffe8a3',5)
      const canopy='M-221 -119Q-205 -268 0 -285Q199 -280 221 -119Q179 -160 129 -119Q72 -168 0 -119Q-74 -168 -129 -119Q-172 -161 -221 -119Z'
      path('M0 -280V-304',null,'#ab5057',14)
      shadow('#7f335352',14,11,()=>path(canopy,tint(0,-271,0,-120,'#ffdce4','#fd9cb9','#de456a'),'#c64c76',5))
      for(const dir of [-1,1])at(0,0,0,1,()=>{
        c.scale(dir,1)
        path('M0 -285Q112 -253 129 -119Q174 -160 221 -119Q199 -280 0 -285',glow(149,-250,163,'#ffe0ef','#ffb4ca','#e34a72'),'#f784a0',4)
        path('M0 -285Q112 -253 129 -119',null,'#fff4ed',4)
        oval(129,-119,6,6,'#bd5e4b')
        oval(220,-119,6,6,'#bd5e4b')
      })
      path('M0 -285V-119',null,'#fff5f7',4)
      oval(0,-119,7,7,'#bd5e4b')
      path('M-181 -194Q-160 -230 -93 -253',null,'#fff2f5',7)
      sparkle(-132,-235,.9)
    })
    sparkle(-168,-194,.8)
    c.restore()
  }

  window.espresso=(c,t)=>{
    c.save()
    const {at,path,oval,box,tint,glow,shadow,sparkle}=paints(c,t)
    const chrome=(x,w)=>tint(x,0,x+w,0,'#4b3532','#d4cdbe','#fffcf3','#a29fa2','#453b39','#efdec5','#644842')
    const red=tint(-200,0,201,0,'#ae1121','#ed3127','#c30d1a','#90071c')
    const enamel=tint(-147,2,83,26,'#ffdb9f','#fffbe6','#fffbdc','#f3be86')
    const dark='#481e1e'
    shadow('#56221870',28,10,()=>oval(-12,221,252,45,'#6d361d56'))
    // Return at right makes the cream control panel stand proud of the body.
    for(const x of [-178,95])box(x,208,74,46,18,dark)
    path('M134 -223L198 -260Q240 -256 240 -208V173Q240 218 137 235Z',
      tint(147,0,245,0,'#770317','#af1521','#e63826','#76051c'),dark,4)
    box(-224,-236,399,471,43,red,'#7d1b13',5)
    box(-193,-82,339,279,17,'#78201b','#9d1417',10)
    box(-169,-73,291,255,15,tint(-179,0,112,0,'#703125','#392220','#5c3630','#48261c'))
    path('M-212 -166V180',null,'#ff8770',7)
    for(let i=0;i<8;i++)path('M199 '+(-111+i*14)+'l25 -12',null,'#780411',6)
    // Chrome draining grate and the cup-warmer rail.
    path('M-213 171L-167 126H114L175 167V199H-213Z',chrome(-213,388),dark,4)
    box(-218,164,395,46,15,chrome(-218,395),dark,5)
    path('M-209 174H169',null,'#fffaf1',5)
    for(let i=0;i<15;i++)path('M'+(-192+i*24)+' 156l12 -19',null,dark,7)
    path('M-209 -224L-148 -263Q-137 -268 -110 -268H200L163 -222Z',chrome(-170,321),'#831321',4)
    box(-140,-288,337,20,8,chrome(-140,337),dark,3)
    for(const x of [-175,119])box(x,-272,30,62,5,chrome(x,30),dark,4)
    box(-195,-277,368,20,10,chrome(-195,368),dark,3)
    // Steam wand and locking portafilter.
    path('M109 -84V-17L178 39L203 124',null,dark,24)
    path('M109 -84V-17L178 39L203 124',null,'#b9aaa1',14)
    path('M106 -86V-15L174 42L199 124',null,'#fff3dc',5)
    at(200,113,-.31,1,()=>box(-15,-19,30,46,6,chrome(-15,30),dark,4))
    at(43,-46,.2,1,()=>{
      box(0,-13,103,28,6,chrome(0,103),dark,4)
      box(84,-24,183,54,25,tint(0,-23,0,31,'#371515','#875047','#3d2020','#180f10'),dark,4)
      path('M103 -11H239',null,'#b2775d',5)
      box(82,-27,23,60,6,chrome(82,23),dark,3)
    })
    box(-121,-101,163,63,16,chrome(-121,163),dark,4)
    box(-138,-66,196,24,10,chrome(-138,196),dark,4)
    box(-101,-42,125,24,6,chrome(-101,125),dark,4)
    box(-52,-18,28,21,6,chrome(-52,28),dark,3)
    // Domed dial with a twitching needle and two polished knobs.
    shadow('#46000666',12,8,()=>box(-227,-236,408,146,40,enamel,'#8b2719',5))
    box(-214,-224,382,121,32,null,'#fff9e6',6)
    for(const x of [-157,109])at(x,-159,0,1,()=>{
      oval(0,0,39,39,chrome(-39,78),dark,3)
      oval(0,-1,31,31,glow(-8,-20,49,'#ff7970','#cd071c','#76021c'),dark,3)
      for(let i=0;i<15;i++)at(0,0,i*.419,1,()=>path('M0 -28v6',null,'#7e0c0d',2))
      path('M0 0L13 -13',null,'#fff9e5',6)
    })
    at(-26,-161,0,1,()=>{
      oval(0,0,61,61,chrome(-61,122),dark,4)
      oval(0,0,50,50,'#fffae8',dark,4)
      for(let i=0;i<=18;i++)at(0,0,-2.2+i*.245,1,()=>{
        path(i%3?'M0 -42v6':'M0 -42v13',null,i>13?'#ce1d21':dark,3)
      })
      at(0,0,.56+.067*Math.sin(t*9),1,()=>path('M-5 5L0 -38L5 5Z','#d2171d'))
      oval(0,0,7,7,dark)
      path('M-12 20H12',null,'#c79d74',4)
    })
    // The crema ripples under the stream and vapour drifts above the rim.
    at(-37,99,0,1,()=>{
      oval(0,46,127,24,'#e7bc89','#96532c',3)
      oval(0,41,131,23,'#fff8dd','#fff',3)
      oval(0,41,102,14,'#c3865e')
      oval(80,-4,39,31,null,'#b57e50',22)
      oval(80,-6,39,31,null,'#fff4db',15)
      path('M-83 -36Q-81 42 -33 45H35Q83 39 83 -36Z',enamel,'#98502b',4)
      path('M-82 -25Q0 4 82 -25',null,'#d91925',9)
      oval(0,-36,83,21,'#ffe8b5','#fff',4)
      oval(0,-34,74,16,glow(0,-36,71,'#7a3313','#be541a','#e3943a','#6c2811'))
      oval(0,-35,14+(t*28)%36,3+(t*6)%6,null,'#ffce65',2)
      path('M-38 -33Q-9 -27 11 -35T37 -33',null,'#f9ad49',4)
      path('M-54 -8Q-52 9 -40 16',null,'#fff',5)
    })
    const flow=1.4*Math.sin(t*6)
    path('M-43 2Q-38 30 -42 63L-32 63Q-37 30 -33 2',tint(-43,0,-32,0,'#5d2309','#e8892c','#84300e'))
    for(let i=0;i<4;i++)at(-92+i*32,52-9*Math.cos(3*t+i),flow*.05,.78+.14*Math.sin(t*3+i),()=>{
      if (i!==2)path('M0 0C-34 -35 39 -38 0 -88',null,tint(0,-88,0,0,'#fff7dc00','#fffbe48c','#fff8de30'),7)
    })
    for(const [x,y,a,s] of [[-245,232,.47,1],[-170,266,-.41,.94],[-264,157,-.83,.86],[183,242,-.4,.8],[259,210,.86,1.1]]){
      at(x,y,a,s,()=>{
        shadow('#5420155e',10,7,()=>oval(0,0,48,30,glow(-9,-23,54,'#c27848','#823d21','#491a0f'),'#50150e',3))
        path('M-45 2C-15 -19 2 18 44 0',null,'#331408',7)
        path('M-32 -9C-12 -16 18 11 40 -4',null,'#e39c67',3)
      })
    }
    sparkle(-179,-205,.94)
    sparkle(96,154,.73)
    c.restore()
  }
})()
