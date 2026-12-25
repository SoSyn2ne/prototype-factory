// A pair of crossed racquets and a runner racing the clock.
;(() => {
  function studio(c,t) {
    c.lineJoin = c.lineCap = 'round'
    function at(x,y,angle,s,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p = new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      return paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function tint(g,colors) {
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
      return g
    }
    const light = (x,y,a,b,...colors) => tint(c.createLinearGradient(x,y,a,b),colors)
    const glow = (x,y,r,...colors) => tint(c.createRadialGradient(x,y,0,x,y,r),colors)
    const glint = (x,y,s) => at(x,y,0,s*(1+.32*Math.sin(t*4+x)),()=>{
      path('M0 -25Q2 -2 18 0Q2 2 0 25Q-2 2 -18 0Q-2 -2 0 -25','#fffef5')
    })
    const pool = (y,w,h) => at(0,y,0,1,()=>{
      c.scale(1,h/w)
      oval(0,0,w,w,glow(0,0,w,'#73470d50','#92500922','#77411300'))
    })
    return {at,path,oval,box,light,glow,glint,pool}
  }

  window.doubles = (c,t) => {
    c.save()
    const {at,path,oval,box,light,glow,glint,pool} = studio(c,t)
    const mint=['#073937','#006e57','#1eb889','#70eed0']
    const clay=['#75251b','#ba351b','#ff6727','#ffb04a']
    pool(247,271,52)
    function racquet([edge,deep,mid,top]) {
      // Taper the open throat into the grip, then wrap the grip tape.
      const yoke='M-113 47C-99 111 -12 165 -10 261H10C12 165 99 111 113 47M-113 47Q-79 149 0 151Q79 149 113 47'
      const spine='M-111 48C-98 113 -12 166 -10 261H10C12 166 98 113 111 48'
      at(0,9,0,1,()=>path(yoke,null,edge,23))
      path(spine,null,edge,22)
      path(spine,null,light(-98,64,51,226,top,mid,deep,top),15)
      path(spine,null,'#ffffff7a',3)
      box(-20,236,40,191,9,edge)
      box(-18,240,36,180,7,light(-19,0,20,0,'#50473c','#ffe7b9','#fff9ed','#dbc8ae','#7c6854'))
      for(let i=0;i<10;i++) {
        const y=254+i*16
        path('M-17 '+y+'l34 10',null,'#5d382dab',3)
        path('M-16 '+(y+3)+'l31 9',null,'#fffff0',2)
      }
      box(-22,232,44,20,4,light(-22,0,22,0,deep,top,mid,deep),edge,3)
      box(-24,412,48,21,6,light(-22,0,22,0,edge,mid,deep,edge),edge,4)
      path('M-18 418h30',null,'#fff5ca',3)
      oval(0,8,121,156,'#fffbe4e3',edge,29)
      c.save()
      c.clip(oval(0,0,113,145,'#fffcde'))
      for(let i=-10;i<=10;i++) {
        const a=i*15
        path('M'+a+' -152v304M-122 '+a+'h244',null,'#68442399',3)
        path('M'+(a-1)+' -152v304M-122 '+(a-1)+'h244',null,'#ffffff',1)
      }
      c.restore()
      oval(0,0,121,156,null,edge,26)
      oval(0,0,121,156,null,light(-68,-146,103,131,top,mid,deep,mid,top),19)
      oval(0,-2,124,159,null,'#fffccb98',3)
      for (const side of [-1,1]) {
        at(0,0,0,1,()=>{
          c.scale(side,1)
          const arc='M73 -123Q108 -83 111 -45'
          path(arc,null,'#fff8d9',8)
          for(let j=0;j<2;j++)path('M'+(94+j*5)+' '+(83-j*9)+'l11 7',null,'#fff1b9',4)
        })
      }
      for(let i=0;i<44;i++) {
        const a=2*Math.PI*i/44
        oval(Math.sin(a)*116,Math.cos(a)*151,2,2,edge)
      }
    }
    const sway=.024*Math.sin(t*2.6)
    at(-116,-106,-.67+sway,.98,()=>racquet(clay))
    at(116,-108,.67-sway,.98,()=>racquet(mint))
    const jump=Math.abs(Math.sin(2.7*t))
    pool(263,118-15*jump,26)
    at(0,183-37*jump,.34*Math.sin(2*t),1,()=>{
      oval(0,0,91,91,glow(-37,-47,148,'#ffffbe','#e4fe44','#b1dc0b','#589210'),'#617509',4)
      c.save()
      c.clip(oval(0,0,90,90))
      const seam='M-97 -9C-41 10 5 -25 -1 -99M-25 105C-43 35 20 -11 101 32'
      path(seam,null,'#54680265',17)
      path(seam,null,'#fffde6',11)
      for(let i=0;i<390;i++) {
        const x=(i*101)%184-92,y=(i*i*23+17*i)%189-94
        path('M'+x+' '+y+'l1 -2',null,i%3?'#ffffff5c':'#384d082b',1.6)
      }
      c.restore()
    })
    glint(-222,-201,.95)
    glint(206,-211,.75)
    glint(-48,124-37*jump,.7)
    c.restore()
  }

  window.cheer = (c,t) => {
    c.save()
    const {at,path,oval,box,light,glow,glint,pool} = studio(c,t)
    const navy='#0c285e',orange='#ae5500'
    const gold=light(-91,-99,85,82,'#ffbe0c','#fff9a3','#f39903','#ffdd48','#d67800')
    const steel=light(-94,0,104,0,'#173164','#4585d5','#154283','#0e2453')
    pool(223,290,58)
    // A lacquered bezel with a ticking hand and knurled crown.
    at(151,-124,.18,.97,()=>{
      box(-15,-148,30,40,5,navy)
      box(-29,-160,58,28,7,gold,orange,4)
      for(let i=-20;i<=20;i+=8)path('M'+i+' -156v19',null,'#9d5200ac',3)
      for(const side of [-1,1])at(0,0,side*.83,1,()=>{
        box(-18,-136,36,26,6,steel,navy,4)
        path('M-11 -131h21',null,'#8ecaff',4)
      })
      oval(0,9,123,123,steel,navy,5)
      oval(0,0,123,123,gold,orange,4)
      oval(0,-2,117,117,null,'#fff4a5',4)
      oval(0,0,102,102,glow(-21,-31,130,'#fffeee','#fffcdf','#ffecaa'),navy,7)
      for(let i=0;i<60;i++)at(0,0,Math.PI*i/30,1,()=>{
        path(i%5?'M0 -94v6':'M0 -93v15',null,i%5?'#67829d':navy,i%5?2:5)
      })
      at(0,0,-1.05,1,()=>path('M0 0V-55',null,navy,12))
      at(0,0,Math.floor(t*5)*Math.PI/30+.4,1,()=>path('M0 16V-79',null,'#ec510f',7))
      oval(0,0,10,10,'#ff8c14',navy,4)
      glint(65,-96,.85)
    })
    const lift=Math.sin(4*t)
    at(4,42-9*lift,-.16+.034*lift,.97,()=>{
      const sole='M-265 47Q-184 54 -115 51C-40 48 83 147 295 83L300 121Q295 180 120 192C12 198 -60 147 -163 148L-254 139Q-278 132 -276 113Z'
      at(0,13,0,1,()=>path(sole,navy,navy,7))
      path(sole,light(0,79,0,183,'#fffcda','#ffffff','#c8e6ef','#81afde'),navy,6)
      path('M-254 119C-21 116 38 226 262 143',null,'#7698c892',5)
      for(let i=0;i<6;i++)path('M'+(-250+i*32)+' 82l-6 19',null,'#a7cdde',5)
      for(let i=0;i<9;i++)path('M'+(23+29*i)+' '+(181+18*Math.sin(i*.49))+'l2 -9',null,'#6376aa',5)
      const shoe='M-267 50Q-248 2 -250 -67Q-249 -126 -207 -109Q-141 -67 -81 -94L-66 -135Q-55 -158 -34 -131C20 -52 136 31 228 41Q293 47 300 100Q211 153 64 126C-33 109 -90 62 -184 71L-261 69Z'
      path(shoe,light(-45,-134,-76,130,'#8cd9ff','#318cf2','#1e56ce','#0c287e'),navy,6)
      c.save()
      c.clip(path(shoe))
      for(let j=0;j<21;j++)for(let i=0;i<34;i++)oval(-196+i*15+(j%2)*7,-104+j*12,3,2,'#07196744')
      path('M-239 -105Q-155 -48 -76 -103',null,navy,24)
      path('M-244 -123Q-161 -64 -71 -116',null,'#c5deff',10)
      path('M-267 44Q-160 23 -95 53Q0 103 122 103L217 32L310 60V83Q163 149 43 101Q-173 15 -285 57Z','#7dc9ff')
      path('M157 138Q212 117 224 29L320 32V128Z',light(219,44,251,130,'#51bbfb','#256cdd','#1140a8'),navy,4)
      path('M-115 -128Q-2 -5 128 51L153 5L-71 -166Z','#1d4ec8',navy,5)
      c.restore()
      for(let i=0;i<5;i++) {
        const x=-49+36*i,y=-72+39*i-i*i*2
        oval(x,y,10,9,navy,'#9edcff',3)
        const lace='M'+x+' '+y+'q9 -20 42 -26'
        path(lace,null,'#0b459e',15)
        path(lace,null,'#fffdef',10)
      }
      // Feathers pivot about the heel as the shoe lifts.
      at(-88,10,.048*lift,.93,()=>{
        for(let i=3;i>=0;i--)at(0,0,-.29*i,1-.13*i,()=>{
          const quill='M0 7Q-173 -22 -196 -277Q-126 -205 -75 -192Q-18 -173 -22 -95Q-24 -55 0 7Z'
          path(quill,light(-192,-240,-63,-74,'#fff892','#ffb80a','#ffe369','#ff9704'),orange,5)
          path('M-161 -226Q-111 -181 -79 -176Q-33 -161 -36 -118',null,'#fff8ba',7)
          path('M-139 -183Q-119 -107 -48 -47',null,'#e67a00',5)
        })
        oval(0,0,32,32,gold,orange,5)
        oval(-3,-4,21,21,navy,'#fffbc7',3)
        glint(-3,-4,.52)
      })
      path('M225 55Q274 55 279 81',null,'#a0e1ff',5)
    })
    c.restore()
  }
})()
