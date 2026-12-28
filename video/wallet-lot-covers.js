// Leatherwork and a miniature residential car park, in the film camera's local coordinates.
;(() => {
  function tools(c){
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,draw){
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width){
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function box(x,y,w,h,r,...style){
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function oval(x,y,w,h,...style){
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      paint(p,...style)
    }
    function light(x,y,u,v,...colors){
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    return {group,path,box,oval,light}
  }

  window.hidecraft=(c,t)=>{
    c.save()
    const {group,path,box,oval,light}=tools(c)
    const ink='#542419', wax='#ffe9ad', teal='#043f43'
    const brass=['#9d5618','#fff2ac','#f2b845','#9e4c10']
    const wood=['#833615','#f9af50','#ca5b21','#772912']
    const sway=Math.sin(2.3*t)
    group(12,206,0,()=>{
      c.shadowColor='#79351180';c.shadowBlur=32
      oval(0,0,284,26,'#88390f36')
    })

    // A dye bottle with a ribbed cap and a drop on its paper label.
    group(-241,-149,-.24,()=>{
      box(-41,-139,82,66,12,light(-41,0,41,0,...brass),ink,5)
      for(let x=-32;x<=32;x+=8)box(x-2,-129,4,34,2,'#713b20a8')
      path('M-37 -81H37V-62Q37 -56 57 -44Q73 -35 73 -10V90Q73 110 53 110H-53Q-73 110 -73 90V-10Q-73 -35 -57 -44Q-37 -56 -37 -62Z',
        light(-73,0,73,0,'#5e2519','#cb581a','#893015','#451822'),ink,5)
      box(-45,-86,90,16,8,light(-45,0,45,0,...wood),ink,4)
      box(-71,-5,142,86,4,light(-71,0,71,0,'#e6ae5e','#fff3c0','#c37d39'),ink,3)
      path('M-19 8C-68 68 24 68 -19 8Z','#87391c')
      path('M-56 -21Q-53 -34 -38 -40',null,'#fff1bb',7)
    })

    // Brass ferrule, turned handle and a tapered awl blade.
    group(275,-85,.33+.035*sway,()=>{
      path('M-11 26H11L0 202Z',light(-11,0,11,0,'#667174','#ffffff','#9ca2ac'),ink,4)
      path('M-21 12C-18 -37 -48 -77 -45 -129C-42 -194 42 -194 45 -129C48 -77 18 -37 21 12Z',
        light(-43,0,43,0,...wood),ink,5)
      path('M-27 -131Q-25 -151 -12 -155',null,'#ffcf86',7)
      box(-26,-14,52,51,7,light(-26,0,26,0,...brass),ink,5)
      path('M-25 -1H25M-25 24H25',null,'#7e4817',3)
    })

    group(9,20,-.155,()=>{
      // Burnished leather edges, a second pocket and a card moving in the slot.
      box(-231,-132,480,324,36,light(0,-132,0,192,'#a74e22','#512016'),ink,6)
      box(-241,-144,480,324,36,light(-180,-144,80,152,'#ef994a','#bc5621','#632012'),ink,5)
      box(-222,-125,442,256,23,'#692416','#f9ae54',3)
      group(-1,-239+16*sway,0,()=>{
        box(-196,0,392,244,23,light(-160,0,196,196,'#48b9ac','#086b72','#06333c'),teal,5)
        oval(109,63,31,31,'#ffe299')
        path('M-52 119L44 56L110 107L153 73L193 99V186H-52Z','#083e4c')
        path('M-46 129L40 83L76 112L125 94L193 117V166H-46Z','#3ea495')
        box(-161,35,63,49,9,light(-165,35,-100,84,...brass),teal,3)
        path('M-143 36V50H-117V36M-143 84V69H-117V84M-161 50H-143V69H-161M-98 50H-117V69H-98',null,'#87531e',2)
        path('M-82 50Q-74 59 -82 69M-72 44Q-60 59 -72 75M-62 38Q-46 59 -62 81',null,'#e6fff1',4)
      })
      box(-239,-91,476,263,26,light(-222,-95,18,128,'#ffd078','#c96a2a','#813017'),ink,5)
      const flap='M-240 -47H-139C-99 -47 -105 -8 -53 -8H53C105 -8 99 -47 139 -47H239V144Q239 180 203 180H-204Q-240 180 -240 144Z'
      path(flap,light(-110,-53,44,189,'#ed9645','#cb6327','#a03c19'),ink,5)
      group(0,0,0,()=>{
        c.clip(new Path2D(flap))
        // Deterministic hide flecks keep the grain still from frame to frame.
        for(let i=1;i<760;i++)oval((i*171.377)%478-239,(i*i*11.579)%224-47,1.9,.9,i%3?'#71210c36':'#ffce8052')
      })
      const seam='M-223 -31H-141C-110 -31 -111 8 -54 8H54C111 8 110 -31 141 -31H222V139Q222 163 198 163H-199Q-223 163 -223 139Z'
      path(seam,null,'#782911',7)
      c.setLineDash([10,8])
      path(seam,null,wax,4)
      c.setLineDash([])
      group(0,85,0,()=>{
        const seal='M0 -44L45 0L0 44L-45 0Z M-28 3L-10 -15L5 4L15 -8L28 3 M-10 16H10'
        group(1,3,0,()=>path(seal,null,'#f4a855',5))
        path(seal,null,'#7b2a12',5)
      })
    })

    // Waxed thread unwinds from the bobbin into a long steel needle.
    group(-238,156,0,()=>{
      const thread=light(-79,0,79,0,'#06404a','#23958c','#73e1c5','#17827c','#06404a')
      oval(0,88,93,31,light(-93,0,93,0,...wood),ink,5)
      oval(0,75,93,31,'#f7b15c',ink,4)
      box(-79,-88,158,162,4,thread,teal,4)
      for(let y=71;y>=-81;y-=9)oval(0,y,79,26,thread,teal,2)
      path('M-78 -46Q-20 12 78 49M-77 11Q15 37 77 -32',null,'#9ce8c9',3)
      oval(0,-87,93,31,light(-93,0,93,0,...wood),ink,5)
      oval(0,-101,93,31,light(-45,-132,40,-70,'#fff3b0','#f5a543'),ink,4)
      oval(0,-101,26,10,'#923f19',ink,4)
    })
    group(133,263,-.36,()=>{
      path('M0 -8Q-14 0 0 8L87 7L203 0L87 -7Z','#f4faff','#504341',3)
      oval(14,0,11,3,'#68564b')
    })
    const tail='M-315 198C-307 263 -98 227 -61 272C-21 320 26 '+(260+31*sway)+' -13 249C-56 234 -12 343 146 258'
    path(tail,null,teal,8)
    path(tail,null,'#42ba9f',4)
    c.restore()
  }

  window.lotshift=(c,t)=>{
    c.save()
    const {group,path,box,oval,light}=tools(c)
    const ink='#122e46', white='#fffce3'
    const red=['#ffbc80','#fb5440','#a32632'], gold=['#fff694','#ffbc28','#d47519']
    const paints=[red,gold,['#ffffff','#f2f7f9','#acc8d4'],['#a4ffee','#2dc2aa','#087678'],
      ['#d5f6ff','#53adff','#2562bb'],['#ecdbff','#b99be1','#654b98'],
      ...(t<12?[red,gold]:[['#edffab','#b0d95a','#547832'],['#ffe2df','#ff97b2','#cc4774']])]
    function car(paint,arrival){
      const [shine,body,shade]=paint
      const glass=light(-34,-50,34,44,'#102b40','#50809e','#16344e','#071b34')
      const finish=light(-42,0,42,0,shade,shine,body,body,shade)
      box(-37,-73,86,162,26,'#031c3880')
      for(const x of [-45,35])for(const y of [-55,31])box(x,y,10,31,4,'#091729')
      box(-42,-81,84,162,23,finish,ink,4)
      path('M-29 -60Q0 -68 29 -60M-28 63Q0 69 28 63',null,shade,3)
      if(paint===red||paint===gold){
        for(const y of [-79,49])box(-12,y,11,30,0,white)
        for(const y of [-79,49])box(3,y,6,30,0,white)
      }
      for(const side of [-1,1])group(0,0,0,()=>{
        c.scale(side,1)
        path('M19 -76Q36 -76 37 -61Q26 -62 19 -76Z',white,ink,2)
        path('M19 77Q36 76 37 65L19 69Z',arrival?'#ffbe28':'#fa3928',ink,2)
        path('M38 -22Q55 -22 51 -12L39 -14Z',body,ink,3)
        path('M34 -32L34 42L26 29V-14Z',glass,ink,2)
        path('M25 8H34',null,body,3)
      })
      path('M-31 -45Q0 -56 31 -45L24 -16H-24Z M-24 33H24L30 51Q0 60 -30 51Z',glass,ink,3)
      path('M-26 -42L-16 -23H-5L-16 -45Z M-20 37L-13 51H-4L-11 37Z','#c4fcff75')
      box(-24,-16,48,49,7,finish,shade,2)
      if(paint===red||paint===gold){
        box(-12,-15,11,47,1,white)
        box(3,-15,6,47,1,white)
      }else box(-19,-10,38,23,5,glass,ink,2)
      box(-12,69,24,8,2,white,ink,2)
    }

    group(0,0,-.065,()=>{
      // Twin banks of four bays, a single through lane and planted curbs.
      box(-314,-280,648,590,47,'#2c6f8a33')
      box(-322,-285,644,586,42,'#7294a4',ink,5)
      box(-322,-297,644,586,42,light(-237,-295,150,285,'#ffffff','#a8c7d8'),ink,5)
      box(-301,-267,602,529,21,light(-241,-259,232,257,'#334b64','#546782','#30405b'),ink,4)
      box(-321,-57,642,114,1,'#364b66')
      for(const side of [-1,1])group(0,0,side===1?0:Math.PI,()=>{
        for(let x=-264;x<=264;x+=132)box(x-3,-260,6,200,2,white)
        box(-266,-261,532,6,2,white)
        for(let x=-198;x<=198;x+=132){
          box(x-38,-252,76,10,3,ink)
          for(let i=-32;i<38;i+=25)box(x+i,-251,15,7,1,'#ffd040')
        }
        for(let y=-43;y<=43;y+=18)box(-307,y,45,10,1,white)
        for(const x of [-293,293]){
          box(x-22,-237,44,158,19,'#91c575',ink,3)
          for(const y of [-222,-164,-106]){
            oval(x+4,y+7,34,32,'#122c498c')
            oval(x,y,33,32,'#237858',ink,3)
            oval(x-5,y-6,27,24,'#5cbd65')
            oval(x-12,y-14,14,11,'#b0df6c')
          }
        }
      })
      for(let i=0;i<3;i++)group(-155+i*141,0,0,()=>{
        path('M-34 -7H6V-20L37 0L6 20V7H-34Z',Math.sin(5*t-i*1.7)>.2?'#ffe472':white)
      })
      const u=Math.min(1,(t%12)/1.65)
      const shift=68*(1-u)**2
      paints.forEach((paint,i)=>{
        const top=i<4, moving=i===7
        group(-198+(i%4)*132,(top?-1:1)*155-(moving?shift:0),top?0:Math.PI,()=>car(paint,moving&&u<1))
      })
      // Roadside enamel parking sign.
      group(-281,-282,-.08,()=>{
        c.scale(.84,.84)
        box(-52,-56,112,119,20,'#08213966')
        box(-56,-64,112,116,18,white,ink,5)
        box(-48,-56,96,100,11,light(-15,-52,18,45,'#418bff','#064ca3'))
        path('M-17 25V-38H5C35 -38 35 3 5 3H-17',null,'#ffffff',14)
      })
    })
    c.restore()
  }
})()
