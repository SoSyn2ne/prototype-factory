// Canvas props in a 760px square. Only the two named draw functions are public.
(() => {
  const heart = 'M0 40 C-12 29 -55 3 -47 -24 C-41 -46 -12 -47 0 -24 C13 -47 41 -46 47 -24 C55 3 12 29 0 40Z'
  function pen(c) {
    const at = (x,y,a,s,draw) => {
      c.save()
      c.translate(x,y); c.rotate(a); c.scale(s,s)
      draw()
      c.restore()
    }
    const path = (d,fill,stroke,w=1) => {
      const p = typeof d === 'string' ? new Path2D(d) : d
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=w; c.stroke(p) }
    }
    const disk = (x,y,r,...style) => {
      const p=new Path2D()
      p.arc(x,y,r,0,Math.PI*2)
      path(p,...style)
    }
    const grad = (x,y,u,v,...colors) => {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const shade = (y,blur,color,draw) => {
      c.save()
      c.shadowColor=color; c.shadowOffsetY=y; c.shadowBlur=blur
      draw()
      c.restore()
    }
    const gleam = (x,y,r,t) => at(x,y,.09*Math.sin(2*t),r*(1+.22*Math.cos(4*t)),()=>{
      path('M0 -1.4 Q.12 -.1 1 0 Q.12 .1 0 1.4 Q-.12 .1 -1 0 Q-.12 -.1 0 -1.4','#e09a3c')
    })
    return {at,path,disk,grad,shade,gleam}
  }

  window.dice = function dice(c,t) {
    const {at,path,disk,grad,shade,gleam}=pen(c)
    const wave=Math.sin(t*2.7)
    c.save()
    c.scale(1.06,1.06)
    c.lineCap='round'; c.lineJoin='round'
    // A continuous street plan, projected onto three accordion folds.
    at(0,-4,-.13,.97,()=>{
      const map='M-300 -139 L-100 -215 L100 -156 L300 -231 V149 L100 224 L-100 165 L-300 241Z'
      shade(12,20,'#7e4a253d',()=>path(map,'#fffcf4','#c3935366',2))
      for(const [x,y,slope] of [[-300,-139,-.38],[-100,-215,.295],[100,-156,-.375]]) {
        c.save()
        c.transform(1,slope,0,1,x,y)
        c.beginPath(); c.rect(x===-300?12:0,12,x===-100?200:188,356); c.clip()
        c.translate(-x-300,0)
        c.fillStyle='#f0e2c6'; c.fillRect(0,0,600,380)
        path('M5 5 H160 L90 126 H0Z M250 385 L260 270 L368 236 L452 380Z M425 0 L455 103 L514 82 L548 0Z','#b5d4a6')
        for(let i=0;i<13;i++) {
          const a=i*64
          path('M'+a+' 0 l-166 380 M0 '+a+' l600 -140',null,'#fffdf5',9)
        }
        path('M-10 202 C120 270 215 -100 344 136 S526 151 620 189',null,'#8ecbcc',39)
        path('M0 380 L385 0 M276 0 L422 380 M426 380 L600 61',null,'#fffefa',14)
        c.setLineDash([9,15]); c.lineDashOffset=-30*t
        path('M43 294 Q180 380 197 167 C204 63 310 218 375 131 S456 24 506 93',null,'#be4035',7)
        c.translate(x+300,0)
        c.fillStyle=grad(0,0,200,0,...(x===-100?['#915d381c','#7744213a']:['#92532612','#ffffef4a']))
        c.fillRect(0,0,200,380)
        c.restore()
      }
      path('M-100 -215 V165 M100 -156 V224',null,'#a5704c45',2)
    })
    at(200,-218+8*wave,.13,.92,()=>{
      shade(8,9,'#6b221e52',()=>path('M0 63 C-15 46 -66 -1 -66 -40 A66 66 0 0 1 66 -40 C66 -1 15 46 0 63Z',
        grad(-42,-96,32,58,'#ff8663','#f8533e','#bc2930'),'#fffcf4',9))
      disk(0,-42,27,'#fffcf4')
    })
    // The projected cube edges also define each pip's local coordinates.
    function die(yaw,tilt,faces) {
      const cs=Math.cos(yaw), sn=Math.sin(yaw), p=Math.sin(tilt)
      const u=[cs,sn*p], v=[sn,-cs*p], w=[0,Math.cos(tilt)]
      const a=-100*(u[0]+v[0]), b=-100*(u[1]+v[1]+w[1])
      const face=(x,y,h,k,n,colors)=>{
        c.save()
        c.transform(...h,...k,x,y)
        const shape=new Path2D()
        shape.roundRect(3,3,194,194,25)
        path(shape,grad(12,8,158,202,...colors),'#ffd6b74a',3)
        const dots=n===1?[[100,100]]:[[46,46],[154,154]]
        if(n===3||n===5) dots.push([100,100])
        if(n>=4) dots.push([154,46],[46,154])
        if(n===6) dots.push([46,100],[154,100])
        for(const [x,y] of dots) at(x,y,0,n===1?1.28:1,()=>{
          const d=new Path2D(heart)
          if(k===v) c.scale(1,-1)
          const pip=(offset,color)=>at(0,offset,0,1,()=>n===1?path(d,color):disk(0,0,19,color))
          pip(2,'#ffb899'); pip(-3,'#a12a2d')
          pip(0,grad(0,-23,0,16,'#ffd6ae','#fffce9'))
        })
        c.restore()
      }
      c.save()
      c.translate(a,b)
      const edge=new Path2D()
      edge.moveTo(0,0)
      let x=0,y=0
      for(const [i,[dx,dy]] of [v,u,w,v,u].entries()) {
        const sign=i<3?1:-1
        x+=dx*167*sign; y+=dy*167*sign
        edge.lineTo(x,y)
      }
      edge.closePath()
      c.translate(-a*.165,-b*.165)
      const glaze=grad(0,-70,156,205,'#ff9983','#f2543d','#af202b')
      shade(15,22,'#6a242369',()=>path(edge,glaze,glaze,43))
      c.restore()
      face(a,b,u,w,faces[0],['#ff7965','#f74934','#e32c32'])
      face(a+200*u[0],b+200*u[1],v,w,faces[1],['#fa5e4b','#cb2731','#a61a28'])
      face(a,b,u,v,faces[2],['#ff6550','#ff8970','#ffab87'])
      disk(a+200*u[0],b+200*u[1],4,'#fff4de9c')
    }
    at(-156,-64+wave*13,-.44+.07*wave,.94,()=>die(.77-.11*wave,.59,[5,3,1]))
    at(126,104-wave*12,.16+.08*Math.cos(2.7*t),1.12,()=>die(.51+.12*wave,.45,[1,2,4]))
    gleam(-215,-262,23,t); gleam(318,-52,17,t+1); gleam(-98,280,20,t+2)
    c.restore()
  }

  window.guestbook = function guestbook(c,t) {
    const {at,path,disk,grad,shade,gleam}=pen(c)
    const sway=Math.sin(t*2.3)
    c.save()
    c.lineCap='round'; c.lineJoin='round'
    function daisy(x,y,r) {
      at(x,y,.22*sway,r,()=>{
        for(let i=0;i<9;i++) at(0,0,i*2*Math.PI/9,1,()=>{
          path('M0 0 C-6 -3 -16 -26 -3 -29 Q8 -34 9 -23 Q10 -10 0 0',
            grad(0,0,0,-29,'#f5b858','#fff0ce','#fffefa'),'#d28c573a')
        })
        disk(0,0,9,'#de8c39')
        for(let i=0;i<9;i++) disk(5*Math.cos(i*2.4),5*Math.sin(i*2.4),1.5,'#ffe990')
      })
    }
    function sprig(x,y,a,s) {
      at(x,y,a+.04*sway,s,()=>{
        path('M0 0 Q-28 -185 0 -321',null,'#888347',4)
        for(let i=0;i<7;i++) {
          const p=(i+1)/8
          at(-56*p*(1-p),-365*p+44*p*p,(i%2?1:-1)*(.97-.4*p),1-.27*p,()=>{
            path('M0 4 Q-48 -38 0 -92 Q40 -26 0 4',grad(-20,-78,28,0,'#bec880','#718257','#6b7545'))
            path('M0 0 Q-6 -28 0 -73',null,'#fdedb799',1.7)
          })
        }
        daisy(5,-327,1.1); daisy(-50,-232,1.25); daisy(29,-172,.87)
      })
    }
    sprig(-156,110,-.49,.95)
    sprig(138,92,.58,1.01)
    sprig(209,51,.26,.98)
    // The open back flap and the tucked, gold-edged writing paper.
    at(0,10,-.105+.018*sway,1,()=>{
      const back='M-265 -90 Q-265 -103 -254 -111 L-25 -287 Q0 -308 25 -287 L254 -111 Q265 -103 265 -90 V229 Q265 246 248 246 H-248 Q-265 246 -265 229Z'
      shade(13,22,'#882b4440',()=>path(back,grad(40,-276,-10,103,'#ffad98','#d76a61','#ad4954'),'#e37f73',2))
      path('M-251 -94 L-15 -275 Q0 -287 15 -275 L251 -94',null,'#ffd6aa',3)
      const rise=1-Math.pow(Math.max(0,1-t/1.35),3)
      at(0,64-79*rise+sway*4,.07-.04*rise,1,()=>{
        const paper=new Path2D()
        paper.roundRect(-220,-233,440,370,9)
        shade(2,16,'#8c3b4e50',()=>path(paper,grad(-114,-235,83,100,'#fffdf6','#fffaeb','#efcdae')))
        path('M-202 95 V-202 Q-189 -202 -189 -215 H189 Q189 -202 202 -202 V95',null,'#d29b65',2)
        path('M-57 -162 H-162 M57 -162 H162',null,'#deb27d',2)
        at(0,-160,.025*sway,.57,()=>path(heart,grad(-20,-38,20,40,'#fa8372','#c52c48')))
        // Looped ink strokes rather than type on the letter.
        const line='M-172 0 Q-138 -14 -126 -39 C-119 -61 -148 -31 -151 -15 C-159 18 -117 -12 -105 -21 C-127 -30 -139 11 -107 -14 Q-111 5 -86 -18 Q-94 -1 -76 -14 C-60 -29 -70 -30 -69 -4 Q-67 3 -40 -17 C-37 -39 -13 -55 -22 -34 C-31 -10 -63 20 -10 -18 Q-24 0 5 -18 C-5 8 40 -22 20 -21 Q8 -20 23 -8 Q40 -6 54 -24 Q39 -7 57 -11 Q73 -34 71 -17 Q87 -31 83 -15 C94 -11 116 -22 114 -47 C105 -45 91 -3 112 -15 Q129 -31 133 -15 Q141 -23 170 -23'
        at(0,-58,0,1,()=>path(line,null,'#744446',3.8))
        path('M-121 -33 Q-88 -8 -69 -31 C-87 -44 -107 -14 -78 -15 Q-66 -14 -48 -40 C-42 -53 -56 -45 -64 -18 C-67 -7 -39 -33 -35 -27 Q-41 -5 -16 -29 C3 -42 -19 -57 -24 -29 C-27 -8 5 -16 11 -30 Q20 -34 16 -22 C29 -34 44 -17 69 -38 Q88 -60 88 -44 C85 -22 19 -3 72 -21 Q93 -27 131 -25',null,'#955357',3.5)
      })
      path('M-265 -98 L13 99 L-255 244 Q-265 238 -265 225Z',grad(-230,-80,-120,230,'#ffd9c7','#f79986','#e4746a'),'#fff0cd',2)
      path('M265 -98 L-13 99 L255 244 Q265 238 265 225Z',grad(264,-74,134,235,'#fff0d7','#ffb9a0','#ea7771'),'#fff0cd',2)
      const front='M-263 238 L-26 64 Q0 46 26 64 L263 238 Q260 246 250 246 H-250 Q-260 246 -263 238'
      shade(-2,8,'#9c2b3b38',()=>path(front,grad(16,34,-8,255,'#ffe7ce','#ffb99e','#ff9e89'),'#ffe6c8',2))
      path('M-242 237 L0 66 L242 237',null,'#d7805c',2)
      // Satin bows threaded through the seal.
      for(const side of [-1,1]) {
        c.save(); c.scale(side,1)
        at(0,92,side*.07+.023*sway,1,()=>{
          const red=grad(42,1,51,133,'#9e173d','#f35764','#bd2047','#ff746d')
          shade(5,8,'#7b153438',()=>{
            path('M0 -9 C77 32 68 169 176 129 L157 161 L185 181 C59 210 58 63 0 27Z',red)
            path('M34 -4 C68 -58 154 -74 153 -25 L149 20 C146 50 65 24 31 17Z',grad(0,-56,0,37,'#ad143a','#ff746e','#df364e','#9b1632'))
          })
          path('M45 10 C92 -4 146 -21 148 10 C151 39 71 20 45 10','#8b1231')
          path('M42 -2 Q123 -72 146 -35 M55 12 C113 26 158 40 149 1',null,'#ffaf8ba6',2)
          path('M38 39 C80 86 80 183 161 163',null,'#ffb4989c',2)
        })
        c.restore()
      }
      at(0,97,-.04,1,()=>{
        const wax=new Path2D()
        for(let i=0;i<150;i++) {
          const a=i*Math.PI/75
          const r=77+2*Math.sin(7*a)+3*Math.cos(11*a)
          wax.lineTo(Math.cos(a)*r,Math.sin(a)*r)
        }
        wax.closePath()
        shade(6,10,'#79203d99',()=>path(wax,grad(-51,-51,48,54,'#ff9481','#ce183d','#8a0f2f')))
        disk(0,0,62,grad(0,-65,0,64,'#971030','#de1e35','#f05848'),'#ff9c7b',3)
        disk(0,0,54,null,'#8e102b',2)
        at(0,5,0,.89,()=>path(heart,'#8e1332'))
        at(0,1,0,.89,()=>path(heart,grad(0,-47,0,45,'#ff9a79','#f84848','#ae0c2e'),'#ffb38e',1))
      })
    })
    gleam(-257,-263,18,t); gleam(323,161,19,t+.4); gleam(-310,91,15,t+1.2)
    c.restore()
  }
})()
