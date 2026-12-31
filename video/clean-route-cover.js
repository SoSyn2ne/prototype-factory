// Cleaning crew on its way between two bookings.
;(() => {
  window.cleanride = (c,t) => {
    c.save()
    c.lineCap = c.lineJoin = 'round'
    const ink='#103f4c', teal='#00a79c', gold='#ffbb38'
    function group(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function shape(p,fill,stroke=ink,size=7) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=size; c.stroke(p) }
    }
    const path=(d,...style)=>shape(new Path2D(d),...style)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      shape(p,...style)
    }
    function dot(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      shape(p,...style)
    }
    function gradient(y,h,from,to) {
      const g=c.createLinearGradient(0,y,0,y+h)
      g.addColorStop(0,from)
      g.addColorStop(1,to)
      return g
    }
    function glint(x,y,size,phase) {
      group(x,y,.16*Math.sin(phase+t*3),()=>{
        const s=size*(1+.18*Math.sin(phase+4*t))
        c.scale(s,s)
        path('M0 -28 Q4 -4 23 0 Q4 3 0 28 Q-4 4 -23 0 Q-4 -4 0 -28Z','#ffdf66',ink,4)
      })
    }
    dot(0,239,299,33,'#21506f1c',null)
    dot(10,234,240,20,'#21506f24',null)
    // Low-contrast skyline with a route drawn between the two pins.
    for (const [x,y,w] of [[-308,-32,88],[-88,-110,66],[36,-114,82],[106,-166,74],[187,-68,92]]) {
      box(x,y,w,146,7,'#addce7','#79bdcd',4)
      for (let i=0;i<3;i++) for (let j=0;j<2;j++) {
        box(x+12+j*w/2,y+15+29*i,12,15,2,'#edffff',null)
      }
    }
    const route='M-22 -108 C-31 -300 109 -295 99 -220 C90 -149 224 -244 241 -66'
    line(route,'#faffff',19)
    c.save()
    c.setLineDash([12,19])
    c.lineDashOffset=-52*t
    line(route,'#007980',10)
    c.restore()
    for (const [x,y,color] of [[-22,-106,teal],[241,-66,'#ff8043']]) {
      dot(x,y+3,27,7,'#2868714d',null)
      group(x,y-9-6*Math.sin(3.7*t+x),0,()=>{
        path('M0 0 C-12 -13 -49 -47 -49 -78 A49 49 0 1 1 49 -78 C49 -47 12 -13 0 0Z',color)
        dot(0,-78,20,20,'#fffdf6',ink,6)
        line('M-35 -82 Q-32 -106 -10 -111','#ffffffb0',6)
      })
    }
    // Squeegee, cloth and spray bottle ride together on the rear rack.
    group(-6+7*Math.sin(2.7*t),2.8*Math.cos(8*t),0,()=>{
      group(-164,-58,-.3+.035*Math.sin(5*t),()=>{
        box(-12,-191,24,186,10,gold)
        box(-33,-190,66,37,13,teal)
        box(-80,-217,160,42,10,'#eaffff')
        box(-82,-218,164,12,6,ink)
        line('M-63 -192 H62','#5bafbe',6)
      })
      group(-119,-74,.14+.035*Math.cos(5*t),()=>{
        path('M-25 -109 L-10 -146 H27 V-108 Q50 -83 50 -53 V11 H-43 V-57 Q-43 -78 -25 -109Z',
          gradient(-112,95,'#c6ffeb','#41c9c7'))
        path('M-9 -144 Q-30 -109 -51 -110 L-33 -155Z','#fa933e',ink,5)
        path('M-60 -176 H23 Q43 -176 43 -151 L28 -142 H-55Z',gold)
        box(-66,-176,18,32,4,'#eaffff')
        box(-18,-144,51,23,5,'#fff9da',ink,5)
        dot(2,-66,20,20,'#e5fff9','#087777',4)
      })
      path('M-266 -114 H-56 L-79 -34 H-244Z','#ef822f')
      box(-273,-125,222,31,10,gold)
      line('M-249 -112 H-173','#fff3ae',6)
      // Rounded two-tone body with a raised windscreen and a sliding side door.
      path('M-272 167 V-41 Q-272 -86 -225 -86 H68 Q110 -86 122 -45 H151 Q181 -45 198 -22 L253 58 Q288 68 288 105 V168 Q288 189 267 189 H-250 Q-272 189 -272 167Z',
        gradient(-86,242,'#ffffff','#d0edf0'),ink,9)
      path('M-271 63 H250 Q286 70 286 107 V171 Q286 188 265 188 H-249 Q-271 188 -271 166Z',
        gradient(72,112,'#1fcabc','#00877d'),ink,7)
      path('M128 -21 H151 Q166 -21 177 -5 L214 40 H128Z',gradient(-18,61,'#479dc2','#b2f6ff'))
      line('M140 20 L157 -3 M158 26 L170 11','#f5ffff',6)
      line('M101 -30 V163','#185769',5)
      box(126,84,37,12,5,ink,null)
      box(253,87,37,28,9,'#ffe471',ink,6)
      box(-279,82,25,47,7,'#ff774e',ink,6)
      box(-283,154,582,38,14,'#387483',ink,7)
      line('M-254 166 H277','#85b5bc',5)
      for(const x of [-171,180]) {
        dot(x,184,59,59,'#153b4a')
        dot(x,184,37,37,'#a9d4db','#081f32',6)
        group(x,184,3*t,()=>{
          for(let i=0;i<4;i++) {
            dot(0,-24,5,5,'#487685',null)
            c.rotate(Math.PI/2)
          }
        })
        dot(x,184,12,12,'#f4ffff',ink,5)
      }
      // A half-hour wedge and moving hand mark the remaining time.
      group(-51,44,0,()=>{
        dot(0,7,112,112,'#084d5c66',null)
        dot(0,0,111,111,gradient(-103,215,'#ffdb65','#f39a29'),ink,8)
        dot(0,0,90,90,'#fffff2',ink,6)
        path('M0 -84 A84 84 0 0 1 0 84Z','#b6f0db',null)
        for(let i=0;i<12;i++) group(0,0,i*Math.PI/6,()=>{
          line(i%3?'M0 -77V-71':'M0 -78V-65',ink,i%3?4:7)
        })
        const turn=1-Math.pow(1-Math.min(1,Math.max(0,t/1.65)),3)
        line('M0 0L-37 -24',ink,12)
        group(0,0,turn*Math.PI,()=>line('M0 0V-57','#ec602a',10))
        dot(0,0,10,10,gold,ink,6)
      })
      glint(-203,1,1.14,0)
      glint(-168,-31,.58,2)
    })
    glint(285,14,.93,3)
    glint(160,-250,.88,1)
    c.restore()
  }
})()
