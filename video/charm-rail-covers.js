// Small illustrations for the charm balance experiment and the freight game.
;(() => {
  function brushes(c, ink) {
    c.lineCap=c.lineJoin='round'
    function shape(path,fill,stroke=ink,width=6) {
      const p=typeof path==='string'?new Path2D(path):path
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(p) }
      return p
    }
    function oval(x,y,rx,ry,...style) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return shape(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return shape(p,...style)
    }
    function gradient(y,h,...colors) {
      const g=c.createLinearGradient(0,y,0,y+h)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    return {shape,oval,box,gradient}
  }

  window.dangletag=(c,t)=>{
    c.save()
    const ink='#42254c'
    const {shape,oval,gradient}=brushes(c,ink)
    const angle=.38*Math.exp(-1.16*t)*Math.cos(5.8*t)
    const glitter=(x,y,r,fill)=>{
      c.save()
      c.translate(x,y)
      const s=r*(1+.18*Math.cos(4*t+x))
      c.scale(s,s)
      shape('M0 -29 Q4 -3 21 0 Q3 4 0 29 Q-3 4 -21 0 Q-4 -3 0 -29Z',fill,ink,4)
      c.restore()
    }
    oval(-75*Math.sin(angle),306,167,21,'#8054bd2a',null)
    glitter(237,-174,1.35,'#ffe961')
    glitter(284,-114,.59,'#fff')
    glitter(-244,-119,.87,'#ffbbde')
    glitter(-277,236,.97,'#fff')
    glitter(236,159,.78,'#b9fbff')

    // Fixed split ring. Only the links and the tag pivot below it.
    const chrome=gradient(-310,118,'#fff','#bbb7de','#f5faff','#b3aacf')
    oval(0,-245,64,64,null,ink,31)
    oval(0,-245,64,64,null,chrome,19)
    shape('M-61 -254 Q-54 -302 -6 -306 M49 -279 L55 -269',null,'#fff',7)
    shape('M59 -224 L38 -232 M64 -245 L43 -244',null,ink,4)
    c.translate(0,-181)
    c.rotate(angle)
    oval(0,22,15,37,null,ink,21)
    oval(0,22,15,37,null,'#bebcdb',11)
    shape('M-15 12 V28',null,'white',5)
    c.translate(0,246)
    const outline='M-35 -169 Q0 -235 35 -169 L79 -90 L173 -74 Q238 -63 191 -14 L123 53 L139 145 Q151 214 92 183 L0 137 L-92 183 Q-151 214 -139 145 L-123 53 L-191 -14 Q-238 -63 -173 -74 L-79 -90 Z'
    c.save()
    c.translate(0,11)
    shape(outline,'#af8ae0',ink,9)
    c.restore()
    shape(outline,gradient(-180,380,'#fcfcff','#dbfaff','#efe0ff','#fff'),ink,7)
    c.save()
    c.scale(.85,.85)
    const face=shape(outline,gradient(-150,330,'#fff48c','#ffcf36','#ff941e'),'#a3561d',6)
    c.save()
    c.clip(face)
    shape('M-200 -76 Q-88 -51 -69 -110 L1 -234 L53 -121 Q-14 -75 -21 -32 Q-59 49 -184 13Z','#fffcd281',null)
    shape('M-210 -40 L-103 49 L-116 148 L0 93 L111 152 L101 46 L215 -46 V209 H-210Z','#ff772e73',null)
    const light=-420+(t*325)%850
    c.translate(light,0)
    shape('M-120 200 L60 -210 H115 L-65 200Z M-41 200 L139 -210 H154 L-26 200Z','#ffffff55',null)
    c.restore()
    c.restore()
    shape('M-147 -37 L-88 -47 M-67 -60 L-46 -102 M-96 122 L-88 68',null,'#fffbd7',11)
    oval(-77,37,26,13,'#ff8e75',null)
    oval(77,37,26,13,'#ff8e75',null)
    shape('M-68 15 Q-55 -11 -40 15 M40 15 Q55 -11 68 15',null,ink,10)
    shape('M-23 34 Q0 42 23 34 Q16 73 0 71 Q-18 71 -23 34Z','#fc7783',ink,7)
    oval(0,-159,14,15,'#715781',ink,5)
    shape('M-1 -159 C31 -163 25 -204 3 -204',null,ink,21)
    shape('M-1 -159 C31 -163 25 -204 3 -204',null,'#c9c9ec',11)
    shape('M17 -190 Q20 -178 14 -172',null,'white',5)
    glitter(113,-23,.68,'white')
    c.restore()
  }

  window.freightrack=(c,t)=>{
    c.save()
    const ink='#143b47'
    const {shape,oval,box,gradient}=brushes(c,ink)
    const green=Math.cos(3.6*t)<.15
    oval(0,176,332,78,'#58844b31',null)
    shape('M-320 99 L-292 22 Q-246 -22 -202 -8 Q-121 -159 -29 -82 Q73 -196 168 -100 Q250 -85 277 -10 L324 108 Q284 198 121 198 L-233 198Z',
      gradient(-128,326,'#c1e478','#91ce80','#5db88a'),ink,6)
    shape('M-278 58 Q-129 -62 21 -26 Q118 -73 260 24 V138 H-278Z','#5da872',null)

    // Main line and siding split at the switch in the foreground.
    const branch='M-192 132 C-5 132 -70 230 152 230 H251'
    for(const d of [branch,'M-302 132 H311']) {
      shape(d,null,ink,44)
      shape(d,null,'#c48247',33)
      c.save()
      c.lineCap='butt'
      c.setLineDash([17,14])
      shape(d,null,ink,62)
      c.setLineDash([11,20])
      c.lineDashOffset=-3
      shape(d,null,'#e2a661',54)
      c.restore()
      shape(d,null,ink,28)
      shape(d,null,'#b2d3df',17)
      shape(d,null,'#426272',7)
    }
    for(const [x,y,s] of [[-42,-104,.82],[26,-131,1.1],[97,-98,.81],[291,-42,.72]]) {
      c.save()
      c.translate(x,y)
      c.scale(s,s)
      box(-8,0,16,94,3,'#aa753a')
      shape('M0 -60 L-43 9 H-26 L-56 62 H56 L26 9 H43Z','#208963',ink,6)
      shape('M0 -49 V54 H-44 L-14 3 H-31Z','#58c663',null)
      c.restore()
    }
    box(192,-158,28,195,4,'#d8e3dd')
    box(165,-244,82,163,37,'#28525a',ink,8)
    for(const [y,isGreen] of [[-199,false],[-126,true]]) {
      const color=isGreen?'#61ffb7':'#ff624e'
      oval(206,y,27,27,isGreen===green?color:'#193444',ink,5)
      if(isGreen===green)oval(198,y-9,8,6,'#fff',null)
    }
    const offset=10*Math.sin(2.6*t)
    c.translate(-offset,0)
    for(let i=0;i<3;i++){
      const u=(t*.64+i/3)%1
      c.save()
      c.globalAlpha*=Math.sin(u*Math.PI)**.58
      oval(-240+u*146,-110-u*160,15+33*u,14+25*u,'#fff',ink,5)
      c.restore()
    }
    function wheel(x,r) {
      const y=113-r
      oval(x,y,r,r,'#456272',ink,6)
      oval(x,y,r*.54,r*.54,'#e9e9cd',ink,4)
      const a=offset/r
      oval(x-r*.34*Math.sin(a),y+r*.34*Math.cos(a),4,4,ink,null)
    }
    box(-241,60,506,19,8,'#67767e')
    for(const [i,[base,top]] of [['#f55539','#ff9d74'],['#ffb82b','#fff68a'],['#4374de','#8acaff']].entries()){
      c.save()
      c.translate(-79+i*133,0)
      box(0,-23,115,89,10,gradient(-23,89,top,base),ink,7)
      box(-5,-34,125,22,7,top)
      for(const x of [23,45,67,89])shape('M'+x+' 6v39',null,ink+'6b',6)
      box(-3,58,121,16,5,base)
      wheel(22,23)
      wheel(92,23)
      c.restore()
    }
    // Toy locomotive with two coupled driving wheels.
    box(-263,-99,44,98,6,'#1e6276')
    box(-275,-114,68,29,8,'#f5b343')
    box(-297,-39,147,104,34,gradient(-39,104,'#69ddcd','#149987','#067678'),ink,7)
    box(-292,-16,35,44,10,'#ffde5e')
    box(-201,-107,91,163,9,'#35b7ac',ink,7)
    box(-185,-87,59,62,9,'#b1f0fb')
    shape('M-176 -53 L-155 -77 M-155 -48 L-139 -65',null,'#fff',7)
    box(-213,-127,115,28,9,'#ff6746')
    box(-309,43,212,31,10,'#ef6736')
    wheel(-256,35)
    wheel(-158,35)
    const x=-256-15*Math.sin(offset/35), y=78+15*Math.cos(offset/35)
    box(x-8,y-8,114,16,8,'#e9b355',ink,5)
    oval(x,y,4,4,ink,null)
    oval(x+98,y,4,4,ink,null)
    c.restore()
  }
})()
