// Coordinates are local to the opening and closing camera in series.js.
;(() => {
  function studioTools(c) {
    c.lineJoin=c.lineCap='round'
    function group(x,y,angle,scale,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function light(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shadow(color,blur,y,draw) {
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=y
      draw()
      c.restore()
    }
    return {group,path,box,oval,light,shadow}
  }

  window.photolimit=(c,t)=>{
    c.save()
    const {group,path,box,oval,light,shadow}=studioTools(c)
    const white='#fffdeb',ink='#192c5a',wave=Math.sin(2.5*t)
    function print(x,y,a,s,scene) {
      group(x,y,a,s,()=>{
        shadow('#20215f52',23,14,()=>box(-198,-214,396,438,5,'#989bca'))
        box(-198,-219,396,438,5,light(-150,-219,85,219,'#fff','#fffcf5','#ebebf8'),'#fff',3)
        c.translate(0,-21)
        c.clip(box(-180,-180,360,360,1))
        scene()
        path('M-180 -180H0L-160 180H-180Z','#fff1')
      })
    }
    function cabin() {
      box(-180,-180,360,360,0,light(0,-180,0,12,'#231c6f','#875ada','#ffb195'))
      oval(-98,-116,28,28,white)
      for(let i=0;i<32;i++) oval((i*97)%349-174,(i*i*13)%103-170,i%3+1,i%3+1,white)
      path('M-180 -22L-118 -71L-91 -51L-6 -148L42 -77L78 -97L180 -14V180H-180Z','#d2d9ff')
      path('M-180 -22L-118 -71L-129 -40L-86 -39L-6 -148L-28 -70L-8 -82L35 -9L78 -97L180 -14V180H-180Z','#7767c6')
      path('M-180 8L-64 -49L-5 -5L86 -47L180 -3V180H-180Z','#46368b')
      for(let i=0;i<12;i++) group(i*35-176,34+36*Math.sin(.65*i),0,1+.22*Math.cos(7*i),()=>{
        path('M0 -72L-18 -26L-10 -29L-30 11L-18 6L-40 52H40L18 6L30 11L10 -29L18 -26Z',ink)
      })
      path('M-176 -35V-80L-149 -105L-121 -80V-35Z','#66355d')
      path('M-180 -77L-149 -107L-118 -77',null,white,7)
      box(-160,-79,21,24,1,'#ffcb5a')
      path('M-149 -81V-54M-161 -67H-137',null,'#68345a',3)
      path('M-180 -42Q-144 -56 -109 -38L-109 11H-180Z',ink)
    }
    function lake() {
      box(-180,-180,360,360,0,light(0,-180,0,0,'#00a5bc','#b9f8d6'))
      oval(97,-114,36,36,'#fffaca')
      path('M-180 -16L-107 -79L-84 -58L-33 -124L14 -51L103 -74L163 -124L180 -101V50H-180Z','#48969b')
      path('M-180 -28L-113 -68L-63 -41L24 -155L85 -86L136 -33L180 -47V30H-180Z','#1d5d7e')
      path('M-34 -80L24 -155L85 -86L44 -110L27 -101L10 -117L-1 -89L-6 -100Z',white)
      path('M59 0L125 -40L181 -98V0Z','#164f53')
      box(-180,-5,360,190,0,light(0,-5,0,160,'#70e3cb','#028398'))
      path('M99 64H159L144 79H111Z','#cf4232')
      path('M128 0V57H96Z M134 15V57H155Z',white)
      path('M83 90H131M137 103H167M141 33H169',null,'#fffcd697',3)
    }
    function coast() {
      box(-180,-180,360,360,0,light(0,-180,0,26,'#dd5068','#ff915e','#ffdfa3'))
      oval(77,-72,59,59,'#ffef9a')
      path('M-180 -86Q-157 -99 -139 -95Q-106 -145 -70 -97Q-49 -100 -40 -86Z M73 -46Q95 -59 110 -56Q139 -95 174 -59L190 -46Z',white)
      path('M-180 17L-111 -7L-41 16L28 -13L47 -9L77 6L142 -6L183 13V40H-180Z','#3d91a0')
      box(-180,18,360,172,0,light(0,18,0,180,'#3abcd1','#007b9b','#153766'))
      for(let i=0;i<12;i++) oval(78+Math.sin(i*11)*16,24+8*i,37-i*2,2,'#fffacdce')
      path('M-180 18L-76 21L-41 53L-11 60L19 119L-180 151Z',ink)
      path('M-180 1Q-118 -21 -66 2L-48 18L-30 24L-22 41L-88 30L-180 87Z','#317352')
      path('M-180 1Q-118 -21 -66 2L-48 18Q-107 1 -180 38Z','#b4d04d')
      group(-80,-1,0,1,()=>{
        path('M-28 10L-15 -104H15L28 10Z',white,ink,3)
        path('M-21 -55L-18 -81H18L21 -55Z M-26 -8L-23 -34H23L26 -8Z','#ea4540')
        path('M6 -102H15L28 10H12Z','#1826533a')
        box(-15,-136,30,31,1,'#ffdd68',ink,5)
        path('M-25 -136L0 -156L25 -136Z','#ed3931',ink,3)
        path('M0 -153V-162M0 -110V-135M-24 -105H24M-3 -61V-71M-4 7V-6',null,ink,6)
      })
      for(const [x,y,s] of [[-7,-113,.8],[34,-141,.54],[110,-93,.55]]) group(x,y,0,s,()=>{
        path('M-20 -5Q-9 -6 0 5Q5 -8 20 -11',null,ink,5)
      })
      path('M-180 121Q-93 76 -39 105Q5 126 67 111T180 97V180H-180Z','#83e0da')
      path('M-180 133Q-93 84 -39 112Q17 145 73 119T180 100V180H-180Z','#047c95')
      path('M-180 176Q-62 119 38 152Q111 167 180 123V180H-180Z','#10517b')
    }
    const fan=.037*wave-.17*Math.exp(-2.4*t)
    print(-139-70*fan,-79,-.25-fan,.86,cabin)
    print(126+70*fan,-78,.24+fan,.86,lake)
    print(-24,99+6*wave,-.083,1.1,coast)
    group(195,178,.13,.98+.035*wave,()=>{
      const seal=new Path2D()
      for(let i=0;i<48;i++){
        const angle=Math.PI*i/24,r=i%2?80:88
        seal.lineTo(r*Math.cos(angle),r*Math.sin(angle))
      }
      seal.closePath()
      shadow('#1e125a59',13,8,()=>{ c.fillStyle=light(-41,-74,39,61,'#897aff','#5142c4','#301974'); c.fill(seal) })
      oval(0,0,72,72,null,'#ece4ff',2)
      c.fillStyle='#fff'
      c.textAlign='center'
      c.textBaseline='middle'
      c.font='900 59px Arial'
      c.fillText('100',0,-13)
      c.font='800 34px Arial'
      c.fillText('KB',0,31)
    })
    c.restore()
  }

  window.quiltlight=(c,t)=>{
    c.save()
    const {group,path,box,oval,light,shadow}=studioTools(c)
    const cream='#fff0d4',berry='#9c3041'
    const swatches=[
      ['daisy','#982939','#ffa977','#ffdf82'],['stars','#243d4a'],
      ['tulip','#f8e5ba','#c83c3d','#648057'],['check','#d98069'],
      ['check','#ecc15e'],['tulip','#294f4b','#eb856d','#efbc77'],
      ['star','#762939','#cb6256','#f8d99e'],['daisy','#f6dfc5','#498278','#ed8e64'],
      ['star','#233949','#4b7974','#f4c379'],['mill','#8f2a3e','#bb3e4e','#67233b'],
      ['check','#8cb9a7'],['star','#f6e7ba','#e39d58','#b74045'],
      ['tulip','#642837','#ffd19a','#92b697'],['daisy','#f8d388','#fdf0cc',berry],
      ['mill','#f5d696','#f7e5c4','#df8d6d'],['stars','#315447']
    ]
    // The demo exchanges the first and last eligible pairs across the centre.
    if(t>=12) for(const [i,j] of [[0,2],[12,14]]) [swatches[i],swatches[j]]=[swatches[j],swatches[i]]
    function patch([motif,cloth,color,detail]) {
      box(-62,-62,124,124,0,cloth)
      if(motif==='check'){
        for(let i=-62;i<62;i+=31) {
          box(i,-62,15,124,0,'#fff1dc76')
          box(-62,i,124,15,0,'#fff1dc76')
        }
      } else if(motif==='stars'){
        for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) group(38*i,38*j,0,1,()=>{
          path('M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z',cream)
          oval(0,0,4,4,'#e9ae61')
        })
      } else if(motif==='tulip'){
        path('M0 -11V46',null,detail,6)
        path('M0 40Q-35 44 -44 4Q-11 9 0 40Q11 9 44 4Q35 44 0 40',detail)
        path('M-34 -43L-15 -29L0 -49L15 -29L34 -43Q38 1 0 2Q-38 1 -34 -43Z',color)
        path('M-26 -28Q-24 -13 -11 -10',null,'#fff9cb95',4)
      } else if(motif==='daisy'){
        for(let i=0;i<8;i++) group(0,0,i*Math.PI/4,1,()=>oval(0,29,10,20,color))
        oval(0,0,15,15,detail)
      } else {
        for(let i=0;i<4;i++) group(0,0,i*Math.PI/2,1,()=>{
          if(motif==='star'){
            path('M0 0L-22 -22L-21 -52L0 -33L21 -52L22 -22Z',color)
            path('M0 0L-22 -22L0 -33L22 -22Z',detail)
          } else {
            path('M0 0L-62 -62H0Z',color)
            path('M0 0L0 -62L31 -31Z',detail)
          }
        })
      }
      const puff=c.createRadialGradient(-16,-27,9,0,0,83)
      puff.addColorStop(0,'#fff1d41f')
      puff.addColorStop(.59,'#fff1d400')
      puff.addColorStop(1,'#37112250')
      box(-62,-62,124,124,0,puff,'#34102062',3)
      c.setLineDash([6,6])
      box(-55,-55,110,110,4,null,'#54183266',2)
      box(-55,-56,110,110,4,null,'#fff6dedd',2)
      c.setLineDash([])
    }
    group(-29,0,-.095+.015*Math.sin(2*t),1,()=>{
      shadow('#601d3159',35,23,()=>box(-272,-267,544,547,15,'#65162c'))
      box(-272,-272,544,544,15,light(-240,-272,240,272,'#d75b56',berry,'#741b34'))
      box(-269,-269,538,538,12,null,'#ffbd928c',4)
      c.setLineDash([10,8])
      box(-260,-260,520,520,8,null,cream,3)
      c.setLineDash([])
      swatches.forEach((fabric,i)=>group(i%4*124-186,Math.floor(i/4)*124-186,0,1,()=>patch(fabric)))
      for(let n=-248;n<248;n+=4) {
        path('M-248 '+n+'h496',null,'#37122019',1)
        path('M'+n+' -248v496',null,'#fff9e626',1)
      }
      for(const [x,angle,color] of [[124,.39,'#efaf37'],[151,.87,'#e94c4c']]) group(x,-219,angle,1,()=>{
        path('M0 0V-116',null,'#512532',5)
        path('M-1 0V-116',null,'#fff7cd',2)
        oval(0,-119,16,16,light(-11,-131,11,-109,cream,color,'#9c292e'))
        oval(-5,-125,5,4,'#fffefa')
      })
    })
    // Keep the hinge fixed while the two steel blades open.
    group(263,141,.28,1,()=>{
      const brass=light(-43,67,39,158,'#a45119','#ffca62','#ffe899','#c26a22','#ffca62')
      shadow('#5c162b40',9,7,()=>{
        for(const side of [-1,1]) group(0,0,side*(.19+.045*Math.sin(3*t)),1,()=>{
          c.scale(side,1)
          path('M-16 24Q-22 -60 14 -200Q20 -105 11 15Z',light(-15,0,17,0,'#a19596','#f8ffff','#857d8c','#47404c'),'#574859',2)
          path('M-8 4L14 -197L5 -7Z','#fffbef')
          path('M-3 6Q-2 54 -37 84M0 7Q-6 49 1 87',null,'#843d20',17)
          path('M-3 6Q-2 54 -37 84M0 7Q-6 49 1 87',null,brass,13)
          oval(-23,120,34,44,null,'#873b1d',21)
          oval(-23,120,34,44,null,brass,16)
          oval(-23,120,38,48,null,'#fff0a9be',3)
        })
      })
      oval(0,0,17,17,light(-10,-12,10,12,'#fff5b3','#efb14c','#a9562a'),'#773b27',3)
      path('M-7 4L7 -4',null,'#673329',4)
    })
    c.restore()
  }
})()
