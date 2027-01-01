// Editable opening and closing artwork. The timeline is the only clock.
;(() => {
  function brushes(c,ink) {
    c.lineJoin=c.lineCap='round'
    function paint(p,fill,stroke=ink,w=7) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.strokeStyle=stroke; c.lineWidth=w; c.stroke(p) }
    }
    const path=(d,...colors)=>paint(new Path2D(d),...colors)
    const line=(d,stroke=ink,w=5)=>path(d,null,stroke,w)
    function box(x,y,w,h,r,...colors) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...colors)
    }
    function oval(x,y,rx,ry,...colors) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      paint(p,...colors)
    }
    function group(x,y,angle,fn) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      fn()
      c.restore()
    }
    function gradient(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shine(x,y,t) {
      group(x,y,0,()=>{
        const s=1+.25*Math.sin(t*4+x)
        c.scale(s,s)
        path('M0 -23Q4 -4 19 0Q3 4 0 23Q-3 4 -19 0Q-4 -4 0 -23Z','#ffdb58',ink,4)
      })
    }
    return {path,line,box,oval,group,gradient,shine}
  }

  window.beatdots=(c,t)=>{
    c.save()
    const ink='#261747'
    const {path,line,box,oval,group,gradient,shine}=brushes(c,ink)
    // 12 positions per cycle. Both pads only light together on the first one.
    const tick=(t*5)%12
    const pads=[
      {side:-1,every:4,lit:'#ffb164',base:'#db5079',rim:'#ffc298'},
      {side:1,every:3,lit:'#72ffea',base:'#209aba',rim:'#b6fff6'}
    ]
    oval(0,231,301,42,'#41226d26',null)
    box(-294,-80,588,317,54,'#574883',ink,10)
    box(-294,-104,588,314,54,gradient(0,-104,0,210,'#faf6ff','#c9aeff','#9373d1'),ink,9)
    line('M-271 4V-50Q-271 -85 -235 -85H230Q273 -85 273 -45V2','#ffffff99',9)
    for(const {side,every,lit,base,rim} of pads) {
      const phase=(tick%every)/every
      const strike=Math.pow(Math.cos(phase*Math.PI),10)
      group(side*134,-10,0,()=>{
        // Cushioned pads compress on each tap.
        oval(0,26,115,70,'#453461',ink,8)
        oval(0,12+strike*8,109,65,base,ink,7)
        oval(0,-5+strike*15,109,65,gradient(0,-69,0,60,rim,lit,base),ink,7)
        oval(0,-5+strike*15,89,47,null,'#fff9',5)
        c.save()
        c.globalAlpha=strike
        oval(0,9,81,44,'#ffffff94',null)
        line('M-105 -45l-20 -15M-83 -63l-14 -23M105 -45l20 -15M83 -63l14 -23',ink,7)
        c.restore()
        // Mirrored hands with one extended finger.
        group(0,10-45*Math.sin(Math.PI*phase),side*.13,()=>{
          c.scale(-side,1)
          path('M-57 -162L42 -162Q76 -147 79 -122L103 -79Q113 -51 91 -48Q79 -46 61 -71L48 -83V-23C48 7 10 7 9 -20V-77Q-11 -57 -29 -78Q-55 -67 -66 -91Q-91 -89 -91 -114Q-90 -143 -57 -162Z',
            gradient(0,-156,-2,-14,'#fff0cd','#ffc59c','#ffa779'),ink,8)
          line('M9 -77V-105M-29 -78V-108M-66 -91V-113M48 -83V-104',ink,6)
          line('M20 -26V-62M-66 -131Q-56 -142 -41 -143','#fff1d6',8)
          box(-69,-202,129,55,18,base,ink,8)
          box(-61,-194,113,26,11,lit,null)
          oval(29,-175,9,9,'#fffce3',ink,4)
        })
      })
    }
    box(-267,94,534,96,29,'#302148',ink,6)
    for(let i=0;i<12;i++) {
      const x=-231+42*i
      const active=i===Math.floor(tick)
      if(active) box(x-18,100,36,84,16,'#fef2b0',null)
      for(const [row,{every,lit}] of pads.entries()) {
        const on=i%every===0, y=122+40*row
        const r=on?15:7
        oval(x,y,r,r,on?lit:'#726492',active?ink:null,4)
        if(on)oval(x-4,y-4,5,4,'#fff9',null)
      }
    }
    shine(0,-191,t)
    shine(-287,-151,t)
    shine(298,-113,t)
    c.restore()
  }

  window.seedstrip=(c,t)=>{
    c.save()
    const ink='#293920'
    const {path,line,box,oval,group,gradient,shine}=brushes(c,ink)
    oval(-5,241,306,35,'#52631628',null)
    // A folded seed packet with a carrot printed on the front.
    group(-117,-64,-.23+.022*Math.sin(t*2.3),()=>{
      box(-139,-184,278,346,15,gradient(0,-180,0,162,'#fffcd7','#ffde84'),ink,9)
      box(-135,-180,270,55,11,'#559446',null)
      line('M-138 -125H138',ink,6)
      line('M-108 -160H-53M58 -160H108','#a8cf67',6)
      box(-26,-164,52,20,10,'#f2f6d9',ink,5)
      oval(0,16,114,115,'#ffffe9','#638e36',5)
      group(-3,32,.51,()=>{
        for(const angle of [-.83,0,.83])group(0,-53,angle,()=>{
          path('M0 2C-4 -11 -35 -19 -21 -38C-31 -53 -16 -59 -14 -58C-13 -85 19 -85 15 -59Q33 -52 20 -36Q32 -19 0 2Z',
            angle?'#81c344':'#439348',ink,5)
          line('M0 -1V-48',ink,4)
        })
        path('M-56 -15C-62 -78 60 -78 56 -15Q49 36 9 118Q0 133 -9 118Q-50 33 -56 -15Z',
          gradient(-50,0,53,0,'#ffb527','#ff7e1f','#e54814'),ink,8)
        line('M-40 -14Q-43 -33 -18 -39M-33 3L-29 16','#ffdb69',9)
        line('M54 -12H26M-44 32H-18M34 53H14M-21 82H-5','#a93b17',6)
      })
    })
    // A new sprout sways above a terracotta pot.
    group(161,3,0,()=>{
      group(0,-15,.066*Math.sin(2.7*t),()=>{
        line('M0 24Q-16 -38 8 -113',ink,14)
        line('M0 24Q-16 -38 8 -113','#7aba46',5)
        for(const side of [-1,1])group(side===1?-1:-5,side===1?-89:-58,.17*side,()=>{
          c.scale(side,1)
          path('M0 0Q-7 -91 118 -86Q100 11 0 0Z',gradient(27,-80,74,0,'#bfdf60','#6bb841','#338142'),ink,8)
          line('M3 -2Q31 -39 85 -65M36 -34L39 -57M53 -45L76 -43',ink,5)
        })
      })
      path('M-96 0H96L79 123H-79Z',gradient(-96,0,97,0,'#e5753c','#ffb465','#c65e31'),ink,8)
      box(-111,-18,222,53,14,'#f68d48',ink,8)
      line('M-93 -2H37M-71 53L-68 76','#ffcf81',8)
    })
    // Twelve seed locations exactly half a pitch from the strip's edges.
    group(0,169,.024,()=>{
      box(-300,-65,600,127,16,'#c98735',ink,8)
      box(-300,-77,600,126,16,gradient(0,-77,0,50,'#fffcdf','#ffeea7','#ffd06a'),ink,8)
      box(-276,-56,552,63,8,'#fffdf3',ink,5)
      for(let i=0;i<=60;i++) {
        const x=-276+9.2*i
        line('M'+x+' 46v-'+(i%5===0?29:12),ink,i%5===0?5:3)
      }
      for(let i=0;i<12;i++) {
        const x=-253+46*i
        const jump=Math.max(0,1-Math.abs((t*4)%13-i-1))
        oval(x,-24,13,13,'#7652262e',null)
        group(x,-25-34*jump*jump,(i%2?.4:-.45)+jump*.35,()=>{
          oval(0,0,10,15,'#985327',ink,5)
          line('M-3 -7L-4 0','#f4c389',4)
        })
      }
    })
    shine(-291,-212,t)
    shine(88,-227,t)
    shine(286,30,t)
    c.restore()
  }
})()
