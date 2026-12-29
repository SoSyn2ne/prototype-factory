// Local coordinates for the opening and end cards in series.js.
;(() => {
  const reveal=(v)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,v)))
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    const group=(x,y,angle,draw)=>{
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
      return p
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      return paint(p,...style)
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function light(x,y,u,v,...colors){
      const shade=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>shade.addColorStop(i/(colors.length-1),color))
      return shade
    }
    function spark(x,y,r,fill) {
      group(x,y,0,()=>{
        c.scale(r,r)
        path('M0 -1Q.13 -.11 .78 0Q.13 .11 0 1Q-.13 .11 -.78 0Q-.13 -.11 0 -1',fill)
      })
    }
    return {group,box,oval,path,light,spark}
  }

  window.cocoacut=(c,t)=>{
    c.save()
    const {group,box,oval,path,light,spark}=tools(c)
    const ink='#4b2119',mint='#156159',cream='#fff1c2'
    const guide=reveal((t-.18)/1.3),lift=reveal((t-1.32)/.55)
    const pan=['#ffebc3','#de905c','#b95e3e','#f5bb7a']
    const chocolate=['#e58b4f','#a94626','#75311a','#481f18']
    // A walnut, a chocolate drop or two almond slivers adorn each piece.
    function topping(n) {
      group(0,2,.68*Math.sin(3.6*n),()=>{
        oval(1,3,28,18,'#50170eaa')
        if(n%5<2){
          for(const side of [-1,1]) group(side*10,0,side*.45,()=>{
            oval(0,0,10,23,light(-8,0,9,0,'#c76a32','#ffe49d','#fff2c8'),ink,3)
            path('M-5 11Q-7 2 -3 -10',null,'#fff9dc',3)
          })
        }else if(n%5===2){
          path('M-22 3Q-4 -7 -3 -24Q7 -16 21 -3C42 23 -29 30 -22 3Z',light(-14,-11,5,20,'#fd955b','#8e3925','#361621'),ink,4)
          path('M-13 5L-5 -3',null,'#ffd3a0',4)
        }else{
          path('M-23 -8Q-23 -23 -11 -14Q-2 -26 5 -16Q19 -22 20 -10Q34 -5 24 5Q23 19 10 13Q4 23 -6 13Q-24 21 -23 8Q-34 0 -23 -8Z',light(0,-19,4,15,'#fff0b6','#ffb355','#cf622a'),ink,3.4)
          path('M-22 0Q-14 -5 -8 0T5 -1T22 -2M-12 -13L-9 -6M4 -15L1 -9M13 5L16 9M-3 6L-6 11',null,'#aa4b1f',3.3)
          path('M-19 -9L-15 -10M-5 -13L-2 -15M12 -12L16 -10',null,'#fff8d9',3)
        }
      })
    }
    function piece(n){
      box(-43,-31,86,80,10,light(0,9,0,49,'#ae522b','#622519','#42191a'),ink,4)
      for(let i=0;i<6;i++)oval(-33+i*13,41+2*Math.sin(n+i),3,2,i%2?'#bd673d':'#2d1610')
      box(-43,-43,86,79,11,light(-38,-38,19,44,...chocolate),ink,4)
      path('M-36 7L-38 -21Q-39 -37 -25 -37L-11 -36M1 -36L26 -37Q35 -37 36 -30',null,'#ffbf828a',4)
      path('M-37 -18L-20 -14L-24 -4L-16 4M-26 29L-9 18L0 24L13 20L26 27M21 -31L18 -22L34 -14',null,'#63221d',2.7)
      for(let i=0;i<12;i++){
        const x=(n*7+i*27)%71-35,y=(n*13+i*i*9)%61-30
        oval(x,y,2+i%3,2+i%2,i%3?'#ffe8abbb':'#542019')
      }
      topping(n)
    }
    group(6,0,.18+.018*Math.cos(2*t),()=>{
      oval(0,229,307,44,'#a7562926')
      // Copper baking tray with two open handles.
      for(const side of [-1,1]){
        const x=side<0?-365:275
        box(x,-77,90,160,30,light(x,-77,x,79,...pan),ink,7)
        box(x+19,-52,52,108,17,'#ffdfac',ink,6)
        box(x+2,-61,9,91,4,'#fff3c7')
      }
      box(-304,-213,608,460,34,light(-304,0,302,0,...pan),ink,8)
      box(-304,-229,608,454,34,light(-129,-206,79,227,...pan),ink,7)
      box(-294,-219,588,432,24,null,'#fff3ba',4)
      box(-284,-207,568,407,23,light(0,-207,0,209,'#8d4936','#f9bc7d','#8a4834'),ink,5)
      box(-274,-192,548,382,12,'#3c1918')
      for(let row=0;row<4;row++)for(let col=0;col<6;col++){
        if(row===0 && col===1)continue
        group((col-2.5)*90,(row-1.5)*92-3,0,()=>piece(row*6+col))
      }
      group(-135,-141-lift*(88+5*Math.sin(4*t)),-.16*lift,()=>piece(1))
      c.setLineDash([11,10])
      c.lineDashOffset=-14*t
      for(let i=-2;i<=2;i++)path('M'+i*90+' -184v'+368*guide,null,'#fff0a8',4)
      for(let i=-1;i<=1;i++)path('M-270 '+i*92+'h'+540*guide,null,'#fff0a8',4)
      c.setLineDash([])
      // The long marks on the ruler line up with the six portions.
      group(-301,236+38*(1-guide),0,()=>{
        box(0,8,602,68,13,'#24786a',ink,6)
        box(0,0,602,65,12,light(0,0,0,65,'#d5ffcf','#77e1be','#40bbac'),mint,6)
        path('M16 55H586',null,'#c2fae4',4)
        for(let i=0;i<=30;i++)box(29+i*18,3,4,i%5?17:38,2,mint)
      })
    })
    for(const [x,y,s] of [[-315,-245,22],[-38,-298,30],[332,-172,28],[-315,269,24],[317,324,15]]){
      spark(x,y,s*(1+.18*Math.sin(x+4*t)),'#ee962c')
      spark(x,y,s*.46,cream)
    }
    c.restore()
  }

  window.stageline=(c,t)=>{
    c.save()
    const {group,box,oval,path,light,spark}=tools(c)
    const ink='#101939',gold='#ffbc55',cream='#fff6dc',teal='#6bf6da'
    const steel=['#717bb2','#fffed8','#c6dbff','#7582b3']
    const red=['#ffd29f','#ff794a','#ec3652','#8c2442']
    // An arched room with two moving cones of light.
    group(0,-32,0,()=>{
      const arch=box(-324,-327,648,576,[284,284,56,56],light(0,-328,0,245,ink,'#273283','#5464ca'),ink,8)
      c.clip(arch)
      for(let i=0;i<68;i++)oval(i*157%648-324,(i*i*71+i*9)%530-312,1+i%3,1+i%3,'#d3fff9ac')
      for(const side of [-1,1]){
        group(side*136,-273,side*(.25+Math.sin(t*3)*.21),()=>{
          const color=side<0?'#31e8ff':'#fea968'
          path('M-22 0H22L150 520H-150Z',light(0,0,0,520,color+'ef',color+'35',color+'00'))
          box(-34,-48,68,49,9,light(-34,0,34,0,...steel),ink,6)
          oval(0,0,34,12,color,ink,5)
          oval(0,0,27,7,cream)
        })
      }
      for(let i=0;i<24;i++){
        const h=46+56*Math.sin(i*1.4+t*4)**2
        box(-310+i*26,117-h,16,h,8,'#93ffff40')
      }
      for(const [x,y] of [[-241,-166],[-15,-181],[203,-130],[282,-54],[-273,-15]]){
        spark(x,y,16+6*Math.sin(x+3*t),cream)
      }
    })
    oval(0,161,348,85,'#273465',ink,7)
    oval(0,130,347,83,light(0,51,0,211,'#424981','#697bd3','#31397d'),ink,7)
    oval(-15,83,271,28,'#95ffff46')
    // Live microphone, woven metal grille and adjustable stand.
    group(-35,-4,0,()=>{
      oval(0,137,76,16,ink)
      box(-9,-124,18,254,6,light(-9,0,9,0,...steel),ink,5)
      box(-15,-16,30,43,6,ink)
      group(0,-144,-.22+.04*Math.sin(t*2),()=>{
        box(-113,-21,148,42,15,light(0,-21,0,21,...steel),ink,6)
        box(-97,-18,22,36,4,ink)
        oval(52,0,52,45,light(15,-31,92,33,...steel),ink,7)
        group(0,0,0,()=>{
          c.clip(oval(52,0,48,41))
          for(let i=-5;i<=6;i++){
            const x=52+i*11
            path('M'+x+' -43q-22 41 0 87',null,'#27274ec4',3)
            path('M0 '+i*10+'h106',null,'#27274ec4',3)
          }
        })
        box(44,-46,12,92,5,cream,ink,4)
        box(-20,-14,39,44,9,ink)
        oval(0,5,9,9,teal)
      })
      path('M-111 -120C-171 -94 -5 16 -54 94Q-78 128 -36 147',null,ink,8)
    })
    // Cymbal, bass drum and supports.
    group(178,31,0,()=>{
      box(-6,-134,12,185,4,light(-6,0,6,0,...steel),ink,4)
      group(0,-115,.09*Math.sin(5*t),()=>{
        path('M-93 10Q-88 -1 -32 -9Q-12 -30 12 -20Q34 -7 47 -5L92 10Q3 39 -93 10Z',light(-96,0,97,0,'#bd5f28','#ffd142','#ffffaa','#ffbd32','#c26529'),ink,6)
        oval(0,11,91,8,gold,ink,4)
        box(-6,-37,12,21,4,ink)
      })
      for(const side of [-1,1])path('M'+side*78+' 54l'+side*23+' 59',null,ink,12)
      box(-39,-107,161,206,62,light(0,-94,0,89,...red),ink,7)
      for(const y of [-70,-28,24,67])box(74,y,39,9,4,cream,ink,3)
      oval(-10,-4,101,106,light(-96,-78,75,76,...steel),ink,7)
      oval(-10,-4,86,90,light(-80,-67,56,74,'#fffef8','#ffe9b8','#e1bf95'),ink,5)
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5
        oval(-10+93*Math.cos(a),-4+98*Math.sin(a),4,4,ink)
      }
      spark(-9,-5,53+5*Math.cos(7*t),ink)
      spark(-9,-5,29,teal)
    })
    // The electric guitar and its cable move together about the lower strap pin.
    group(-234,143,.32+.035*Math.sin(2.8*t),()=>{
      path('M-35 -134C-83 -207 -97 -117 -79 -98C-57 -67 -120 -30 -98 22Q-62 83 2 69Q105 68 104 -6C97 -44 51 -64 77 -100C108 -139 65 -205 58 -159Q39 -113 -4 -110Z',light(-88,-138,80,60,...red),ink,8)
      path('M33 -88Q69 -110 53 -66C38 -38 90 -38 76 5Q59 43 -20 31Q-57 7 -20 -46L-19 -86Z',cream,ink,4)
      path('M-17 -91L-13 -347H13L19 -88Z','#552c45',ink,6)
      for(let i=0;i<14;i++)box(-15,-112-i*16,30,3,1,'#e8dfc8')
      path('M-14 -333L-26 -392Q-25 -409 -4 -404L24 -386L15 -333Z',gold,ink,6)
      for(let i=0;i<3;i++)for(const j of [-1,1])oval(j*27,-383+i*16,8,5,cream,ink,3)
      for(const y of [-90,-52,-7])box(-28,y,56,15,4,ink)
      for(let i=-2;i<=2;i++)box(i*4,-350,1.8,351,1,cream)
      for(const x of [39,62])oval(x,8,7,7,gold,ink,3)
      path('M-83 15Q-91 -12 -72 -35',null,'#ffddab',6)
    })
    // Three altered channels light up in the same order as the transfer sheet.
    const changes=[3,4,6]
    for(let i=1;i<=6;i++){
      const x=100*(i-3.5),order=changes.indexOf(i)
      const pulse=order<0?0:reveal((t-.42-order*.38)/.45)
      const cable='M'+x+' 266C'+x+' 195 '+(x-73)+' 240 '+(x-69)+' 186'
      path(cable,null,ink,17)
      path(cable,null,pulse>.45?gold:teal,8)
      box(x-16,222,32,56,10,light(x-16,0,x+16,0,...steel),ink,5)
      box(x-29,250,58,34,10,ink)
      group(x,303-7*pulse,0,()=>{
        if(pulse>0){
          oval(0,0,46*pulse,46*pulse,'#ffd364ab')
        }
        oval(0,0,38,38,pulse>.45?'#ff964d':'#c5fffa',ink,6)
        c.font='900 45px sans-serif'
        c.fillStyle=ink
        c.textAlign='center'
        c.textBaseline='middle'
        c.fillText(String(i),0,3)
      })
    }
    c.restore()
  }
})()
