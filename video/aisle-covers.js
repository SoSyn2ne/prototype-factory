// Local coordinates follow the shared opening and closing cameras in series.js.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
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
    function shadow(y,blur,draw) {
      c.save()
      c.shadowColor='#491f2e47'
      c.shadowOffsetY=y
      c.shadowBlur=blur
      draw()
      c.restore()
    }
    const glint=(x,y,r)=>group(x,y,0,r,()=>path('M0-1Q.1-.1.84 0Q.1.1 0 1Q-.1.1-.84 0Q-.1-.1 0-1','#fffff0'))
    return {group,path,box,oval,tint,shadow,glint}
  }

  window.pickwalk=(c,t)=>{
    c.save()
    const {group,path,box,oval,tint,shadow,glint}=tools(c)
    const steel='#183956', white='#fffef1', red='#dc4215'
    const copper=['#ffdd88','#f9ae4a','#b36229','#fff0b8']
    const coral=['#ffae73','#fd6736','#b13c23','#ffb280']
    const jade=['#9cefdc','#37b9af','#117877','#abffee']
    function parcel(x,y,height,colors,scale=1) {
      group(x,y,0,scale,()=>{
        const [light,base,side,tape]=colors
        group(0,-height,0,1,()=>{
          path('M0 0L-49-38H30L79 0Z',light)
          path('M30 0L-19-38H-2L47 0Z',tape)
          path('M0 0L-49-38V'+(height-38)+'L0 '+height+'Z',tint(-49,0,0,0,base,side))
          box(0,0,79,height,2,tint(5,0,65,height,light,base))
          box(30,0,17,19,1,tape)
          path('M1 1H77',null,'#fff9cd96',2)
          box(42,height-28,30,19,2,white)
          for(const u of [46,50,55,61,64,68]) box(u,height-25,u%2?3:1,10,0,steel)
          path('M-36 0L-32-4L-28 6M-32-4V12M-21 12L-17 8L-13 18M-17 8V24',null,'#48242277',3)
        })
      })
    }

    // The rack, floor markings and truck share a vanishing direction.
    group(-193,152,0,1,()=>{
      c.transform(1,-.24,0,1,0,0)
      shadow(8,19,()=>path('M-88-70H409L506 12H-4Z','#74390f43'))
      const post=tint(-8,0,9,0,steel,'#5e8da0','#275574',steel)
      for(const x of [-82,398]) box(x-8,-376,16,307,3,steel)
      for(const y of [-18,-166,-314]) {
        path('M-81 '+(y-65)+'h487l82 66H-1Z',tint(0,y-65,0,y,'#1b3851','#739aaa'))
        path('M-82 '+(y-66)+'l82 66v17l-82-66Z',steel)
        if(y!==-314) {
          for(let i=0;i<5;i++){
            const colors=(y===-18?[jade,copper,coral,copper,jade]:[coral,copper,jade,copper,coral])[i]
            const height=(y===-18?[71,97,83,65,104]:[88,69,94,101,76])[i]
            parcel(i*96+3,y-6,height,colors)
          }
        }
        box(-3,y,492,19,3,tint(0,y,0,y+19,'#ffb234','#ff7d1f','#b74a11'))
        box(-3,y+1,492,3,1,'#ffdd7f')
      }
      for(const x of [0,192,384,480]) group(x,0,0,1,()=>{
        box(-9,-319,18,331,3,post)
        box(-14,6,28,10,2,steel)
        for(let i=0;i<15;i++) oval(0,-305+21*i,2.7,4,steel)
      })
      path('M-79-344L-4-185M-79-206L-4-55M-79-206L-4-280M-79-84L-4-143',null,'#397195',10)
      for(let i=0;i<5;i++) {
        const x=48+i*96
        box(x-25,-175,50,49,7,steel)
        box(x-21,-172,42,41,4,i===2?'#a5bac5':white)
        c.textAlign='center'
        c.textBaseline='middle'
        c.font='bold 33px Arial'
        c.fillStyle=steel
        c.fillText(i+1,x,-149)
      }

      // The four collection points omit bay 3. Return to the packing bench.
      const route='M24 65H496C553 65 587 136 511 136H147'
      path(route,null,white,31)
      path(route,null,red,21)
      c.save()
      c.setLineDash([18,26])
      c.lineDashOffset=-t*105
      path(route,null,'#ffb752',5)
      c.restore()
      for(const x of [106,202,394,490]) {
        oval(x,65,16,16,red,white,5)
        oval(x,65,6,6,white)
      }
      path('M104 136L151 109V163Z',red,white,5)
      path('M158 129H143V143H158Z',red)
      path('M270 47L295 65L270 83M300 47L325 65L300 83',null,red,11)
    })

    // A loaded trolley rolls a short distance along the near side of the aisle.
    const roll=9*Math.sin(2.4*t)
    group(-229+roll,281-.24*roll,0,1,()=>{
      c.transform(1,-.24,0,1,0,0)
      shadow(5,12,()=>oval(5,11,112,18,'#753d213d'))
      for(const x of [-35,71]) {
        oval(x,0,21,23,steel)
        oval(x-3,0,11,13,'#7098ac')
        oval(x-4,0,5,6,white)
      }
      path('M-60-23L-99-68V-211Q-99-227-84-227H-45',null,steel,14)
      path('M-100-80V-204',null,'#87b0bb',4)
      box(-94,-238,63,22,10,red)
      path('M-61-18L-112-68H48L105-18Z',steel)
      box(-63,-37,172,21,6,tint(0,-37,0,-16,'#ffd470','#ff7531',red))
      parcel(-28,-38,63,copper,1.52)
      parcel(-20,-135,64,coral,1.16)
    })
    glint(-248,-261,25+5*Math.sin(3*t))
    glint(275,-325,34+7*Math.cos(3*t))
    c.restore()
  }

  window.shotorder=(c,t)=>{
    c.save()
    const {group,path,box,oval,tint,shadow,glint}=tools(c)
    const white='#fffdf3', wine='#722348', ink='#3b2033', skin='#ffc49e'
    const wave=Math.sin(2.6*t)
    function flower(x,y,r,petal) {
      group(x,y,0,r,()=>{
        for(let i=0;i<5;i++) group(0,0,i*2*Math.PI/5,1,()=>oval(0,-.56,.45,.59,petal))
        oval(0,0,.37,.37,'#ffb52e')
        oval(-.08,-.1,.17,.17,'#ffeab2')
      })
    }
    function face(style) {
      const elder=style==='grandmother', bride=style==='bride'
      const hair=elder?tint(-54,-67,38,6,'#fffae8','#d9cfda','#ada6bb'):tint(-38,-66,33,14,'#754239',ink,'#281627')
      if(elder||bride) oval(6,-71,40,34,hair)
      oval(0,-12,72,72,hair)
      for(const s of [-1,1]){
        oval(65*s,10,12,17,skin)
        if(bride||elder) oval(68*s,26,7,8,white,'#eeb966',2)
      }
      oval(0,7,64,62,tint(-18,-43,12,68,'#ffdfa8',skin,'#f09378'))
      path('M-65 3Q-32-2-16-44Q13-4 66-9L56-52Q6-102-54-53Z',hair)
      path('M-54-26Q-39-49-26-51M0-59Q14-41 36-37',null,'#fffce343',5)
      for(const s of [-1,1]) {
        group(26*s,13,0,1,()=>{
          oval(s*14,17,13,7,'#ec686989')
          path('M-11 1Q0-13 11 1',null,ink,5)
          if(elder) oval(0,0,21,19,'#fff9d432',wine,4)
        })
      }
      if(elder) path('M-6 11Q0 7 6 11M-48 10L-64 4M48 10L64 4',null,wine,4)
      path('M-14 35Q0 49 14 35',null,'#913637',5)
      if(bride) {
        for(let j=-3;j<=3;j++) oval(j*13,-73+j*j*1.5,7,7,white)
        flower(-56,-47,17,'#ff86a7')
      }
    }
    function bouquet() {
      path('M-12 42L-43-29L2-8L48-29L13 45Z','#347664')
      for(let i=0;i<8;i++) group(0,0,i*.77,1,()=>{
        oval(0,-44,12,30,i%2?'#407459':'#6fad82')
      })
      flower(-31,-22,25,'#ffa6b3')
      flower(8,-33,24,'#ff697c')
      flower(34,-3,24,'#ffe7bf')
      flower(-23,13,25,'#fff6df')
      flower(6,2,27,'#d83266')
      path('M0 38Q-40 10-37 47Q-36 65 0 42Q39 65 38 44Q37 22 0 38Z','#df4370')
      oval(0,40,9,10,'#ff7392')
    }
    // Two separate exposures, with the family portrait coming to the front.
    group(18,-10,.14+.024*wave,1,()=>{
      shadow(15,26,()=>box(-273,-225,546,484,9,white))
      box(-254,-207,508,405,4,tint(-196,-207,260,173,'#b45772','#fb9a88'))
      for(const x of [-211,214]) flower(x,-165,30,'#ffc7ac')
    })
    group(-13,3,-.115+.015*wave,1,()=>{
      shadow(11,21,()=>box(-285,-234,570,490,9,white))
      const photo=box(-266,-215,532,402,3,tint(-4,-215,0,175,'#b3486b','#fe999b','#ffd89f'))
      c.save()
      c.clip(photo)
      oval(13,29,212,226,'#ffecc343')
      for(const side of [-1,1]) group(0,0,0,1,()=>{
        c.scale(side,1)
        path('M120-226Q208-203 272-85',null,'#547864',9)
        for(const k of [0,1,2]) group(157+k*39,-203+k*35,-.76,1,()=>oval(0,0,14,31,'#477664'))
        flower(230,-186,26,'#ffd8be')
        flower(194,-184,17,'#fff8e1')
        flower(243,-148,21,'#ff93a1')
      })
      // Midnight suit and satin lapels.
      group(160,-61,-.06,1,()=>{
        path('M-111 300L-98 134Q-93 86-30 75H33Q97 87 103 129L117 300Z',tint(-94,100,89,188,'#554769','#242039','#42334d'))
        path('M-37 73L3 205L38 73Z',white)
        path('M-28 46H29V80L0 98L-28 80Z',skin)
        for(const s of [-1,1]) group(0,0,0,1,()=>{
          c.scale(s,1)
          path('M38 70L68 104L50 117L65 125L0 213Z','#605578')
          path('M0 102L29 87Q39 104 30 120Z',ink)
        })
        oval(0,103,10,10,wine)
        flower(65,143,15,'#ffb8af')
        face('groom')
      })
      // Sheer veil behind the bride, gathered sleeves and a hand-tied bouquet.
      group(1,-44,.025,1,()=>{
        path('M-54-56Q0-114 55-58L134 219H-153Z','#fffef2ac',white,4)
        path('M-26 45H26V76Q84 79 99 149L-93 149Q-79 81-26 76Z',skin)
        path('M-115 272L-80 104Q-45 132 0 102Q44 130 80 104L116 272Z',tint(-82,95,0,240,'#fffeee','#fffbfc','#e8cdde'))
        for(const s of [-1,1]) oval(s*80,159,34,58,white)
        for(let j=-4;j<=4;j++) oval(j*10,96-j*j*.8,5,5,white)
        face('bride')
        group(9,187,.08,1,bouquet)
      })
      // Grandmother's silver bun, round glasses and crossed silk collar.
      group(-156,3,.055,1.06,()=>{
        path('M-110 220L-101 145Q-96 82-29 70H28Q97 81 102 147L106 220Z',tint(-102,80,52,187,'#d95884',wine,'#a93060'))
        path('M-30 43H30V80L0 115L-30 80Z',skin)
        path('M-33 69L12 121M33 69L-59 185',null,'#ea7d87',24)
        path('M-28 66L12 111M27 66L-59 176',null,white,9)
        path('M-12 123Q39 99 37 123Q36 141-12 128L36 196H13L-15 128Z','#ffad98')
        flower(-12,124,13,'#ffe3a9')
        face('grandmother')
      })
      c.restore()
      path('M-20 219C-21 202-4 202 0 214C7 199 25 204 19 219Q15 228 0 237Q-18 226-20 219Z','#da466e')
    })
    glint(273,-222,38+11*wave)
    glint(-281,187,30-7*wave)
    for(const side of [-1,1]) group(side*285,side*69+15*wave,side*.5+.35*wave,1,()=>{
      path('M-22-7Q-13-22-1-12Q10-29 23-14Q29 1 2 20Q-21 15-22-7Z',tint(-12,-16,20,14,'#ff8997','#d33960'))
    })
    c.restore()
  }
})()
