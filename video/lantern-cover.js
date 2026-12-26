// A pocket torch finds the star key in a miniature midnight library.
window.lanternhunt = (c,t) => {
  c.save()
  c.lineCap=c.lineJoin='round'
  const cream='#fff7bb', gold='#ffc449', shadow='#26133e'
  const pulse=Math.sin(t*3)
  const found=.5-.5*Math.cos(Math.PI*Math.min(1,(t%3)/1.42))
  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width) {
    if (fill) { c.fillStyle=fill; c.fill(p) }
    if (line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
  }
  const path=(d,...colors)=>paint(new Path2D(d),...colors)
  function oval(x,y,rx,ry,...colors) {
    const p=new Path2D()
    p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    paint(p,...colors)
  }
  function fade(x,y,u,v,...colors) {
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function glow(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,color.slice(0,7)+'00')
    oval(x,y,r,r,g)
  }
  function glint(x,y,size,color) {
    group(x,y,0,()=>{
      c.scale(size,size)
      path('M0-1Q.09-.1.77 0Q.09.08 0 1Q-.09.08-.77 0Q-.09-.1 0-1',color)
    })
  }
  const brass=r=>fade(-r,0,r,0,'#913e32','#e99740','#fff6a3','#e89235','#883539','#f5a54a')
  const band=fade(-314,0,335,0,'#511f46','#cf654f','#ffba5d','#aa4146','#471e49')

  // Mahogany tabletop and its curved brass inlay.
  oval(8,262,336,53,'#19153975')
  path('M-330 187V220A338 78 0 0 0 346 220V187Z',fade(0,201,0,296,'#401e49','#a93e4b','#331b4c'))
  path('M-330 211A338 78 0 0 0 346 211',null,band,8)
  oval(8,187,338,78,fade(-289,225,299,125,'#632e62','#c35456','#fe994e','#8a344c'),band,9)
  oval(8,187,309,65,null,'#ffda8975',3)
  oval(-44,198,240,40,'#42153570')

  // The lit shade has a scalloped hem and a swinging pull chain.
  group(201,-138,0,()=>{
    glow(0,40,271,'#ff84396b')
    path('M-127 0L-215 297Q0 343 147 286L125 0Z',fade(0,0,0,252,'#ffdb6675','#ffd28400'))
    oval(0,304,111,24,'#58203b8c')
    oval(0,296,96,24,brass(95),shadow,4)
    oval(0,286,92,23,fade(0,265,0,308,'#ffda6d','#a74530','#ffc85b'))
    path('M-75 284Q-77 265-44 257Q-17 248-16 212H16Q17 248 44 257Q77 265 75 284Q0 309-75 284',brass(77))
    path('M-63 281Q-53 272-35 270',null,cream,5)
    path('M-11 0H11V233H-11Z',brass(11))
    for(const y of [65,138,217,226,239]) oval(0,y,22,8,brass(21),'#a85540',2)
    path('M-16 136C-17 154-57 176-16 209Q0 218 16 209C57 176 17 154 16 136Z',
      fade(-33,0,36,0,'#4c2267','#bd8ff5','#763daf','#481c63'),gold,4)
    glint(-11,174,16,cream)
    group(96,9,.08*Math.sin(t*2.1),()=>{
      path('M0 0V118',null,gold,2)
      for(let i=0;i<10;i++) oval(0,i*11,3,4,cream)
      path('M0 106Q-24 134 0 144Q24 134 0 106',brass(12),gold,2)
    })
    oval(0,1,134,34,'#ffa635',gold,5)
    oval(0,1,118,24,cream)
    glow(0,16,117,'#ffd645dd')
    oval(0,7,39,42,'#fffbcf')
    oval(0,-155,14,17,brass(14))
    oval(0,-139,48,14,brass(49))
    path('M-69-137H69L129-10Q0 28-129-10Z',fade(0,-137,0,0,'#462379','#462064','#f88f47'))
    for(let i=-3;i<=3;i++) {
      const x=i*38, y=13-i*i*2.1
      group(x,y,0,()=>{
        const a=-.47*x, b=-137-y
        const panel='M-19 0L'+(a-10)+' '+b+'h20L19 0Q0 24-19 0Z'
        path(panel,fade(0,b,0,14,...(i%2
          ? ['#af7dff','#6d3eaf','#af4b98','#ffb749']
          : ['#8045c5','#48277d','#853782','#f29443'])),'#ffc56c',3)
        group(a*.09,-12,0,()=>path('M-18 0Q0 21 18 0',null,gold,3))
        if(i) glint(a*.27,-36,10,cream)
      })
    }
    path('M-69-140Q0-159 69-140L75-124Q0-144-75-124Z',brass(74))
    path('M13-103A32 32 0 1 0 30-51A33 33 0 0 1 13-103',cream)
    glint(25,-85,17,cream)
  })

  function book(x,y,angle,color,dark,ribbon) {
    group(x,y,angle,()=>{
    path('M-106 9L-81-9H130L117 9Z',color)
      path('M117 7H-110Q-145 33-109 62H117',null,shadow,14)
      path('M112 9Q103 33 112 59H-109Q-135 33-109 9Z',
        fade(0,8,0,58,'#9b473c','#ffbe78','#ffda91','#bd634b'))
      path('M-78 24H67M-10 32H105M-44 46H54',null,'#a9523d98',2)
      path('M-103 4H-63Q-85 34-63 63H-103Q-137 34-103 4Z',fade(0,4,0,63,color,dark))
      path('M-89 7Q-110 34-89 59M-78 7Q-99 34-78 59',null,gold,4)
      path('M117 7H-110Q-145 33-109 62H117',null,fade(0,4,0,65,color,dark),9)
      if(ribbon) path('M64 23H91Q100 50 94 91L81 77L66 91Q72 51 64 23',
        fade(0,23,0,91,'#94213d','#ff4468','#af204d'))
    })
  }
  book(-14,128,.025,'#a16afe','#53267f')
  book(-34,68,-.025,'#48bdb7','#285483',true)
  book(-8,8,.014,'#fa6681','#91245c')

  // Beam and torch turn on the same pivot. Keep the light behind the key.
  oval(-254,223,56,12,'#40153492')
  group(-265,212,-.944-.42*(1-found)+.036*pulse,()=>{
    path('M179-54L518-179V179L179 54Z',fade(177,0,518,0,'#ffffc6','#ffd45b9c','#ffe74c00'))
    path('M183-32L457-116V39L183 24Z',fade(180,0,457,0,'#fffcec9d','#fff47900'))
    for(let i=0;i<20;i++) {
      const x=220+(i*59+34*t)%220, y=90*Math.sin(i*45+t)/1.2
      oval(x,y,2.6,2.6,'#fffcc1bb')
    }
    const violet=(r)=>fade(0,-r,0,r,'#733bdd','#cfb7ff','#894bff','#5926a8','#301753','#854df9')
    const trim=(r)=>fade(0,-r,0,r,'#ffb147','#fffa9b','#ffac34','#a0472c','#ffac45')
    path('M0-42H121V42H0Q-35 0 0-42Z',violet(43),shadow,5)
    oval(0,0,13,42,'#462172',gold,5)
    path('M18-41Q-8 0 18 41M90-41Q65 0 90 41',null,trim(43),9)
    path('M28-38Q25-53 35-55H58Q67-55 65-38Z',trim(12),gold,4)
    path('M30-18H62M27-8H59M27 2H59M29 12H61',null,'#4c1f83b0',5)
    path('M101-40L157-70H189V70H157L101 40Q75 0 101-40Z',violet(70),shadow,5)
    path('M103-38Q82 0 103 38M156-68Q123 0 156 68',null,trim(68),7)
    path('M116-28L140-39',null,'#f7e6ffaf',7)
    oval(188,0,26,69,trim(69))
    oval(192,0,20,57,'#fffdd7')
    glow(199,0,90,'#ffff9dd9')
  })

  group(-62,-106+8*pulse+26*(1-found),-.61+.07*Math.sin(t*2),()=>{
    c.globalAlpha*=.46+.54*found
    glow(0,0,174,'#ffbf38ca')
    const profile='M-15 38H15V126H56V149H37V168H58V194H16V204H-15Z'
    const star='M0-103L31-45L98-32L51 17L61 85L0 54L-61 85L-51 17L-98-32L-31-45Z'
    group(0,8,0,()=>{
      path(profile,'#ac4827',shadow,11)
      path(star,'#a84620',shadow,13)
    })
    path(profile,fade(-14,0,47,0,'#f59525','#fffaa7','#ffba28','#ffdf62'),'#cb6818',5)
    path('M-7 71V189M23 134H46M23 177H48',null,cream,6)
    for(const y of [71,84]) path('M-22 '+y+'h44',null,'#ffdc52',10)
    path(star,fade(-40,-85,35,70,'#fffaba','#ffdf37','#ff9e0c'),cream,8)
    path('M0-87V0L-29-39ZM82-26L0 0L29-39ZM0 0L45 16L51 71ZM0 0L-51 71L0 47ZM0 0L-82-26L-45 16Z','#fff584')
    oval(0,0,34,34,'#c87120',cream,5)
    oval(0,0,25,25,fade(0,-25,0,25,'#572085','#ab51eb','#6533af'))
    glint(-4,-5,16,'#fff')
    glint(91,-27,22+13*Math.sin(6*t),cream)
  })
  for(const [x,y,r] of [[-237,-154,28],[-76,-265,17],[50,-192,23],[130,30,22],[309,95,19],[-317,17,16]]) {
    glint(x,y+5*Math.sin(t*2+x),r*(1+.35*Math.cos(t*4+y)),cream)
  }
  c.restore()
}
