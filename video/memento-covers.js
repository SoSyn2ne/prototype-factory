// The stage supplies the background and all type. Each scene is centred on the camera.
;(() => {
  function paper(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function paint(shape,fill,stroke,width) {
      if (fill) { c.fillStyle=fill; c.fill(shape) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(shape) }
      return shape
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      return paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shade(y,blur,draw) {
      c.save()
      c.shadowColor='#45112046'
      c.shadowOffsetY=y
      c.shadowBlur=blur
      draw()
      c.restore()
    }
    function glint(x,y,s) {
      group(x,y,0,s,()=>path('M0-1Q.1-.09 .8 0Q.1 .09 0 1Q-.1 .09-.8 0Q-.1-.09 0-1','#fffdea'))
    }
    return {group,path,box,oval,tint,shade,glint}
  }

  window.wedrefit=(c,t)=>{
    c.save()
    const {group,path,box,oval,tint,shade,glint}=paper(c)
    const wave=Math.sin(t*2)
    const wine='#532035', rose='#be345c', cream='#fff9e8'
    const gold=(x,y,u,v)=>tint(x,y,u,v,'#aa602b','#fff0a5','#d98c46','#ffec9a','#a7542f')
    const brass=gold(-190,0,190,0)
    function print(x,y,a,picture) {
      group(x,y,a,1,()=>{
        shade(13,23,()=>box(-135,-135,270,310,4,'#c69680'))
        box(-135,-139,270,310,4,tint(-90,-139,90,170,'#fff','#fffdf4','#f5dec7'))
        c.clip(box(-120,-124,240,240,1))
        picture()
      })
    }
    // The first print is a close-up of interlocked bands on velvet.
    print(-137,-101,-.24+.026*wave,()=>{
      box(-120,-124,240,240,0,tint(-80,-125,70,120,'#501930','#a22c51','#f7988d'))
      function band(x) {
        oval(x,2,59,59,null,'#420e289b',19)
        oval(x,-5,59,59,null,gold(x-50,-56,x+50,48),15)
        oval(x,-5,63,63,null,'#ffffc896',2)
      }
      band(-38)
      band(38)
      c.save()
      c.clip(box(-21,-78,48,54,0))
      band(-38)
      c.restore()
      path('M-38-49L-70-80L-57-95H-20L-6-80Z','#fff2df','#ecb969',3)
      path('M-38-49L-51-80H-24Z','#ecc4bd')
      path('M-51-80L-38-95L-24-80Z','#fffdff')
      glint(-65,-90,14+6*wave)
    })
    // Backlit profiles, a veil and a small bouquet in the second print.
    group(126,-109,.18-.02*wave,1.1,()=>print(0,0,0,()=>{
      box(-120,-124,240,240,0,tint(0,-124,0,116,'#b84960','#ffab87','#ffdda8','#bc5961'))
      oval(0,-28,72,72,'#fff1cc')
      path('M-120 24Q-72-10-15 24Q63 11 120-8V116H-120Z','#c76b69')
      path('M-120 70Q-45 49 3 67L120 35V116H-120Z','#844057')
      for (let i=0;i<16;i++) oval((i*73)%224-107,(i*53)%163-111,2,2,'#fff8e8d6')
      path('M-41-47Q-92-43-100 29L-143 88Q-57 122-28 16Z','#fff9eee0')
      path('M-40-40Q-76-22-85 26L-112 69',null,cream,3)
      path('M-46-14L-55 7L-21 28L-29-3Q-9-1-9-14L-3-16L-9-25Q-7-48-36-47Z','#ac4d47')
      path('M-10-39Q-19-18-35-20L-45-5C-84-25-44-80-10-39Z',wine)
      oval(-59,-27,16,16,wine)
      path('M-54-2Q-45 13-26 12Q-10 22-21 36Q-24 49 9 121H-122Q-96 74-63 47Q-65 19-54-2Z',cream)
      path('M-59 49Q-46 65-27 60L-13 121H-83Z','#f4cec2')
      path('M6-46L-2-27L5-22Q9-5 24-14L32 3L52-13L38-51Z','#ae5148')
      path('M0-43C-10-72 47-77 53-53Q65-32 44-20L26-34L23-45Q6-39 0-43ZM34-15Q88-14 84 30L97 116H15L9 22Z','#361d33')
      path('M19-9L42-15L17 41L9 21Z',cream)
      path('M22-2L29 7L14 8Z',wine)
      path('M48-12L53 8L41 10L45 21L17 51Z','#653246')
      for(const [x,y] of [[-9,38],[3,35],[2,48],[-12,48],[-23,42]]) oval(x,y,9,9,x<0?rose:'#ff8e80')
      for(const x of [-57,-49,-44]) oval(x,-41,4,5,cream)
    }))
    // Champagne metal, leather and a moving reflection in the front element.
    group(-63,121,-.105,1,()=>{
      const metal=tint(-193,0,193,0,'#bb8e75','#fff3dc','#d3ad89','#fff4de','#a9796a')
      box(-163,-121,57,38,8,brass,wine,3)
      for(let x=-157;x<-109;x+=7) box(x,-117,3,25,1,'#84432869')
      box(116,-118,42,32,9,rose,wine,4)
      path('M-68-90L-44-132H45L69-91Z',metal,wine,4)
      shade(16,22,()=>box(-191,-99,382,224,27,wine))
      box(-191,-105,382,221,25,metal,wine,4)
      box(-191,-46,382,141,9,tint(-190,0,192,0,'#5d162b','#ac3452','#6f1c38','#ae3751','#531329'),wine,3)
      for (const x of [-164,132]) {
        for (let j=0;j<4;j++) box(x+9*j,-35,4,118,2,'#e985863a')
      }
      box(-164,-89,79,33,6,'#361a2c',brass,5)
      box(-155,-83,50,21,3,tint(-155,-83,-110,-62,'#eee0dc','#91657a','#f7d9ad'))
      oval(145,-74,13,13,wine)
      oval(141,-78,5,5,'#ffb293')
      group(4,17,0,1,()=>{
        shade(9,14,()=>oval(0,0,116,116,'#311429'))
        oval(0,0,110,110,gold(-80,-85,80,70))
        oval(0,0,100,100,'#301a29')
        for(let i=0;i<60;i++) group(0,0,i*Math.PI/30,1,()=>box(-1.5,-97,3,i%5?7:13,1,i%5?'#a7827c':cream))
        oval(0,0,79,79,null,metal,4)
        oval(0,0,70,70,tint(25,64,-22,-65,'#dc627b','#613956','#1b192c','#59496c','#ffbbab'))
        oval(0,0,44,44,'#25162f','#efae9e86',3)
        oval(0,0,26,26,'#100f20')
        oval(-24+6*wave,-27,16,16,'#fff7edf0')
        oval(27,30,8,8,'#ffcbacbb')
        glint(55,-51,18-7*wave)
      })
    })
    // A spray of garden roses at the edge of the camera.
    group(191,143,.06*wave,1,()=>{
      for(const [x,y,a] of [[-9,34,-2.31],[19,-38,.34],[38,-12,1.03],[24,11,2.17],[-26,-20,-.5]]) {
        group(x,y,a,1,()=>{
          path('M0 0Q-51-32 0-106Q38-51 0 0Z',tint(-27,0,24,0,'#294c45','#678562','#b5b575'))
          path('M0 0Q-9-38-2-89',null,'#cfce8b',2)
        })
      }
      for(const [x,y,s,color] of [[-48,45,.74,rose],[48,36,.66,'#ed977d'],[1,-21,1,rose]]) {
        group(x,y,0,s,()=>{
          shade(8,14,()=>oval(0,0,59,59,wine))
          for(let i=0;i<16;i++) group(0,0,i*2.4,1-i*.052,()=>{
            path('M-46-16C-54-47-18-73 10-62Q56-69 47-15Q0 28-46-16Z',tint(0,-65,4,2,'#ffceaf',color,'#881b41'))
          })
        })
      }
    })
    c.restore()
  }

  window.choretrade=(c,t)=>{
    c.save()
    const {group,path,box,oval,tint,shade,glint}=paper(c)
    const wave=Math.sin(2.6*t)
    const ink='#283346', cherry='#d6283b', white='#fffefa'
    const red=tint(0,-224,0,-140,'#ff7157','#ef3438','#b91e37')
    const chrome=tint(-11,0,11,0,'#475061','#e1e2df','#fff8e8','#8a8890','#323745')
    group(0,0,-.057,1,()=>{
      shade(19,28,()=>box(-271,-214,548,470,27,'#a24c38'))
      for(let i=3;i>=0;i--) box(-271,-214+i*8,542,445,23,'#f7dfb5','#b27c56',2)
      const sheet='M-245-220H246Q271-220 271-194V154L188 229H-247Q-271 229-271 205V-194Q-271-220-245-220Z'
      c.save()
      c.clip(path(sheet,tint(-20,-145,41,230,'#efce9e','#fff8e4','#fffcf2')))
      for(let x=-216;x<270;x+=72) box(x,-133,2,338,1,'#cc987e54')
      for(let y=-82;y<=198;y+=68) box(-250,y,500,2,1,'#cc987e54')
      c.restore()
      path('M186 231Q165 139 271 152Z','#99643c48')
      path('M188 229L196 176Q199 154 221 154H271Z',tint(213,165,236,189,white,'#fce8b5','#ce956d'))
      box(-273,-220,546,91,[25,25,6,6],red, cherry,3)
      path('M-251-211H244',null,'#ff9273',4)
      for(let x=-210;x<=210;x+=70) group(x,-199,0,1,()=>{
        oval(0,17,17,16,ink,'#ff995e',3)
        shade(5,7,()=>box(-11,-58,22,81,11,chrome,ink,3))
        box(-5,-52,5,55,3,'#ffffffa1')
      })
    })

    function sticker(x,y,a,color,draw) {
      group(x,y,a,1,()=>{
        shade(11,17,()=>box(-101,-112,202,224,25,white))
        box(-94,-105,188,210,20,color)
        draw()
      })
    }
    // School bag with a stitched pocket, buckles and a star patch.
    sticker(-173,34+6*wave,-.18+.038*wave,'#ffe5a8',()=>{
      const leather=tint(-76,-70,52,86,'#fff088','#ffac1e','#ec6816')
      path('M-32-57Q-35-94 0-94Q35-94 32-57',null,ink,14)
      path('M-32-57Q-35-94 0-94Q35-94 32-57',null,'#e25c32',7)
      box(-86,10,172,63,14,'#ed622d',ink,5)
      box(-70,-67,140,150,27,leather,ink,6)
      box(-54,15,108,52,11,'#ffe179',ink,4)
      path('M-70-34Q-72-66-42-67H40Q70-67 70-39V-7Q0 29-70-7Z',leather,ink,5)
      path('M-59-15Q0 14 59-15',null,'#fff0ba',4)
      for(const x of [-40,40]) {
        box(x-9,-17,18,54,8,'#e64f26',ink,4)
        box(x-13,7,26,15,4,white,ink,4)
      }
      path('M0-50L7-36L23-34L11-23L14-7L0-15L-14-7L-11-23L-23-34L-7-36Z',white,ink,3)
      box(-27,41,54,12,5,'#f9a53e')
    })
    // Suds, a tilted plate and a stack of blue china.
    sticker(173,28-6*wave,.10-.032*wave,'#b9efed',()=>{
      const china=tint(0,-64,0,65,white,'#b5e3fc','#498cca')
      group(4,-17,.45,1,()=>{
        oval(0,0,65,74,china,ink,5)
        oval(0,0,54,63,white,'#167db3',4)
        oval(0,0,39,48,china,'#408fbe',3)
        path('M-25-20Q-19-33-9-34',null,white,6)
      })
      for(const y of [48,26,4]) group(0,y,0,1,()=>{
        path('M-80 0Q-65 36 0 36Q64 36 80 0Z',tint(0,0,0,36,'#f5fcff','#71b9ea','#2b78bc'),ink,5)
        oval(0,0,80,13,white,ink,5)
        oval(0,0,52,5,'#77bfdd')
      })
      for(const [x,y,s] of [[-60,-34,18],[-69,-68,9],[-36,-21,12],[67,-71,12],[71,-35,8]]) {
        oval(x,y+wave*4,s,s,'#faffffe6','#58aec5',3)
        oval(x-s*.3,y+wave*4-s*.3,s*.24,s*.24,'#8de2f7')
      }
      glint(16,-51,17+5*wave)
    })
    for(const angle of [0,Math.PI]) group(0,30,angle,1,()=>{
      group(6*wave,-36,0,1,()=>{
        const arrow='M-75 13Q-22-37 43-12L40-35L86 5L26 25L35 5Q-18-18-75 13Z'
        shade(3,5,()=>path(arrow,white,white,11))
        path(arrow,tint(0,-30,0,22,'#fc6544',cherry,'#b71b35'))
      })
    })
    c.restore()
  }
})()
