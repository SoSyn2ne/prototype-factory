// All positions are relative to the centre of the illustration, at film time t.
;(() => {
  const ink = '#142f4c', snow = '#fffef6'
  function pen(c) {
    c.lineJoin = c.lineCap = 'round'
    function paint(p, fill, w = 7, stroke = ink) {
      if (fill) { c.fillStyle = fill; c.fill(p) }
      if (w) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(p) }
    }
    function oval(x,y,rx,ry,...style) {
      const p = new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p = new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    const shape = (d,...style) => paint(new Path2D(d),...style)
    function wash(top,bottom,a,b) {
      const g = c.createLinearGradient(0,top,0,bottom)
      g.addColorStop(0,a)
      g.addColorStop(1,b)
      return g
    }
    const line = (d,w,color) => shape(d,null,w,color)
    return {oval,box,shape,wash,line}
  }

  window.framegarden = (c,t) => {
    c.save()
    const {oval,box,shape,wash,line} = pen(c)
    const sun = '#ffd239'
    oval(-28,245,239,24,'#1e629834',0)
    // Three splayed legs and the tripod head.
    for (const i of [-1,0,1]) {
      c.save()
      c.translate(-53,67)
      c.rotate(i*.59)
      box(-13,0,26,i?218:145,9,'#85adc0')
      box(-20,65,40,49,6,'#365b83')
      box(-19,i?190:132,38,26,8,ink,0)
      c.restore()
    }
    box(-121,31,136,78,16,'#577b9f',9)
    box(-215,-217,83,43,11,'#80b1d2')
    box(-117,-244,163,85,17,'#386898')
    box(-88,-226,105,34,7,'#bce8ff')
    box(107,-218,48,44,12,'#fa6550')
    box(-288,-191,468,265,38,wash(-180,65,'#4777a6','#1e446e'),10)
    box(-265,-167,332,220,15,ink,0)
    // A passing sun and hillside seen through the camera's rear display.
    c.save()
    const screen = new Path2D()
    screen.roundRect(-253,-155,308,196,8)
    c.clip(screen)
    box(-254,-156,310,198,0,wash(-155,40,'#6dc9ff','#fff6bb'),0)
    oval(-165+72*Math.cos(t*1.65),-119+24*Math.sin(1.65*t),28,28,sun,5)
    shape('M-275 -6Q-169 -118 -34 -28Q24 -68 80 -73V62H-275Z','#6bc493',4)
    shape('M-269 -8Q-159 -28 -91 -4Q5 -41 81 -10V60H-269Z','#bade59',4)
    box(-150,-64,109,78,4,'#fff5cb',6)
    box(-128,-28,30,42,3,'#cd8155',5)
    box(-85,-39,27,25,3,'#68cbf2',5)
    shape('M-169 -57L-95 -118L-22 -57L-31 -45L-95 -94L-159 -45Z','#ff7353',6)
    line('M-242 -119V-143H-218M43 -119V-143H19M-242 2V28H-218M43 2V28H19',6,snow)
    c.restore()
    oval(110,-95,19,19,'#ff544d')
    oval(110,-95,7+5*Math.sin(6*t),7+5*Math.sin(6*t),'#ffddd8',0)
    for (let i=0;i<3;i++) box(88,-48+23*i,45,11,6,'#142e48',0)
    // A warm timer overlaps the camera, leaving the scene unobstructed.
    c.translate(177,87)
    oval(0,0,139,139,wash(-138,130,'#ffe888','#f7a22b'),9)
    oval(0,0,114,114,'#fffce3',6)
    for (let i=0;i<12;i++) {
      c.rotate(Math.PI/6)
      line('M0 -96v12',i%3===2?10:6)
    }
    c.save()
    c.rotate(t*.2-1.15)
    line('M0 0V-47',16)
    c.restore()
    c.rotate(2.4*t)
    line('M0 12V-69',11,'#ed5833')
    oval(0,0,12,12,sun,6)
    c.restore()
  }

  window.iceruns = (c,t) => {
    c.save()
    const {oval,box,shape,wash,line} = pen(c)
    // The opening shows the repeated sheets from the example. On the closing
    // card each of the four sheets still appears twice, without a repeat.
    const order = t < 12 ? [2,3,3,2,1,1,4,4] : [2,3,1,2,4,1,3,4]
    c.font = '900 45px sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    order.forEach((num,i) => {
      const x = 70*(i-3.5), y = -193 + 7*Math.sin(3*t-.83*i)
      const repeat = num===order[i-1] || num===order[i+1]
      box(x-29,y-43,58,86,12,repeat?'#ff7162':snow,6)
      box(x-17,y-30,34,7,3,repeat?'#ffdc9a':'#69cff9',0)
      c.fillStyle = ink
      c.fillText(num,x,y+9)
    })
    oval(0,112,306,160,'#5bb5d9',7)
    oval(0,98,306,157,'#e6fbff',8)
    oval(0,98,271,137,'#278cf0',4)
    oval(0,98,202,101,snow,4)
    oval(0,98,133,65,'#ed5045',4)
    oval(0,98,50,24,snow,4)
    line('M-299 98H299M0 -55V252',3,'#17395884')
    // Granite stone glides in from the left and slows near the button.
    const u = Math.max(0,1-(t%12)/2.65)
    c.translate(19-136*u*u,81+49*u*u)
    oval(10,0,170,48,'#102f5652',0)
    shape('M-156 -65C-162 16 -118 32 0 32S162 16 156 -65Z',wash(-72,29,'#b4c9d6','#627989'),8)
    oval(0,-65,156,63,wash(-124,-3,'#fdffff','#bbd5e5'),8)
    line('M-143 -34C-100 17 100 17 143 -34',8,'#344c68')
    for (let i=0;i<26;i++) {
      const x = i*11-138, y = -17+23*Math.cos(x/99)+(i*47%15)
      oval(x,y,2+i%3,2,'#23395685',0)
    }
    oval(0,-75,120,47,'#b22b35',7)
    oval(0,-85,120,44,wash(-129,-41,'#ff9076','#fd4745'),7)
    // Foreshortening of the turning grip.
    c.save()
    c.transform(1,.15-.3*u,0,1,0,0)
    shape('M-60 -76Q-83 -83 -74 -114L-67 -139Q-64 -171 -23 -171H76Q99 -171 99 -151Q99 -132 78 -132H-16L-21 -100Q-23 -71 -60 -76Z',
      wash(-170,-80,'#ff8664','#df3138'),8)
    line('M-48 -133Q-44 -157 -22 -157H68',9,'#ffcdb1')
    c.restore()
    c.restore()
  }
})()
