// Draw in the opening and closing camera's local coordinates (series.js).
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,a,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      return paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function light(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function star(x,y,r,color) {
      group(x,y,0,()=>{
        c.scale(r,r)
        path('M0 -1Q.08 -.08 .8 0Q.08 .08 0 1Q-.08 .08 -.8 0Q-.08 -.08 0 -1',color)
      })
    }
    return {group,path,box,oval,light,star}
  }

  const brass=['#b56629','#ffe59e','#fff8d1','#ffb63b','#cf7026','#884027']

  window.starcost=(c,t)=>{
    c.save()
    const {group,path,box,oval,light,star}=tools(c)
    const ink='#17183e',cream='#fff5c4'
    const blue=['#283365','#585daa','#28386c',ink]
    // A small patch of sky behind the instrument, with a moving constellation.
    group(0,-56,0,()=>{
      c.clip(oval(0,0,312,312,light(0,-312,0,312,ink,'#38318b','#7766bd','#ffb593')))
      for(let i=1;i<=112;i++){
        const x=(i*379)%626-313, y=(i*i*31.47)%505-312
        const r=(1.7+Math.cos(i+t*2))*(i%5?.8:1.5)
        oval(x,y,r,r,i%3?'#fffadc':'#adb2ff')
      }
      group(12,-218,.055*Math.sin(t),()=>{
        path('M-39 6L-6 -33L47 -25L49 18L90 45',null,'#c1c9ff9c',3)
        for(const [x,y] of [[-39,6],[-6,-33],[47,-25],[49,18],[90,45]]){
          oval(x,y,5,5,cream)
          star(x,y,14+4*Math.sin(t*3+x),cream)
        }
      })
      path('M-340 114L-206 49L-58 143L150 10L336 122V330H-340Z','#65549d')
      path('M-326 97L-88 183L44 134L113 154L248 93L331 118V330H-326Z','#323374')
      path('M-310 194L-216 145L61 235L180 156L324 177V330H-310Z','#242355')
    })
    group(-158,-236,-.25,()=>{
      c.scale(.84,.84)
      c.shadowColor='#ffdc7b9c';c.shadowBlur=25
      path('M35 -70A78 78 0 1 0 73 28A68 68 0 0 1 35 -70',light(-37,-70,10,63,'#fffde1','#ffe77e','#ffbd41'))
      star(42,-17,20+5*Math.sin(t*3),cream)
    })
    for(const [x,y,r] of [[-345,-161,28],[-277,-97,15],[337,66,34],[361,12,14],[287,-361,24]]){
      star(x,y,r*(1+.15*Math.sin(t*3+x)),'#6252a8')
    }

    // The back leg is foreshortened. Both front legs have sliding brass clamps.
    oval(0,325,270,30,'#372e7f20')
    function leg(x,a,h) {
      group(x,27,a,()=>{
        box(-14,36,28,h-38,6,light(-14,0,14,0,...brass),ink,5)
        box(-22,-3,44,h*.65,10,light(-21,0,23,0,'#8d3926','#ffb365','#c75d31','#6d3426'),ink,5)
        path('M-7 12V129M6 16V102',null,'#923d2f9c',3)
        for(const y of [6,h*.59]){
          box(-26,y,52,27,6,light(-26,0,26,0,...brass),ink,5)
          oval(0,y+13,5,5,ink)
        }
        box(-18,h-24,36,38,9,light(-18,0,18,0,...blue),ink,5)
      })
    }
    leg(0,0,246)
    path('M-148 181L0 209L148 181L0 149Z',light(0,149,0,209,'#7471ae',ink),ink,5)
    path('M-148 182L0 210L148 182',null,'#ffc65f',7)
    for(const side of [-1,1])leg(side*40,-side*.54,350)
    box(-39,-74,78,109,14,light(-40,0,40,0,...blue),ink,6)
    box(-69,0,138,41,12,light(-69,0,69,0,...brass),ink,6)
    for(let x=-48;x<=48;x+=12)box(x,5,3,x%24?8:15,1,ink)

    // Scope and finder share a pivot. The specular glint moves over the glass.
    group(0,-78,-.47+.053*Math.sin(2*t),()=>{
      const band=(x,w,r,colors)=>box(x,-r,w,2*r,7,light(0,-r,0,r,...colors),ink,5)
      band(-348,124,28,brass)
      band(-365,44,39,blue)
      for(let x=-355;x<-324;x+=9)box(x,-31,3,62,1,ink)
      band(-280,104,48,blue)
      band(-261,14,50,brass)
      band(-214,470,71,brass)
      path('M-188 -43H243M-186 51H232',null,'#fff7cd96',4)
      for(let x=70;x<187;x+=13)box(x,34,3,x%26===18?17:9,1,'#92492c')
      for(const x of [-212,-73,39,202])band(x,29,76,blue)
      for(const x of [-125,-44])box(x,-107,19,36,4,light(x,0,x+19,0,...brass),ink,4)
      oval(-140,0,25,25,null,'#a65422',3)
      star(-140,0,29,ink)
      oval(-140,0,4,4,cream)
      box(-163,-132,162,39,8,light(0,-130,0,-93,...blue),ink,5)
      box(-191,-126,30,26,6,light(0,-126,0,-100,...brass),ink,5)
      box(-27,-137,31,48,7,light(0,-137,0,-89,...brass),ink,5)
      band(238,76,93,brass)
      band(248,12,92,blue)
      oval(311,0,51,94,light(276,-80,336,68,...brass),ink,6)
      oval(311,0,40,83,ink)
      oval(314,0,32,74,light(298,-76,330,69,'#6cf6ff','#347dbf','#372780','#141647','#678fff'),ink,3)
      path('M291 5Q287 -40 310 -61',null,'#b7faff',6)
      path('M319 59Q332 43 334 21',null,'#8ba7ff',4)
      star(317+5*Math.sin(t*2),-24,22+6*Math.cos(3*t),'#ffffed')
      oval(0,0,51,51,light(-36,-43,29,53,...blue),ink,6)
      oval(0,0,35,35,light(0,-35,0,35,...brass),ink,5)
      oval(0,0,15,15,ink)
      path('M-7 0H7',null,cream,4)
    })
    c.restore()
  }

  window.guestcloset=(c,t)=>{
    c.save()
    const {group,path,box,oval,light,star}=tools(c)
    const ink='#201c3d', seam='#274b44', wood='#673141', cream='#fffced'
    const navy=['#485a85','#263863','#18254c']
    const silk=['#f8ffd6','#c7e99b','#93c78b','#588e73']
    box(-345,-342,690,24,12,light(0,-342,0,-318,...brass),wood,5)
    for(const x of [-344,344])oval(x,-330,21,21,light(x-17,-346,x+16,-312,...brass),wood,5)
    function hanger(x,a,clothes) {
      group(x,-337,a,()=>{
        const wire='M-28 4C-29 -34 30 -34 30 4C30 30 0 27 0 52V79'
        path(wire,null,wood,15)
        path(wire,null,'#ffe19b',6)
        path('M-146 153Q-148 132 -126 122L-22 68Q0 58 22 68L126 122Q148 132 146 153L10 100Q0 96 -10 100Z',
          light(0,63,0,155,'#ffd494','#d47c52','#a94839'),wood,5)
        path('M-96 117L-13 76Q0 71 13 76L96 117',null,'#ffdda2',5)
        clothes()
      })
    }
    function flower(x,y,r) {
      group(x,y,0,()=>{
        for(let i=0;i<5;i++){
          c.rotate(Math.PI*2/5)
          oval(0,-r*.56,r*.32,r*.48,cream)
        }
        oval(0,0,r*.32,r*.32,'#ed9a4b')
      })
    }
    // A lined two-button jacket. The cuffs and pockets follow the shoulder angle.
    hanger(-171,.022*Math.sin(2.3*t+.9),()=>{
      for(const side of [-1,1])group(0,0,0,()=>{
        c.scale(side,1)
        path('M91 142Q132 125 142 171Q158 249 172 490L119 497L77 285Z',
          light(126,161,151,474,...navy),ink,6)
        path('M113 210Q136 257 135 361L153 490L114 490Z',ink+'99')
        path('M127 487L162 482L164 503L128 507Z',cream,ink,4)
        for(const y of [434,451,468])oval(157,y,5,5,'#f7c07d',ink,2)
        path('M142 319L158 310M144 337L156 333',null,'#6579a4',3)
      })
      path('M-118 137L-51 102H51L118 137Q106 261 109 312L124 526Q17 550 0 501Q-17 550 -124 526L-109 312Q-106 261 -118 137Z',
        light(-114,175,119,486,...navy),ink,6)
      path('M-99 211L-85 363L-103 512M96 218L83 363L100 509',null,'#0a143661',4)
      path('M-59 109Q0 96 59 109L0 354Z',light(-47,143,41,282,'#a7c4e0','#fffdf2','#bccde3'),ink,4)
      path('M-9 168L-23 294L0 363L23 294L9 168Z',light(-21,0,21,0,'#861e44','#da6276','#933351'),ink,4)
      path('M-22 144H22L11 176H-11Z','#be475b',ink,4)
      for(const y of [208,235,262,289])path('M-12 '+y+'l26 -15',null,'#f9b590',5)
      for(const side of [-1,1])group(0,0,0,()=>{
        c.scale(side,1)
        path('M0 141L51 99L65 127L37 179Z',cream,'#98adcb',3)
        path('M49 94L89 142L63 154L95 166L0 363Z',light(23,105,102,317,'#687eaa','#3f5481','#263866'),ink,5)
        path('M58 170L79 177L18 306',null,'#a2b3db83',3)
        path('M40 407L104 414L102 441L38 434Z','#364d78',ink,4)
        path('M48 414L94 419',null,'#7788a9',3)
      })
      path('M0 359V502',null,ink,4)
      for(const y of [367,431]){
        oval(0,y,12,12,light(-9,y-9,9,y+9,...brass),ink,4)
        for(const x of [-3,3])oval(x,y,1.7,1.7,ink)
      }
      path('M66 239L69 205L82 215L94 196L100 232Z',cream,ink,3)
      path('M56 237L103 229L105 245L57 253Z','#49628c',ink,4)
      path('M63 216Q32 216 33 192Q59 191 63 216', '#80b99a',ink,3)
      flower(60,201,17)
    })

    // Puff sleeves, a darted bodice, and alternating folds in a flared skirt.
    hanger(167,.022*Math.sin(2.3*t-.6),()=>{
      for(const side of [-1,1])group(0,0,0,()=>{
        c.scale(side,1)
        path('M72 112Q145 103 158 174Q169 220 143 241L87 222Z',
          light(96,109,147,234,...silk),seam,5)
        path('M123 144Q141 175 125 219M148 180L139 223',null,'#5e936e94',4)
        path('M91 207L154 227L145 253L83 232Z','#b4d994',seam,5)
        path('M102 220L142 233',null,cream,3)
      })
      path('M-65 299Q-132 407 -171 629Q-146 658 -92 648Q-46 674 0 660Q46 674 92 648Q146 658 171 629Q132 407 65 299Z',
        light(-161,397,175,600,...silk),seam,6)
      for(const side of [-1,1])group(0,0,0,()=>{
        c.scale(side,1)
        path('M53 319Q77 442 92 648Q118 653 143 643Q92 397 53 319',light(100,311,66,619,'#74a875','#417d6775'))
        path('M21 319Q53 424 66 628Q56 659 31 662Z',light(23,336,67,650,'#528c64','#93bf79'))
        path('M25 335Q16 452 5 618M68 350Q120 491 128 614',null,'#f6ffcd95',6)
        path('M0 642Q52 653 91 629Q128 638 163 613',null,'#faffdc',4)
      })
      path('M-77 104L-44 99Q-42 165 0 170Q42 165 44 99L77 104Q78 156 108 201Q68 260 70 309H-70Q-68 260 -108 201Q-78 156 -77 104Z',
        light(-76,110,73,294,...silk),seam,6)
      path('M-59 111Q-51 180 0 184Q51 180 59 111',null,cream,5)
      path('M-59 206Q-29 248 -33 300M59 206Q29 248 33 300',null,'#609a70',4)
      for(const [x,y,r] of [[0,213,14],[12,251,8],[-18,235,7],[-60,460,10],[-19,542,12],[72,525,9],[89,570,15],[62,589,8],[-75,594,10],[-111,559,7],[-30,411,8]]){
        flower(x,y,r)
      }
      box(-75,284,150,36,8,light(0,284,0,320,'#60936a','#96c97b','#477c56'),seam,5)
      group(46,300,.19,()=>{
        path('M-9 5L-32 112L-13 100L0 115L6 31L30 90L36 72L56 80L10 5Z','#77aa71',seam,4)
        path('M0 0Q-66 -57 -55 16Q-49 34 0 6Q65 48 55 -18Q46 -40 0 0Z','#a8d486',seam,5)
        path('M-34 -4L0 3L34 -4',null,'#558c5e',5)
        box(-12,-12,24,29,8,'#d8f3a3',seam,4)
      })
    })

    // Invitation swatches pick up the two fabrics, with two alternate colours.
    for(const [i,color] of ['#cea37b','#e58d9e','#b7db91','#2a4169'].entries()){
      group(-69-69*i,287-Math.sin(i)*9,.22-i*.14+.03*Math.sin(t*3+i),()=>{
        box(-49,-62,98,125,8,'#fff9ed',wood,4)
        box(-40,-53,80,84,3,color)
        c.setLineDash([5,6])
        box(-33,-46,66,70,3,null,'#ffffffb8',2)
        c.setLineDash([])
        oval(0,46,8,8,light(-6,40,7,53,...brass),wood,2)
      })
    }
    for(const [x,y] of [[-347,-203],[344,-104],[360,146]]){
      star(x,y,19+5*Math.sin(2*t+x),'#aa4573')
    }
    c.restore()
  }
})()
