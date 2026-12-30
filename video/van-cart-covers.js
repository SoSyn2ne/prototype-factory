// Animated opener and closing mark for two hands-on demos.
;(() => {
  function kit(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function place(x,y,a,paint) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      paint()
      c.restore()
    }
    function shape(p,fill,stroke=ink,w=6) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.lineWidth=w; c.strokeStyle=stroke; c.stroke(p) }
      return p
    }
    function rect(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return shape(p,...style)
    }
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return shape(p,...style)
    }
    function shade(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const path=(d,...style)=>shape(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function star(x,y,s,t) {
      place(x,y,.22*Math.sin(t*3+x),()=>{
        const scale=s*(1+.18*Math.cos(4*t+y))
        c.scale(scale,scale)
        path('M0 -24 Q4 -3 19 0 Q3 4 0 24 Q-4 4 -19 0 Q-3 -4 0 -24Z','#ffdc58',ink,3)
      })
    }
    return {place,rect,oval,shade,path,line,star}
  }

  window.vanparts=(c,t)=>{
    c.save()
    const ink='#102f4e', orange='#ff6d22'
    const {place,rect,oval,shade,path,line,star}=kit(c,ink)
    oval(-9,242,312,43,'#31688b21',null)
    oval(-5,240,267,28,'#21497324',null)
    // A service van with the side door slid back, shelves and a pull-out bin.
    place(-28,-44,0,()=>{
      for(const x of [-187,143]) {
        oval(x,180,64,64,'#203d5d',ink,8)
        oval(x,180,39,39,'#9dbfda')
        oval(x,180,15,15,'#eafaff')
      }
      path('M-279 163 V54 Q-279 32 -249 4 L-204 -106 Q-194 -128 -160 -128 H-111 V-142 Q-111 -165 -80 -165 H170 Q211 -165 211 -119 V162Z',
        shade(0,-155,0,163,'#ffffff','#e6f4fc','#a9c8dc'),ink,8)
      path('M-222 -1 L-187 -92 Q-184 -99 -171 -99 H-140 V-1Z',shade(-174,-99,-157,0,'#4e9ab9','#83dff0'))
      line('M-192 -26L-172 -72M-174 -37L-166 -55','#dbf9ff',8)
      line('M-110 -129V137','#759bb3',5)
      rect(-130,-199,81,32,12,ink)
      rect(-73,-199,176,32,12,'#80a3bd')
      rect(-87,-219,205,28,12,'#c4dbeb')
      rect(-97,-145,259,289,20,'#28516d')
      rect(-79,-124,223,155,12,ink,null)
      for (let i=0;i<3;i++) {
        rect(-67+70*i,-101,57,56,6,[orange,'#57d2d2','#fdba44'][i])
        rect(-53+70*i,-87,29,9,3,'#fff',null)
      }
      rect(-87,-46,243,17,5,'#9cbdd1')
      path('M-275 43H-110V89H-276Z',orange,null)
      rect(-290,117,158,45,12,'#608ba5')
      rect(-283,49,36,32,10,'#ffdd76')
      rect(-176,16,34,12,6,ink,null)
      rect(177,-39,36,85,13,'#ee5535')
      rect(178,-8,34,20,2,'#ffcd75')
    })
    // Forged spanner pivots around its handle.
    place(114,101,.48+.065*Math.sin(2.6*t),()=>{
      path('M-23 -196 C-92 -219 -90 -298 -40 -322 V-259 L0 -236 L40 -259 V-322 C94 -294 93 -220 23 -196 L31 27 Q30 64 0 64 Q-32 64 -31 27Z',
        shade(-63,0,65,0,'#799ab4','#cae6f6','#fff','#90afc6'),ink,9)
      line('M-8 -175L-9 -20','#91aec4',13)
      line('M-55 -293Q-63 -250 -34 -231','#fff',8)
    })
    path('M-132 94 L-85 32 H200 L256 94 V191 H-132Z','#bd4519',ink,8)
    path('M-132 94 H256 L228 222 Q225 246 203 246 H-83 Q-107 246 -111 223Z',
      shade(0,109,0,243,'#ff9939',orange,'#e14d15'),ink,8)
    rect(-142,80,409,38,11,'#ff9d47',ink,7)
    line('M-119 93H241','#ffca78',7)
    for(const x of [-79,196]) line(`M${x} 142l${x<0?11:-11} 72`,'#bd3e12',11)
    rect(-33,144,185,72,11,'#fff3d5')
    for(let i=0;i<3;i++) oval(8+i*51,180,15,15,null,ink,10)
    // Three loose gaskets bounce in sequence above the shelf lip.
    for (let i=0;i<3;i++) {
      const a=t*3-i*.8
      place(-116+i*92,17-22*Math.sin(a)-13*i,-.35+.13*Math.sin(a),()=>{
        oval(0,5,41,45,null,ink,29)
        oval(0,-2,41,45,null,'#45607b',15)
        line('M-35 -24 Q-20 -49 7 -46','#acc1d6',6)
      })
    }
    star(-228,-232,1.2,t)
    star(296,-71,.86,t)
    star(-257,38,.73,t)
    c.restore()
  }

  window.cartparty=(c,t)=>{
    c.save()
    const ink='#35165f'
    const {place,rect,oval,shade,path,line,star}=kit(c,ink)
    oval(0,258,292,38,'#32697023',null)
    oval(3,249,214,22,'#20244622',null)
    line('M-208 59L-101 -151Q-88 -182 -53 -182H59Q92 -182 105 -150L199 58',ink,40)
    line('M-208 59L-101 -151Q-88 -182 -53 -182H59Q92 -182 105 -150L199 58','#aa83ff',25)
    // Toasted baguette, striped carton and fresh greens rock independently.
    place(-115,22,-.37+.045*Math.sin(t*3),()=>{
      rect(-54,-300,108,379,54,shade(-52,0,51,0,'#dc711d','#ffba44','#ffe99b'),ink,7)
      for(let i=0;i<4;i++) place(0,-234+54*i,-.34,()=>{
        oval(0,0,38,10,'#be6016',null)
        oval(3,-4,36,7,'#ffeba0',null)
      })
    })
    place(11,14,.105+.043*Math.sin(t*3+1),()=>{
      rect(-58,-262,116,20,6,'#50a2ff')
      path('M-58 -242 H58L87 -193V41H-85V-193Z','#fffced',ink,7)
      path('M-58 -242H58L24 -193H-85Z','#63d5fa')
      path('M24 -193L58 -242L87 -193V41H24Z','#83bcff')
      line('M58 -229V-209L77 -195',ink,4)
      path('M-84 -81 Q-53 -99 -29 -84 T26 -88 V49H-84Z','#62c7fe',null)
      path('M-33 -169 Q14 -120 -31 -111 Q-76 -120 -33 -169Z','#3395ef',ink,4)
    })
    place(162,-8,.34+.05*Math.cos(2.6*t),()=>{
      path('M-24 47Q-121 -78 -61 -101Q-103 -184 -36 -180Q-12 -257 38 -191Q110 -196 80 -136Q153 -118 88 -53L34 44Z',
        shade(-70,-102,82,-69,'#11aa72','#88de64','#cbfc74'),ink,7)
      line('M2 25L11 -178M8 -96L-38 -139M9 -67L62 -126','#217044',9)
    })
    place(-40,5,-.15,()=>{
      oval(0,0,73,72,'#ff634b')
      line('M-46 -26 Q-36 -45 -18 -43','#ffbd83',10)
      path('M-3 -61 Q8 -117 68 -92 Q57 -50 -3 -61Z','#4bc475')
    })
    path('M-270 26L-220 213Q-213 248 -178 248H177Q213 248 222 213L270 26Z',
      shade(-191,45,190,243,'#b78cff','#8759e3','#6635be'),ink,9)
    rect(-291,-5,582,61,24,shade(0,-5,0,56,'#dfbcff','#a069ff'),ink,8)
    line('M-265 11H239','#f5dcff',7)
    for (let i=-3;i<=3;i++) place(56*i,147,i*.06,()=>{
      rect(-14,-60,28,117,14,'#49258e',ink,5)
      line('M-4 -43V37','#6337ac',6)
    })
    // One shared basket, three different price tags.
    for(const [i,color] of ['#41e1ca','#ffe452','#ff8fba'].entries()) {
      const x=(i-1)*147
      place(x,24,(1-i)*.18+.085*Math.sin(3*t+i),()=>{
        oval(0,3,10,10,ink,null)
        line('M0 0V45',ink,6)
        path('M-61 86L-13 43Q0 34 13 43L61 86V169Q61 182 47 182H-47Q-61 182 -61 169Z',color,ink,7)
        oval(0,66,8,8,'#fff',ink,4)
        line('M-36 101L-20 154L0 108L19 154L35 101M-42 124H42',ink,9)
      })
    }
    star(-63,-287,1.2,t)
    star(275,-211,.86,t)
    star(-299,-116,1.15,t)
    c.restore()
  }
})()
