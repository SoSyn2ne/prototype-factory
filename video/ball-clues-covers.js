// Animation practice and an indoor treasure hunt. Coordinates use the studio's centred art layer.
;(() => {
  function pens(c, ink) {
    c.lineJoin=c.lineCap='round'
    function at(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke=ink,width=6) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function ellipse(x,y,a,b,...style) {
      const p=new Path2D()
      p.ellipse(x,y,a,b,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function tint(top,bottom,...colors) {
      const g=c.createLinearGradient(0,top,0,bottom)
      colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x))
      return g
    }
    function gleam(x,y,r,color) {
      at(x,y,0,()=>{
        c.scale(r,r)
        path('M0 -1Q.08 -.1 .86 0Q.08 .1 0 1Q-.08 .1 -.86 0Q-.08 -.1 0 -1',color,null)
      })
    }
    return {at,path,ellipse,box,tint,gleam}
  }

  window.ballarc=(c,t)=>{
    c.save()
    const ink='#252556', {at,path,ellipse,box,tint,gleam}=pens(c,ink)
    const u=(t/1.4)%2
    const fraction=u<=1?u:2-u
    const x=536*fraction-268
    const y=105-4*315*fraction*(1-fraction)
    const gold='#ffdb52'
    ellipse(0,291,284,27,'#3025672b',null)
    at(0,0,0,()=>{
      c.clip(ellipse(0,-5,322,316,tint(-320,185,'#211855','#5142a3','#9382ec'),ink,8))
      for(let n=-7;n<=7;n++) {
        path('M'+n*54+' -310v431',null,'#c3d3ff32',2)
        path('M-326 '+(120+n*54)+'h652',null,'#c3d3ff32',2)
      }
      for(let n=0;n<42;n++) {
        const a=n*2.4, r=330*Math.sqrt((n+.8)/42)
        const px=r*Math.sin(a),py=-110+r*.68*Math.cos(a)
        ellipse(px,py,1+n%3,1+n%3,'#e0e5ffa0',null)
      }
      path('M-340 100H340V340H-340Z',tint(100,300,'#7169cd','#433691','#252556'),'#d2cfff',5)
      for(let i=-6;i<=6;i++)path('M'+i*65+' 100L'+i*203+' 330',null,'#bbaef685',3)
      for(const yy of [126,160,216,300])path('M-330 '+yy+'h660',null,'#a08de7',3)
      path('M-290 164H290M-201 100L-309 231M201 100L309 231',null,'#fffbd4',7)
      ellipse(x,174,78+24*fraction*(1-fraction),14,'#120d5070',null)
    })
    // Mark nine samples at equal time intervals along a parabola.
    path('M-268 105 Q0 -525 268 105',null,'#43307f',13)
    path('M-268 105 Q0 -525 268 105',null,'#fff0a0',6)
    for(let i=0;i<=8;i++) {
      const f=i/8, xx=536*f-268, yy=105-4*315*f*(1-f)
      const near=Math.max(0,1-Math.abs(fraction-f)*4)
      ellipse(xx,yy,34+9*near,34+9*near,'#4e468c','#28214f',7)
      ellipse(xx,yy,33+9*near,33+9*near,'#ffdb525c','#fff7bc',4)
      at(xx,yy,i*.52,()=>path('M-20 -24Q-2 0 -20 24 M20 -24Q2 0 20 24',null,'#fffbd392',4))
    }
    const r=79
    at(x,y,0,()=>{
      const fill=c.createRadialGradient(-29,-36,3,-3,-5,r+5)
      ;['#fffed2','#fff57c',gold,'#ffb51d','#e37d1c'].forEach((col,i)=>fill.addColorStop(i/4,col))
      c.clip(ellipse(0,0,r,r,fill,ink,9))
      c.rotate(5*fraction-.8)
      const seams='M-94 -44C-29 -48 -25 48 -94 44M94 -44C29 -48 25 48 94 44'
      path(seams,null,'#c37521',15)
      path(seams,null,'#fffdea',10)
      for(let i=0;i<180;i++){
        const a=i*2.4, d=r*Math.sqrt(i/180)
        ellipse(Math.cos(a)*d,Math.sin(a)*d,1.5,1,'#fffcec73',null)
      }
    })
    ellipse(x-32,y-40,11,6,'#ffffffbf',null)
    // A hand-drawn stroke leads into the pencil tip.
    path('M-207 235Q-92 185 -135 213T-81 229T-52 251Q6 239 29 275',null,'#fff6d0',8)
    at(28,275,-.19+.025*Math.cos(5*t),()=>{
      path('M0 0L64 -30H275Q302 -30 302 0T275 30H64Z','#ffdf9e',ink,7)
      path('M64 -30H245V30H64Q78 17 63 10Q83 -3 63 -11Q79 -20 64 -30Z',tint(-29,29,'#ffaca2','#ff6967','#bb3b51'),ink,5)
      path('M81 -13H220',null,'#ffd4a4',6)
      box(227,-30,28,60,5,tint(-30,30,'#cbd7f2','#fffaf4','#8b89ba'),ink,5)
      path('M0 0L22 -10L22 10Z',ink)
    })
    for(const [px,py,s] of [[-285,-245,30],[185,-153,22],[274,-221,38],[-130,42,20],[82,-31,23]]){
      gleam(px,py,s*(1+.18*Math.sin(4*t+px)),px>200?gold:'#fff4aa')
    }
    c.restore()
  }

  window.cluehome=(c,t)=>{
    c.save()
    const ink='#523129', {at,path,ellipse,box,tint,gleam}=pens(c,ink)
    const paper='#fff1cc',fur=tint(-286,-32,'#ffca66','#f49636','#f4802b')
    const gold=tint(3,124,'#fff696','#ffce44','#ea8a2e')
    ellipse(9,306,309,30,'#78421e26',null)
    ellipse(7,-3,303,295,tint(-300,290,'#97ddc4','#52bca6','#208783'),ink,7)
    for(let i=0;i<30;i++) {
      const angle=i*2.4,r=286*Math.sqrt((i+.6)/30)
      ellipse(Math.cos(angle)*r,Math.sin(angle)*r,4,4,'#fffaaf99',null)
    }
    // The tabby looks over the top of the folded map.
    path('M-265 123C-378 64 -341 -87 -300 -91Q-261 -94 -285 -37Q-318 25 -218 54',fur,ink,8)
    path('M-333 -33L-287 -21M-337 2L-298 10',null,'#ac4f26',10)
    at(-53,3*Math.sin(3*t),-.075,()=>{
      path('M-140 -185Q-171 -274 -147 -315Q-131 -339 -49 -263Q8 -276 68 -250Q152 -310 165 -279Q181 -243 145 -153C220 18 -151 43 -164 -89Q-172 -134 -140 -185Z',fur,ink,8)
      path('M-127 -210Q-143 -254 -135 -282L-81 -247Z M96 -235L142 -260L133 -196Z','#f19280',ink,5)
      path('M-39 -264Q-29 -194 -10 -268 M0 -267Q10 -170 31 -263 M40 -257Q51 -208 67 -249 M-159 -150L-116 -136L-164 -127 M145 -132L108 -116L150 -113','#ab4e27',null)
      path('M-145 -86Q-94 -77 -71 -107Q-34 -149 3 -129Q31 -133 65 -95Q95 -66 141 -80C130 4 -129 9 -145 -86',paper,null)
      for(const d of [-1,1]) {
        const blink=Math.abs(Math.cos(t*1.9))<.09
        ellipse(63*d,-157,14,blink?2:19,ink,null)
        if(!blink)ellipse(63*d-4,-165,5,5,'#fff',null)
        ellipse(93*d,-123,19,10,'#ff8373',null)
        at(127*d,-103,0,()=>{
          c.scale(d,1)
          path('M-9 1l62 -9M-10 14l50 12',null,ink,4)
        })
      }
      path('M-11 -130Q0 -138 11 -130Q10 -123 0 -118Q-10 -122 -11 -130','#e46d64',ink,4)
      path('M0 -118Q-8 -91 -30 -112M0 -118Q7 -91 31 -110',null,ink,5)
    })
    path('M-300 -38L-111 -67L59 -33L266 -70L313 246L98 305L-83 262L-334 291Z','#bf7534',ink,7)
    path('M-300 -56L-111 -85L59 -51L266 -88L313 228L98 287L-83 244L-334 273Z',tint(-80,266,'#fff8de','#ffdc88','#ffedc0'),ink,7)
    path('M-111 -81L59 -48L98 283L-83 243Z','#a6642b24',null)
    path('M-112 -74L-83 235M60 -42L98 276',null,'#c58042',4)
    path('M-296 245L-279 -29L-112 -56L59 -28L241 -57L257 80',null,'#ac662d',4)
    for(const [px,py] of [[-224,-62],[65,-44]]) {
      ellipse(px,py+9,51,33,'#7e391f42',null)
      box(px-47,py-30,94,68,32,paper,ink,6)
      path('M'+(px-17)+' '+(py+36)+'v-21M'+(px+15)+' '+(py+36)+'v-21',null,ink,5)
    }
    // A dashed itinerary starts at the envelope, crosses three waypoints and ends at the X.
    at(0,0,0,()=>{
      c.setLineDash([13,16])
      c.lineDashOffset=-28*t
      path('M-225 77C-267 184 -136 230 -108 134S6 -26 29 79S-91 166 6 210Q35 224 65 207',null,'#b45433',8)
    })
    for(const [px,py] of [[-207,179],[-108,134],[24,65]])ellipse(px,py,12,12,'#fffdeb','#af572e',6)
    at(-223,75,-.23,()=>{
      box(-65,-44,130,88,9,'#fffef5',ink,6)
      path('M-62 38L-9 -3H11L61 37 M-60 -37L0 8L60 -37','#ffe3a6',ink,5)
      ellipse(0,8,15,15,'#ee5340',ink,4)
    })
    path('M30 179L80 223M73 177L30 230',null,'#da4935',14)
    at(213,105+4*Math.sin(2.6*t),.105,()=>{
      path('M-106 -2L-118 -48Q-131 -128 -57 -131H50Q107 -131 109 -66L105 -8Z',tint(-120,0,'#c46731','#ed9048'),ink,8)
      box(-94,-99,178,104,31,'#75382d','#ffd155',10)
      ellipse(0,-1,116,33,'#75382d',ink,7)
      for(const [px,py] of [[-47,-21],[7,-39],[63,-20],[-73,-4],[-15,-7],[52,3]]){
        ellipse(px,py,24,23,'#ffdf4e','#9b5921',4)
        ellipse(px-2,py-2,14,14,null,'#fff3a5',4)
      }
      path('M-112 -2H113V110Q112 130 91 130H-93Q-112 130 -112 111Z',tint(0,130,'#ef8d46','#9f4330'),ink,8)
      path('M-104 50H105M-104 90H105',null,'#843926',6)
      for(const px of [-86,58])box(px,0,28,130,6,gold,ink,5)
      box(-121,-9,242,34,8,gold,ink,6)
      box(-29,8,58,61,11,gold,ink,6)
      ellipse(0,33,9,9,ink,null)
      path('M0 36V51',null,ink,9)
    })
    for(const [px,py,r] of [[-290,-184,30],[-216,-237,17],[181,-172,33],[239,-115,21],[191,21,34],[286,56,19],[-26,31,18]])gleam(px,py,r*(1+.21*Math.cos(4*t+px)),py<0?'#fffbd3':'#fff')
    c.restore()
  }
})()
