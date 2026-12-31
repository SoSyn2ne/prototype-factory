// Two small stage illustrations. All movement is tied to film time.
;(() => {
  function tools(c,ink) {
    c.lineCap=c.lineJoin='round'
    function paint(p,fill,stroke=ink,w=6) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=w; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function rect(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function place(x,y,a,fn) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      fn()
      c.restore()
    }
    function shade(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k))
      return g
    }
    function star(x,y,size,t) {
      place(x,y,.14*Math.sin(4*t+y),()=>{
        const s=size*(1+.2*Math.sin(5*t+x))
        c.scale(s,s)
        path('M0 -26 Q4 -4 22 0 Q3 4 0 26 Q-3 4 -22 0 Q-4 -4 0 -26Z','#ffd352',ink,3)
      })
    }
    return {paint,path,line,rect,oval,place,shade,star}
  }

  window.courtclock=(c,t)=>{
    c.save()
    const ink='#14294a', orange='#fa6029'
    const {paint,path,line,rect,oval,place,shade,star}=tools(c,ink)
    oval(0,248,295,34,'#82370d1c',null)
    for(const x of [-164,164]) oval(x,248,109,17,'#7c310d28',null)
    // Backboard, net and rim.
    rect(-154,-260,308,169,18,'#4f7697',ink,9)
    rect(-154,-272,308,167,18,shade(0,-272,0,-105,'#fff','#badbea'),ink,8)
    line('M-105 -252L-133 -211 M-70 -252L-132 -161','#fff',12)
    rect(-62,-214,124,85,5,null,ink,10)
    rect(-62,-214,124,85,5,null,'#fff',4)
    place(0,-143,.025*Math.sin(t*4),()=>{
      path('M-94 0 L-58 105 Q0 117 58 105 L94 0Z','#fcfeff',ink,7)
      for(const k of [-1,1]) place(0,0,0,()=>{
        c.scale(k,1)
        line('M-82 3L-4 105 M-40 2L43 107 M2 0L71 67 M43 3L81 43 M-72 66L-38 108','#5b83a4',5)
      })
      line('M-94 0 L-58 105 Q0 117 58 105 L94 0',ink,7)
      rect(-112,-10,224,23,10,orange,ink,7)
      line('M-99 -3H70','#ffb548',5)
    })
    // Turning ball and a stopwatch with an advancing sector.
    place(-208,-111-32*Math.sin(t*3),-.5+t*1.38,()=>{
      const ball=oval(0,0,85,85,shade(0,-80,0,85,'#ffbf54','#ff802d','#e74321'),ink,9)
      c.clip(ball)
      line('M0 -88V88 M-90 0H90 M-69 -63 Q8 -3 -69 63 M69 -63 Q-8 -3 69 63',ink,7)
      line('M-55 -45Q-43 -61 -19 -68','#ffdf91',8)
    })
    place(211,-117+6*Math.cos(3*t),.18,()=>{
      rect(-14,-101,28,32,5,'#7792b1')
      rect(-31,-124,62,28,9,orange)
      rect(44,-89,28,34,7,'#77acbf')
      oval(0,0,92,92,'#6acdbf',ink,9)
      oval(0,0,74,74,'#fff9e7')
      const sector=new Path2D()
      sector.moveTo(0,0)
      sector.arc(0,0,66,-Math.PI/2,(t*1.04+.67)%(Math.PI*2)-Math.PI/2)
      sector.closePath()
      paint(sector,'#ffd684',null)
      for(let i=0;i<12;i++)place(0,0,i*Math.PI/6,()=>line('M0 -64V-58',ink,5))
      place(0,0,t*1.04+.67,()=>line('M0 9V-53',ink,8))
      oval(0,0,10,10,orange,ink,5)
    })
    // The jerseys rock in opposite directions as the substitution arrows pulse.
    for(const side of [-1,1]) {
      const dark=side<0
      const number=dark?'#fffbdd':ink
      const trim=dark?'#ffad43':'#fff2be'
      place(162*side,122+8*side*Math.cos(4*t),side*(.12+.04*Math.sin(4*t)),()=>{
        const jersey=path('M-38 -115L-83 -96Q-70 -48 -105 -23L-95 115Q0 134 95 115L105 -23Q70 -48 83 -96L38 -115Q0 -52 -38 -115Z',
          dark?shade(-70,-110,66,117,'#32618a','#172f57','#183b5e'):shade(-62,-100,78,99,'#ffb956','#ff8639',orange),ink,8)
        c.clip(jersey)
        line('M-42 -114 Q0 -39 42 -114 M-76 -98 Q-62 -50 -103 -16 M76 -98 Q62 -50 103 -16 M-99 92Q0 109 99 92',trim,10)
        line('M-90 8 L-85 71 M90 8 L85 71','#ffffff55',7)
        if(dark)line('M-32 -32H34L-14 57',number,21)
        else line('M-52 -15L-31 -32V54 M-50 54H-15 M3 -12C5 -43 58 -43 55 -9Q54 4 1 54H56',number,16)
      })
      place(5*side*Math.sin(5*t),114-side*29,side===1?0:Math.PI,()=>{
        c.scale(.81,.88)
        path('M-48 -13H7V-30L47 0L7 30V13H-48Z',side===1?'#ffb43d':'#60d4c6',ink,6)
      })
    }
    star(-244,-260,.95,t)
    star(303,14,.8,t)
    star(5,214,.78,t)
    c.restore()
  }

  window.leatherdots=(c,t)=>{
    c.save()
    const ink='#4c2319'
    const {path,line,rect,oval,place,shade,star}=tools(c,ink)
    oval(0,232,317,39,'#7932001f',null)
    // Wound waxed thread, seen above the leather.
    place(-171,-172,.22,()=>{
      rect(-58,-70,116,140,14,shade(-58,0,58,0,'#bc6f31','#ffe9ad','#f3ae5c','#b46330'))
      for(let y=-51;y<=52;y+=13)line('M-50 '+y+'l100 -8','#97532e',4)
      for(const y of [-82,53])rect(-76,y,152,31,10,'#b25c31',ink,7)
      line('M-61 -72H6','#ec9961',6)
      line('M-13 -86V-94H13V-86',ink,9)
    })
    const stroke=35*(.5+.5*Math.sin(t*5))
    place(-32,46,-.153,()=>{
      rect(-246,-121,465,298,49,'#72301d',ink,9)
      rect(-246,-136,465,298,48,'#d88040',ink,6)
      const edge=rect(-246,-148,465,298,48,shade(-100,-148,56,132,'#f4ab62','#cf7036','#a44425'),ink,8)
      c.save()
      c.clip(edge)
      // Small fixed grains so the texture never flickers between frames.
      for(let i=0;i<210;i++){
        const x=455*((i*.618034)%1)-241,y=294*((i*i*.4142)%1)-145
        line('M'+x+' '+y+'l4 -1','#87321926',3)
      }
      rect(-231,-135,435,270,36,null,'#ffc380',3)
      rect(-207,-107,388,214,21,null,'#8a3c21',5)
      path('M-178 -107H153Q182 -107 182 -77V-10H-204V-80Q-204 -107 -178 -107Z','#883f29')
      rect(-182,-92,270,106,10,shade(-165,-98,-30,-12,'#fcf2c8','#ebc07c'),ink,5)
      rect(-162,-75,39,28,5,'#e5a446',ink,4)
      line('M-97 -61H-12','#b17338',7)
      rect(-155,-52,300,125,11,shade(-104,-52,10,39,'#468581','#83c8bc'))
      line('M-136 -37H78','#b9ead7',6)
      path('M-263 -36 Q-60 18 200 -46 L240 154H-262Z',shade(-52,-27,12,151,'#e99c52','#b44e26'))
      line('M-260 -28Q-60 26 200 -38','#ffcf89',6)
      path('M227 9H96A38 38 0 0 0 96 85H227Z','#9f442b')
      oval(104,47,23,23,shade(89,26,116,67,'#fff3b5','#e5a73f','#bd6f24'),ink,5)
      line('M92 43Q95 35 106 35','#ffeabb',5)
      c.restore()
      // A punched corner with matching hole spacing on both edges.
      const row=[]
      for(let i=0;i<14;i++)row.push([-210+28*i,-122])
      row.push([180,-113],[194,-89])
      for(let i=0;i<7;i++)row.push([194,-61+28*i])
      row.push([176,128])
      for(let i=0;i<13;i++)row.push([148-28*i,132])
      row.push([-213,120])
      for(let i=0;i<8;i++)row.push([-223,93-28*i])
      row.forEach(([x,y],i)=>{
        oval(x,y+2,6,6,'#ffbf77',null)
        oval(x,y,6,6,ink,null)
        if(i>=6&&i<19)return
        const [u,v]=row[(i+1)%row.length]
        line('M'+x+' '+y+'L'+u+' '+v,'#6e341e',8)
        line('M'+x+' '+(y-1)+'L'+u+' '+(v-1),'#ffe0a3',5)
      })
      // Four prongs share exactly the same pitch as the marked positions.
      place(84,-121-stroke,0,()=>{
        for(const x of [-42,-14,14,42])place(x,0,0,()=>{
          path('M-7 -44H7V-13L0 0L-7 -13Z','#e1f2f2',ink,4)
        })
        path('M-56 -41V-70L-24 -100V-201H24V-100L56 -70V-41Z',shade(-43,0,44,0,'#72838b','#f9ffff','#9bacb4','#627582'),ink,6)
        rect(-38,-208,76,109,11,shade(-35,0,35,0,'#783c23','#d57942','#7b381d'),ink,7)
        rect(-39,-122,78,27,6,'#ffc458')
        line('M-19 -188V-151','#ffc18a',7)
      })
    })
    // Brass rule beneath the wallet.
    place(81,192,.122,()=>{
      rect(-213,-37,426,77,10,shade(0,-40,0,38,'#fff2ac','#e6a93e','#ffc962'),ink,7)
      for(let i=0;i<=24;i++)place(-188+i*14,0,0,()=>line('M0 -34V'+(i%4?-13:8),ink,i%4?3:5))
      line('M-190 23H139','#fff3b8',5)
      oval(181,0,12,12,'#fff1cf',ink,5)
    })
    star(-308,-156,.99,t)
    star(182,-216,1.14,t)
    star(271,-66,.83,t)
    c.restore()
  }
})()
