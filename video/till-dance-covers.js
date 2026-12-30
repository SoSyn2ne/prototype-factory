// The stall and rehearsal stage share the title and closing cameras in series.js.
;(() => {
  function pen(c, ink) {
    c.lineJoin = c.lineCap = 'round'
    function paint(p, fill, line, stroke = 5) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (line) { c.strokeStyle = line; c.lineWidth = stroke; c.stroke(p) }
    }
    const path = (d, ...style) => paint(new Path2D(d), ...style)
    function box(x,y,w,h,r, ...style) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function oval(x,y,w,h, ...style) {
      const p = new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      paint(p,...style)
    }
    function layer(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function shade(top,bottom,...colors) {
      const g = c.createLinearGradient(0,top,0,bottom)
      colors.forEach((s,i) => g.addColorStop(i/(colors.length-1),s))
      return g
    }
    function type(text,x,y,size,color=ink) {
      c.fillStyle = color
      c.font = '900 ' + size + 'px Arial, sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.letterSpacing = '0px'
      c.fillText(text,x,y)
    }
    return {path,box,oval,layer,shade,type}
  }
  function ease(v) {
    return .5 - .5*Math.cos(Math.PI*Math.max(0,Math.min(1,v)))
  }

  window.changebox = (c,t) => {
    c.save()
    const ink='#153f35', mint='#98e7bf', yellow='#ffce65', ivory='#fff9d9'
    const {path,box,oval,layer,shade,type}=pen(c,ink)
    const open=ease((t-.45)/.92)
    oval(4,290,328,34,'#7d3b1a30')
    box(-309,-243,30,464,10,'#a86e42',ink)
    box(279,-243,30,464,10,'#a86e42',ink)
    path('M-297 -218V194 M291 -218V194',null,'#ffd89b',8)
    box(-342,185,684,48,13,'#da7c40',ink,7)
    box(-342,170,684,40,13,'#fac676',ink)
    path('M-315 180H313',null,ivory,5)

    // Nine scallops hang over the till, echoing the banner in the demo.
    for(let i=0;i<9;i++) {
      const x=-342+76*i, top=-288+64*i
      const pale=i%2
      path('M'+top+' -296h64L'+(x+76)+' -216h-76Z',pale?ivory:'#2d9f73',ink,4)
      layer(x,-216,0,()=>{
        path('M0 0H76V13C76 67 0 67 0 13Z',pale?'#ffe1a7':'#10674c',ink)
        path('M10 14C12 49 64 49 66 14',null,pale?'#fac274':mint,3)
      })
    }
    path('M-280 -286H282',null,'#fffbb67a',7)

    // Split shell, paper feed, segmented keypad and a sliding cash drawer.
    box(-213,-110,426,229,35,shade(-110,109,'#c0f7d9','#55c38f'),ink,8)
    box(-202,-97,402,26,12,'#e5ffdf')
    box(-192,-80,116,83,12,'#0d4a3d',ink)
    box(-180,-69,92,47,6,'#286755')
    layer(-134,-42,0,()=>{
      const h=49+37*open
      path('M-43 0V-'+h+'l10 6 11 -6 11 6 11 -6 11 6 11 -6 11 6 10 -6V0Z','#fffdee',ink,4)
      for(let i=0;i<4;i++)if(19+i*15<h-9) box(-30,-h+18+i*15,i%2?43:60,5,2,'#508776')
    })
    path('M-186 -42H-82',null,ink,8)
    box(-56,-89,244,88,16,'#267656',ink)
    box(-46,-79,224,67,10,'#123e32')
    type('7,000',69,-42,61,'#ffef96')
    path('M-214 15H214L256 125V180H-256V125Z','#399970',ink,7)
    path('M-214 15H214L256 125H-256Z','#92dbb0',ink)
    for(let row=0;row<3;row++) {
      for(let col=0;col<8;col++) {
        const x=(col-3.5)*(50+row*3), y=28+row*31
        const down=col===6&&row===1?5*Math.sin(Math.PI*ease(t*2.4)):0
        box(x-20,y,40,25,5,'#235c47',ink,3)
        box(x-20,y+down,40,20,5,col===7?'#ff8453':col>4?yellow:ivory,ink,3)
      }
    }
    box(-266,125,532,102,21,'#268161',ink,7)
    box(-239,149,478,65,12,'#103a33')
    // Three stylized single-unit notes stand in for the change per customer.
    const slide=80*open
    path('M-220 161H220L258 '+(162+slide)+'H-258Z','#1e5949',ink)
    for(let i=-1;i<=1;i++) layer(i*(148+8*open),177+slide*.39,i*.065,()=>{
      box(-66,-37,132,75,8,'#75b8cd',ink,5)
      box(-57,-28,114,57,4,'#b9ecf1','#327e94',3)
      oval(0,1,22,25,'#ffefae',ink,3)
      type('1',0,3,36)
      for(const x of [-41,41]) oval(x,0,6,6,'#34849b')
    })
    box(-263,162+slide,526,56,13,shade(162+slide,218+slide,mint,'#3aa980'),ink,7)
    box(-84,178+slide,168,25,12,yellow,ink,5)
    path('M-66 '+(186+slide)+'H65',null,ivory,4)
    for(const side of [-1,1]) layer(side*275,-47,-.3*side,()=>{
      c.scale(side,1)
      path('M-22 -7L-10 -38 M-8 5L24 -18 M-3 20H26',null,ink,7)
    })
    c.restore()
  }

  window.stagecross = (c,t) => {
    c.save()
    const ink='#241743', purple='#7852cc', gold='#ffbc65', aqua='#69efdc'
    const {path,box,oval,layer,shade,type}=pen(c,ink)
    oval(0,288,336,28,'#33195736')
    box(-305,-263,610,433,24,shade(-263,170,'#100e29','#543377'),ink,7)
    // Warm balcony bulbs and tied velvet wings.
    for(const side of [-1,1]) layer(0,0,0,()=>{
      c.scale(side,1)
      path('M178 -260H315V197H224Q262 100 254 -5Q176 -92 178 -260Z','#5636a0',ink,7)
      path('M209 -247Q215 -86 266 -14Q280 101 245 194L282 194Q298 75 284 -28Q254 -98 255 -247Z',purple)
      path('M222 -210Q232 -86 266 -28M299 -222Q306 -118 298 -48M266 41Q272 110 252 163',null,'#b897f6',6)
      box(248,-23,69,24,10,'#ffc361',ink)
      oval(300,5,10,13,'#ffda97',ink,4)
    })
    box(-322,-283,644,65,20,'#4a2b83',ink,7)
    path('M-304 -270H304 M-299 -232H299',null,'#b590f1',4)
    for(let i=-7;i<=7;i++) oval(i*40,-251,8,8,Math.sin(t*6+i)>.3?'#fff9be':'#f2a458')
    path('M-345 237H345V265Q345 284 325 284H-325Q-345 284 -345 265Z','#48307c',ink,7)
    path('M-252 -128H252L345 237H-345Z',shade(-128,237,'#40305e','#271c44'),ink,7)
    for(let i=-3;i<=3;i++)path('M'+(60*i)+' -125L'+(80*i)+' 234',null,'#a68fda58',2)
    for(const y of [-73,-13,55,137,224]) {
      const x=247+(y+128)*.25
      path('M-'+x+' '+y+'H'+x,null,'#a68fda58',2)
    }
    for(let i=-6;i<=6;i++)oval(i*50,261,6,6,'#ffcf81')
    // A crosses the centre on beat two. B follows one beat later.
    const beat=(Math.max(0,t-.1)*1.32)%6
    const pos=n=>Math.min(1,Math.max(0,n/4))
    const ax=-229+458*pos(beat)
    const by=-105+304*pos(beat-1)
    for(const [side,x,y,color] of [[-1,ax,47,gold],[1,0,by,aqua]]) {
      const sx=side*169
      path('M'+(sx-26)+' -172L'+(x-73)+' '+y+'Q'+x+' '+(y+59)+' '+(x+73)+' '+y+'L'+(sx+26)+' -172Z',shade(-173,y,color+'75',color+'18'))
      oval(x,y,73,30,color+'33')
      layer(sx,-201,Math.atan2(sx-x,y+201),()=>{
        box(-28,-20,56,46,8,'#39236f',ink)
        box(-37,9,74,30,9,purple,ink)
        oval(0,35,36,12,color,ink,4)
        oval(0,35,26,6,'#fffde6')
      })
    }
    c.setLineDash([10,15])
    path('M-235 47H253',null,gold,8)
    path('M0 -90V196',null,aqua,8)
    c.setLineDash([])
    path('M242 30L264 47L242 64',null,gold,9)
    path('M-17 184L0 206L17 184',null,aqua,9)
    oval(0,47,20,17,'#332056','#fff',5)
    for(const [x,y,col,label] of [[ax,47,gold,'A'],[0,by,aqua,'B']]) {
      oval(x,y+3,30,30,ink)
      oval(x,y,30,30,col,ink,4)
      oval(x,y,25,25,null,'#fff9eb',2)
      type(label,x,y+2,37)
    }
    c.restore()
  }
})()
