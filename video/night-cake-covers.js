// The shared cover stage places these drawings at its local origin.
;(() => {
  function tools(c, ink) {
    c.lineCap=c.lineJoin='round'
    function paint(p,fill,stroke=ink,w=7) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.lineWidth=w; c.strokeStyle=stroke; c.stroke(p) }
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      paint(p,...style)
    }
    function layer(x,y,a,draw) {
      c.save(); c.translate(x,y); c.rotate(a); draw(); c.restore()
    }
    function wash(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s))
      return g
    }
    function spark(x,y,r,t,color='#ffdc61',edge=ink) {
      layer(x,y,0,()=>{
        const s=r*(1+.15*Math.sin(4*t+x))
        c.scale(s,s)
        path('M0 -24 Q3 -3 22 0 Q3 3 0 24 Q-3 3 -22 0 Q-3 -3 0 -24Z',color,edge,4)
      })
    }
    return {path,line,box,oval,layer,wash,spark}
  }

  window.pcnight=(c,t)=>{
    c.save()
    const ink='#1a2147', teal='#47ecd7', frost='#bdfdf4', gold='#ffde68'
    const {path,line,box,oval,layer,wash,spark}=tools(c,ink)
    oval(0,218,321,36,'#43479328',null)
    // Each tower has recessed blades and an illuminated, fixed bezel.
    function tower(x,y,phase) {
      layer(x,y,0,()=>{
        box(-57,114,114,49,10,ink)
        box(-76,-154,152,301,20,wash(-70,-100,75,115,'#bac4ff','#7c8dd7','#4a588f'),ink,9)
        line('M-62 -54V-126Q-62 -140 -47 -140H41','#e7f3ff',6)
        box(-61,-127,122,248,13,'#283664')
        for(const cy of [-69,43])layer(0,cy,0,()=>{
          oval(0,0,49,49,'#155274',ink,6)
          oval(0,0,44,44,'#19335d',teal,7)
          for(let i=0;i<6;i++)layer(0,0,i*Math.PI/3+phase+t*.76,()=>{
            path('M-5 -6Q-19 -18 -9 -35Q10 -39 14 -31Q2 -17 5 -6Z',
              wash(0,-35,0,0,'#54e7db','#366098'),null)
          })
          oval(0,0,11,11,frost,ink,4)
          line('M-43 -10Q-35 -38 -11 -42',frost,4)
        })
        for(const x of [-23,-3,17])box(x,101,9,5,3,teal,null)
      })
    }
    tower(-242,48,0)
    tower(242,48,1.3)
    // Screen, brushed aluminium foot and sleeping crescent.
    path('M-45 65H45L61 164H-61Z',wash(0,72,0,143,'#646eb0','#c4dbfa'))
    box(-94,155,188,26,12,'#adbfec')
    box(-211,-181,422,296,30,wash(0,-180,0,120,'#eff7ff','#a0bbef','#627ebd'),ink,10)
    line('M-194 -136Q-194 -163 -171 -163H-85','#fff',7)
    box(-190,-156,380,228,16,wash(-50,-154,35,69,'#182254','#344493','#5357a5'),ink,8)
    path('M-183 -139Q-183 -150 -172 -150H-28L-166 62H-175Q-183 62 -183 52Z','#e2f7ff11',null)
    for (const [x,y,r] of [[-149,-92,.63],[107,10,.72],[150,-44,.45],[-128,17,.45],[39,-108,.42]]) {
      spark(x,y,r,t,frost,null)
    }
    layer(-19,-45+4*Math.cos(t*2),-.1,()=>{
      path('M1 -88 C-53 -91 -94 -49 -91 3 C-88 67 -25 103 28 82 Q69 66 83 22 C12 56 -43 -26 1 -88Z',
        wash(-49,-75,-19,80,'#fffbc0',gold,'#ffad42'),ink,7)
      line('M-65 -41Q-50 -66 -27 -69','#fffad0',8)
      oval(-58,19,12,7,'#ff9771',null)
      line('M-65 -3Q-55 9 -45 -3 M-24 30Q-16 38 -8 30',ink,6)
    })
    const z=(x,y,s)=>{
      layer(x,y+5*Math.cos(t*2+x),-.14,()=>{
        c.scale(s,s); line('M-14 -16H14L-14 16H14',ink,15)
        line('M-14 -16H14L-14 16H14','#f7f8ff',8)
      })
    }
    z(67,-66,.8); z(119,-105,1.21)
    oval(0,90,10,10,teal,ink,4)
    for(const x of [-1,1])for(let i=0;i<5;i++)oval(x*(119+i*12),90,3,3,'#37447e',null)
    // A compact keyboard and the physical night switch.
    path('M-203 177Q-201 168 -190 168H75L101 231H-228Q-241 231 -236 220Z','#d3e8fa',ink,8)
    for(let row=0;row<2;row++)for(let i=0;i<9;i++)
      box(-198+i*27-row*10,180+row*21,row===1&&i===8?40:20,13,3,'#6c83ad',ink,2)
    layer(171,191,-.055,()=>{
      box(-124,-61,248,133,67,'#31899a',ink,8)
      box(-124,-72,248,133,67,wash(0,-60,0,62,'#fbffff','#acd7df'),ink,8)
      box(-104,-53,208,95,47,wash(-80,0,86,0,'#23617a','#173858'),ink,6)
      line('M34 -21A24 24 0 1 0 68 -21 M51 -34V-4',frost,10)
      oval(-56,-5,46,46,wash(-70,-54,-44,41,'#adfff1','#24e6c9','#11b7b8'),ink,7)
      line('M-85 -13Q-81 -31 -63 -35','#faffff',8)
    })
    spark(-255,-187,1.5,t)
    spark(-188,-245,.64,t,frost)
    spark(245,-208,1.35,t)
    spark(303,-158,.58,t,teal)
    c.restore()
  }

  window.cakehook=(c,t)=>{
    c.save()
    const ink='#58213e', white='#fffaf0', berry='#eb3352', mango='#ffcd5e'
    const {path,line,box,oval,layer,wash,spark}=tools(c,ink)
    oval(0,244,306,30,'#7d293d25',null)
    function strawberry(x,y,s,a) {
      layer(x,y,a,()=>{
        c.scale(s,s)
        path('M0 -28 C-51 -52 -49 11 -8 42 Q0 49 8 42 C49 11 51 -52 0 -28Z',
          wash(-26,-28,23,36,'#ff8969','#fc4159','#c91543'),ink,5)
        path('M0 -24Q-10 -45 -32 -36L-16 -23L-23 -12Q-9 -10 0 -18Q12 -8 25 -14L15 -25L30 -39Q10 -42 0 -24Z',
          '#58c888',ink,4)
        line('M0 -23L3 -43',ink,5)
        for(const [u,v] of [[-22,-3],[0,-5],[20,-3],[-11,13],[11,13],[0,28]])oval(u,v,2.6,4.3,'#ffefad',null)
      })
    }
    function clip(x,y,a,fill,paper,icon,draw) {
      layer(x,y,a,()=>{
        box(-141,-228,282,474,31,fill,ink,9)
        box(-141,-242,282,473,31,'#fffaf9',ink,9)
        box(-125,-222,250,435,20,paper,ink,5)
        box(-101,-192,61,49,15,'#fff9eb',ink,5)
        if(icon==='play')path('M-79 -179L-57 -167L-79 -154Z',ink,ink,3)
        else line('M-78 -177V-158 M-64 -177V-158',ink,8)
        line('M39 -177H87V-132',white,9)
        line('M-88 133V156H-66',white,8)
        draw()
        box(-102,172,204,15,8,'#fff7e5',ink,4)
        box(-101,173,116+10*Math.sin(2*t+x),13,7,berry,null)
        oval(17+10*Math.sin(2*t+x),179,12,12,white,ink,4)
      })
    }
    clip(-149,-1,-.135,'#9966ab',wash(-110,-200,50,160,'#ffe8ac','#ffbc82'),'pause',()=>{
      oval(3,120,102,16,'#b3416233',null)
      // Wire whisk anchored at the bowl rim.
      layer(-12,29,.36+.08*Math.sin(t*2.3),()=>{
        for(const r of [13,34])oval(0,-32,r,67,null,ink,6)
        box(-18,-175,36,86,15,berry,ink,6)
        box(-17,-107,34,19,6,'#b2cefb',ink,5)
        line('M-8 -155V-123','#ffb0b6',5)
      })
      box(-45,101,94,24,12,'#5ab2be',ink,6)
      path('M-105 23H105Q96 113 0 113Q-86 113 -105 23Z',wash(0,26,0,114,'#aefff0','#4fc0c6','#3592ad'))
      line('M-81 46Q-73 72 -51 80',white,8)
      oval(0,22,107,25,white,ink,6)
      path('M-88 23 Q-64 2 -43 13Q-21 -8 5 9 Q16 -1 33 10Q66 6 84 23Q-9 48 -88 23Z','#ffeaab',null)
      strawberry(-60,4,.79,-.53)
      strawberry(54,4,.66,.32)
      strawberry(60,102,.99,.77)
      spark(-60,-83,.67,t,white)
    })
    clip(150,-14,.117,'#ef687f',wash(-75,-185,20,140,'#e0c4fc','#ff9fb5'),'play',()=>{
      oval(0,120,116,20,'#92345832',null)
      oval(0,108,114,29,'#ffbe92',ink,6)
      oval(0,99,117,28,white,ink,6)
      path('M-100 -35H100V87C100 124 -100 124 -100 87Z',wash(-100,0,97,0,'#f09d54','#ffe3a6','#ffb86b'),ink,7)
      for(const y of [8,66])layer(0,y,0,()=>{
        path('M-98 -13C-70 12 70 12 98 -13V9C61 35 -61 35 -98 9Z',white,ink,4)
        for(const x of [-67,-22,22,67])oval(x,14-x*x/460,12,8,berry,null)
      })
      path('M-101 -52L101 -52V-23 Q91 -3 80 -14 C65 -26 73 18 52 14 C36 10 51 -17 28 -13 Q6 -5 -11 -12 C-45 -20 -19 20 -48 16 C-71 12 -50 -28 -78 -20Q-100 -11 -102 -28Z',white,ink,5)
      oval(0,-53,103,29,white,ink,6)
      for(const x of [-78,-47,0,47,78])oval(x,-58,19,17,'#fff5dd',ink,4)
      strawberry(-54,-84,.83,-.42)
      strawberry(51,-85,.8,.54)
      strawberry(0,-98,1.07,.08)
      spark(83,-115,.65,t,mango)
    })
    layer(3+4*Math.sin(2*t),-24,-.06,()=>{
      oval(0,5,53,53,'#da7135',ink,6)
      oval(0,-2,53,53,mango,ink,7)
      line('M-23 -2H23M5 -21L25 -2L5 17',ink,12)
    })
    spark(-18,-261,.95,t)
    spark(281,-262,.8,t,'#fff5b2')
    spark(-293,-229,.74,t,'#fff5b2')
    c.restore()
  }
})()
