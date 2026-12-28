// Illustrated in the local coordinates used by the opening and closing cameras.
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
    function paint(p,fill,stroke,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function gradient(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shadow(color,blur,y,draw) {
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=y
      draw()
      c.restore()
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    return {group,path,box,oval,gradient,shadow}
  }

  window.papercutroom=(c,t)=>{
    c.save()
    const {group,path,box,oval,gradient,shadow}=tools(c)
    const ink='#163957',white='#fffef6',blue='#1b6ba6'
    const wave=Math.sin(2*t)
    function bed() {
      box(-108,-218,216,436,12,'#b36636',ink,4)
      box(-107,-218,214,23,8,'#ffc479',ink,4)
      box(-101,-198,202,409,13,'#dae8f1',ink,4)
      group(0,-148,-.065,()=>{
        shadow('#28467368',7,6,()=>box(-77,-37,154,74,13,white,ink,4))
        path('M-69 -24Q-50 -32 -24 -27M63 -23L66 -10M-58 29L-50 23M51 25L66 30',null,'#bad2e4',4)
      })
      group(0,0,0,()=>{
        c.clip(box(-104,-97,208,303,13,gradient(-96,-66,80,197,'#84d9f2','#3399db',blue),ink,5))
        for(let i=-110;i<210;i+=45){
          box(i,-100,19,320,0,'#bceefd64')
          box(-110,i,220,19,0,'#bceefd64')
          box(i+27,-100,3,320,0,'#1244815a')
          box(-110,i+27,220,3,0,'#1244815a')
        }
        path('M-96 185Q-17 202 94 182M-93 92V33',null,'#2268a2',4)
      })
      box(-107,-106,214,52,10,'#c8f1fa',ink,4)
      path('M-95 -93H92',null,white,5)
      group(32,-75,.21,()=>{
        shadow('#1234524a',6,6,()=>box(-39,-39,78,78,14,'#ffa936',ink,4))
        for(let n=0;n<8;n++) group(0,0,n*Math.PI/4,()=>oval(0,-16,6,12,white))
        oval(0,0,9,9,'#f06f2c')
      })
    }
    function desk() {
      box(-130,-63,260,126,7,'#ca7b47',ink,4)
      box(-130,-63,260,117,7,gradient(0,-58,0,62,'#ffd89b','#f7b66d'),ink,4)
      path('M-114 -49H53M-51 38H106M-104 7H-55M17 18H109',null,'#c16a383d',3)
      box(-59,-34,116,67,4,'#e6e8e7',ink,4)
      path('M-59 -36L-62 -56H59L56 -36Z','#639bd1',ink,4)
      for(let i=0;i<3;i++) for(let j=0;j<10;j++) box(-50+10*j,-26+10*i,8,7,1,ink)
      box(-19,8,36,18,3,'#b3c8d4',ink,2)
      oval(92,5,14,22,white,ink,3)
      path('M92 -13V-5',null,ink,3)
      oval(-95,-22,24,24,'#ffecc8',ink,3)
      for(let n=0;n<7;n++) group(-95,-22,n*.898,()=>{
        path('M0 0Q-15 -10 0 -31Q15 -10 0 0Z',n%2?'#58a275':'#8cc951','#235449',2)
      })
      oval(-95,-22,6,6,'#cef76f')
      path('M-101 36L-75 5',null,'#eb512c',7)
    }
    group(-26,-12,-.115+.012*wave,()=>{
      shadow('#15375140',32,19,()=>box(-268,-319,536,638,5,'#9db4c7'))
      box(-268,-324,536,638,5,white)
      for(let i=-320;i<320;i+=22){
        if(Math.abs(i)<268) box(i,-324,1.5,638,0,'#cae1f2')
        box(-268,i,536,1.5,0,'#cae1f2')
      }
      path('M-239 -258V186M-244 -246L-239 -258L-234 -246M-244 174L-239 186L-234 174M-251 -258H-220M-251 186H-220',null,blue,3)
      path('M-206 -277V-298M16 -277V-298M-206 -288H16M-193 -294L-206 -288L-193 -282M3 -294L16 -288L3 -282',null,blue,3)
      // At the same scale, the 200 × 100 bed and 120 × 60 desk both have a 2:1 footprint.
      group(-95,-36,0,bed)
      group(140,-125,Math.PI/2,desk)
      c.setLineDash([10,10])
      box(-214,-266,238,460,4,null,ink,3)
      box(65,-266,150,282,4,null,ink,3)
      c.setLineDash([])
    })
    group(-62,279,.10+.016*wave,()=>{
      shadow('#5431234a',14,10,()=>box(-253,-40,506,84,9,'#b76927',ink,4))
      box(-253,-43,506,80,9,gradient(0,-43,0,34,'#ffed93','#ffb32b'),ink,4)
      for(let n=0;n<=100;n++) box(-236+4.44*n,-42,n%5?1.6:3,n%5?12:n%10?22:33,0,ink)
      oval(231,10,11,11,'#cde8f5',ink,3)
      path('M-235 23H197',null,'#fff3b8',4)
    })
    group(201,122+16*wave,-.31,()=>{
      const open=.22+.113*Math.sin(6*t)
      for(const side of [-1,1]) group(0,0,side*open,()=>{
        c.scale(side,1)
        shadow('#11345544',12,8,()=>{
          path('M-6 83Q-25 8 -7 -102L8 -180Q22 -138 12 13L-16 88Z',gradient(-12,0,14,0,'#91a5bb','#e8fcff','#536c80'),ink,4)
          path('M-2 32L-26 82',null,ink,28)
          oval(-26,117,35,46,null,ink,29)
        })
        path('M-2 32L-26 82',null,'#f45a27',19)
        oval(-26,117,35,46,null,'#f45a27',20)
        path('M-60 122Q-64 90 -38 76M-4 -26L9 -148',null,'#fff0cbb8',5)
      })
      oval(0,0,15,15,'#fdd57c',ink,4)
      path('M-6 3L6 -3',null,ink,4)
    })
    c.restore()
  }

  window.tankstone=(c,t)=>{
    c.save()
    const {group,path,box,oval,gradient,shadow}=tools(c)
    const ink='#0a424c',glass='#e8fffb'
    const sway=Math.sin(t*2)
    const spread=.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(t-.65)/1.15)))
    function fern(x,y,size,angle,light,dark) {
      group(x,y,angle+.047*Math.sin(2*t+x),()=>{
        c.scale(size,size)
        path('M0 0Q-13 -99 0 -187',null,dark,5)
        for(let n=0;n<6;n++) for(const side of [-1,1]) {
          group(-6,26*n-151+side*6,side*(.62+.105*n),()=>{
            c.scale(side,1)
            path('M0 0Q-20 -27 4 -53Q21 -16 0 0Z',gradient(0,-51,0,0,light,dark))
            path('M0 -3L2 -41',null,'#ffffb46e',2)
          })
        }
        oval(0,-189,10,21,light)
      })
    }
    function grass(x,y,size) {
      for(let i=-3;i<=3;i++) group(x,y,i*.17+.025*Math.sin(i+t*2),()=>{
        c.scale(size,size*(1+.19*Math.sin(i*12.7+x)))
        path('M0 0C-45 -159 18 -182 -12 -269C51 -175 -14 -124 10 0Z',gradient(0,-268,0,-26,'#e1f877','#46b55e','#016359'))
        path('M5 -16Q-18 -102 1 -172',null,'#e8ffc387',3)
      })
    }
    function stone(x,y,sx,sy,profile,rear=false) {
      oval(x,y,84*Math.abs(sx),15*sy,'#67453855')
      group(x,y,0,()=>{
        c.scale(sx,sy)
        const shape=path(profile,gradient(-61,-206,29,-3,'#b6cfc3','#526e75','#203c4b'),ink,4)
        c.clip(shape)
        path('M-97 -25L-37 -118L-51 -110L-7 -182L10 -235H-96Z','#cae8cc9c')
        path('M-93 -28L-33 -68L-44 -69L-3 -141L-22 -123L7 -190L-16 -174L-95 -34Z','#698981')
        path('M6 -228L33 -135L22 -135L55 -76L43 -82L75 -12L105 -1V-230Z','#193847ac')
        path('M-75 -12L-9 -51L-23 -48L32 -115L20 -70L44 -79L14 -16L55 -28L64 2H-85Z','#112d423f')
        path('M-76 -56L-37 -96L-42 -84L-18 -112M-66 -44L-41 -63M-15 -133L0 -156M-18 -20L4 -46',null,'#e3f3da8c',4)
        path('M-17 -180L14 -148L13 -128L37 -103M-56 -117L-29 -108L-33 -74',null,'#16394794',3)
        for(let i=1;i<=62;i++) oval((i*83)%150-75,-(i*i*23)%183,1+i%3,1.8,i%3?'#fcffe743':'#001f3563')
        if(rear){ c.fillStyle='#8eeae344'; c.fill(shape) }
      })
    }
    shadow('#064c5554',37,22,()=>box(-327,-244,654,517,20,ink))
    box(-328,-244,656,499,16,gradient(-322,-226,297,239,'#a2e6e6',glass,'#75adbd'),ink,7)
    group(0,0,0,()=>{
      c.clip(box(-316,-205,632,445,8))
      box(-316,-205,632,445,0,gradient(0,-205,0,176,'#97ffef','#16bfc2','#087184','#044659'))
      for(let n=0;n<6;n++) group(-131+n*115+9*sway,-207,.38,()=>{
        box(0,0,n%2?22:68,385,0,gradient(0,0,0,385,'#ffffcb66','#fff0'))
      })
      for(let i=0;i<35;i++) oval(-315+(i*81)%630,-176+(i*i*27)%284+5*sway,i%3+1,i%3+1,'#e5ffcb90')
      for(const side of [-1,1]) group(0,0,0,()=>{
        c.scale(side,1)
        fern(286,112,1.3,-.19,'#036b6f','#024551')
        fern(138,123,.82,.04,'#178083','#056378')
        grass(281,117,side===1?.71:1.07)
        fern(190,111,side===1?1.23:.81,-.13,'#f5de75','#fb7556')
        fern(208,149,.85,-.24,'#c4f269','#159b67')
        fern(280,159,1,-.14,'#cefc81','#24894b')
      })
      path('M-320 94Q-190 137 6 112Q162 96 320 78V249H-320Z',gradient(0,105,0,235,'#f0ad5a','#ffe8aa','#ca844b'))
      path('M-321 194Q-124 237 76 198T321 177V245H-321Z','#cc734143')
      for(let i=1;i<=220;i++) {
        oval((393.08*i)%636-318,119+(i*11+i*i*27)%115,i%4+1,1+i%2,i%3?'#90452268':'#fffbce')
      }
      const slope='M-86 -15L-78 -83L-39 -157L9 -213L30 -206L62 -113L65 -73L85 -23L68 -5L-16 0L-63 -4Z'
      const crag='M-90 -18L-80 -96L-52 -121L-37 -174L6 -189L43 -178L64 -105L75 -86L83 -21L58 -4L-43 0Z'
      const low='M-86 -28L-68 -75L-65 -113L-23 -141L8 -158L57 -133L82 -60L90 -18L58 -4L-41 0L-74 -6Z'
      // A straight-on view hides the two smaller rocks until they move into the gaps.
      stone(-224+108*spread,151,-.51,.61,low,true)
      stone(-8+122*spread,153,.54,.72,crag,true)
      stone(-224,169,.79,.9,crag)
      stone(-8,183,.93,1.25,slope)
      stone(225,172,-.79,.94,low)
      grass(-289,176,.39)
      fern(298,191,.52,-.47,'#ebfb91','#17995e')
      for(const [x,y] of [[-117,182],[63,190],[148,165],[-262,178]]) group(x,y,0,()=>{
        for(let n=-2;n<=2;n++) group(0,0,n*.5,()=>oval(0,-11,5,17,n%2?'#0f9169':'#73c444'))
      })
      for(const [x,y,r] of [[-146,-36,8],[-133,-120,13],[-107,-158,6],[91,-53,10],[121,-117,7],[107,-171,5],[267,-96,11]]){
        group(x+6*Math.sin(t*2+x),y-11*(t%12),0,()=>{
          oval(0,0,r,r,'#d3ffff2b','#e4fffbc4',2)
          oval(-r*.27,-r*.41,r*.29,r*.23,glass)
        })
      }
      box(-310,-194,14,376,6,'#d7fffa4f')
      box(294,-193,16,411,6,'#eaffff40')
    })
    box(-327,-257,654,42,12,gradient(0,-257,0,-215,'#51828a',ink,'#123643'),ink,5)
    path('M-311 -246H309M-310 -205H311M-316 246H318',null,glass,5)
    path('M-286 -199H-184M-175 -199H-144M78 -199H262M-305 -178V-120M304 133V217',null,'#edffffb0',6)
    box(-310,258,620,5,2,'#69b5b7')
    c.restore()
  }
})()
