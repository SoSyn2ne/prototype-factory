// A seaside inn during lantern week and a train on an e-paper display.
;(() => {
  function pen(c) {
    c.lineCap=c.lineJoin='round'
    function layer(x,y,a,paint) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      paint()
      c.restore()
    }
    function draw(p,fill,stroke,width) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const shape=(d,...colors)=>draw(new Path2D(d),...colors)
    const line=(d,color,size)=>shape(d,null,color,size)
    function oval(x,y,w,h,...colors) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return draw(p,...colors)
    }
    function box(x,y,w,h,r,...colors) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return draw(p,...colors)
    }
    function wash(x,y,x2,y2,...colors) {
      const g=c.createLinearGradient(x,y,x2,y2)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function spark(x,y,r,ink) {
      layer(x,y,0,()=>{
        c.scale(r,r)
        shape('M0 -1 Q.08 -.1 .8 0 Q.08 .1 0 1 Q-.08 .1 -.8 0 Q-.08 -.1 0 -1',ink)
      })
    }
    return {layer,shape,line,oval,box,wash,spark}
  }

  window.festivalstay=(c,t)=>{
    c.save()
    const {layer,shape,line,oval,box,wash,spark}=pen(c)
    const navy='#19254a',cream='#fff5d7',gold='#ffb65b',red='#cf4830'
    const glow=wash(0,-5,0,69,'#fff5c5','#ffda6a','#ff9445')
    // Dusk sky, a lighthouse across the bay, and ripples catching the light.
    layer(-5,0,0,()=>{
      c.shadowColor='#1c294843'
      c.shadowBlur=34
      c.shadowOffsetY=21
      const sky=oval(0,0,339,339,wash(0,-311,0,131,'#162557','#494792','#f98868'),navy,8)
      c.shadowColor='transparent'
      c.clip(sky)
      for(let i=1;i<=56;i++){
        const x=i*211%657-320,y=(i*i*15.37)%315-334
        const r=1+.38*Math.sin(i+3*t)
        if(i%7===0)spark(x,y,11*r,cream)
        else oval(x,y,2.4*r,2.4*r,cream)
      }
      oval(91,-167,75,75,'#ffc57822')
      oval(91,-167,58,58,wash(0,-214,0,-100,'#fffcdc','#ffd27a'))
      shape('M-340 32L35 36Q127 -32 183 5Q227 9 273 -17Q298 -28 340 -19V104H-340Z','#665583')
      shape('M28 75Q98 39 143 45Q219 11 270 33Q289 8 354 26V90H28Z','#313c71')
      layer(241,38,0,()=>{
        shape('M-22 0L-11 -101H12L23 0Z',cream,navy,4)
        shape('M-17 -45L14 -66L17 -43L-20 -22Z',red)
        box(-15,-122,30,26,3,gold,navy,4)
        shape('M-24 -123L0 -146L24 -123Z',red,navy,4)
        line('M-22 -94H22',navy,7)
        shape('M-10 -112L-150 -129L-151 -83Z',wash(-150,0,-10,0,'#fff9be00','#fff9beaa'))
        spark(0,-109,17,cream)
      })
      for(let i=0;i<20;i++)oval(90+13*i,46+Math.sin(i)*5,3,3,gold)
      box(-348,57,696,310,0,wash(0,57,0,300,'#69b5d8','#3767a5','#23386f'))
      for(let i=0;i<50;i++){
        const x=i*73%345+10*Math.sin(i+t*2),y=61+i*47%193
        box(x,y,12+i%5*11,3,2,'#e5faff8c')
        box(241+13*Math.cos(i*87+t*3),y,10+i%17,3,2,'#ffca73ac')
      }
      shape('M-360 185L13 169L121 229L135 375H-363Z','#356362',navy,5)
      shape('M-341 238L-237 220L-128 233L32 204L58 251L-89 272L-216 310Z','#254654')
    })
    // Warm guest rooms in a timber-framed inn.
    layer(-127,-14,0,()=>{
      box(75,-150,35,81,4,'#bc644b',navy,6)
      box(68,-156,50,16,4,'#ec9559',navy,5)
      shape('M-146 -38L-30 -148L67 -43V198H-146Z',wash(0,-110,0,199,'#fff3c7','#fcbd75'),navy,7)
      shape('M67 -43L163 -51V169L67 198Z','#bb705b',navy,7)
      for(let y=0;y<190;y+=19)line('M-143 '+y+'H64','#b15c3d66',2)
      shape('M-38 -158L75 -169L192 -47L69 -28Z',wash(0,-156,0,-33,'#ff9560','#da4239'),navy,7)
      for(let x=-15;x<78;x+=22)line('M'+x+' -152l96 108','#9a3535',5)
      shape('M-174 -36L-38 -168L97 -35L76 -18L-38 -135L-153 -15Z','#fa6940',navy,7)
      line('M-167 -36L-38 -158L82 -37','#ffc16b',6)
      oval(-37,-69,26,26,gold,navy,6)
      line('M-37 -91V-45M-60 -69H-14',navy,4)
      for(const x of [-121,-56,9]){
        box(x,-16,40,67,5,glow,navy,6)
        line('M'+(x+20)+' -13v62m-19 -37h38','#7b4337',4)
      }
      for(const y of [-17,72])for(const x of [84,126]){
        layer(x,y-(x-84)*.19,0,()=>{
          c.transform(1,-.18,0,1,0,0)
          box(0,0,22,54,3,glow,navy,5)
        })
      }
      box(-134,91,41,61,3,gold,navy,5)
      box(12,91,41,61,3,gold,navy,5)
      box(-76,88,68,108,[33,33,0,0],'#245166',navy,6)
      box(-63,104,42,52,[20,20,3,3],'#ffde7e',navy,4)
      oval(-25,168,5,5,gold)
      shape('M-155 58H65L83 85H-169Z','#26556d',navy,6)
      line('M-143 67H61','#72afa9',5)
      box(-160,191,240,15,4,'#faab67',navy,6)
      box(-91,205,104,14,3,'#fad399',navy,5)
      box(-104,219,131,14,3,'#d47953',navy,5)
    })
    for(const [x,y] of [[-300,169],[-271,179],[-302,188],[-96,196],[-52,189],[-22,193]]){
      oval(x,y,28,33,'#227476',navy,4)
      oval(x-6,y-9,15,11,'#66b68e')
    }
    // Lanterns pivot at their individual attachments.
    shape('M-314 -215Q-92 -404 301 -218',null,navy,6)
    for(let i=0;i<6;i++){
      const k=i/5, x=-314+444*k+171*k*k, y=-215-378*k+375*k*k
      layer(x,y,.12*Math.sin(2.2*t+4*i),()=>{
        const r=i===5||i===0?1.22:.87
        c.scale(r,r)
        line('M0 0V98',navy,4)
        box(-6,83,12,25,3,red,navy,2)
        box(-17,17,34,63,4,navy)
        c.shadowColor='#ff9e17'
        c.shadowBlur=19
        box(-27,22,54,53,19,wash(-27,0,27,0,red,gold,'#ffed95',gold,red),navy,4)
        c.shadowColor='transparent'
        for(let j=0;j<4;j++)box(-24,31+j*11,48,3,1,'#b334235c')
        oval(-8,42,4,11,'#fff6be')
      })
    }
    // A three-night review, with two, one, then no rooms left.
    layer(141,201+4*Math.sin(t*2.4),.088,()=>{
      c.shadowColor='#182c526b'
      c.shadowBlur=16
      c.shadowOffsetY=11
      box(-170,-95,340,199,23,'#dfae7a',navy,7)
      c.shadowColor='transparent'
      box(-170,-103,340,193,23,cream,navy,7)
      box(-170,-103,340,54,[21,21,0,0],'#fc6544',navy,6)
      for(const x of [-107,107])box(x-10,-131,20,59,10,'#fff0ab',navy,6)
      c.font='bold 60px sans-serif'
      c.fillStyle=navy
      c.textAlign='center'
      for(let i=0;i<3;i++){
        const x=(i-1)*106
        if(i<2)box(x-48,-37,96,112,13,'#ffd48d')
        c.fillStyle=i<2?navy:'#86746b'
        c.fillText(String(15+i),x,23)
        if(i===2)line('M68 55H144',navy,7)
        else for(let j=0;j<2-i;j++)oval(x+30*j-(1-i)*15,53,10,10,'#cf542d')
      }
    })
    spark(282,47,19+7*Math.sin(4*t),cream)
    c.restore()
  }

  window.inktrain=(c,t)=>{
    c.save()
    const {layer,shape,line,oval,box,wash,spark}=pen(c)
    const ink='#172d3a',paper='#fff9e8',steel='#547482',brass='#efac4f'
    const time=t>=12?t-12:t
    const travel=33*time
    layer(-3,-3,-.09,()=>{
      c.shadowColor='#172d3a54'
      c.shadowBlur=33
      c.shadowOffsetY=23
      box(-290,-320,580,676,48,'#183746',ink,7)
      c.shadowColor='transparent'
      box(-298,-335,581,678,48,wash(-280,-300,212,337,'#51717d',ink,'#355666'),ink,8)
      box(-286,-322,558,650,38,null,'#a2bcc1',3)
      const page=box(-260,-298,503,543,15,wash(0,-250,0,197,'#fffaf0','#d2dbd1'),ink,6)
      box(-52,271,90,34,17,'#1b313d',ink,4)
      line('M-34 278H18','#7598a0',3)
      layer(0,0,0,()=>{
        c.clip(page)
        oval(101,-174,72,72,'#f3bd68')
        shape('M-280 -65L-130 -200L-103 -166L-22 -206L37 -120L81 -145L121 -103L238 -220L265 -176V51H-280Z','#b6c4c2')
        shape('M-205 -133L-130 -200L-103 -166L-132 -175L-151 -151L-158 -163ZM-103 -166L-22 -206L24 -139L-22 -178L-52 -160L-55 -173Z',paper)
        shape('M-281 -107L-239 -134L-176 -77L-121 -109L-45 -50L-9 -83L51 -47L163 -122L210 -90L260 -130V100H-265Z','#8d9f9e')
        for(let i=0;i<23;i++){
          const x=(i*29+travel*1.3)%611-310
          layer(x,-58+33*Math.sin(i*2),0,()=>{
            shape('M0 0L-22 51H-12L-32 84H-18L-41 122H41L18 84H32L12 51H22Z','#38546099')
          })
        }
        box(-269,142,535,12,2,ink)
        for(let i=0;i<19;i++)line('M'+((i*37+travel*3)%595-303)+' 154l-25 16',steel,8)
        line('M-262 176H253',ink,5)
        for(let i=0;i<12;i++)box(-233+i*41,197,27,22,3,i<=Math.floor(time*5)%12?steel:'#acb6ae')
        for(let i=0;i<9;i++)box(-236+i*31,-268,16,6,3,steel)
        box(181,-272,35,18,3,null,ink,3)
        box(188,-267,21,8,2,ink)
        box(215,-267,5,7,1,ink)
      })
    })
    // Each previous position leaves a lighter print on the panel.
    const engine='M-262 104L-221 44V-54L-251 -116H-171L-191 -50H-111V-87H-80V-50H33V-126H11V-151H218V-126H198V102Z'
    const x=19-travel*.47
    for(let i=3;i>=1;i--)layer(x+41*i,15-i*9,0,()=>{
      c.globalAlpha*=.37/i
      shape(engine,'#687a7a',ink,6)
      oval(145,101,54,54,'#9eafae',ink,6)
      box(90,-107,67,50,7,paper)
    })
    layer(x,16,0,()=>{
      // Puffs expand and drift opposite the direction of travel.
      for(let i=0;i<6;i++){
        const u=(i/6+time*.45)%1
        layer(-207+u*207,-123-u*174+45*u*u,0,()=>{
          c.globalAlpha*=Math.min(1,(1-u)*4)
          const r=14+35*u
          oval(0,0,r,r*.83,paper,steel,3)
          oval(r*.31,-r*.34,r*.64,r*.63,paper)
        })
      }
      shape('M-251 -117H-171L-188 -57V-34H-233V-57Z',wash(-247,0,-173,0,ink,steel,ink),ink,7)
      box(-256,-129,94,24,6,brass,ink,6)
      box(-127,-87,60,55,[25,25,0,0],steel,ink,6)
      box(-133,-62,72,14,4,brass,ink,4)
      box(-236,-44,319,127,55,wash(0,-43,0,77,'#81969c',steel,ink),ink,7)
      for(const dx of [-141,-27])box(dx,-44,16,120,5,brass,ink,4)
      line('M-115 -23H-44M-175 -23H-161','#fff4d9a0',9)
      oval(-213,19,48,64,'#93aab1',ink,7)
      oval(-220,19,42,53,ink)
      oval(-225,14,24,29,brass,'#101f2a',5)
      oval(-229,11,14,18,'#fff2af')
      box(29,-129,170,213,4,wash(15,-127,126,53,'#50808c','#234557'),ink,7)
      box(9,-156,211,34,11,steel,ink,6)
      line('M24 -146H196','#bfc8ba',5)
      for(const wx of [48,127]){
        box(wx,-102,55,74,[20,20,5,5],wash(0,-111,0,-31,paper,'#f1ac47'),ink,6)
        line('M'+(wx+6)+' -70h43',ink,5)
      }
      box(56,-4,115,39,5,brass,ink,5)
      for(let j=0;j<3;j++)box(74+30*j,6,17,19,3,ink)
      box(-261,62,482,37,7,brass,ink,7)
      shape('M-248 99H-172L-208 154H-308Z','#af6439',ink,6)
      for(let i=0;i<3;i++)line('M'+(-239+i*24)+' 108l-30 37','#ffc568',5)
      const turn=-travel*3/55
      for(const center of [-139,0,139]){
        layer(center,111,turn,()=>{
          oval(0,0,55,55,ink,ink,5)
          oval(0,0,43,43,'#587480',paper,5)
          for(let i=0;i<8;i++){
            line('M0 0V-39',ink,8)
            c.rotate(Math.PI/4)
          }
          oval(0,0,12,12,brass,ink,5)
        })
      }
      layer(Math.cos(turn)*24,111+Math.sin(turn)*24,0,()=>{
        box(-150,-9,300,18,9,'#e5c283',ink,5)
        for(const x of [-139,0,139])oval(x,0,6,6,ink)
      })
      spark(-282,5,17+7*Math.sin(t*5),'#fff6b9')
    })
    c.restore()
  }
})()
