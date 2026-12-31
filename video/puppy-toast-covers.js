// Two original animated vignettes for the PF opener and sign-off.
;(() => {
  function pen(c,ink) {
    c.lineCap=c.lineJoin='round'
    function at(x,y,angle,draw,s=1){
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function color(p,fill,edge=ink,w=6){
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(edge){ c.strokeStyle=edge; c.lineWidth=w; c.stroke(p) }
    }
    function oval(x,y,rx,ry,...paint){
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      color(p,...paint)
    }
    function box(x,y,w,h,r,...paint){
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      color(p,...paint)
    }
    function fade(x,y,u,v,...colors){
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s))
      return g
    }
    const path=(d,...paint)=>color(new Path2D(d),...paint)
    const mark=(d,stroke=ink,w=6)=>path(d,null,stroke,w)
    const heart=(x,y,s,a,fill='#ff6984')=>at(x,y,a,()=>{
      path('M0 34 C-5 29 -43 6 -37 -17 C-32 -37 -11 -37 0 -22 C12 -37 34 -37 38 -16 C43 5 8 29 0 34Z',fill,ink,5)
      mark('M-26 -15Q-24 -23 -17 -23','#fff6ea',5)
    },s)
    const glint=(x,y,s,t)=>at(x,y,Math.cos(t*3+y)*.17,()=>{
      path('M0 -26 Q3 -3 20 0 Q3 4 0 26 Q-3 4 -20 0 Q-3 -3 0 -26Z','#ffdc78',ink,3)
    },s*(1+.16*Math.cos(5*t+x)))
    return {at,oval,box,fade,path,mark,heart,glint}
  }

  window.pupweek=(c,t)=>{
    c.save()
    const ink='#472e49',honey='#ffbd49',cream='#fff0c9'
    const {at,oval,box,fade,path,mark,heart,glint}=pen(c,ink)
    oval(1,237,305,44,'#703cae22',null)
    oval(4,234,255,24,'#55228929',null)
    // Wag at the base, with the tip trailing behind the turn.
    at(-160,159,.12+.38*Math.sin(7*t),()=>{
      path('M7 26 C-47 54 -121 26 -137 -39 C-146 -80 -121 -104 -97 -84 C-77 -66 -96 -19 -7 -28Z',honey,ink,8)
      path('M-135 -53 Q-133 -104 -105 -84 Q-98 -79 -92 -63 Q-115 -67 -135 -53',cream,null)
      mark('M-107 -23Q-88 4 -46 10','#e98a32',12)
    })
    at(-66,0,0,()=>{
      oval(-5,126,138,113,fade(0,59,0,230,honey,'#df8133'),ink,8)
      oval(-2,133,83,94,cream,null)
      path('M-114 98 Q-123 160 -109 199 Q-104 223 -72 223 H-22 V132',honey,ink,7)
      oval(-77,211,61,36,cream,ink,7)
      mark('M-104 239Q-105 224 -96 220 M-75 245Q-74 231 -66 227',ink,5)
      box(-112,60,212,49,23,'#8d64d8',ink,7)
      oval(-23,113,24,24,'#ffce4f')
      heart(-23,113,.32,0)
      at(-10,-82+6*Math.cos(3*t),-.076+.07*Math.sin(2.4*t),()=>{
        // Ears have a slightly delayed swing relative to the head.
        for(const side of [-1,1]){
          at(side*111,-71,side*.095*Math.sin(3*t-.6),()=>{
            c.scale(side,1)
            path('M-28 43 C30 -65 88 -2 115 93 C127 143 95 178 35 148 L-19 115Z',fade(0,15,0,160,'#f5a035','#ce6638'),ink,8)
            mark('M43 9 Q80 21 91 83','#ffca6b',12)
          })
        }
        path('M-78 -117 Q-55 -138 -26 -136 Q-42 -155 -21 -155 Q9 -157 29 -136 Q42 -150 56 -146 L55 -127 C115 -115 139 -73 148 -9 C190 69 139 157 0 157 S-183 73 -151 3 Q-150 -86 -78 -117Z',
          fade(0,-118,0,133,'#ffe591','#ffc552','#f69d38'),ink,9)
        mark('M-113 -66Q-99 -94 -70 -101','#fff2c7',14)
        oval(0,67,96,76,cream,null)
        for(const side of [-1,1]){
          const x=side*72
          oval(1.35*x,49,25,13,'#f18963',null)
          mark('M'+(x-14)+' -49q14 -12 27 0',ink,7)
          const open=1-.95*Math.pow(Math.max(0,Math.cos(2.74*t-2.12)),110)
          at(x,6,0,()=>{
            if(open<.28) return mark('M-14 3Q0 -10 14 3',ink,8)
            c.scale(1,open)
            oval(0,0,18,23,ink,null)
            oval(-5,-9,7,7,'#fff',null)
            oval(7,7,3.3,3.3,'#ffdb91',null)
          })
        }
        path('M-47 64 Q-25 77 0 55 Q23 76 48 64 Q45 112 0 113 Q-41 112 -47 64Z',ink)
        at(0,83+3*Math.sin(t*7),0,()=>{
          path('M-30 -5 Q0 -16 30 -5 Q32 40 0 40 Q-32 40 -30 -5Z','#ff7e8e',ink,5)
          mark('M0 -4V13','#ce425f',5)
        })
        mark('M-49 55 Q-30 79 0 55 Q29 79 48 55 M0 41V55',ink,8)
        path('M-31 25 C-33 5 34 5 31 25 Q28 39 0 46 Q-28 39 -31 25Z',ink,null)
        oval(-9,21,11,4,'#a87987',null)
      })
    })
    // A portable mood notebook with a paw sticker and seven daily marks.
    at(168,88,.13+.018*Math.sin(3*t),()=>{
      box(-122,-143,250,311,23,'#9162d8',ink,8)
      box(-118,-145,240,295,17,'#ebdbff')
      box(-124,-154,241,292,18,'#fffdf5',ink,8)
      for(let i=-80;i<=76;i+=39)box(i,-171,16,41,8,'#bda0ec',ink,5)
      oval(-1,-33,73,73,'#f1e7ff',null)
      path('M-46 -12 Q-44 -28 -22 -43 Q-1 -61 20 -44 L43 -19 Q60 15 30 14 Q-2 5 -25 14 Q-53 21 -46 -12Z','#8650c4',null)
      for(const [x,y] of [[-49,-51],[-19,-78],[16,-78],[47,-51]])oval(x,y,12,16,'#8650c4',null)
      for(let i=0;i<7;i++)oval(-41+i*22,74,8,8,i<4?'#ff809b':i<6?'#ffce55':'#a184d6',ink,3)
      mark('M-83 108H50','#d7c2ea',8)
      heart(95,-113,.89,.18)
    })
    at(58,141,.21,()=>{
      oval(0,0,46,38,cream,ink,7)
      mark('M-20 6V29M7 9V35',ink,5)
    })
    heart(162,-180-10*Math.sin(3*t),1+.1*Math.cos(5*t),.2)
    glint(-282,-208,1.1,t)
    glint(254,-111,.87,t)
    c.restore()
  }

  window.toastminute=(c,t)=>{
    c.save()
    const ink='#53273e',ivory='#fff5dc',pink='#db6078'
    const {at,oval,box,fade,path,mark,heart,glint}=pen(c,ink)
    oval(-2,234,306,41,'#88234521',null)
    const gold=(x,u)=>fade(x,0,u,0,'#bd733a','#ffe799','#fff6d6','#e9a451','#ae5a34')
    // Handwritten notes tied with a silk ribbon.
    at(110,5,.13+.023*Math.sin(2*t),()=>{
      box(-148,-170,301,355,20,'#da918e',ink,7)
      box(-145,-180,297,353,18,'#ffe3c4',ink,6)
      box(-153,-193,295,355,18,'#fffbeb',ink,8)
      box(-135,-174,259,316,12,null,'#dba55f',4)
      heart(-12,-120,.74,.02,pink)
      mark('M-98 -120H-63M39 -120H92','#b36a54',5)
      for(const [i,width] of [167,192,137,173].entries()){
        at(-103,-60+i*36,0,()=>{
          mark('M0 0q26 -35 17 -10t21 2q7 15 25 2t17 0q13 4 24 -5L'+width+' -9','#a1686e',6)
        })
      }
      path('M-151 69Q0 83 141 68V103Q5 119 -151 102Z',pink,ink,5)
      mark('M-144 81Q-25 93 108 83','#ffacc4',5)
    })
    // A ribbed gold stage microphone in its tilting yoke.
    at(-120,0,0,()=>{
      box(-26,24,52,184,16,gold(-26,26),ink,8)
      box(-34,139,68,45,9,ink)
      box(-101,192,202,42,21,gold(-101,101),ink,8)
      path('M-148 -97H-116V-37Q-116 46 0 46Q116 46 116 -37V-97H148V-33Q148 78 0 78Q-148 78 -148 -33Z',gold(-147,147),ink,8)
      at(0,-94,-.13+.045*Math.sin(2.6*t),()=>{
        box(-107,-163,214,282,88,fade(-90,-111,73,73,'#fbca79','#ffe6ac','#fffae1','#d6915e'),ink,9)
        box(-90,-143,180,241,73,ink,null)
        for(let i=0;i<7;i++){
          const y=-112+29*i,x=[65,88,98,98,97,91,74][i]
          box(-x,y,2*x,13,7,gold(-x,x),null)
        }
        box(-17,-150,34,260,12,gold(-16,17),null)
        oval(0,-18,31,31,ivory,ink,5)
        heart(0,-18,.47,0,pink)
      })
      for(const side of [-1,1]){
        oval(side*132,-86,26,26,gold(side*132-22,side*132+22),ink,7)
        oval(side*132,-86,9,9,ink,null)
      }
    })
    // Miniature analog stopwatch; the second hand advances with film time.
    at(179,137,.08,()=>{
      box(-14,-151,28,52,7,gold(-14,14))
      box(-34,-162,68,26,8,'#eeab69')
      at(73,-93,.65,()=>box(-17,-15,34,33,8,pink))
      oval(0,0,115,115,gold(-102,100),ink,8)
      oval(0,0,94,94,'#fffdf2',ink,6)
      for(let i=0;i<12;i++)at(0,0,Math.PI*i/6,()=>mark(i%3?'M0 -81V-74':'M0 -82V-65',ink,i%3?5:8))
      at(0,0,(15+t)*Math.PI/30,()=>mark('M0 16V-66',pink,9))
      mark('M0 0L-18 -45',ink,11)
      oval(0,0,10,10,ink,null)
    })
    // Two loose ribbon ends entwine the rosettes.
    at(-77,175,.11,()=>{
      path('M-8 3 C21 -64 46 -103 112 -89 L87 -57 L105 -32 Q47 -44 15 19Z',pink)
      path('M-30 -7 Q47 24 109 21 L79 54 L92 86 Q10 78 -30 25Z','#f08696')
      mark('M-7 20Q35 52 67 49','#f9c2b9',6)
    })
    function rose(x,y,a,s){
      at(x,y,a+.045*Math.sin(2.5*t),()=>{
        for(const b of [-.86,1.02,2.65])at(0,0,b,()=>{
          path('M0 -13Q-45 -64 0 -116Q43 -65 0 -13Z','#78a994',ink,5)
          mark('M0 -86V-31','#35574f',5)
        })
        path('M-55 -7Q-72 -42 -32 -53Q0 -81 32 -55Q76 -42 60 -10Q82 27 39 42Q4 78 -23 55Q-70 57 -60 20Q-79 -1 -55 -7Z',
          fade(0,-50,0,55,'#ffbcaf','#ef7484','#ae365f'),ink,7)
        mark('M-54 -7Q-16 33 21 4Q37 -25 10 -34Q-29 -47 -37 -11Q-35 9 -12 4Q5 2 0 -14M-13 14Q24 -6 55 17M-9 40Q-37 33 -39 7',ink,5)
        mark('M-40 -37Q-17 -57 4 -49','#ffe1c4',7)
      },s)
    }
    rose(-190,152,-.3,1.14)
    rose(-96,195,.54,.85)
    glint(12,-251,1.03,t)
    glint(310,-77,.85,t)
    glint(-299,-158,.84,t)
    c.restore()
  }
})()
