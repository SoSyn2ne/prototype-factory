// Family handoff and headphone repair illustrations for the shared film camera.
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
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke(p)}
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function light(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shadow(y) {
      group(0,y,0,()=>{
        c.scale(1,.152)
        const g=c.createRadialGradient(0,0,0,0,0,350)
        g.addColorStop(0,'#0c294670')
        g.addColorStop(1,'#0c294600')
        oval(0,0,350,350,g)
      })
    }
    return {group,path,oval,box,light,shadow}
  }

  window.carehour=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,shadow}=tools(c)
    const ink='#133f3b', cocoa='#48242a', cream='#fffaea', peach='#ffbf8e'
    const sway=Math.sin(2.45*t)
    shadow(304)
    // A clock set to the start of the visit. Only the seconds hand advances.
    group(0,-191,0,()=>{
      oval(0,7,161,161,ink)
      oval(0,0,160,160,light(-77,-142,39,159,'#65d9ba','#119781','#005750'),ink,5)
      oval(0,0,141,141,light(0,-145,0,99,'#ffdb91',cream,'#fff4ca'),ink,5)
      for(let i=0;i<12;i++)group(0,0,Math.PI*i/6,()=>{
        path('M0 -120V-105',null,ink,8)
      })
      path('M0 -84V0L63 -36',null,ink,17)
      group(0,0,.54+t*Math.PI/30,()=>path('M0 24V-117',null,'#e24b39',5))
      oval(0,0,14,14,'#e5503c',cream,4)
      path('M-114 -99Q-81 -136 -44 -143',null,'#d7fff6',6)
    })

    // Each companion leans toward their mother, who wears round reading glasses.
    function portrait(side,x,y) {
      const elder=side===0, sister=side<0
      const hair=elder?light(-40,-100,64,100,'#fffbe7','#cedcd9','#6f929a'):
        sister?light(-82,-81,25,107,'#954932','#59282b','#371d2b'):light(-70,-101,28,42,'#385269','#182d40','#101f2e')
      const edge=elder?'#33545a':sister?cocoa:'#142534'
      const coat=elder?['#ff9479','#df493c','#a03239']:sister?['#ffda74','#ffa634','#d66423']:['#45c5b1','#088578','#07505b']
      group(x,y,0,()=>{
        if(sister)box(-105,-24,207,181,47,hair,edge,5)
        path('M-94 256Q-145 247 -133 187Q-122 109 -50 83L0 79L53 86Q124 109 133 187Q145 247 94 256Z',light(-110,90,115,214,...coat),ink,5)
        path('M-57 86Q-18 154 0 182Q18 154 57 86L0 77Z',cream)
        path('M-30 61V98Q0 125 30 98V61Z','#eb8963',cocoa,4)
        if(elder) {
          path('M-80 95Q0 145 82 95Q46 159 0 160Q-42 157 -80 95Z','#931e41')
          path('M-68 107Q0 155 68 107',null,'#ffbf76',8)
        }else{
          path('M-87 107L-43 162L-17 143M87 107L43 162L17 143',null,'#ffffff75',6)
          path('M-89 141L-100 214M89 141L100 214',null,'#39182249',5)
        }
        group(0,0,side*(.13+.034*sway)-.025*sway,()=>{
          if(sister) {
            oval(-56,-105,51,50,hair,edge,5)
            path('M-88 -112Q-85 -136 -60 -140',null,'#ca7656',6)
            path('M-95 -80Q-68 -108 -27 -103',null,'#ec5e4b',14)
          }
          if(elder) {
            path('M-97 13Q-131 -17 -103 -51Q-118 -97 -64 -104Q-41 -140 3 -118Q49 -136 69 -101Q112 -97 102 -55Q129 -21 99 17Z',hair,edge,5)
          }else{
            oval(0,-23,103,102,hair,edge,5)
          }
          for(const s of [-1,1])oval(87*s,21,19,23,peach,cocoa,4)
          oval(0,6,89,87,light(-31,-67,44,105,'#ffe1b9',peach,'#e9876b'),cocoa,4)
          if(elder) {
            path('M-88 11Q-118 -49 -77 -85L0 -96L79 -79Q110 -29 88 11Q71 -53 19 -57Q-5 -20 -61 -30Z',hair)
            path('M-89 8Q-83 -10 -61 -30Q-6 -20 19 -57Q70 -53 89 8',null,edge,4)
            path('M-84 -58Q-52 -85 -18 -89M-60 -52Q-29 -57 -14 -67',null,'#fffef3',7)
          }else{
            path(sister?'M-94 9Q-121 -115 -2 -121Q106 -113 94 10Q51 -12 22 -69Q-18 -23 -72 -29Z':
              'M-96 11Q-114 -30 -95 -68L-114 -78L-80 -90Q-53 -128 -3 -122L34 -144L40 -116Q98 -119 110 -61L99 -64Q106 -16 89 8L72 -36L52 -25L39 -51Q-2 -19 -52 -28L-51 -44L-77 -33Z',hair,edge,4)
            path('M-80 -61Q-51 -94 -13 -95M-58 -53Q-33 -61 -18 -75',null,sister?'#ac5a42':'#48657c',7)
          }
          const blink=Math.exp(-(((t%3-1.15-.51*side)/.072)**2))
          for(const s of [-1,1]) {
            oval(60*s,39,18,10,'#f47666bc')
            if(sister)oval(95*s,42,8,10,cream,cocoa,3)
            group(37*s,10,0,()=>{
              path(elder?'M-10 -33Q0 -38 10 -34':'M-11 -19Q0 -26 11 -20',null,edge,5)
              c.scale(1,1-.88*blink)
              oval(0,3,7,11,cocoa)
              oval(-2,0,2.5,3,cream)
            })
            if(elder)oval(38*s,14,31,28,'#fffaf119',ink,6)
          }
          if(elder)path('M-7 13Q0 9 7 13M-69 10L-91 3M69 10L91 3',null,ink,5)
          path('M1 21L-4 33L4 34',null,'#bb6045',4)
          path('M-20 51Q0 71 20 51',null,cocoa,6)
        })
      })
    }
    portrait(-1,-192,-55)
    portrait(1,192,-55)
    portrait(0,0,42)
    // Matching stripes join at three o'clock.
    box(-302,179,604,147,42,ink)
    box(-302,171,604,145,42,cream,ink,6)
    box(-245,202,490,32,16,'#e6ddc9')
    box(-245,202,245,32,[16,0,0,16],'#008171')
    box(0,202,245,32,[0,16,16,0],'#ff9d19')
    c.font='900 54px Arial, sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    for(const i of [-1,0,1]){
      oval(i*224,218,i?10:15,i?10:15,cream,ink,5)
      c.fillStyle=ink
      c.fillText(String(15+i),i*224,272)
    }
    c.restore()
  }

  window.fixduel=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,shadow}=tools(c)
    const ink='#121c43', cream='#fff5cf', wave=Math.sin(2.7*t)
    const steel=['#687ca7','#f4fdff','#b5cbe7','#819cca','#4e628e']
    const blue=['#91cfff','#537cec','#2f49b0','#152657']
    const orange=['#fff18b','#ffb829','#ef612b']
    c.translate(25,0)
    shadow(298)
    group(2,-3,-.12+.023*wave,()=>{
      // Padded arch, steel slides and hinged ear cups.
      const band='M-223 33C-282 -402 262 -402 223 33'
      path(band,null,ink,86)
      path(band,null,light(-229,-30,221,-96,...blue),73)
      path('M-242 -96C-179 -412 230 -360 250 -48',null,'#cbebff',6)
      const pad='M-158 -162C-81 -277 89 -267 152 -166'
      path(pad,null,ink,59)
      path(pad,null,light(0,-258,0,-139,'#486296','#172851','#070e31'),47)
      path('M-161 -152Q-116 -217 -40 -226',null,'#93aff48c',5)
      for(const s of [-1,1])group(221*s,-21,s*.05,()=>{
        box(-41,-36,82,127,18,light(-41,0,41,0,...steel),ink,6)
        box(-46,-67,92,62,13,light(-46,0,46,0,...blue),ink,6)
        box(-43,-28,86,14,6,light(-46,0,46,0,...orange))
        for(let j=0;j<4;j++)box(-23,8+j*12,46,5,2,ink)
      })
      for(const s of [-1,1])group(s*177,129,s*.30,()=>{
        c.scale(s,1)
        box(-105,-133,139,279,55,light(-106,-27,29,22,'#111839','#313f6c','#101831','#050f22'),ink,6)
        oval(-54,5,58,131,light(-105,30,2,30,'#374d78','#1c294d','#070d27'),ink,5)
        oval(-57,4,29,87,'#080f2b','#566892',4)
        path('M-94 -70Q-81 -108 -61 -114',null,'#9dbae9',6)
        oval(14,0,85,145,light(-75,-37,83,-15,...blue),ink,7)
        oval(38,0,79,136,light(35,-135,48,138,...steel),ink,5)
        oval(48,1,77,132,light(-16,-124,106,110,...blue),ink,6)
        oval(52,-2,61,108,null,'#b2ddff',4)
        oval(56,-2,49,92,light(37,-106,95,88,'#284291','#4d6de1','#a9e0ff'),'#243165',4)
        path('M25 -94Q45 -132 76 -103',null,'#f0ffff',7)
        if(s===1){
          path('M65 -129L43 -65L68 -52L33 -12L64 6L29 48L50 91',null,ink,11)
          path('M65 -127L43 -65L68 -52L33 -12L64 6L29 48',null,'#ffc742',5)
        }
      })
      group(0,-62,.07*wave,()=>{
        path('M-1 -68L-53 14L-6 14L-19 76L52 -16L7 -16L32 -68Z',
          light(-23,-58,38,54,...orange),ink,7)
        path('M7 -53L-28 -3',null,cream,6)
      })
    })

    // A hanging won tag swings from the left end of the headband.
    group(-193,-199,.41+.085*wave,()=>{
      path('M0 0C-75 -38 -59 94 -32 101Q-22 98 0 0',null,ink,10)
      path('M0 0C-75 -38 -59 94 -32 101Q-22 98 0 0',null,cream,4)
      group(-32,76,-.13,()=>{
        const tag='M-22 0H22L75 49V169Q75 185 59 185H-59Q-75 185 -75 169V49Z'
        group(3,8,0,()=>path(tag,'#b54b2f',ink,6))
        path(tag,light(-58,24,65,186,...orange),ink,6)
        oval(0,24,12,12,ink,cream,5)
        path('M0 24L10 -8',null,ink,9)
        path('M0 24L10 -8',null,cream,4)
        path('M-61 62V154Q-61 171 -49 171H46',null,'#fff5c4a6',5)
        path('M-42 73L-21 143L0 79L21 143L42 73M-51 96H51M-51 114H51',null,ink,11)
      })
    })

    // Open-ended spanner, pivoting around the lower socket.
    group(40,275,.76+.063*wave,()=>{
      const wrench='M-25 -203L-32 -27A42 42 0 1 0 32 -27L25 -203C90 -220 89 -309 39 -333L39 -269L0 -247L-39 -269V-333C-89 -309 -90 -220 -25 -203Z'
      group(6,8,0,()=>path(wrench,'#415486',ink,9))
      path(wrench,light(-55,0,57,0,...steel),ink,7)
      path('M-42 -309V-270L0 -245L41 -268M-17 -187L-23 -37',null,'#f5ffff',6)
      box(-13,-187,26,143,13,light(-11,0,12,0,'#415181','#9ebcdb'),'#4c608e',3)
      oval(0,0,22,22,ink,'#edfaff',6)
      oval(0,4,14,14,'#839fc6')
    })
    c.restore()
  }
})()
