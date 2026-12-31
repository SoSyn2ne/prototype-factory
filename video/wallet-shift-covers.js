// Purchase proofs and shift coverage. Coordinates are local to the shared film stage.
;(() => {
  function drawing(c, ink) {
    c.lineJoin=c.lineCap='round'
    function paint(p,fill,stroke=ink,w=7) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=w; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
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
    function layer(x,y,angle,fn) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      fn()
      c.restore()
    }
    function shade(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function gleam(x,y,r,t) {
      layer(x,y,.1*Math.sin(t*3),()=>{
        const s=r*(1+.18*Math.sin(t*4+y))
        c.scale(s,s)
        path('M0 -30 Q4 -4 25 0 Q4 3 0 30 Q-4 4 -25 0 Q-4 -3 0 -30Z','#ffdc51',ink,3.5)
      })
    }
    return {paint,path,line,box,oval,layer,shade,gleam}
  }

  window.proofkit=(c,t)=>{
    c.save()
    const ink='#103e3f', ivory='#fff9e9', orange='#ff8137'
    const {path,line,box,oval,layer,shade,gleam}=drawing(c,ink)
    const chrome=shade(-150,0,135,0,'#87acaa','#fffdf3','#aecbca','#f1ffff','#668f90')
    oval(0,230,312,32,'#85431321',null)
    // Retro countertop machine, brushed metal trim and a live pressure gauge.
    layer(-121,-8,0,()=>{
      for(const x of [-132,79]) box(x,212,56,25,9,ink)
      box(-159,-203,318,401,35,shade(-160,0,159,0,'#16716f','#75ccba','#137474'),ink,9)
      box(-132,-127,264,308,13,shade(0,-109,0,167,'#104845','#2a736a','#76c9bb'))
      box(-106,-232,212,39,13,chrome)
      line('M-85 -219H75','#ffffff',6)
      box(-178,-208,356,136,42,shade(0,-203,0,-74,'#88debd','#39b6a6','#138a82'),ink,9)
      line('M-159 -163Q-158 -190 -124 -190H-67 M70 -190H119','#c5ffe8',7)
      for (const x of [-114,114]) {
        oval(x,-138,27,27,ink)
        oval(x,-142,21,21,x<0?orange:ivory,ink,5)
        line('M'+(x-6)+' -151l-3 5','#ffffff',5)
      }
      oval(0,-143,54,54,chrome)
      oval(0,-143,43,43,ivory,ink,5)
      for(let i=-3;i<=3;i++)layer(0,-143,.59*i,()=>line('M0 -29V-34',i>=2?orange:ink,4))
      layer(0,-143,.77+.18*Math.sin(4*t),()=>line('M0 5V-26','#b64018',6))
      oval(0,-143,6,6,ink,null)
      box(-73,-76,146,37,8,chrome)
      box(-46,-42,92,28,9,chrome)
      box(-23,-16,46,14,6,ink)
      line('M-55 -56H-148',ink,19)
      box(-192,-69,112,29,13,shade(0,-69,0,-40,'#e89152','#95452a'),ink,6)
      line('M-178 -60H-104','#ffcb92',4)
      line('M101 -68V12Q101 25 86 44L83 58',ink,21)
      line('M101 -68V12Q101 25 86 44L83 58','#d7ebdf',9)
      box(-177,167,354,52,17,shade(0,165,0,218,'#c8f4dd','#41ab96','#138c82'),ink,8)
      box(-146,153,292,26,9,chrome,ink,5)
      for(let x=-120;x<137;x+=24)line('M'+x+' 163v6',ink,5)
      // A drop falls into the espresso. The handle stands out against the dark recess.
      const drop=(t*1.65)%1
      oval(0,3+drop*57,6,8+drop*6,'#d7813f',ink,3)
      line('M-59 72Q-121 46 -106 99Q-100 117 -63 117',ink,29)
      line('M-59 72Q-121 46 -106 99Q-100 117 -63 117',ivory,15)
      oval(0,143,105,14,ivory,ink,6)
      path('M-73 57L-66 103Q-61 142 -20 142H20Q62 142 67 103L73 57Z',shade(-68,0,68,0,'#ffdfa8',ivory,'#ffd796'))
      oval(0,57,73,14,ivory,ink,6)
      oval(0,59,59,9,'#96482e',null)
      line('M-45 59 Q-23 53 -9 57','#ffc579',5)
      layer(0,104,.47,()=>{
        oval(0,0,13,19,'#a45836',ink,4)
        line('M0 -16C-10 -3 10 5 0 16',ivory,3)
      })
    })
    // Receipt with a torn edge, and a folded warranty page in a stitched document case.
    layer(146,114,-.084,()=>{
      box(-142,-154,257,269,21,shade(0,-160,0,115,'#ffb156','#bd5428'),ink,8)
      layer(51,-152+6*Math.sin(3*t),.17,()=>{
        path('M-81 -149l14 12 15 -12 15 12 15 -12 15 12 15 -12 15 12 15 -12 15 12 14 -12 14 12V140H-81Z',ivory)
        line('M-54 -103H49','#10867a',13)
        for(let y=-73;y<=-13;y+=28)line('M-52 '+y+'h49m27 0h28','#557376',7)
        for(let x=-52;x<53;x+=10) line('M'+x+' 10v35',ink,x%3?4:8)
      })
      layer(-51,-85+4*Math.cos(3*t),-.12,()=>{
        path('M-90 -119H46L94 -71V133H-90Z','#fffdfa')
        path('M46 -119V-71H94Z','#a6e8d9',ink,5)
        line('M-65 -84H11 M-65 -60H-17','#76a9a8',7)
        oval(0,-5,44,44,'#fdf8e9','#e4692f',6)
        oval(0,-5,34,34,null,'#e4692f',3)
        line('M-19 -5L-5 9L21 -18','#e4692f',9)
      })
      path('M-149 -53H-51Q-41 -53 -31 -40L-12 -19H136Q151 -19 151 0V102Q151 124 130 124H-128Q-149 124 -149 102Z',
        shade(0,-36,0,123,'#ffd584','#ff9f40','#ef6926'),ink,8)
      line('M-131 -39H-53L-26 -8H128','#ffeaab',6)
      c.setLineDash([8,10])
      line('M-132 -15V88Q-132 107 -118 107H116Q134 107 134 91V0','#99401b',4)
      c.setLineDash([])
      box(-86,19,109,49,10,ivory,ink,5)
      line('M-65 43H1','#978670',6)
      layer(108,65,-.16+.07*Math.sin(t*3),()=>{
        path('M-36 25L-46 91L-9 71L16 96L35 32Z','#0e8a83',ink,6)
        oval(0,0,56,56,'#dfffe7',ink,7)
        oval(0,0,43,43,shade(0,-45,0,43,'#3fd3aa','#008778'),ink,4)
        line('M-22 -1L-5 16L24 -17',ivory,12)
      })
    })
    gleam(-291,-273,.87,t)
    gleam(79,-257,.87,t)
    gleam(300,-142,.72,t)
    c.restore()
  }

  window.shiftfill=(c,t)=>{
    c.save()
    const ink='#192e59', lemon='#ffda47', white='#fffdf5', cobalt='#215ad4'
    const {path,line,box,oval,layer,shade,gleam}=drawing(c,ink)
    oval(0,250,290,33,'#1d358124',null)
    // Ring-bound shift board. The two pairs of hours match the badge colors.
    layer(0,-60,-.054,()=>{
      box(-257,-154,514,344,34,'#5381de',ink,9)
      box(-257,-175,514,344,34,shade(0,-174,0,178,'#fffefa','#f4faff','#b7d5fa'),ink,9)
      path('M-257 -79V-140Q-257 -175 -221 -175H221Q257 -175 257 -140V-79Z',
        shade(0,-169,0,-80,'#5c91ff',cobalt),ink,8)
      line('M-236 -132Q-235 -151 -216 -153H-199 M-113 -153H113','#9eceff',7)
      for(const x of [-160,160])layer(x,-157,0,()=>{
        oval(0,31,26,19,ink,null)
        box(-14,-53,28,92,14,shade(-14,0,15,0,'#b4ccf3','#fff','#8aa3c3'),ink,6)
      })
      line('M-53 -112H53',white,9)
      for(let i=0;i<4;i++)layer(-177+i*118,10,0,()=>{
        const blue=i<2
        c.fillStyle=ink
        c.font='bold 36px Arial, sans-serif'
        c.textAlign='center'
        c.textBaseline='middle'
        c.fillText(String(13+i),0,-49)
        box(-49,-13,98,97,17,blue?'#163888':'#d68a17',ink,6)
        box(-49,-21,98,95,17,blue?shade(0,-21,0,74,'#74a6ff',cobalt):shade(0,-21,0,74,'#fff689',lemon),ink,6)
        line('M-31 -9H-9',blue?'#b0e5ff':'#fffaca',5)
        const pulse=Math.max(0,Math.sin(t*4.3-i*1.45))**6
        layer(0,25-4*pulse,0,()=>{
          c.scale(1+pulse*.1,1+pulse*.1)
          line('M-25 1L-6 19L26 -17',blue?white:ink,14)
        })
      })
      line('M-180 117H-61',cobalt,10)
      line('M57 117H179','#d69314',10)
    })
    // A pair of hand-drawn staff photo IDs clipped to the board.
    for(const side of [-1,1])layer(side*153,177+4*Math.sin(t*3+side),side*(.123+.026*Math.sin(3*t)),()=>{
      const left=side<0
      const shirt=left?cobalt:lemon
      const skin=left?'#ffcd9d':'#dda06e'
      const hair=left?'#523449':'#30345b'
      box(-111,-65,222,149,21,left?'#3571d4':'#e7a326',ink,8)
      box(-111,-75,222,146,21,white,ink,7)
      box(-25,-85,50,26,9,shirt,ink,5)
      line('M-11 -72H11',white,4)
      layer(-34,4,0,()=>{
        c.clip(oval(0,0,54,54,left?'#cce7ff':'#fff1b1',ink,6))
        if(left) oval(-27,-22,20,21,hair,ink,5)
        path('M-48 61Q-46 19 -1 19Q45 19 48 61Z',shirt,ink,5)
        box(-10,11,20,24,9,skin,ink,4)
        oval(0,-6,31,32,skin,ink,5)
        path(left?'M-32 -1Q-45 -39 -9 -42Q29 -52 34 -7Q13 -10 7 -24Q-15 -6 -32 -1Z'
          :'M-32 -4Q-47 -21 -32 -31Q-34 -48 -14 -43Q1 -60 17 -44Q41 -47 41 -26Q44 -12 31 -5L23 -21Q-8 -10 -26 -21Z',hair,ink,4)
        for(const x of [-11,11])oval(x,-4,3,4,ink,null)
        line('M-7 7Q0 15 7 7',ink,3)
      })
      line('M38 -18H84',ink,9)
      line('M38 2H69','#96a8c0',7)
      box(34,21,52,14,6,shirt,null)
    })
    // Small clock between the two badges.
    layer(0,161,.12,()=>{
      oval(0,0,67,67,lemon,ink,7)
      oval(0,0,53,53,white,ink,5)
      for(let i=0;i<12;i++)layer(0,0,i*Math.PI/6,()=>line('M0 -41v5',ink,i%3?3:5))
      line('M0 0L-18 -13',ink,8)
      layer(0,0,.75+.44*t,()=>line('M0 0V-29',cobalt,7))
      oval(0,0,6,6,ink,null)
    })
    gleam(-303,-142,.99,t)
    gleam(288,-237,.87,t)
    gleam(298,31,.76,t)
    c.restore()
  }
})()
