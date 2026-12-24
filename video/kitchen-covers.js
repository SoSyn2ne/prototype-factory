// Tabletop illustrations for the shared menu and bakery prep films.
;(() => {
  const tau = Math.PI * 2
  function kitchen(c,t) {
    c.lineJoin = c.lineCap = 'round'
    const group = (x,y,r,s,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(r)
      c.scale(s,s)
      draw()
      c.restore()
    }
    const paint = (p,fill,stroke,width) => {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(p) }
    }
    const path = (d,...style) => paint(new Path2D(d),...style)
    const oval = (x,y,w,h,...style) => {
      const p = new Path2D()
      p.ellipse(x,y,w,h,0,0,tau)
      paint(p,...style)
    }
    const shade = (g,colors) => {
      colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const light = (x,y,u,v,...colors) => shade(c.createLinearGradient(x,y,u,v),colors)
    const glow = (x,y,r,...colors) => shade(c.createRadialGradient(x,y,0,x,y,r),colors)
    const cast = (blur,dy,color,draw) => {
      c.save()
      c.shadowBlur=blur
      c.shadowOffsetY=dy
      c.shadowColor=color
      draw()
      c.restore()
    }
    const star = (x,y,s) => group(x,y,0,s*(1+.24*Math.sin(t*4+x)),() => {
      path('M0 -32Q2 -2 23 0Q2 2 0 32Q-2 2 -23 0Q-2 -2 0 -32','#fffef4')
    })
    return {group,paint,path,oval,light,glow,cast,star}
  }

  window.supper = (c,t) => {
    c.save()
    const {group,paint,path,oval,light,glow,cast,star} = kitchen(c,t)
    const pepper = (x,y,a,s) => group(x,y,a,s,() => {
      oval(1,4,30,16,'#87340874')
      oval(0,0,30,16,'#be3317')
      oval(0,-4,30,15,'#ff5e22','#efa431',1.6)
      oval(0,-4,20,9,'#a33211')
      path('M-24 -7Q-17 -17 12 -15',null,'#ffb465',3)
      for(let i=0;i<4;i++) oval(-12+7*i,i%2?-7:-2,3.8,2.2,'#ffefad')
    })
    const shrimp = (x,y,a,s) => group(x,y,a,s,() => {
      const curl='M46 -13C38 -62 -40 -70 -53 -8C-64 48 -11 70 26 46Q40 38 41 30L26 21C-5 33 -13 -1 3 0C18 0 17 17 32 14Q50 12 46 -13Z'
      cast(8,6,'#713208ad',()=>path(curl,'#a43513','#ae3e14',6))
      path('M27 38Q42 60 68 42Q65 31 51 27Q62 26 61 13Q40 14 27 38',
        light(36,17,58,46,'#fff4c0','#ff8750','#dd3011'),'#d35422',3)
      path(curl,glow(-2,6,63,'#ed7742','#ffecd2','#fff6d9','#ffa76b','#e43912'))
      for(let j=0;j<5;j++) group(-3,-2,-.28-j*.87,1,() => {
        path('M-7 -50Q6 -38 4 -13Q15 -30 3 -51Z','#e6481d')
        path('M-8 -45Q-1 -36 -1 -25',null,'#fffcdd',3.5)
      })
      path('M-39 -21Q-30 -40 -9 -41M10 -36Q21 -34 29 -22',null,'#fffef0c9',6)
    })
    group(-47,-28,-.07,1,() => {
      // Warm porcelain with an iron-red painted rim.
      cast(23,18,'#7c320657',()=>oval(0,6,285,285,'#a77254'))
      oval(0,0,287,287,light(-130,-260,170,210,'#fff','#fffaf0','#f0d7ad'),'#fff9eb',6)
      oval(0,0,275,275,null,'#b5341f',6)
      oval(0,0,257,257,'#edd2a7','#ca5933',3)
      for(let i=0;i<64;i++)group(0,0,i*tau/64,1,() => {
        path('M-3 -263L2 -270',null,'#bb412c',4)
      })
      // The ragged batter edge and browned bubbles stay fixed between frames.
      const cake = new Path2D()
      for(let k=0;k<200;k++){
        const a=k*tau/200, r=235+Math.sin(37*a)*5+Math.cos(11*a)*4+Math.cos(83*a)*6
        cake.lineTo(r*Math.sin(a),r*Math.cos(a))
      }
      cake.closePath()
      cast(10,7,'#653103a6',()=>paint(cake,'#9b480e','#984716',8))
      paint(cake,glow(-13,-18,263,'#ffdc7c','#ffcb62','#fcb543','#db7224'),'#ec9632',4)
      c.clip(cake)
      for(let i=0;i<355;i++){
        const a=2.39996*i, r=241*Math.sqrt(i/355)
        const x=Math.cos(a)*r,y=Math.sin(a)*r, b=3+i*13%19
        oval(x,y,b,b*.7,['#be501263','#fff2ae9a','#9f3e124a','#fd942875'][i%4])
      }
      for(let j=0;j<44;j++){
        const x=j*73%454-220,y=j*117%376-190
        const h=60+j*23%138, w=9+j*17%16
        group(x,y,.36+.32*Math.sin(j*1.4),1,() => {
          const stalk='M0 0L'+w+' -10Q'+w+' '+(h*.51)+' '+(w+10)+' '+h+'L5 '+(h+4)+'Z'
          path(stalk,light(0,0,0,h,'#23602b','#5c922b','#b2c335','#fff098'),'#945a1566',3)
          path('M5 0Q4 '+(h*.53)+' 11 '+(h-4),null,'#e8fa8899',2.6)
        })
      }
      for(let j=0;j<28;j++)group(j*89%377-188,j*89%364-170,j*.47,1,() => {
        path('M-48 -5Q0 -10 45 -2L39 4Q0 1 -50 8Z',j%3?'#ffdf83b0':'#ec7120')
      })
      for(let j=0;j<7;j++)group(-62+j*29,-203+12*Math.sin(j*8),.52+.14*Math.cos(j),1,() => {
        path('M1 -20L16 -12L11 95L-5 162L-3 65Z',
          light(0,-24,0,148,'#356826','#92bd34','#ffec86'),'#8f632e73',2)
        path('M5 -7L3 93',null,'#fff9999e',3)
      })
      shrimp(-108,-103,-.32,1.11)
      shrimp(65,-129,1.7,1.12)
      shrimp(137,14,2.4,1.05)
      shrimp(-127,70,-1.53,1.12)
      shrimp(8,130,.43,1)
      shrimp(1,-3,.87,1.19)
      for(const p of [[-19,-95,.37,1.1],[73,78,-.67,1],[-85,163,-.23,.91],[-168,-17,.56,1],[-79,1,-.73,.8],[126,-80,.23,.72]]) pepper(...p)
      for(let j=0;j<61;j++) group(j*127%361-180,j*63%353-177,j*5,1,()=>{
        oval(0,2,6,2.8,'#69360c69')
        oval(0,0,5.9,2.6,'#fff0ba')
      })
    })
    // Lacquered chopsticks with inlaid brass bands.
    group(252,0,.27+.035*Math.sin(t*2.3),1,() => {
      for(const j of [-1,1])group(17*j,0,j*.028,1,() => {
        const stick='M-5 298L-11 -309Q-10 -315 0 -315Q10 -315 11 -309L5 298Q0 306 -5 298'
        cast(8,8,'#5f261565',()=>path(stick,light(-10,0,10,0,'#4f271c','#9c4d2d','#44231f')))
        path('M-9 -309L-8 -181H8L9 -309Q0 -316 -9 -309',light(-10,0,10,0,'#ab2215','#ed4f27','#931c15'))
        for(const y of [-294,-201,-194,-173])path('M-8 '+y+'h16',null,'#ffdc83',4)
      })
    })
    group(116,219,0,1,() => {
      cast(17,12,'#44180c7a',()=>oval(0,0,119,119,'#ac7253'))
      oval(0,-6,119,119,light(-80,-67,68,99,'#fff','#fff9e8','#eecf9d'),'#fff7de',4)
      oval(0,-6,108,108,null,'#b54029',3)
      oval(0,-5,94,94,glow(18,9,124,'#481510','#581608','#b44a13'),'#e4af74',4)
      path('M-83 -7Q-78 -74 -13 -88Q-74 -57 -83 -7','#fff7d990')
      for(let j=0;j<8;j++) group(j*23%94-47,j*49%100-56+3*Math.sin(t*2+j),j,1,() => {
        oval(0,0,15,9,null,'#71a22c',6)
        oval(0,0,12,7,null,'#ccdb59',2)
      })
      for(let i=0;i<18;i++) group(i*67%124-62,i*71%119-64,i*3.6,1,()=>oval(0,0,5,2.6,'#fff2b5'))
      pepper(-38,36,-.56,.71)
    })
    star(-296,-254,.98)
    star(143,-296,.59)
    c.restore()
  }

  window.prep = (c,t) => {
    c.save()
    const {group,path,oval,light,cast,star} = kitchen(c,t)
    const croissant = (x,y,r,s) => group(x,y,r,s,() => {
      const golden = (a,b,u,v) => light(a,b,u,v,'#a84210','#e78016','#ffcc59','#f69e23','#b4470e','#6f290e')
      const shape='M-191 104C-235 24 -187 -87 -96 -91C-66 -141 66 -141 96 -91C187 -87 235 24 191 104Q185 115 172 101C89 12 -89 12 -172 101Q-185 115 -191 104'
      cast(20,14,'#6c2e1080',()=>path(shape,'#a94913'))
      // Draw from both buttery tips inwards to the central roll.
      for(const f of [-1,1])group(0,0,0,1,() => {
        c.scale(f,1)
        path('M141 24C174 43 182 72 174 103Q184 127 198 96Q221 26 189 -6Z',golden(168,-9,191,113),'#a7470c',2)
        path('M145 50Q187 13 206 41Q217 33 202 4Q183 -54 124 -28Z',golden(155,-32,181,52),'#a7470c',2)
        path('M89 25Q129 55 152 58C140 26 171 4 202 -1C174 -70 137 -91 91 -67Z',golden(101,-76,163,35),'#a7470c',3)
        path('M25 21Q67 17 114 46C107 -7 152 -52 166 -49Q151 -98 53 -105Z',golden(96,-103,55,37),'#9b400e',3)
        path('M86 19Q98 -45 152 -67M132 30Q138 -4 187 -21M169 52Q177 43 200 50M182 71Q190 62 200 69',null,'#ffc057',4.2)
        path('M107 31Q106 -26 158 -54M149 39Q154 10 197 -1M181 101Q195 91 201 74',null,'#ffe79b',5.2)
        path('M121 -74Q94 -63 83 -39M176 -25L162 -30M196 16L187 16',null,'#fff1aeaa',6)
        path('M174 58Q187 49 205 58M141 29Q147 2 194 -10M90 33Q91 -16 146 -61',null,'#b8540ebd',2)
      })
      path('M-94 -84C-86 -145 87 -143 95 -84C93 -48 69 -2 71 36C68 94 -68 94 -71 36C-69 -2 -93 -48 -94 -84',
        golden(-4,-133,12,91),'#a64715',3)
      path('M-90 -85C-81 -129 61 -134 87 -92Q36 -118 -20 -106Q-68 -104 -90 -85','#ffdfa0')
      path('M-61 -76Q-16 -111 43 -88Q5 -90 -12 -74Q-21 -67 -39 -74Q-52 -76 -61 -76','#ffedacaa')
      path('M-51 9Q0 43 50 13Q33 46 1 49Q-32 40 -51 9','#ffb3375c')
      path('M-45 32Q4 59 44 35M-36 47Q-15 60 10 59',null,'#ffcc59b3',3)
      path('M-41 -58L-32 -60M-19 -56L-5 -60M-56 -44L-46 -53',null,'#fff5c2b7',5)
      for(const f of [-1,1])group(0,0,0,1,()=>{
        c.scale(f,1)
        path('M86 -90Q60 -21 65 29Q66 47 30 61M78 -93Q49 -39 56 27M68 -85Q48 -52 47 -29',null,'#ffe596ba',3.5)
        path('M80 -88Q55 -18 59 41Q53 54 18 55',null,'#b647106b',2.7)
        for(let j=0;j<40;j++){
          const x=j*33%167,y=j*47%91-90+x*.32
          group(x,y,-.75+.5*Math.cos(j),1,()=>oval(0,0,1.7+j%5,1.6,j%3?'#ffefac85':'#933b1066'))
        }
      })
    })
    group(-18,-3,-.22,1,() => {
      const board='M-257 -259Q-257 -294 -222 -294H222Q257 -294 257 -259V259Q257 294 222 294H-222Q-257 294 -257 259Z'
      cast(22,17,'#642b0b50',()=>path(board,'#884118','#a85c28',12))
      group(0,-10,0,1,() => {
        path(board,light(-225,-296,240,210,'#efbc72','#c88239','#bd732e'),'#f2c882',5)
        path('M-232 -245Q-232 -269 -208 -269H208Q232 -269 232 -245V245Q232 269 208 269H-208Q-232 269 -232 245Z',
          '#af6020','#98491b',4)
        for(let j=0;j<20;j++)group(-238+j*25,0,0,1,()=>path('M0 -249Q-15 11 2 249',null,'#fff2b82b',2))
      })
      group(0,-14,.069,1,() => {
        const paper='M-220 -263L167 -263L222 -206V246L124 259L-220 257Z'
        cast(8,6,'#632d174d',()=>path(paper,light(-150,-233,174,166,'#fffbe7','#fff0ce','#ffdfa4')))
        path('M167 -263L170 -207L222 -206Z','#fffdf1')
        for(const j of [-207,-200,201,208]) path('M'+j+' -218v458',null,'#bc593a7d',3)
      })
      croissant(9,-130,.24,.96)
      croissant(-36,104,-.18,1.02)
      for(let j=0;j<14;j++)group(-124+j*47%139,175+j*31%52,j*.94,.3+(j%6)/9,() => {
        path('M-9 0L-1 -5L6 -4L5 3L-4 4Z','#cd7522')
        path('M-7 -1L-1 -5L4 -4L2 0Z','#ffbc51')
      })
    })
    // A small checked baking slip on the corner of the tray.
    group(203,158+5*Math.sin(t*2),.20+.037*Math.cos(t*2),1,() => {
      const slip='M-114 -145H114V121L100 135L85 121L69 135L54 121L38 135L22 121L7 135L-8 121L-23 135L-38 121L-53 135L-68 121L-83 135L-99 121L-114 135Z'
      cast(17,11,'#65310b6b',()=>path(slip,'#edc893'))
      path(slip,light(-100,-142,114,128,'#fffcf1','#fffdf6','#ffeac7'))
      path('M-85 -92H85',null,'#ae411c',6)
      path('M-85 86H85',null,'#c08556',3)
      for(let i=0;i<3;i++)group(-66,-55+i*51,0,1,()=>{
        path('M-16 -16H16V16H-16Z','#fff9e9','#cb9b65',3)
        path('M42 -5H140M42 8H104',null,'#be8655',6)
        const p=Math.max(0,Math.min(1,((t%3)-i*.23-.24)*3))
        group(0,0,0,1,() => {
          c.setLineDash([p*57,100])
          path('M-12 -3L-2 9L20 -19',null,'#217661',8)
        })
      })
      cast(6,4,'#93331545',()=>path('M-42 -159Q-42 -168 -29 -168H29Q42 -168 42 -159V-121H-42Z',
        light(0,-168,0,-121,'#c9491e','#f97030','#a82e11')))
      path('M-24 -151C-42 -210 42 -210 24 -151',null,'#795445',8)
      path('M-24 -151C-42 -210 42 -210 24 -151',null,'#fae0a7',4)
    })
    star(-276,-200,1.13)
    star(186,-304,.96)
    c.restore()
  }
})()
