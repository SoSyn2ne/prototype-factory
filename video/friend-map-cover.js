// Three little bootprints lead the leaf-eared islander to a late-night coffee date.
window.friendtrail = (c,t) => {
  c.save()
  c.translate(-14,2)
  c.lineCap=c.lineJoin='round'
  const ink='#291849', cream='#fff7c6', gold='#ffbc44', teal='#124755'
  const sway=Math.sin(t*3)
  const light=i=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(t-.14-.54*i)/.42)))
  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y); c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.lineWidth=width; c.strokeStyle=line; c.stroke(p) }
  }
  const path=(d,...style)=>paint(new Path2D(d),...style)
  function oval(x,y,w,h,...style) {
    const p=new Path2D()
    p.ellipse(x,y,w,h,0,0,Math.PI*2)
    paint(p,...style)
  }
  function shade(top,bottom,...colors) {
    const g=c.createLinearGradient(0,top,0,bottom)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function glow(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,color.slice(0,7)+'00')
    oval(x,y,r,r,g)
  }
  function spark(x,y,r,color=cream) {
    group(x,y,0,()=>{
      const size=r*(1+.25*Math.sin(5*t+x))
      c.scale(size,size)
      path('M0-1Q.13-.11.8 0Q.13.12 0 1Q-.13.12-.8 0Q-.13-.11 0-1',color)
    })
  }

  // A crescent over the far shore.
  path('M-329 60A337 341 0 1 1 329 60Z',shade(-350,80,'#161744','#443591','#9861ce','#f39298'),ink,8)
  for(let i=1;i<58;i++) {
    const x=(i*139)%628-314,y=-24-(i*67)%320
    if(x*x+y*y<98000) oval(x,y,1.8,1.8+Math.cos(t*4+i),i%3?cream:'#ceabff')
  }
  glow(-92,-237,109,'#ffe59378')
  path('M-75-286A59 59 0 1 0-29-206A57 57 0 0 1-75-286',shade(-286,-171,'#fffece','#ffcb59'),cream,4)
  for(const [x,y,r] of [[-220,-209,13],[-160,-274,9],[-45,-252,14],[14,-306,9],[152,-262,16],[284,-121,15],[-287,-112,10]]) spark(x,y,r)
  path('M-307-60Q-289-74-257-67Q-236-103-208-83Q-193-89-170-68L-122-59ZM-22-157Q-4-169 19-168Q44-198 67-171L125-159Z','#dbadff5e')
  path('M-330 15Q-230-84-137-14Q-68-112 25-46Q94-82 204-42Q273-119 332-39V92H-322Z','#50328a')
  for(const x of [-300,-264,-224,-16,264,299]) group(x,12+Math.sin(x)*21,0,()=>{
    path('M-19 45V-14L0-32L19-14V45Z','#30265e')
    path('M-22-13L0-34L22-13',null,'#d58aa9',5)
    for(const dx of [-9,7]) oval(dx,-6,3,5,gold)
  })

  // The near shore projects out past the night sky like a tiny island.
  oval(4,287,264,36,'#3b187d22')
  path('M-342 103C-356 244-228 294-116 290Q-72 323 16 305Q136 323 201 274Q342 254 344 119Z',
    shade(120,312,'#44448d','#252456','#582d86'),ink,8)
  path('M-274 224Q-245 254-193 258M-100 275Q-36 306 49 284M144 279Q182 269 204 246',null,'#9170d0',6)
  const shore='M-343 122C-351 58-327 17-254 19C-204-34-88-27-37-18C45-52 132-53 205-28C289-39 319-6 322 37C405 148 293 236 200 231C169 278 59 281 20 264C-63 282-117 271-140 249C-252 260-340 215-343 122Z'
  path(shore,shade(-36,271,'#184959','#1d736c','#135d68','#103f57'),ink,9)
  path('M-338 157Q-319 228-213 240M-131 246Q-81 275 3 260M29 259Q143 282 194 227M222 227Q294 224 326 173',null,'#59d2bb',6)
  function bush(x,y,s) {
    group(x,y,0,()=>{
      c.scale(s,s)
      path('M-46 3C-61-20-41-39-23-32C-22-66 26-57 25-32Q60-38 49-2Q2 10-46 3Z',shade(-51,4,'#71e3ae','#268877',teal),teal,4)
      path('M-37-18Q-32-24-27-21M-11-37Q-5-46 7-41M20-18Q24-26 34-23',null,'#acffd0',4)
      for(const [u,v] of [[-22,-13],[6,-28],[10,-7]]) oval(u,v,4,4,gold)
    })
  }
  bush(-294,65,.94)
  bush(-23,17,1.1)
  bush(274,10,1.2)
  bush(310,65,.86)
  for(let i=0;i<46;i++) {
    const x=(i*135)%620-310,y=44+(i*47)%188
    if((x/310)**2+((y-113)/128)**2<1) oval(x,y,3+i%6,2+i%2,i%2?'#4bc3a4':'#0f505f')
  }

  // Each step lights the next stretch of the path. The third opens the cafe.
  const trail='M-135 164 C-45 273 261 174 110 21'
  path(trail,null,'#133648',95)
  path(trail,null,'#85505b',83)
  path(trail,null,shade(32,210,'#cd8058','#9f5667','#bd6c5b'),69)
  for(const [i,[x,y,angle]] of [[-22,201,1.47],[85,174,1.07],[135,92,-.24]].entries()) {
    group(x,y,angle,()=>{
      const on=light(i)
      glow(0,0,71,'#ffb92f79')
      c.globalAlpha*=.48+.52*on
      const foot='M-15 7C-27-12-14-39 3-34Q25-30 14-3L11 7ZM-14 16L11 16L12 26C10 39-16 37-14 26Z'
      path(foot,'#ffbd43','#853952',5)
      c.globalAlpha*=on
      glow(0,0,69,'#ffbf17fa')
      path(foot,cream,'#ffdd51',4)
      spark(-22,-26,12)
    })
  }

  function steam(x,y,s,color=cream) {
    group(x,y,0,()=>{
      c.scale(s,s)
      for(const side of [-1,1]) group(side*12,-4*side,sway*.12,()=>{
        path('M0 0C19-18-18-26 1-45',null,shade(-45,0,color+'00',color,color+'9a'),6)
      })
    })
  }
  group(131,33,0,()=>{
    oval(0,-4,153,24,'#102c48a3')
    path('M-115-127H115V-4Q13 12-115-4Z',shade(-129,8,'#a15254','#ffc684','#e37b58'),ink,7)
    path('M-113-22Q0-11 113-22V-6Q0 7-113-6Z','#ac4851')
    path('M-55 1V-60A35 35 0 0 1 15-60V1Z','#783641',ink,5)
    path('M-46-4V-58A26 26 0 0 1 6-58V-4Z',shade(-84,0,cream,'#ffbd3f','#f6893b'))
    path('M-20-84V-32M-46-55H5M-46-32H5M-46-23H5V-4H-46Z','#bf644a','#9f4747',5)
    oval(-4,-26,5,5,cream)
    for(const x of [-85,64]) group(x,-56,0,()=>{
      const w=x<0?15:31
      const pane=new Path2D()
      pane.roundRect(-w,-28,2*w,56,8)
      paint(pane,shade(-28,28,'#ffb338',cream),'#93434d',6)
      path('M0-25V26M-'+w+'-3H'+w,null,'#b35548',4)
      path('M-'+(w+3)+' 29H'+(w+3),null,cream,7)
    })
    group(-20,-9,0,()=>{
      c.globalAlpha*=light(2)
      glow(0,-24,116,'#ffba34dd')
      path('M-24 0H24L67 72H-27Z',shade(0,72,'#ffdd7eb7','#ffcb5300'))
    })
    // Scalloped canvas awning, striped all the way up to the copper ridge.
    path('M-131-120L-83-200Q-76-210-60-210H61Q76-210 83-200L131-120Z',
      shade(-207,-124,'#fc7c66','#ba3854','#81284c'),ink,7)
    for(let i=-3;i<=3;i++) {
      const x=i*25
      path('M'+x+'-194l'+(i*11)+' 56',null,'#ffab72a3',5)
    }
    path('M-116-130H116L135-100Q132-80 115-82H-115Q-132-80-135-100Z',cream,ink,8)
    for(let i=-4;i<=4;i++) group(i*30,-101,0,()=>{
      const dx=-i*5
      path('M-15 0L'+(dx-12.5)+'-29h25L15 0C15 20-15 20-15 0Z',
        i%2?shade(-30,16,'#ffebb1','#fffadf','#ffc973'):shade(-30,16,'#ff7166','#ff574a','#b12050'))
    })
    path('M-113-132H113',null,ink,6)
    for(let i=-4;i<=4;i++) oval(i*30,-91,3,3,cream)

    // Enamel cup on the roof.
    glow(0,-199,89,'#ffb324af')
    path('M29-207Q70-219 52-190Q46-180 30-181',null,ink,19)
    path('M29-207Q70-219 52-190Q46-180 30-181',null,cream,10)
    path('M-39-213H39Q39-164 0-164Q-39-164-39-213Z',shade(-211,-167,cream,'#ffce57'),ink,6)
    oval(0,-213,39,10,'#782f3e',cream,6)
    oval(0,-166,45,5,cream,'#aa4d46',3)
    steam(0,-231,.87)
    glow(-20,9,43,'#ffb33699')
  })
  bush(254,71,.98)
  bush(282,148,.77)
  bush(206,190,1.08)

  // A pair of latte cups, handles pointing out.
  function mug(x,y,side,color,dark) {
    group(x,y,.055*side,()=>{
      c.scale(side,1)
      steam(0,-19,.72,'#b574ac')
      path('M26 7C73-13 63 48 29 40',null,ink,18)
      path('M26 7C73-13 63 48 29 40',null,color,8)
      path('M-37-1H37Q40 48 13 52H-13Q-40 48-37-1Z',shade(0,56,color,color,dark),ink,6)
      path('M-27 16Q-27 32-20 36',null,'#fff5d0ae',5)
      oval(0,0,37,12,'#93502b',cream,6)
      path('M0 6C-34-3-13-10 0-4C14-10 35-3 0 6Z',cream)
    })
  }
  oval(-173,182,132,25,'#14204483')
  group(-178,55-5*sway,-.04+.024*sway,()=>{
    const fur=shade(-72,112,'#ffffff','#fffbef','#cbbdfd')
    for(const side of [-1,1]) {
      group(side*33,-69,side*(.48+.08*sway),()=>{
        path('M0 26C-51-5-34-62-10-97Q-3-108 7-96C44-54 44-7 0 26Z',
          shade(-102,11,'#8affce','#35cfb4','#009093'),ink,7)
        path('M0 8Q-7-31 0-67M-3-30L-14-43M-2-17L13-34',null,'#0b8e8c',5)
        path('M-21-43Q-18-63-7-78',null,'#ebffb8',6)
      })
      group(side*54,108+4*sway,side*-.29,()=>oval(0,0,33,26,'#e2d5ff',ink,7))
    }
    path('M-106 9C-99-49-63-95 3-94C62-94 102-48 107 13Q132 116 0 116Q-132 115-106 9Z',fur,ink,8)
    const blink=Math.cos(3.16*t-3.79)**80
    for(const side of [-1,1]) {
      oval(side*60+6,0,17,10,'#ffad99')
      oval(side*34+6,-13,8,13-10*blink,ink)
      if(blink<.4) oval(side*34+4,-18,2.8,3,'#fff')
    }
    path('M-5 1Q5 15 17 1',null,ink,5)
    for(const side of [-1,1]) group(side*104,75,side*-.43,()=>oval(0,0,28,43,fur,ink,7))
    mug(-48,62,-1,'#ff8274','#c73257')
    mug(58,62,1,'#73eadc','#2287aa')
    for(const side of [-1,1]) group(side*104,87,side*.62,()=>oval(0,0,18,25,fur,ink,5))
    group(0,-194+5*Math.cos(4*t),.17*sway,()=>{
      glow(0,0,59,'#ffbf54c9')
      path('M0-27L10-10L29-7L15 8L17 26L0 18L-18 26L-15 8L-29-7L-10-10Z',shade(-24,26,'#fff491','#ffa420'),cream,4)
    })
  })
  for(const [x,y,r] of [[-309,91,16],[-74,-75,16],[303,-24,14],[192,122,13],[75,232,9],[-116,214,10]]) spark(x,y+5*Math.sin(3*t+x),r)
  c.restore()
}
