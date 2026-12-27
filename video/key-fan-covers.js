// The two word keys echo the retry exercise. Four sheets make up the second illustration.
;(() => {
  function tools(c) {
    c.lineJoin=c.lineCap='round'
    function place(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(line){ c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shadow(x,y,w,h,color) {
      place(x,y,0,()=>{
        c.scale(1,h/w)
        const g=c.createRadialGradient(0,0,0,0,0,w)
        g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00')
        oval(0,0,w,w,g)
      })
    }
    function type(word,size,y,fill,line,width) {
      c.textAlign='center'; c.textBaseline='middle'
      c.font='900 '+size+'px "Noto Sans KR",sans-serif'
      if(line){ c.strokeStyle=line; c.lineWidth=width; c.strokeText(word,0,y) }
      c.fillStyle=fill; c.fillText(word,0,y)
    }
    return {place,path,oval,box,tint,shadow,type}
  }

  window.retype=(c,t)=>{
    c.save()
    const {place,path,oval,box,tint,shadow,type}=tools(c)
    const ink='#123f35', cream='#fffbe2', wave=Math.sin(3*t)
    const matcha=['#e8ff93','#ade74b','#69ad42','#337643']
    const milk=['#fffef5','#f7f2d9','#c9d3af','#8bb69d']
    const honey=['#ffef93','#ffc336','#f0931d','#b85b13']
    const rose=['#ffded5','#ff9bb2','#f66283','#b52f61']
    shadow(1,288,315,47,'#19563570')
    place(0,106,-.145,()=>{
      // Two lips and a recessed dark switch plate under the keys.
      box(-280,-143,560,344,52,tint(-280,0,280,0,'#183f3a','#347a51','#245543','#0e372f'),ink,6)
      box(-281,-166,562,340,50,tint(0,-162,0,178,'#d5f58d','#69ba72','#349460'),ink,6)
      box(-272,-157,544,319,42,null,'#e0ffc190',4)
      box(-256,-141,512,283,30,tint(-20,-130,40,150,'#0a3731','#296650'),ink,4)
      for(let i=0;i<3;i++) oval(181+i*19,156,5,5,i===1?'#fffbb3':ink)
      function key(x,y,w,legend,colors,id) {
        const [pale,mid,rich,dark]=colors
        const press=Math.pow(Math.max(0,Math.cos(4.8*t-id*1.7)),9)
        place(x,y,0,()=>{
          box(-w/2,-34,w,82,18,tint(-w/2,0,w/2,0,dark,rich,rich,dark),ink,3)
          c.translate(0,13*press)
          box(-w/2,-42,w,72,17,tint(0,-42,0,31,pale,mid,rich))
          box(-w/2+6,-39,w-12,60,13,tint(-5,-38,0,15,mid,pale),'#ffffe1a6',3)
          if(legend==='enter') path('M22 -22V-6H-19M-8 -17L-20 -6L-8 5',null,ink,8)
          else if(legend==='shift') path('M-18 -6L0 -24L18 -6H9V7H-9V-6Z',ink)
          else if(legend==='space') box(-48,3,96,5,3,'#709787')
          else type(legend,43,-12,ink)
        })
      }
      ;['ㅂㅈㄷㄱㅅ','ㅁㄴㅇㄹㅎ'].forEach((row,j)=>{
        Array.from(row).forEach((letter,i)=>key((i-2)*99,-93+j*91,92,letter,i===4?matcha:milk,5*j+i))
      })
      key(-198,89,92,'shift',honey,10)
      key(-25,89,240,'space',milk,11)
      key(173,89,142,'enter',matcha,12)
    })
    function wordCap(x,y,angle,word,colors,lettering) {
      const [pale,mid,rich,dark]=colors
      place(x,y,angle,()=>{
        path('M-102 -62Q-96 -83 -68 -83H68Q97 -83 102 -62L119 74Q121 109 90 113H-90Q-122 109 -119 74Z',
          tint(-120,0,120,0,rich,mid,rich,rich,rich,dark),dark,5)
        path('M-93 63Q-93 85 -103 104M99 61L109 96',null,dark+'86',5)
        path('M-85 102H71',null,pale+'92',4)
        box(-104,-86,208,163,34,tint(-23,-80,24,77,cream,mid,rich),dark,4)
        box(-94,-77,188,143,27,tint(0,-76,0,69,mid,pale),pale,5)
        path('M-96 -51Q-96 -78 -64 -78H13',null,'#fffceb',6)
        place(0,-42,0,()=>{
          c.scale(.82,.82)
          if(colors===honey) {
            for(let i=0;i<10;i++) place(0,0,i*Math.PI/5,()=>path('M0 -23V-28',null,'#dd6022',5))
            oval(0,0,17,17,'#ff8b26')
          } else {
            for(let i=0;i<5;i++) place(0,0,i*Math.PI*.4,()=>oval(0,-14,11,14,'#fff8de'))
            oval(0,0,10,10,'#ffb226')
          }
        })
        type(word,72,23,'#fffce5')
        type(word,72,20,lettering)
      })
    }
    wordCap(-149,-189+8*wave,-.2+.025*wave,'햇살',honey,'#77370c')
    wordCap(129,-236-8*wave,.13-.025*wave,'꽃잎',rose,'#7d173e')
    for(const side of [-1,1]) place(262*side,-188-18*side,side*.18,()=>{
      c.scale(side,1)
      path('M11 -26L33 -43M21 5H48M22 35L39 46',null,side<0?'#ec8714':'#de4265',9+wave)
    })
    c.restore()
  }

  window.cheerwall=(c,t)=>{
    c.save()
    const {place,path,oval,box,tint,shadow,type}=tools(c)
    const ink='#382038', milk='#fff6d7', red='#ec3642', gold='#ffbf27'
    const sway=6*Math.sin(3*t), lift=9*Math.sin(4*t)
    const faces=['#ffcb8e','#f79c63','#ffcf98','#e6965d']
    const centers=[-225,-75,75,225]
    const paperY=-54+lift
    shadow(0,273,321,37,'#a0421c6b')
    function supporter(x,i) {
      const skin=faces[i], hair=['#4e2330','#271d30','#8f3d24','#332033'][i]
      const shirt=[red,'#187b83',red,'#187b83'][i]
      const jump=5*Math.sin(i+4*t)
      place(x,0,0,()=>{
        for(const side of [-1,1]) place(0,0,0,()=>{
          c.scale(side,1)
          path('M19 180L27 249',null,ink,32)
          path('M24 225L26 248',null,milk,29)
          path('M10 246H40Q66 246 63 267H10Z',shirt,ink,4)
          path('M11 264H61',null,milk,6)
          // Raised arms stay attached to the same handholds as the paper moves.
          const arm=new Path2D()
          arm.moveTo(39,143+jump)
          arm.quadraticCurveTo(82,87,57+side*sway,paperY-2)
          c.lineWidth=25;c.strokeStyle=ink;c.stroke(arm)
          c.lineWidth=18;c.strokeStyle=skin;c.stroke(arm)
        })
        place(0,jump,0,()=>{
          path('M-45 180L-47 217H-6L0 202L6 217H47L44 180Z',ink)
          path('M-17 104L-53 86L-69 125L-43 142L-47 193Q0 203 47 193L43 142L69 125L53 86L17 104Z',
            tint(0,96,0,205,shirt,shirt,i%2?'#0b545b':'#b31f36'),ink,4)
          path('M-53 92L-66 121M53 92L66 121M-44 181Q0 190 44 181',null,milk,6)
          path('M-31 148L0 163L31 148M-31 136L0 151L31 136',null,milk,5)
          place(0,51,.07*Math.sin(t*3+i*2),()=>{
            if(i===0) for(const side of [-1,1]) oval(side*45,-43,22,21,hair,ink,4)
            oval(0,-4,57,62,hair,ink,4)
            for(const side of [-1,1]) oval(side*52,12,12,14,skin,ink,4)
            oval(0,9,51,51,tint(0,-35,0,58,skin,skin,'#ee8c59'),ink,4)
            if(i===1) {
              path('M-55 -19Q-55 -72 2 -72Q54 -71 56 -20Q-5 -40 -55 -19Z',gold,ink,4)
              path('M-55 -22Q0 -45 61 -23Q82 -12 48 -9Q1 -26 -55 -9Z','#ffdb62',ink,4)
              path('M-6 -69Q-25 -54 -21 -34',null,'#e7971b',5)
            } else {
              path('M-54 6Q-67 -45 -26 -51Q34 -80 54 -15L50 9Q30 2 16 -25Q11 -12 -10 -9L-6 -24Q-24 -3 -54 6Z',hair)
              path('M-32 -33Q-21 -47 -4 -46',null,'#ffffff47',5)
            }
            if(i===3) {
              path('M-56 -21Q-2 -41 56 -21',null,milk,18)
              path('M-56 -21Q-2 -41 56 -21',null,red,7)
            }
            for(const side of [-1,1]) {
              oval(side*34,25,10,5,'#ea644b')
              place(side*20,11,0,()=>{
                if(i%2) path('M-7 2Q0 -9 7 2',null,ink,5)
                else oval(0,0,4,7,ink)
                if(i===2) oval(0,0,16,16,null,ink,4)
              })
            }
            if(i===2) path('M-4 9H4',null,ink,4)
            path('M-15 24Q0 28 15 24C14 49 -14 49 -15 24Z',ink,ink,3)
            path('M-10 37Q0 30 10 37Q0 47 -10 37','#ff746d')
          })
        })
      })
    }
    centers.forEach(supporter)

    // A single printed sunburst is continuous across four portrait A4 sheets.
    place(sway,paperY,0,()=>{
      box(-301,-207,602,215,4,'#8e2530',ink,5)
      box(-300,-212,600,212,3,tint(0,-212,0,0,'#ff7442','#ed3340','#c8254e'),ink,5)
      c.save()
      c.beginPath(); c.rect(-299,-211,598,210); c.clip()
      for(let i=0;i<22;i++) place(0,-96,i*Math.PI/11,()=>path('M0 0L-24 -335H24Z','#ffc24f79'))
      path('M-310 -180Q-3 -213 310 -180M-310 -29Q-3 3 310 -29',null,'#ffdf64',8)
      for(const x of [-266,-177,-87,0,87,177,266]) {
        for(const y of [-181,-29]) place(x,y,0,()=>{
          const r=1-Math.abs(x)*.001
          c.scale(r,r)
          path('M0 -14L5 -5L16 -4L8 4L10 15L0 9L-10 15L-8 4L-16 -4L-5 -5Z',milk)
        })
      }
      centers.forEach((x,i)=>place(x-(i===3?4:0),-107,i%2?.035:-.035,()=>{
        const word=['우','리','최','고!'][i], size=i===3?100:116
        type(word,size,4,ink,ink,14)
        type(word,size,-6,i<2?milk:'#ffdf57',ink,12)
      }))
      for(const x of [-150,0,150]){
        box(x-21,-212,41,212,0,tint(x-21,0,x+20,0,'#45142800','#45142857','#ffffff47','#ffffff00'))
        box(x-2,-212,4,212,0,'#541e35')
        box(x+2,-212,2,212,0,'#fff4c9')
      }
      c.restore()
      centers.forEach((x,i)=>{
        for(const side of [-1,1]) place(x+side*57,0,side*.09,()=>{
          box(-13,-17,26,32,12,faces[i],ink,4)
          path('M-5 -11V-5M4 -11V-5',null,'#cb6543',2)
        })
      })
    })
    for(const side of [-1,1]) {
      for(let j=0;j<5;j++) place(side*(39+j*59),-316+27*Math.sin(j*2+side+t*3),j+side*t,()=>{
        box(-7,-16,14,32,2,[red,'#13837d','#ff9220'][j%3])
      })
      place(side*317,-14,side*.15,()=>{
        c.scale(side,1)
        path('M-2 -11L16 -26M1 8L23 7M1 26L17 37',null,red,7)
      })
    }
    c.restore()
  }
})()
