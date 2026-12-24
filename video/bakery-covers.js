// Fruit illustrations for the bakery and die-cut sticker films.
;(() => {
  const tau = 2 * Math.PI
  function studio(c) {
    c.lineCap = c.lineJoin = 'round'
    const group = (x,y,angle,scale,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    const paint = (p,fill,stroke,width) => {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
    }
    const path = (d,...colors) => paint(new Path2D(d),...colors)
    const oval = (x,y,rx,ry,...colors) => {
      const p = new Path2D()
      p.ellipse(x,y,rx,ry,0,0,tau)
      paint(p,...colors)
    }
    const grad = (g,colors) => {
      colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const light = (x,y,a,b,...colors) => grad(c.createLinearGradient(x,y,a,b),colors)
    const glow = (x,y,r,...colors) => grad(c.createRadialGradient(x,y,0,x,y,r),colors)
    const shadow = (blur,dy,color,draw) => {
      c.save()
      c.shadowColor = color
      c.shadowBlur = blur
      c.shadowOffsetY = dy
      draw()
      c.restore()
    }
    const leaf = (x,y,a,s) => group(x,y,a,s,() => {
      path('M0 0Q5 -60 87 -36Q62 18 0 0',light(46,-43,58,5,'#a4de58','#3da152','#08735a'))
      path('M0 0Q15 -19 77 -34Q35 -18 0 0','#ceec8b')
    })
    const berry = () => {
      path('M-54 -13C-59 -76 59 -76 54 -13C50 30 21 67 0 67S-50 30 -54 -13',
        glow(-24,-24,92,'#ff9876','#ff3c45','#d90936','#960c31'))
      for(let row=0;row<6;row++){
        const n=[5,6,5,4,3,2][row]
        for(let j=0;j<n;j++){
          const x=(j-(n-1)/2)*17
          group(x,row*15-27,-x/80,1,() => {
            oval(0,0,3,5,'#a3143088')
            oval(-.6,1.7,1.7,3.3,'#ffd79c')
          })
        }
      }
      path('M-46 -7Q-45 -25 -34 -29',null,'#fff9dc98',6)
      for (const a of [-2.76,-1.93,-.93,.07,.68,2.35]) leaf(0,-45,a,.48)
    }
    const glint = (x,y,s) => group(x,y,0,s,() => {
      path('M0 -30Q3 -2 22 0Q3 2 0 30Q-3 2 -22 0Q-3 -2 0 -30','#fffdf2')
    })
    return {group,path,oval,light,glow,shadow,leaf,berry,glint}
  }

  window.cake = (c,t) => {
    c.save()
    const {group,path,oval,light,glow,shadow,berry,glint} = studio(c)
    const ivory = '#fff9e9'
    group(-26,0,0,1,() => {
      // Porcelain rim, reflected light and the foot of the cake.
      shadow(28,20,'#88213d38',() => oval(0,176,349,139,'#d18c8c'))
      oval(0,166,353,139,light(0,166,0,308,'#fcddd1','#fffbf8','#e6aeac'))
      oval(0,155,353,137,light(-370,4,347,189,'#fff','#ffefde','#fff'),ivory,6)
      oval(0,155,321,118,'#edc3bb','#ffdcab',4)
      const cross = (...colors) => light(-280,0,280,0,...colors)
      const sponge = cross('#d8843b','#ffd188','#ffc479','#ec994b','#ba572f')
      const cream = cross('#efd2b8','#fffdf3',ivory,'#fff1de','#e5b7a4')
      const band = (y,h,color) => group(0,y,0,1,() => {
        path('M-280 0V'+h+'a280 104 0 0 0 560 0V0Z',color)
        oval(0,0,280,104,color)
      })
      for (const y of [57,-83]) {
        band(y,86,sponge)
        // Toasted crumb pores follow the curve of the cut face.
        for(let i=0;i<148;i++){
          const a=i*2.39996
          const x=276*Math.sin(a), v=104*Math.abs(Math.cos(a))
          const r=1.9+1.4*Math.cos(i*5)
          oval(x,y+v+7+i*37%71,r,r*.82,i%3?'#b9561c42':'#ffefd488')
        }
        band(y-54,58,cream)
      }
      for(let i=-4;i<=4;i++){
        const angle=i*.35
        group(277*Math.sin(angle),100*Math.cos(angle)+41,0,1,()=>{
          c.scale(Math.cos(angle),1)
          path('M-34 0C-37 -13 -16 -36 0 -36S37 -13 34 0Q0 20 -34 0',
            light(0,-35,0,6,'#d41433','#ff6966','#ea263c'))
          path('M-20 -1Q0 -49 20 -1Q0 9 -20 -1','#ffbe9c')
          path('M-5 1L0 -18L6 1','#ffead7')
          for (const u of [-26,-20,20,26]) oval(u,Math.abs(u)-35,1.7,2.3,'#ffd68d')
        })
      }
      // A scalloped skirt of icing overlapping the upper sponge.
      for(let i=-6;i<=6;i++){
        const a=i*.25
        const rx=13+33*Math.cos(a)
        const x=272*Math.sin(a),y=-88+102*Math.cos(a)
        oval(x,y,rx,26+9*Math.cos(4*i),cream)
      }
      oval(0,-137,280,105,light(0,-239,0,-26,'#fff8ec','#fff','#ffefdc'))
      const piped = () => {
        oval(6,-3,51,19,'#c1725033')
        const swirl='M14 -89C4 -60 -53 -72 -52 -21C-52 21 53 19 52 -24C50 -54 10 -50 14 -89'
        path(swirl,light(-48,-42,43,-9,'#f3d1b6','#fff','#fee9d6','#eca680'))
        path('M14 -89C-8 -41 -52 -51 -40 -4C-42 -35 11 -26 14 -89',ivory)
        path('M14 -89C4 -31 -37 -28 -15 7C-26 -29 31 -18 14 -89',
          light(-20,-28,18,0,'#f4d7be','#fff','#fff7ed'))
        path('M14 -89C9 -52 46 -25 11 10C66 -13 11 -59 14 -89',ivory)
      }
      const toppings=Array.from({length:12},(_,i)=>{
        const a=i*tau/12
        return {x:221*Math.sin(a),y:-136+78*Math.cos(a),fruit:i%2}
      }).sort((a,b)=>a.y-b.y)
      for(const {x,y,fruit} of toppings) {
        if(fruit){
          oval(x+8,y,56,16,'#c83d3340')
          group(x,y-52,x/740,.97,berry)
        } else group(x,y,0,1,piped)
      }
    })
    // Small coral kitchen timer.
    group(212,185+5*Math.sin(2.6*t),.18+.04*Math.sin(2*t),1,() => {
      const enamel = light(-100,-140,124,114,'#ffc3a8','#ff655f','#ea304a','#99233b')
      path('M-9 -128V-161H9V-128',enamel)
      path('M-27 -150Q-36 -166 -24 -175H24Q36 -166 27 -150Z',enamel)
      shadow(21,12,'#6d203960',()=>oval(9,5,143,143,enamel))
      oval(0,0,140,140,glow(-61,-94,236,'#ffccac','#ff6a60','#e01b40'),'#ffae93',3)
      oval(0,0,119,119,light(0,-120,0,117,'#f9dec9','#fffdf6','#fff4e1'),'#bd2c40',5)
      for(let i=0;i<12;i++) group(0,0,i*tau/12,1,() => path('M0 -102V-89',null,'#66303c',i%3?5:9))
      group(0,0,-1.24+.033*t,1,()=>path('M0 0V-59',null,'#523041',16))
      group(0,0,.61+.4*t,1,()=>path('M0 9V-79',null,'#523041',10))
      group(0,0,2.31+2.4*t,1,()=>path('M0 19V-91',null,'#ec3848',4))
      oval(0,0,13,13,'#ed3a45')
      oval(-2,-2,5,5,'#ffdac5')
    })
    glint(277,-222,1.1+.25*Math.sin(t*4))
    glint(-317,-244,.68+.22*Math.sin(t*4+1))
    c.restore()
  }

  window.sticker = (c,t) => {
    c.save()
    const {group,path,oval,light,glow,shadow,leaf,berry,glint} = studio(c)
    const paper = 'M-213 -301H213Q249 -301 249 -265V181L130 301H-213Q-249 301 -249 265V-265Q-249 -301 -213 -301Z'
    const mandarin = 'M-30 -74C-112 -61 -112 84 0 84C110 84 109 -60 30 -74Q39 -93 70 -101Q22 -129 -8 -95L-24 -102Z'
    const die = (x,y,a,s,d,draw) => group(x,y,a,s,() => {
      shadow(8,6,'#37505149',()=>path(d,'white','white',24))
      draw()
    })
    group(-65,2,-.187+.015*Math.cos(t*2),1,()=>{
      shadow(26,19,'#84482147',()=>path(paper,'#9dcaba','#9dcaba',8))
      path(paper,light(-182,-301,274,301,'#f6fff4','#ccf5de','#96dacc'),'#fff',6)
      die(-118,-182,-.17,.96,'M-10 -48Q7 -72 45 -65Q65 -88 76 -62T88 -30Q89 11 40 46Q-1 73 -41 59Q-70 80 -82 55T-79 23Q-73 -35 -10 -48',()=>{
        path('M-10 -48Q7 -72 45 -65Q65 -88 76 -62T88 -30Q89 11 40 46Q-1 73 -41 59Q-70 80 -82 55T-79 23Q-73 -35 -10 -48',
          glow(-27,-25,109,'#fff68b','#ffdd28','#ffae13'))
        leaf(-18,-39,.32,.88)
        path('M-58 8Q-54 -8 -41 -12',null,'#fffcd5',9)
        for(let i=0;i<5;i++) oval(17+i*8,22-(i%3)*12,3,4,'#ea9518')
      })
      group(113,-183,.15,.9,()=>path(mandarin,'#a0dcca','#91cdbd',4))
      die(-120,12,-.14,.94,'M-86 -51H85Q102 79 0 79Q-101 79 -86 -51',()=>{
        path('M-86 -51H85Q102 79 0 79Q-101 79 -86 -51','#218859')
        path('M-79 -51H78Q85 65 0 65Q-88 65 -79 -51','#a9eb7d')
        path('M-71 -51H71Q77 53 0 53Q-78 53 -71 -51',light(0,-51,0,55,'#ff8667','#fa3549'))
        for(let i=-2;i<=2;i++) group(0,-47,i*.52,1,()=>oval(0,49,4,8,'#5b2b38'))
        path('M-55 -34H-23',null,'#ffc0ab',6)
      })
      die(109,21,.24,1.08,'M-54 -13Q-72 -45 -51 -66L-16 -62Q-2 -104 27 -78L27 -62Q88 -75 54 -13C43 34 23 67 0 67S-51 26 -54 -13',berry)
      die(-112,190,.25,.87,'M-77 -18L-54 -30L-15 -91Q56 -113 78 -71L37 -70L64 -23Q113 40 61 76Q8 102 -4 48Q-21 102 -79 67Q-113 35 -77 -18',()=>{
        path('M-54 8Q-23 -28 -12 -89Q12 -41 55 6',null,'#217557',9)
        leaf(-15,-87,.64,1)
        for(const x of [-49,48]){
          oval(x,31,46,47,glow(x-20,4,76,'#ff8978','#ec1d45','#9b0f3a'))
          oval(x-21,15,7,11,'#fff3d7')
        }
      })
      die(75,181,-.35,.83,'M0 -81a81 81 0 1 0 .01 0Z',()=>{
        oval(0,0,81,81,'#fd8b21')
        oval(0,0,73,73,'#fff4c3')
        for(let i=0;i<8;i++) group(0,0,i*tau/8,1,()=>{
          path('M-4 -13L-22 -52Q-29 -65 0 -65T22 -52L4 -13Q0 -7 -4 -13',light(0,-60,0,-9,'#ff9519','#ffcb45'))
          path('M-11 -53L-6 -34',null,'#ffe677',4)
        })
      })
      shadow(12,4,'#1d666c46',()=>path('M130 301Q149 266 138 218Q127 162 187 174Q229 185 249 181Z',
        light(137,181,200,242,'#abdfce','#fff','#d9f4e9','#89c2b1')))
    })
    const lift=.5-.5*Math.cos(2.25*t)
    group(201+19*lift,-133-25*lift,.21*lift-.08,1.55+.065*lift,()=>{
      shadow(18,16+9*lift,'#80461650',()=>path(mandarin,'#fff','#fff',21))
      oval(0,4,87,81,glow(-31,-31,140,'#ffda51','#ff9e17','#ff7219','#e45616'))
      path('M-63 -12Q-58 -31 -41 -38',null,'#ffed9a',10)
      for(let i=0;i<18;i++) {
        const r=6*Math.sqrt(i),a=i*2.39996
        const x=41+r*Math.sin(a), y=25+r*Math.cos(a)-.55*(x-41)
        oval(x,y,1.7,2.1,'#d5591777')
        oval(x-.5,y+1.6,1.25,.72,'#ffdc6d')
      }
      path('M-4 -65L-17 -94',null,'#47753e',9)
      leaf(-5,-68,-.05,.88)
    })
    glint(285,92,1+.26*Math.cos(t*4))
    glint(-332,134,.7+.17*Math.sin(t*4))
    c.restore()
  }
})()
