// Paint each layer with a color from the little room. The cat keeps watching.
window.hidepalette = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const ink = '#392551', ivory = '#fff8d5', gold = '#ffcc61'
  const u = t >= 12 ? t - 12 : t
  const wave = Math.sin(3 * u)
  const reveal = delay => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (u - delay) / .48)))
  const hat = reveal(.16), coat = reveal(.64), legs = reveal(1.12)
  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width=6) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
  }
  const path=(d,...style)=>paint(new Path2D(d),...style)
  function oval(x,y,rx,ry,...style) {
    const p=new Path2D()
    p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    paint(p,...style)
  }
  function rect(x,y,w,h,r,...style) {
    const p=new Path2D()
    p.roundRect(x,y,w,h,r)
    paint(p,...style)
  }
  function shade(y,end,...colors) {
    const g=c.createLinearGradient(0,y,0,end)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  function spark(x,y,r,color) {
    group(x,y,0,()=>{
      const k=r*(1+.21*Math.sin(5*u+x))
      c.scale(k,k)
      path('M0-1Q.16-.13.8 0Q.14.1 0 1Q-.14.1-.8 0Q-.16-.13 0-1',color)
    })
  }
  function tint(amount,from,to) {
    const a=[1,3,5].map(i=>parseInt(from.slice(i,i+2),16))
    return 'rgb('+a.map((v,i)=>Math.round(v+(parseInt(to.slice(2*i+1,2*i+3),16)-v)*amount)).join(',')+')'
  }

  // Sunlit striped wallpaper and a low velvet sofa.
  oval(0,295,317,42,'#50206524')
  const wall=new Path2D('M-310 182V-36A310 310 0 0 1 310-36V182Z')
  paint(wall,shade(-346,132,'#ffcf6b','#ff955d','#e96853'),ink,9)
  c.save()
  c.clip(wall)
  for(let x=-302;x<310;x+=53) rect(x,-346,11,470,0,'#fff1b750')
  for(let x=-269;x<289;x+=53) for(let y=-283;y<0;y+=58) {
    path('M'+x+' '+y+'l6 8-6 8-6-8Z','#ffedaf80')
  }
  path('M-273-72L60-365H210L-113-55Z M-55-58L246-330H267L-19-58Z','#fffde92d')
  c.restore()
  path('M-295-82A300 300 0 0 1 61-330',null,'#fff7b9',6)
  // A tiny framed landscape.
  group(124,-181,.08,()=>{
    path('M-39-46L0-86L39-46',null,ink,4)
    oval(0,-86,6,6,ink)
    rect(-68,-51,136,108,8,'#9d5138',ink)
    rect(-68,-56,136,106,8,ivory,ink)
    rect(-54,-43,108,80,4,'#7acbda')
    oval(21,-23,12,12,gold)
    path('M-54 8L-23-24L18 20H-54Z','#5e6599')
    path('M-54 19L-22 6L-7 13L18-3L54 14V37H-54Z','#15847a')
    path('M-54 28Q0 12 54 30V37H-54Z','#7ad0b0')
  })
  for(const x of [-243,243]) rect(x-15,135,30,79,7,'#9f583b',ink)
  const mint=shade(-85,127,'#bbffdc','#6cd9b8','#259992')
  rect(-285,-78,570,235,54,mint,ink,8)
  rect(-258,-52,516,173,39,'#2c9685',ink,5)
  for(const x of [-253,-4]) {
    rect(x,-58,256,172,32,mint,ink,5)
    path('M'+(x+17)+' -24q0-18 19-18h178',null,'#d1ffe6',6)
    for(const dx of [73,178]) oval(x+dx,15,6,7,'#19948b','#77e2be',3)
  }
  rect(-314,9,628,155,47,'#279b92',ink,8)
  for(const x of [-311,222]) {
    rect(x,-20,90,176,37,mint,ink,7)
    rect(x+18,-3,29,9,4,'#d8ffdf')
  }
  rect(-239,74,478,67,26,shade(74,141,'#abf2d3','#20958d'),ink,7)
  path('M-210 91H210',null,'#e1fff0',5)
  oval(0,240,345,84,shade(160,329,'#c6a0ed','#8563ba','#614494'),ink,8)
  oval(0,239,315,62,null,'#fbdca3',6)
  oval(0,239,300,52,null,'#513b83',3)

  // A little player tiptoes into place, taking on the colors of the three surfaces.
  const outfits=[
    tint(hat,'#ffdf48','#ff924e'),
    tint(coat,'#6754bf','#5ed6b2'),
    tint(legs,'#71385c','#8d69bf')
  ]
  oval(-73,253,126,25,'#34245855')
  group(-64+45*(1-hat),6+2*wave,-.06+.02*wave,()=>{
    for(const side of [-1,1]) group(side*38,117,-side*.1,()=>{
      rect(-35,0,70,118,25,outfits[2],ink,8)
      path('M-26 61L27 68M-22 75L25 81',null,'#ffffff57',5)
      path('M-30 118Q0 135 30 118V29L14 36V100Q-14 108-30 94Z','#44244f3d')
      group(0,113,0,()=>{
        c.scale(side,1)
        path('M-31-10Q-3-2 26-14Q56-10 60 9Q63 23 38 23H-19Q-33 22-31-10Z',ivory,ink,7)
        path('M-27 12H57M18-3L24-12M30 0L37-8',null,ink,4)
      })
    })
    function sleeve(side) {
      group(side*65,31,side*(.23+.08*wave),()=>{
        c.scale(side,1)
        path('M-23-17Q9-29 28-8Q47 12 63-19L90-4Q74 68 22 55L-20 38Z',outfits[1],ink,7)
        path('M8 36Q66 65 84-8L90-4Q74 68 24 54Z','#21345c33')
        group(78,-14,.45,()=>{
          path('M-15-5C-44-26-22-41-16-34C-17-75 37-61 20-7Z','#ffd2a0',ink,6)
          rect(-21,-11,47,23,8,outfits[1],ink,6)
          path('M-5-4V6M6-4V6',null,'#fff7b999',4)
        })
      })
    }
    sleeve(-1)
    sleeve(1)
    path('M-49-9Q-67-11-76 16L-87 114Q-82 151 0 149Q82 151 87 114L76 16Q67-11 49-9Z',outfits[1],ink,8)
    path('M-9 0Q47 11 67 12L80 114Q62 139 0 144Q-71 144-80 110Q67 134 53 75L40 15Z','#30275233')
    path('M-48 96L-28 70H28L48 96V113H-48Z',null,'#2342638e',5)
    path('M-58 28L-66 88M-67 99V105',null,'#fafff4ae',6)
    path('M-15 25V56M15 25V56',null,ivory,6)
    oval(0,-61,103,98,'#301f46',ink,7)
    group(0,-79,-.04*wave,()=>{
      oval(0,6,91,84,'#ffd39d',ink,7)
      path('M-90-34Q-88-65 0-71Q72-63 88-30Q51-9 5-21L-5-10L-19-25L-43-11Z',ink)
      for(const side of [-1,1]) {
        oval(side*57,38,16,8,'#ff997e')
        oval(side*34+7,14,10,17,ink)
        oval(side*34+11,8,3,5,'#fff')
      }
      oval(9,44,7,8,ink)
      const warm=shade(-165,-15,'#ffe596',outfits[0],outfits[0])
      oval(0,-138,26,25,gold,ink,7)
      path('M-97-41Q-96-133 0-130Q96-133 97-41Z',warm,ink,8)
      path('M-59-65Q-48-106-24-115M13-110Q32-99 39-66',null,'#fff5caaa',6)
      rect(-108,-64,216,52,22,outfits[0],ink,8)
      path('M-85-49H62',null,'#fff4b6a1',5)
      for(let x=-75;x<=75;x+=18)path('M'+x+'-36v12',null,'#76233261',5)
    })
  })

  // The cat leans closer just as the disguise is complete.
  const fur=shade(26,233,'#ffe578','#ffb137','#f38c37')
  oval(201,239,113,24,'#32205155')
  group(193,155,-.03,()=>{
    path('M49 52C132 116 170-45 117-30Q96-26 115 7Q116 57 66 26Z',fur,ink,7)
    path('M109 23L139 32M91 43L111 65',null,'#98502a',9)
    oval(0,12,75,73,fur,ink,8)
    oval(-4,33,46,45,ivory)
    for(const side of [-1,1]) {
      oval(37*side,76,32,17,ivory,ink,6)
      path('M'+(37*side)+' 83v7m-10-7v7',null,ink,4)
    }
  })
  group(182-15*legs,87+wave*4,-.14-.08*legs,()=>{
    path('M-94-8L-95-106Q-88-118-36-70Q6-81 46-67Q100-111 102-94L97-5C133 121-149 100-94-8Z',shade(-111,85,'#fff192','#ffb732','#f88837'),ink,8)
    path('M-82-79L-56-58L-81-39ZM87-68L65-52L84-30Z','#f47a51')
    for(const x of [-24,0,24]) path('M'+x+'-65l-3 21',null,'#c46431',8)
    path('M-91-11L-73-8M-95 11L-74 13M96-10L79-7M95 11L77 11',null,'#c46431',6)
    oval(-9,38,55,36,ivory)
    for(const side of [-1,1]) {
      const x=side*40-7
      oval(x,-1,18,23,'#fffbea',ink,5)
      oval(x-4-3*legs,-3-3*legs,10,15,ink)
      oval(x-8,-11,4,5,ivory)
      oval(side*65,23,12,6,'#ed7756')
      path('M'+(side*64)+' 31l'+(side*50)+' -8M'+(side*66)+' 39l'+(side*41)+' 8',null,ink,4)
    }
    path('M-18 25Q-9 20 0 25L-9 34ZM-9 32Q-12 51-30 40M-9 32Q-6 51 11 42',ink,ink,4)
  })
  group(225,-100+wave*6,.14,()=>{
    c.scale(.76+.2*legs,.76+.2*legs)
    path('M-22-24C-19-58 35-56 30-21Q28-7 14-2Q3 4 4 16',null,ink,29)
    path('M-22-24C-19-58 35-56 30-21Q28-7 14-2Q3 4 4 16',null,ivory,15)
    oval(4,44,11,11,ivory,ink,6)
  })
  // Three paint samples picked from the room.
  group(-276,144,-.22,()=>{
    rect(-56,-100,112,265,53,'#af7850',ink,7)
    rect(-56,-109,112,264,53,'#fff5d2',ink,7)
    for(const [i,color] of ['#ff924e','#5ed6b2','#8d69bf'].entries()) {
      const r=31+6*Math.sin(Math.PI*[hat,coat,legs][i])
      oval(0,i*78-56,r,r,color,ink,5)
      oval(-10,i*78-66,6,7,'#fffdeb')
    }
  })
  for(const [x,y,r] of [[-257,-128,25],[19,-247,19],[318,-69,27],[94,267,15]])spark(x,y,r,ivory)
  c.restore()
}
