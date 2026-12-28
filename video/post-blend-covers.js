// Intro and end-card illustrations. All coordinates are relative to the series camera.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    const place=(x,y,angle,scale,draw)=>{
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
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
    function lift(d,draw) {
      const m=c.getTransform(),size=d*Math.hypot(m.a,m.b)
      c.save()
      c.shadowOffsetY=size
      c.shadowBlur=size*1.55
      c.shadowColor='#4e230e56'
      draw()
      c.restore()
    }
    function label(str,x,y,size,width,color) {
      c.font='900 '+size+'px "Noto Sans KR", sans-serif'
      c.textAlign='center'
      c.textBaseline='middle'
      c.letterSpacing=-.045*size+'px'
      c.fillStyle=color
      c.fillText(str,x,y,width)
    }
    const star=(x,y,r)=>place(x,y,0,r,()=>path('M0-1Q.12-.08.8 0Q.12.08 0 1Q-.12.08-.8 0Q-.12-.08 0-1','#fffef1'))
    return {place,path,box,oval,tint,lift,label,star}
  }

  window.plainpost=(c,t)=>{
    c.save()
    const {place,path,box,oval,tint,lift,label,star}=tools(c)
    const red='#e6381f', ink='#33241e', wave=Math.sin(2.7*t)
    const brass=['#ae5418','#ffef9c','#e69427','#fff1a7','#994416']
    const enamel=['#142632','#479b90','#0a635e','#073739','#101c28']
    place(-77,27,-.173+.01*wave,.92,()=>{
      // A proof on a stitched leather folio with a folded page and a brass paper clip.
      lift(17,()=>box(-256,-291,520,611,26,'#74271e'))
      box(-256,-300,520,610,25,tint(-245,-300,167,283,'#ff8753','#d4401e','#a12213'))
      c.setLineDash([6,8])
      box(-247,-291,502,591,19,null,'#ffce7c',2)
      c.setLineDash([])
      path('M-177 255H-113V362L-145 338L-177 362Z',tint(-177,0,-113,0,...enamel))
      for(const y of [15,10,5])box(-232,-278+y,465,547,8,'#f8dfb8','#bc7242',2)
      lift(5,()=>path('M-231-278H233V179L145 270H-231Z',tint(-199,-236,220,248,'#fffef7','#fffaf0','#f7deaf')))
      lift(6,()=>path('M145 270Q159 226 147 184Q192 190 233 179Z',tint(155,182,191,228,'#fffef5','#fde3b1','#dc9763')))
      for(let y=-185;y<=215;y+=67)box(-210,y,418,2.4,1,'#8f989947')
      box(-168,-275,2,542,1,'#ec655e45')
      const clip='M-186-257V-306C-186-348-126-348-126-306V-207C-126-173-170-173-170-207V-289'
      lift(5,()=>path(clip,null,'#b05b16',14))
      path(clip,null,tint(-185,0,-125,0,...brass),10)
      path('M-163-329Q-140-334-131-316M-164-199Q-157-188-145-194',null,'#fff6b8',4)
      for(const [x,y,w] of [[-94,-246,199],[122,-246,70],[-94,-215,121],[-142,-16,91],[-32,-16,176],[-142,20,204]])box(x,y,w,16,6,'#ad8b6b')
      box(-145,-141,295,54,2,'#ffe99b')
      label('고객 중심',-1,-122,66,285,ink)
      path('M139-152C94-187-172-175-181-116C-191-49 118-43 163-104Q184-141 121-154',null,red,9)
      path('M-101-79L98-161M-174-69Q-235-31-192 77L-209 65M-192 77L-182 53',null,red,9)
      label('문의 12건',-2,102,65,289,ink)
      const u=Math.min(1,Math.max(0,(t-.26)/1.36))
      const x=-145+290*(.5-.5*Math.cos(Math.PI*u))
      const y=166-.08*(x+145)+.00032*(x+145)**2
      path('M-145 166Q'+((x-145)/2)+' '+(166-.04*(x+145))+' '+x+' '+y,null,red,11)
      // The nib follows the quadratic underline, then lifts clear of the paper.
      const rise=Math.min(1,Math.max(0,(t-1.62)*2.5))
      place(x+rise*12,y-rise*(43+6*wave),-.79+.021*wave,1,()=>{
        c.scale(.80,.95)
        const gold=tint(0,-38,0,38,...brass), green=tint(0,-45,0,45,...enamel)
        lift(15,()=>path('M0 0L74-35L158-32L365-46L458-39Q523 0 458 39L365 46L158 32L74 35Z','#2018175c'))
        path('M0 0Q49-12 68-35L105-23V23L68 35Q49 12 0 0Z',gold,'#883d12',3)
        path('M0 0H58M68-24L87 0L68 24',null,'#542515',3)
        oval(58,0,6,6,ink)
        oval(0,0,4,4,red)
        path('M95-36Q132-28 177-39L321-42V42L177 39Q132 28 95 36Z',green)
        box(92,-37,14,74,5,gold)
        box(169,-40,13,80,4,gold)
        path('M274-47Q349-51 450-42C518-38 518 38 450 42Q349 51 274 47Z',green)
        for(const [x,w] of [[269,18],[293,7],[436,12]])box(x,-47,w,94,4,gold)
        lift(4,()=>path('M445-26L336-16Q312-17 315-4Q320 7 342-1L445-11Z',gold,'#aa651a',2))
        path('M334-12L434-22M116-21L150-22M206-25L253-26',null,'#fff5be9b',5)
      })
    })
    // Red correction ink in a faceted glass well.
    place(241,244+5*wave,.09,1,()=>{
      lift(12,()=>path('M-53-58H53L92-22V62L69 84H-69L-92 62V-22Z','#70231c'))
      path('M-53-58H53L92-22V62L69 84H-69L-92 62V-22Z',tint(-90,0,87,0,'#ab361a','#ff9854','#db2517','#841517','#581a1b'),'#7f261b',4)
      box(-71,-23,142,91,15,tint(0,-20,0,70,'#fe5b2c','#b11210'))
      path('M-81 39V-18L-52-45M-65 73H23',null,'#ffca7b',7)
      box(-63,-91,126,49,10,tint(-60,0,60,0,...enamel))
      for(let x=-52;x<=52;x+=10)box(x,-86,4,38,2,'#ffffff30')
      box(-63,-56,126,12,2,tint(-64,0,62,0,...brass))
      oval(0,21,40,40,'#fff1c5','#cc7838',4)
      path('M0-7Q-44 40 0 46Q44 40 0-7',red)
    })
    star(231,-202,24+6*wave)
    star(-277,203,26-4*wave)
    c.restore()
  }

  window.barblend=(c,t)=>{
    c.save()
    const {place,path,box,oval,tint,lift,label,star}=tools(c)
    const wave=Math.sin(2.2*t), white='#fffbe7', navy='#142d65'
    // Reproducible clusters of puffed grain, almond slivers and chocolate chips.
    const oat=(x,y,a,s)=>place(x,y,a,s,()=>{
      oval(1,3,18,10,'#884115')
      oval(0,0,18,10,'#fff0b7','#d98322',2)
      path('M-12 2Q0-3 10 0',null,'#d89948',3)
    })
    function scoop(x,y,a,s,letter,light,mid,deep){
      place(x,y,a,s,()=>{
        lift(12,()=>box(-27,-246,54,181,25,deep))
        box(-27,-249,54,180,25,tint(-26,0,27,0,light,mid,deep))
        oval(0,-222,12,13,deep)
        oval(0,-220,10,11,'#ffeabf')
        label(letter,0,-157,43,38,white)
        lift(14,()=>oval(0,9,104,106,deep))
        oval(0,0,106,105,tint(-52,-91,50,86,light,mid,deep))
        oval(0,0,93,92,deep,'#fff1bc7d',3)
        oval(0,1,88,87,tint(-53,-55,66,74,'#ffedbc','#d29c68'))
        path('M-82 22Q-68-28-40-38Q-15-76 12-67Q57-63 73 2Q56 26 22 36Q-52 81-82 22Z',
          tint(-17,-61,24,56,'#ffffff','#fff7df','#f9dfb3'))
        path('M-56 9Q-42-31-4-40Q-38-17-24-9Z',white)
        for(let j=0;j<59;j++){
          const r=10*Math.sqrt(j),v=2.4*j
          oval(r*Math.cos(v),r*Math.sin(v),2+j%3,2,j%3?'#dcaa6d67':'#fffefb')
        }
        path('M-93-33Q-78-77-38-91',null,'#ffffff8f',6)
      })
    }
    scoop(239,-25+8*wave,-.53+.04*wave,.99,'B','#ffb071','#f75631','#a52410')
    place(-6,-8,-.41+.018*wave,1,()=>{
      // The snack projects out of the torn foil. The paper sleeve covers its lower half.
      lift(18,()=>box(-139,-336,278,400,33,'#8a421a'))
      box(-139,-337,278,399,31,tint(-139,0,139,0,'#8c4018','#dc7d26','#b85a19','#77310f'))
      c.save()
      c.clip(box(-136,-336,272,384,30,tint(-139,-317,126,-52,'#f3ae50','#b75217')))
      for(let j=0;j<240;j++){
        const x=(j%16)*18-134+7*Math.sin(j*51), y=Math.floor(j/16)*19-332+8*Math.cos(j*19.38)
        oval(x,y,8+j%13,7+j%6,['#ffcd64','#803314','#f49723','#ffe598','#bb631b'][j%5])
        oval(x-2,y-3,5+j%7,4+j%4,'#ffeb9f81')
      }
      for(let j=0;j<49;j++){
        const x=(j%7)*39-120+10*Math.sin(j*53), y=Math.floor(j/7)*38-321+12*Math.cos(j*31.68)
        if(j%4===2)place(x,y,j,1,()=>{
          box(-14,-14,28,27,7,'#532014')
          path('M-11 6L-11-10H8',null,'#965032',5)
        })
        else oat(x,y,j*.93,.69+j%6*.09)
      }
      for(let j=0;j<3;j++)place(0,-309+94*j,.12,1,()=>{
        const drizzle='M-161 75Q-107 53-16 5Q77-44 162-56'
        path(drizzle,null,'#72341b',18)
        path(drizzle,null,'#fff6dc',11)
      })
      c.restore()
      lift(12,()=>path('M-155-113L-100-86L-62-111L-8-81L32-112L81-89L156-117L151 322H-153Z',navy))
      path('M-155-113L-100-86L-62-111L-8-81L32-112L81-89L156-117L151-40H-153Z',
        tint(-146,0,154,0,'#888991','#fffef6','#8a8f9d','#ffffff','#686e7e'))
      path('M-156-87Q-89-48-24-71L11-51L99-83L153-76L151 308H-153Z',
        tint(-153,0,154,0,'#183688','#416bdd','#1450b9','#193381','#0b1b4a'))
      path('M-155-87L-113-41L-138 79L-127-30L-22-69Q-90-44-155-87M155-81L113-55L143 26Z','#bfe5fc47')
      path('M-153 195Q-20 132 152 200V294H-153Z',tint(-150,0,150,0,'#e49a16','#ffe68a','#ffb029','#ed790b'))
      label('단백질',0,7,61,229,white)
      label('15g',-3,91,112,233,'#ffde54')
      label('50g',0,219,52,131,navy)
      for(const d of [-1,1])place(d*107,227,d*.2,.82,()=>{
        path('M0 42V-29',null,navy,4)
        path('M0 0Q-24-4-22-25Q0-16 0 0Q25-6 22-25Q0-17 0 0',navy)
        path('M0 26Q-23 22-22 2Q0 7 0 26Q23 22 22 2Q0 7 0 26M0-18Q-17-34 0-48Q17-34 0-18',navy)
      })
      box(-154,275,308,52,3,tint(-154,0,149,0,'#143b8b','#3574d3','#142761'))
      for(let x=-151;x<=149;x+=9)box(x,282,4,43,2,'#ffffff42')
      path('M-149 273H149',null,navy,7)
    })
    scoop(-194,182-8*wave,-.49+.03*wave,1.03,'A','#a5e4b8','#009987','#004a4d')
    for(const [x,y,r] of [[-282,-97,.55],[-319,-143,-.8],[292,103,.38],[-73,313,-.7],[55,-293,-.9]])oat(x,y+6*Math.sin(t*2+r),r+.08*wave,1.17)
    star(141,-307,27+5*wave)
    star(313,174,21-4*wave)
    c.restore()
  }
})()
