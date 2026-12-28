// Editable illustrations in the shared opening and closing camera.
;(() => {
  function tools(c) {
    c.lineJoin=c.lineCap='round'
    c.textAlign='center'
    c.textBaseline='middle'
    function group(x,y,a,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke(p)}
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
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
    function number(n,x,y,size,color) {
      c.fillStyle=color
      c.font='bold '+size+'px "Arial", sans-serif'
      c.fillText(n,x,y)
    }
    return {group,path,oval,box,light,number}
  }

  window.photopick=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,number}=tools(c)
    const ink='#101934',cream='#fffbea',coral='#ff6041'
    function lighthouse() {
      box(-135,-95,270,190,0,light(0,-95,0,95,'#198adb','#6ad8ff','#fff4b4'))
      oval(-70,-33,33,33,'#fff6b2')
      path('M-135 20L-55 4L9 22L76 12L135 24V43H-135','#6196bc')
      box(-135,30,270,65,0,light(0,30,0,95,'#34d5e1','#1154aa'))
      for(let i=0;i<7;i++)box(-90+i%3*10,36+i*8,32-i*2,3,2,'#fffce8')
      path('M-114 95Q-87 61 -33 65L-26 40Q13 25 68 41L135 72V95','#143b59')
      path('M-71 68L-26 38Q39 19 87 44L56 56L14 48L-14 70','#5baf4d')
      path('M-18 37L-6 -37H26L38 37Z',light(-18,0,38,0,cream,cream,'#a6bbda'))
      path('M-14 12L-10 -12H30L34 12Z',light(-15,0,34,0,'#ff8048','#f33a20','#a02027'))
      box(-5,-59,30,20,2,'#ffcb53',ink,4)
      path('M-13 -60L10 -78L33 -60Z',coral,ink,3)
      box(-13,-40,46,7,3,ink)
      box(5,20,10,17,3,ink)
      path('M49 -15Q59 -17 65 -7Q69 -19 81 -21M-50 -61Q-40 -63 -33 -55Q-30 -64 -22 -65',null,ink,3.5)
    }
    function sailboat() {
      box(-135,-95,270,190,0,light(0,-95,0,80,'#6755b0','#ff9383','#ffdf6e'))
      oval(39,-15,36,36,'#fff2bc')
      path('M-99 -64Q-90 -64 -82 -56Q-77 -65 -67 -65M-57 -77Q-50 -76 -43 -69Q-42 -78 -33 -80',null,ink,3.5)
      path('M-135 25L-78 -2L27 39L100 1L135 21V95H-135','#a1488d')
      path('M-135 12L-41 52L43 38L135 63V95H-135','#50277d')
      box(-135,25,270,70,0,light(0,25,0,95,'#754a82','#392255'))
      for(let i=0;i<9;i++){
        box(16+14*Math.cos(i*4),26+i*8,60-i*4,5,3,i%2?'#ffda8e':'#ff9b6c')
        box(-96+13*Math.sin(i*4),30+i*8,35,2,1,'#ffdfae')
      }
      box(-43,-51,5,101,2,ink)
      path('M-47 -40V40L-98 34Q-66 3 -47 -40',cream)
      path('M-33 -44Q15 -2 23 37L-33 39Z',light(-33,0,23,0,'#ffcc59','#ff662c'))
      path('M-113 41L28 46L12 60H-77Z',ink)
      path('M-104 45L20 50',null,'#ffb37a',3)
    }
    function alpineLake() {
      box(-135,-95,270,190,0,light(0,-95,0,95,'#258bba','#89def0',cream))
      path('M-135 16L-74 -52L-52 -29L-15 -81L38 -23L63 -47L135 24V95H-135','#476f93')
      path('M-116 -4L-74 -52L-52 -29L-15 -81L38 -23L63 -47L97 -13L60 -33L48 -14L33 -17L4 -39L-2 -21L-18 -54L-59 -4L-76 -31',cream)
      path('M-103 -2L-37 19L33 -4L135 14V65H-135','#183e54')
      box(-135,18,270,77,0,light(0,18,0,95,'#15a7aa','#69e7c3'))
      path('M-40 19H71L28 28L52 30L6 37H-45L14 25','#76dac5')
      for(const side of [-1,1]){
        group(112*side,18,0,()=>{
          c.scale(side,1)
          path('M-71 18L-45 -29L-19 9L-4 -81L32 11V47L-85 29','#0a4141')
          path('M-43 24L-10 -48L22 13H6L34 40Z','#126769')
          path('M-76 88L-11 60L25 48V95Z','#ffdd86')
        })
      }
      path('M-15 65H59M-67 52H15',null,cream,3)
      path('M-57 40Q-8 51 37 39L16 56H-35Z','#fc5626',ink,2)
      path('M-31 32L9 62',null,ink,5)
    }

    // Two found originals receive ticks. The third requested number has no print.
    group(4,0,-.11+.02*Math.sin(2*t),()=>{
      group(0,0,0,()=>{
        c.shadowColor='#14183c55';c.shadowBlur=34;c.shadowOffsetY=22
        box(-303,-296,606,598,20,ink)
      })
      box(-303,-299,606,592,18,light(-304,-250,235,290,'#475794','#111936','#273463','#131734'),ink,5)
      for(const y of [-282,268])for(let i=0;i<17;i++){
        box(-281+33.6*i,y,24,14,3,'#cbd4ed',ink,2)
      }
      const frames=[['0101',lighthouse],['0102',sailboat],['0104',alpineLake],['0199',null]]
      frames.forEach(([id,draw],i)=>group(i%2?141:-141,i<2?-149:100,0,()=>{
        if(draw) {
          group(0,0,0,()=>{
            c.clip(box(-132,-92,264,184,6,cream))
            draw()
          })
        }else{
          group(0,0,0,()=>{
            c.setLineDash([13,11])
            box(-129,-89,258,178,8,'#fff9e511','#ffd097',4)
          })
          group(0,12,.12*Math.sin(4*t),()=>number('?',0,0,150,'#ffbe75'))
        }
        number(id,0,120,41,draw?cream:'#ffca81')
        if(i===1||i===2){
          const u=Math.min(1,Math.max(0,(t-.25*i-.12)*3.3))
          group(91,-52,0,()=>{
            const s=u+.2*Math.sin(Math.PI*u)
            c.scale(s,s)
            oval(0,0,34,34,'#12b87a',cream,5)
            path('M-16 0L-4 13L18 -12',null,'white',10)
          })
        }
      }))
      group(141,101,-.14,()=>{
        const u=Math.min(1,Math.max(0,(t-1.03)*1.63))
        c.scale(.92,.91)
        c.setLineDash([850*u,900])
        path('M75 -63C-7 -117 -155 -39 -119 44C-87 121 157 77 120 -22Q105 -64 21 -82',null,coral,12)
      })
    })
    c.restore()
  }

  window.beandial=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,number}=tools(c)
    const ink='#301711',cream='#fff5d4',red='#e7441d'
    const brass=['#98501b','#ffcc77','#fff5c1','#da8130','#8e441b']
    const enamel=['#1b1917','#47413c','#1e1717','#3c2921','#120e11']
    function bean(x,y,angle,s) {
      group(x,y,angle,()=>{
        c.scale(s,s)
        oval(2,11,70,46,'#46201348')
        oval(0,0,69,48,light(-28,-48,14,47,'#f4ac62','#b75425','#6f2818','#38150f'),ink,4)
        path('M-66 6C-25 14 -12 -24 28 -12Q50 -5 66 -5Q35 3 21 -3C-10 -12 -20 29 -66 6',ink)
        path('M-52 -18Q-34 -38 -10 -38M-39 17Q-20 16 -6 4',null,'#ffc276',4)
        path('M10 32Q35 31 51 10M-31 -14L-19 -20M33 -16L25 -21',null,'#612715',3)
        oval(-29,-32,6,3,cream)
      })
    }
    function leaf(x,y,a,s) {
      group(x,y,a,()=>{
        c.scale(s,s)
        path('M0 0Q-104 116 -221 1Q-101 -101 0 0',light(0,-49,0,55,'#63a651','#267552','#134435'),'#183f2b',4)
        path('M0 0Q-74 -14 -200 1',null,'#c1d36d',4)
        for(let i=0;i<4;i++){
          const x=-43-30*i
          group(x,-5,0,()=>path('M0 0L-27 -26M0 0L-24 33',null,'#d8df753f',4))
        }
      })
    }
    leaf(-106,-152,.69+.025*Math.cos(2*t),1.13)
    leaf(-147,-163,-.08+.03*Math.sin(t*2),.91)
    leaf(-144,-161,1.32,.89)
    group(0,8,0,()=>{
      c.shadowColor='#78371255';c.shadowBlur=33;c.shadowOffsetY=20
      oval(0,8,274,274,ink)
    })
    oval(0,10,277,277,light(-275,0,275,0,...enamel),ink,5)
    oval(0,-6,275,275,light(-158,-240,221,205,...brass),ink,6)
    oval(0,-6,260,260,light(0,-266,0,254,'#ffe1a1','#ffeec5','#fff5d7'),ink,4)
    const angle=n=>(n-6.5)*25*Math.PI/180
    group(0,-6,0,()=>{
      for(let i=0;i<=55;i++){
        const major=i%5===0
        group(0,0,angle(1+i/5),()=>box(major?-4:-2,-249,major?8:4,major?25:12,2,ink))
      }
      const u=Math.max(0,Math.min(1,(t-.45)/1.2))
      const value=9-3*(.5-.5*Math.cos(Math.PI*u))
      for(let n=1;n<=12;n++){
        const x=196*Math.sin(angle(n)), y=-196*Math.cos(angle(n))
        const selected=n===Math.round(value)
        if(selected)oval(x,y,30,30,red)
        number(n,x,y+2,45,selected?cream:ink)
      }
      const pulse=.02*Math.sin(t*3)
      for(let i=-3;i<=3;i++)oval(i*18,208,3+i*.66,3+i*.66,ink)
      oval(0,10,154,154,'#87451c65')
      oval(0,0,154,154,light(-150,-36,150,64,...enamel),ink,6)
      group(0,0,angle(value),()=>{
        for(let i=0;i<48;i++)group(0,0,i*Math.PI/24,()=>{
          box(-5,-151,10,22,4,'#030613b0')
          box(-5,-149,3,17,2,'#fff5d559')
        })
        oval(0,-2,132,132,light(-16,-135,54,135,...brass),ink,5)
        oval(0,-2,120,120,light(-110,-103,62,106,...enamel),ink,4)
        path('M-22 -86L0 -165L22 -86Z',red,cream,4)
        oval(0,0,78,78,null,'#f8c084',3)
        group(0,0,-.73,()=>{
          oval(0,0,54,35,light(0,-36,0,38,...brass))
          path('M-54 -1C-15 23 3 -22 56 0',null,ink,8)
        })
      })
      bean(175,254,.69+pulse,.98)
      bean(282,126,-.86-pulse,.94)
      bean(282,254,-.61+pulse,1.14)
      bean(-257,200,-.96+pulse,.87)
    })
    for(const [x,y,r] of [[-202,-265,36],[-261,-222,41],[-215,-207,38]]){
      oval(x,y,r,r,light(x-10,y-r,x+7,y+r,'#ffbc74','#e6381c','#791c12'),ink,4)
      oval(x-12,y-16,9,6,'#fff1bf')
      oval(x+2,y-23,3,3,cream)
    }
    c.restore()
  }
})()
