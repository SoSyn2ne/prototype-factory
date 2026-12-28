// Five weekday handoffs and the lunchtime counter, drawn in the series camera.
;(() => {
  function tools(c) {
    c.lineJoin=c.lineCap='round'
    function group(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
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
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function shadow(y) {
      group(12,y,0,()=>{
        c.scale(1,.115)
        const g=c.createRadialGradient(0,0,0,0,0,357)
        g.addColorStop(0,'#56280850')
        g.addColorStop(1,'#56280800')
        oval(0,0,357,357,g)
      })
    }
    return {group,oval,box,tint,path,shadow}
  }

  window.campweek=(c,t)=>{
    c.save()
    const {group,oval,box,tint,path,shadow}=tools(c)
    const ink='#183c33', cream='#fffae7', green='#147758', coral='#f45732'
    const sway=Math.sin(2.5*t)
    shadow(310)
    group(9,-118,-.084+.009*sway,()=>{
      box(-296,-200,592,440,36,ink)
      box(-296,-213,592,440,36,'#eeae53',ink,6)
      box(-296,-222,592,440,36,cream,ink,6)
      // The bound edge doubles as a tiny landscape with a fluttering pennant.
      group(0,0,0,()=>{
        c.clip(box(-293,-219,586,434,33,null))
        box(-296,-222,592,193,0,tint(0,-210,0,-37,'#56c9cb','#c1efe0','#ffebaa'))
        group(-132,-127,.1*sway,()=>{
          for(let i=0;i<12;i++)group(0,0,i*Math.PI/6,()=>path('M0 -57V-68',null,'#fff9ac',6))
          oval(0,0,45,45,'#ffbd26','#fff7b0',5)
        })
        path('M-299 -72L-211 -148L-123 -82L-39 -162L85 -46L185 -146L302 -50V-26H-299Z','#61b393')
        path('M-77 -126L-39 -162L2 -124L-24 -132L-38 -118L-54 -132Z',cream)
        path('M-303 -83Q-193 -117 4 -57Q172 -128 305 -97V-27H-303Z','#338969')
        path('M-300 -62Q-121 -105 116 -60Q192 -48 300 -87V-26H-300Z','#95ca59')
        for(const [x,h] of [[-260,100],[-219,72],[-180,50],[-86,76],[195,64],[231,110],[268,86]]){
          group(x,-35,0,()=>{
            c.scale(h/100,h/100)
            path('M-5 0V-17H-35L-16 -45H-26L0 -100L26 -45H16L35 -17H5V0Z',ink)
            path('M0 -95V-22H27L9 -49H19Z',green)
          })
        }
        path('M23 -120V-182',null,ink,5)
        path('M23 -182Q46 '+(-193+6*sway)+' 80 -166L23 -152Z',coral,ink,4)
        path('M-38 -40L23 -131H99L164 -40Z','#ff912f',ink,5)
        path('M-38 -40L23 -131L83 -40Z','#ffdb69',ink,5)
        path('M-9 -40Q14 -58 23 -103Q31 -61 56 -40Z',ink)
        path('M31 -121H94L146 -49',null,'#ffca59',6)
        path('M-296 -30H296',null,ink,6)
      })
      for(const x of [-230,-115,0,115,230]){
        oval(x,-186,17,17,ink)
        box(x-10,-252,20,70,10,'#fff3bd',ink,5)
        path('M'+(x+4)+' -243v52',null,'#e9a239',5)
      }
      // Seven roles are already covered. The three open slots fill on the end card.
      for(let i=0;i<10;i++){
        const x=(i%5-2)*109, y=i<5?34:141
        const slot=[1,4,7].indexOf(i)
        group(x,y,0,()=>{
          const p=slot<0?1:Math.max(0,Math.min(1,(t-12.5-slot*.21)*4))
          if(p<1){
            c.setLineDash([11,10])
            box(-43,-41,86,82,19,'#ffdda2','#da6b27',5)
            c.setLineDash([])
          }
          if(p>0){
            const s=p+.19*Math.sin(p*Math.PI)
            c.scale(s,s)
            box(-43,-41,86,82,19,i<5?green:'#277774')
            path('M-20 1L-5 16L21 -16',null,cream,12)
          }
        })
      }
    })

    // Canvas backpack with a steel water bottle, zip pocket and mountain patch.
    group(-213,222,-.15+.028*sway,()=>{
      c.scale(.88,.88)
      path('M-32 -95V-116C-32 -160 32 -160 32 -116V-94',null,ink,21)
      path('M-32 -95V-116C-32 -160 32 -160 32 -116V-94',null,'#ffb335',10)
      box(-103,-113,202,230,74,ink,ink,6)
      box(-90,-114,201,232,69,tint(-79,-73,96,65,'#ffa749','#fa6630','#b42f24'),ink,6)
      path('M-71 -31Q-74 -96 -11 -96H39Q91 -93 92 -39',null,'#ffba66',5)
      box(-65,-46,11,28,4,cream,ink,4)
      box(-124,-19,46,106,17,tint(-120,0,-81,0,'#5bb5ae','#c2ffe7','#238287'),ink,5)
      box(-115,-34,29,23,6,green,ink,5)
      box(-131,31,55,72,17,green,ink,5)
      box(-72,12,171,102,28,tint(-24,15,2,100,'#ffdf6a','#f9a432'),ink,5)
      path('M-67 39H94',null,ink,5)
      box(53,37,13,25,5,cream,ink,4)
      oval(13,-40,34,34,cream,ink,4)
      path('M-13 -30L3 -51L12 -40L23 -56L39 -30Z',green)
      path('M-2 -22H29',null,coral,4)
    })

    // Parent and child heading home together.
    group(156+12*Math.sin(t*1.7),239,-.035,()=>{
      group(0,2*Math.sin(t*5),0,()=>{
        path('M-161 -40Q-159 -111 -117 -112H38Q80 -112 111 -33L143 -27Q170 -21 170 12V48H-166Z',
          tint(0,-106,0,53,'#ffeb80','#ffbf30','#f3871e'),ink,6)
        box(-143,-91,100,68,13,'#87cfcc',ink,5)
        path('M-18 -23V-91H38Q64 -91 88 -23Z','#87cfcc',ink,5)
        path('M-123 -22Q-94 -53 -65 -22Z',coral,ink,3)
        path('M-7 -22Q24 -64 55 -22Z',green,ink,3)
        for(const [x,y,r] of [[-94,-57,22],[24,-59,25]]){
          oval(x,y-2,r+5,r+5,'#4b2b25')
          oval(x+3,y+3,r,r,'#ffc18c','#48261d',3)
          path('M'+(x-r)+' '+(y-2)+'q15 3 20 -11q12 11 30 7q-34 -43 -50 4','#4b2b25')
          for(const dx of [-5,13])oval(x+dx,y+5,3,4,ink)
          group(x+4,y+13,0,()=>path('M-5 0Q0 6 5 0',null,ink,3))
        }
        path('M-151 -20H98',null,'#ffca38',8)
        path('M-129 -21H-53M-17 -21H86M-25 -7H-2',null,ink,5)
        box(-161,-3,20,30,7,coral,ink,4)
        box(140,-7,30,28,8,cream,ink,4)
        box(-177,33,359,24,11,green,ink,5)
      })
      for(const x of [-103,107]){
        oval(x,53,40,40,ink)
        oval(x,53,24,24,'#8db4a1')
        group(x,53,1.5*Math.sin(t*1.7),()=>path('M-16 0H16M0 -16V16',null,cream,6))
        oval(x,53,7,7,ink)
      }
    })
    c.restore()
  }

  window.packrush=(c,t)=>{
    c.save()
    const {group,oval,box,tint,path,shadow}=tools(c)
    const ink='#49211f', red='#dc3e24', ivory='#fffae7', jade='#105b51'
    const sway=Math.sin(2.5*t)
    shadow(332)

    function bag(x,y,angle,small) {
      group(x,y,angle,()=>{
        if(small)c.scale(.83,.83)
        const face=small?tint(-130,-155,142,110,'#3caa90','#138674',jade):
          tint(-130,-155,145,148,'#ffe192','#f8b757','#ec9137')
        const side=small?'#064e4a':'#c96925'
        function handle(color) {
          const loop='M-68 -142V-198C-68 -299 68 -299 68 -198V-142'
          path(loop,null,ink,23)
          path(loop,null,color,12)
        }
        group(38,-21,0,()=>handle('#c9945e'))
        path('M-150 -167L-96 -194H193L145 -166Z','#713624',ink,6)
        path('M144 -167L193 -194L209 131L146 165Z',side,ink,6)
        path('M175 -181L181 102L153 157M181 102L205 130',null,ink+'68',4)
        path('M-144 -167H144L148 165H-155Z',face,ink,6)
        path('M-137 -157H134M-142 144L-138 -148',null,ivory+'60',5)
        handle(ivory)
        for(const x of [-68,68])oval(x,-143,13,13,'#ffcb74',ink,5)
        if(small){
          // Torn kitchen slip clipped to the green order.
          group(-52,-153,.08+.04*sway,()=>{
            path('M-64 -18H64V126L48 116L32 126L16 116L0 126L-16 116L-32 126L-48 116L-64 126Z',ivory,ink,5)
            box(-28,-29,56,31,6,red,ink,4)
            path('M-40 26H39M-40 46H9M30 46H39M-40 66H-4M30 66H39M-40 91H39',null,ink,7)
          })
        }else{
          // A stamped bowl emblem and a printed checker stripe on kraft paper.
          for(let j=0;j<2;j++)for(let i=0;i<11;i++){
            if((i+j)%2===0)box(-146+i*26,91+26*j,26,26,0,red)
          }
          oval(0,-20,99,99,red,ink,5)
          oval(0,-20,87,87,null,'#ffa56b',3)
          path('M-62 -27Q-53 31 0 31Q53 31 62 -27Z',ivory)
          box(-68,-34,136,12,6,ivory)
          box(-30,27,60,10,5,ivory)
          for(const x of [-29,0,29])group(x,-46,0,()=>path('M0 0C12 -13 -14 -16 0 -32',null,ivory,8))
          for(const x of [-24,24])oval(x,-9,5,7,ink)
          path('M-10 3Q0 15 10 3',null,ink,5)
        }
      })
    }
    bag(-175,-28+5*sway,-.13,true)
    bag(105,-56-5*sway,.075,false)

    // Lacquer tray and a small dish of kimchi.
    group(5,219,-.035,()=>{
      path('M-275 -105H275L342 53V75Q341 100 316 100H-310Q-338 100 -338 75V53Z','#84271e',ink,6)
      path('M-274 -120H274Q291 -120 296 -100L341 48Q350 78 316 78H-309Q-347 78 -337 48L-294 -100Q-289 -120 -274 -120Z',
        tint(0,-120,0,77,'#fd7443',red,'#ff7d4b'),ink,6)
      path('M-268 -95H270L312 52H-306Z','#77251f',ink,5)
      path('M-305 66H302',null,'#ffb561',4)
    })
    group(212,153,0,()=>{
      oval(0,60,88,19,'#4b0d1bb0')
      path('M-86 0C-85 97 85 97 86 0Z','#ffcf8c',ink,5)
      oval(0,0,86,42,ivory,ink,5)
      oval(0,0,71,30,'#c93119')
      for(const [x,y,a] of [[-42,-8,.32],[-5,-22,-.2],[33,-11,.6],[38,4,-.65],[-23,9,-.3],[6,7,.24]]){
        group(x,y,a,()=>{
          path('M-22 -13L15 -15L23 -7L17 13L-17 15Z','#fa6025','#a92a16',3)
          path('M-14 -6L11 -7M-13 1L2 1',null,'#ffca68',4)
        })
      }
      path('M-20 -16L0 -10M13 -1L32 -9M-46 3L-31 1',null,jade,7)
    })

    // A hot stone bowl, vegetables laid radially around the fried egg.
    group(-84,128,0,()=>{
      oval(0,125,148,24,'#360f19a9')
      box(-99,104,198,27,12,'#1c2828',ink,5)
      path('M-186 1C-164 170 164 170 186 1Z',
        tint(-174,24,170,16,'#1b3032','#407477','#173837','#12282b'),ink,7)
      path('M-151 52Q-134 90 -72 102',null,'#89b0a1',6)
      oval(0,0,186,82,'#477572',ink,7)
      oval(0,-5,171,70,'#142d2d')
      oval(-1,-11,158,66,ivory)
      for(let i=0;i<7;i++){
        const a=i*Math.PI*2/7
        const [base,light]=[['#ab3120','#ff9053'],['#16704b','#78c844'],['#ffbd2f','#fff1ae'],
          ['#9b3219','#ff7341'],['#086a56','#7add86'],['#713b2a','#dc9160'],['#f26521','#ffbc4f']][i]
        group(103*Math.cos(a),-11+38*Math.sin(a),.28*Math.sin(a*2),()=>{
          oval(0,0,50,25,base)
          for(let j=-2;j<=2;j++){
            group(0,j*8,-.12+.13*Math.sin(i*7+j),()=>{
              path('M-35 0Q-9 -7 36 0',null,base,13)
              path('M-32 -1Q-8 -6 28 -1',null,light,5)
            })
          }
        })
      }
      path('M-85 -14C-88 -48 -46 -38 -30 -58C-3 -79 19 -53 46 -53C89 -53 101 -19 76 -4C59 3 68 29 34 31C-5 36 -13 14 -49 20Q-86 22 -85 -14Z',
        ivory,'#e3a344',4)
      oval(0,-23,41,29,tint(-17,-51,15,5,'#ffe245','#ffab09','#fa730c'),'#e88819',3)
      oval(-13,-34,13,6,'#fff8b7')
      for(let i=0;i<32;i++)group((78+66*Math.sin(i*7)**2)*(i%2?1:-1),-12+24*Math.cos(i*3.4),i*2,()=>oval(0,0,4,2,ivory))
      for(let i=-1;i<=1;i++){
        const wave=Math.sin(t*3+i*2)
        group(i*57,-99+7*wave,0,()=>{
          path('M0 0C41 -44 -34 -57 6 -109',null,tint(0,0,0,-109,'#fff8d2b5','#fffeeaf9','#fffde400'),12+2*wave)
        })
      }
    })
    group(156,251,-.058,()=>{
      for(const y of [-10,10])group(0,y,0,()=>{
        path('M-129 -3L129 -6V6L-129 3Z','#ffcd78',ink,3)
        path('M88 0H123',null,red,9)
        path('M81 -4V4M72 -4V4',null,ink,3)
      })
    })
    c.restore()
  }
})()
