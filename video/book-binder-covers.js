// Original cover art in the shared film camera's local coordinates.
;(() => {
  function pens(c) {
    c.lineJoin=c.lineCap='round'
    function at(x,y,rotation,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(rotation)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width=4) {
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(p)}
      return p
    }
    const path=(d,...colors)=>paint(new Path2D(d),...colors)
    function oval(x,y,w,h,...colors) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      return paint(p,...colors)
    }
    function rect(x,y,w,h,r,...colors) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...colors)
    }
    function tint(x,y,X,Y,...stops) {
      const color=c.createLinearGradient(x,y,X,Y)
      stops.forEach((s,i)=>color.addColorStop(i/(stops.length-1),s))
      return color
    }
    const spark=(x,y,r,fill)=>at(x,y,0,()=>{
      c.scale(r,r)
      path('M0 -1Q.14 -.1 .8 0Q.14 .1 0 1Q-.14 .1 -.8 0Q-.14 -.1 0 -1',fill)
    })
    return {at,path,oval,rect,tint,spark}
  }

  window.foldpages=(c,t)=>{
    c.save()
    const {at,path,oval,tint,spark}=pens(c)
    const ink='#57212b',red='#e84b39',milk='#fff8de',teal='#236965'
    const flap=Math.sin(t*6),lift=Math.cos(4*t)
    oval(0,311,316,33,tint(0,277,0,345,'#8329193c','#83291909'))
    // Outside imposition, with the back cover on the left and the front on the right.
    at(12,0,-.055,()=>{
      path('M-331 -35Q-161 -64 0 4Q164 -65 331 -35L344 269Q150 248 47 304Q0 344 -47 304Q-166 245 -344 269Z','#99323a',ink,8)
      path('M-336 -48Q-159 -82 0 -2Q166 -83 336 -48L342 245Q142 230 41 286Q0 317 -41 286Q-148 233 -342 245Z',red,ink,6)
      for(const side of [-1,1])at(0,0,0,()=>{
        c.scale(side,1)
        for(let i=2;i>0;i--)at(0,i*16,0,()=>{
          path('M0 15Q120 -92 323 -56L328 205Q131 177 0 251Z',i===2?'#ffb074':milk,ink,4)
        })
        const bend=8*side*lift
        const sheet=path('M0 19Q122 -99 305 '+(-90+bend)+'L312 '+(192+bend)+'Q146 158 0 248Z',tint(0,0,312,0,'#df9077','#ffe9bc',milk,'#fff4d9'),ink,5)
        at(0,0,0,()=>{
          c.clip(sheet)
          path('M-7 144Q87 70 161 115T330 59V257H-7Z','#ffc694')
          path('M-7 202Q95 106 189 145T329 94V265H-7Z',red)
          for(let y=136;y<213;y+=12)for(let x=17;x<319;x+=13){
            if(y>181-44*Math.sin(x/102))oval(x,y,2.5,2.5,'#ffe2b58c')
          }
          path('M14 78Q135 22 282 16M17 103Q151 42 275 42',null,'#b6523b69',5)
        })
        at(226,111+bend,-.1,()=>{
          c.scale(side,1)
          oval(0,0,51,51,'#ac362c',ink,5)
          oval(-1,-5,50,50,milk,ink,4)
          c.textAlign='center';c.textBaseline='middle'
          c.font='900 64px Arial, sans-serif'
          c.fillStyle=ink
          c.fillText(side===1?'1':'10',0,-1)
        })
        path('M20 30L21 219',null,'#b9493550',4)
      })
      path('M-35 225L-22 337L6 316L31 332L19 222Q-5 240 -35 225Z',teal,ink,5)
      path('M-21 245L-15 309',null,'#8ec5aa',5)
    })
    // A fledgling pops up at the fold. The two wings hinge independently.
    at(0,-115+13*lift,-.08+.035*flap,()=>{
      for(const side of [-1,1])at(90*side,27,-side*flap*.29,()=>{
        c.scale(side,1)
        path('M0 32Q89 79 170 2Q178 -13 142 -8Q188 -57 173 -69Q167 -76 132 -58Q166 -119 147 -126Q132 -129 107 -99Q53 -46 -4 -53Z',tint(0,-108,0,49,'#fff5a1','#ffbf26','#ee7721'),ink,7)
        path('M41 -3Q85 -16 119 -54M49 22Q94 17 127 -8',null,'#b25727',5)
      })
      for(const side of [-1,1])at(40*side,141,-.24*side,()=>{
        path('M-9 -19L-11 17L-28 29Q-32 40 -20 40L0 38L18 45Q35 44 18 29L7 18L10 -19Z','#f88739',ink,5)
      })
      path('M-23 -92Q-115 -169 -65 -173Q-41 -173 -14 -135Q-21 -203 13 -195Q34 -189 12 -132Q64 -174 72 -151Q79 -133 31 -99Z','#ffbf30',ink,6)
      const body=path('M-131 19C-131 -161 115 -170 133 7C154 191 -148 207 -131 19Z',tint(-36,-102,31,142,'#ffef77','#ffd031','#f98e20'),ink,8)
      at(0,0,0,()=>{
        c.clip(body)
        oval(8,142,97,83,'#fff1b1')
        for(const side of [-1,1]){
          oval(84*side,33,24,13,'#ff8053')
          oval(50*side,-6,12,17,ink)
          oval(50*side-3,-12,4,5,'#fff')
        }
        path('M-25 18Q0 -7 28 18Q6 56 -25 18Z','#f76d29',ink,5)
        path('M-19 20L20 20',null,ink,3)
        path('M-99 -41Q-79 -76 -43 -85',null,'#fffbb4',10)
        for(let i=-1;i<=1;i++)path('M'+(i*38-8)+' 89q7 14 16 0',null,'#e7ae4b',5)
      })
    })
    for(const [x,y,s] of [[-306,-211,33],[240,-287,27],[-198,-316,17],[315,-114,22],[146,-325,13]]){
      spark(x,y,s*(1+.19*Math.sin(x+t*4)),s>=27?teal:red)
    }
    c.restore()
  }

  window.pocketstars=(c,t)=>{
    c.save()
    const {at,path,oval,rect,tint,spark}=pens(c)
    const ink='#402454',silver=['#9176ae','#fff','#bee7ff','#8670a4','#fff']
    const star='M0 -49Q6 -54 11 -42L22 -22L46 -17Q58 -14 49 -3L30 13L35 39Q35 51 22 44L0 33L-23 44Q-35 52 -34 36L-30 14L-48 -4Q-57 -16 -44 -17L-21 -21L-10 -43Q-6 -52 0 -49Z'
    const shine=Math.sin(t*3)
    function portrait(index) {
      const kind=index%3
      const card=['#ffc5cf','#8cd8ff','#dfc7ff','#95eada','#ffc7df','#8ebaff'][index]
      c.clip(rect(-78,-91,156,182,16,tint(0,-92,0,85,card,'#fff9f5',card),ink,4))
      for(const [x,y] of [[-51,-61],[42,-45],[0,58],[-53,63]])spark(x,y,12,'#fff')
      const face=['#e6a56d','#fff9ef','#ffda58'][kind]
      const cheeks=['#f88578','#ffa1bb','#fd8972'][kind]
      at(0,4+2*Math.sin(index+3*t),.11*(index%2?1:-1),()=>{
        if(kind===0){
          for(const x of [-38,38]){
            oval(x,-34,21,21,face,ink,4)
            oval(x,-34,12,12,'#ed806a')
          }
          oval(0,2,57,49,face,ink,5)
          oval(0,19,23,16,'#ffeacc')
          oval(0,9,7,5,ink)
        }else if(kind===1){
          path('M-41 36C-77 35 -76 -15 -47 -16C-47 -40 -24 -54 -5 -42C22 -62 51 -37 46 -16C78 -10 70 34 42 36Z',face,ink,5)
        }else{
          at(0,0,0,()=>{c.scale(1.25,1.25);path(star,face,ink,4)})
        }
        for(const side of [-1,1]){
          oval(side*20,kind===1?-1:1,5,7,ink)
          oval(side*34,14,9,6,cheeks)
        }
        path('M-8 16Q0 27 8 16',null,ink,4)
        if(index>2){
          at(27,-39,.39,()=>{
            path('M0 0Q-29 -24 -24 2Q-23 25 0 7Q28 26 25 0Q25 -19 0 0Z','#ff6ea0',ink,3)
            oval(0,4,7,7,'#ffd95a',ink,3)
          })
        }
      })
      rect(-25,69,50,6,3,'#fff')
      const x=126*Math.sin(t*2+.14*index)
      path('M'+x+' -91h33l-76 182h-33Z','#ffffff29')
    }
    function night(i) {
      const u=Math.max(0,Math.min(1,(t%12-.33-.24*i)/.47))
      rect(-78,-91,156,182,16,'#ebdeff',ink,4)
      if(!u)return
      at(0,-48*(1-u)**3,0,()=>{
        c.globalAlpha*=u
        c.clip(rect(-78,-91,156,182,16,tint(0,-91,0,91,'#362968','#5252ae','#ad75cf'),ink,4))
        for(let k=0;k<22;k++){
          oval((k*83+41*i)%147-73,(k*k*31+56*i)%172-86,2,2,'#e9f1ff')
        }
        // The endpoints align at the seams between the three sleeves.
        const y=[16,-29,7][i]
        path(['M-80 46L-48 -11L0 16L80 -6','M-80 -6L0 -29L55 23L80 18','M-80 18L0 7L45 -30L78 -12'][i],null,'#ffe391',5)
        for(const [x,v] of [[-48,-11],[55,23],[45,-30]].slice(i,i+1)){
          oval(x,v,6,6,'#fff')
        }
        spark(0,y,44+7*Math.sin(4*t+i),'#ffdc5a')
        spark(0,y,24,'#fffde3')
        spark(-37,55,12,'white')
        spark(33,-56,10,'white')
      })
    }
    oval(5,352,272,30,'#602b7a22')
    at(5,0,.083+.015*shine,()=>{
      rect(-276,-330,557,676,36,'#a871ce',ink,7)
      rect(-281,-343,558,676,36,tint(-210,-324,157,342,'#dec4fa','#b994ea','#f0c9fc','#b690e3'),ink,7)
      rect(-269,-330,534,650,27,null,'#fff5ff',3)
      rect(-231,-312,484,621,22,'#9772bf',ink,4)
      rect(-234,-319,484,620,20,'#f3edff',ink,4)
      rect(-249,-322,41,627,16,tint(-243,0,-207,0,...silver),ink,4)
      for(const y of [-243,-166,-44,34,164,241]){
        oval(-219,y,16,17,ink)
        rect(-299,y-11,81,22,11,tint(0,y-11,0,y+11,...silver),ink,4)
      }
      // Nine pockets. The six portraits stay in place while the middle row slides in.
      for(let col=0;col<3;col++)for(let row=0;row<3;row++){
        at(18+145*(col-1),-8+197*(row-1),0,()=>{
          c.scale(.87,.98)
          if(row===1)night(col)
          else portrait(col+(row===2?3:0))
        })
      }
      at(278,47,0,()=>{
        rect(-44,-39,88,78,23,tint(0,-39,0,37,'#ffcadc','#f894bd'),ink,5)
        oval(0,0,29,29,'#f59b42',ink,4)
        oval(0,-3,24,24,'#ffde68')
        spark(0,-5,21,'white')
      })
    })
    for(const [x,y,r] of [[-319,-160,32],[-322,-226,15],[310,-221,25],[334,143,39],[-313,308,20]]){
      spark(x,y,r*(1+.2*Math.cos(t*4+x)),r>27?'#74429c':'#f59668')
    }
    c.restore()
  }
})()
