// Lettering is supplied by series.js. Both pictures use only the film clock.
;(() => {
  function pen(c,ink) {
    c.lineCap=c.lineJoin='round'
    function paint(p,fill,stroke=ink,width=7) {
      if(fill){c.fillStyle=fill; c.fill(p)}
      if(stroke){c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p)}
      return p
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const line=(d,color=ink,width=7)=>path(d,null,color,width)
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function place(x,y,a,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function shade(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function gleam(x,y,size,t) {
      place(x,y,.09*Math.sin(t*4+x),()=>{
        const s=size*(1+.18*Math.sin(5*t+y))
        c.scale(s,s)
        path('M0 -26Q5 -4 22 0Q4 4 0 26Q-5 4 -22 0Q-4 -4 0 -26Z','#ffda5b',ink,4)
      })
    }
    return {path,line,box,oval,place,shade,gleam}
  }

  window.citrusjug=(c,t)=>{
    c.save()
    const ink='#163c2d'
    const {path,line,box,oval,place,shade,gleam}=pen(c,ink)
    function slice(x,y,r,angle) {
      place(x,y,angle,()=>{
        c.scale(r/80,r/80)
        oval(0,0,80,80,'#ffd329')
        oval(0,0,68,68,'#fffbd6',null)
        for(let i=0;i<8;i++)place(0,0,i*Math.PI/4,()=>{
          path('M-18 -56Q0 -63 18 -56Q24 -54 20 -45L5 -10Q0 -2 -5 -10L-20 -45Q-24 -54 -18 -56Z',
            i%2?'#ffca23':'#ffb321',null)
          line('M-11 -47L-8 -36','#fff793',5)
        })
      })
    }
    function leaves(x,y,angle) {
      place(x,y,angle,()=>{
        for(const side of [-1,1])place(0,0,side*.74,()=>{
          path('M0 0Q-55 -37 -5 -103Q48 -56 0 0Z',side===1?'#42b76c':'#8ecf48')
          line('M0 -3L-2 -65M-1 -32L14 -52',ink,4)
        })
      })
    }
    oval(0,237,310,43,'#71580c24',null)
    place(-5,190,-.04,()=>{
      c.transform(1,0,-.34,.58,0,0)
      const mat=box(-271,-104,540,208,23,'#fff9e2',ink,6)
      c.clip(mat)
      for(let i=-6;i<6;i++)box(i*47,-106,24,212,0,'#35997355',null)
      for(let i=-2;i<3;i++)box(-275,i*47-13,551,24,0,'#35997355',null)
    })
    oval(-25,182,233,44,'#344b283b',null)
    // Glass handle and the mint garnish behind the rim.
    const handle='M99 -138C295 -166 248 72 126 86'
    line(handle,ink,52)
    line(handle,'#a5dfd5',37)
    line('M146 -136C251 -122 222 20 146 62','#faffff',12)
    leaves(22,-174,.1+.06*Math.sin(4*t))
    const jug=path('M-226 -178Q-222 -195 -188 -195H105Q134 -195 127 -167L112 -102C104 -62 177 88 142 169C125 211 -124 211 -149 169C-183 112 -132 -20 -137 -93Q-140 -140 -226 -178Z',
      shade(-165,0,158,0,'#91cdc7','#e2fffa','#fffef0','#9ce0dc'),ink,9)
    oval(-43,-181,164,15,'#b9e8d8',ink,5)
    c.save()
    c.clip(jug)
    // The rising surface carries two fruit slices and a stream of bubbles.
    const level=-62+20*Math.cos(2.8*t)
    place(0,level,0,()=>{
      box(-184,0,368,302,0,shade(0,0,0,239,'#fff378','#ffd834','#ffa21b'),null)
      oval(-9,0,149,22,'#fff8a3','#ec9a16',5)
      slice(31,75,65,.27*t)
      slice(-81,162,73,-.47*t)
    })
    for(let i=0;i<14;i++){
      const y=170-((i*49+t*59)%(162-level))
      oval(-115+(i*37)%224+5*Math.sin(t*5+i),y,4+i%5,4+i%5,'#ffffe5cd',null)
    }
    line('M-104 -110Q-102 -53 -122 30 M-127 53L-130 80','#fff',14)
    line('M99 -7Q132 89 119 142','#fffee290',15)
    line('M-150 155Q2 194 154 155','#fdfbcec4',11)
    for(let i=0;i<5;i++)place(110,-74+i*46,0,()=>line('M0 0H'+(i%2?-25:-47),ink,6))
    c.restore()
    c.strokeStyle=ink; c.lineWidth=9; c.stroke(jug)
    // Single serving with a striped straw, plus a fresh lemon wheel.
    place(205,133,.069,()=>{
      oval(0,111,88,16,'#583d1033',null)
      const straw='M4 63L19 -164L55 -199'
      line(straw,ink,27)
      line(straw,'#fff',15)
      for(let i=0;i<6;i++)place(17-i*2,-147+i*28,.07,()=>line('M-4 -2L5 2','#ee6848',7))
      path('M-85 -96H85L63 92Q58 116 -58 102Z','#bcf4edc9')
      path('M-69 -50H69L55 82Q0 94 -54 82Z',shade(0,-50,0,82,'#fff26b','#ffb625'),null)
      oval(0,-50,68,10,'#fff6b2','#ec9a16',4)
      oval(0,-96,85,11,'#eaffff8f',ink,5)
      line('M-55 -71L-43 32','#fff',11)
      slice(65,-91,48,-.2+.05*Math.cos(t*4))
    })
    leaves(-207,113,-.73+.06*Math.sin(t*3))
    slice(-187,161,95,.08*Math.sin(t*4))
    gleam(-272,-56,1.12,t)
    gleam(216,-211,1.03,t)
    gleam(-124,-251,.68,t)
    c.restore()
  }

  window.stagetape=(c,t)=>{
    c.save()
    const ink='#291942'
    const {path,line,box,oval,place,shade,gleam}=pen(c,ink)
    oval(0,244,319,40,'#57347a26',null)
    box(-263,-250,526,396,25,shade(0,-243,0,141,'#201744','#513b91','#b37ae9'),ink,9)
    path('M-254 121H254L310 209V230Q310 253 282 253H-282Q-310 253 -310 230V209Z','#4f285d',ink,9)
    path('M-254 100H254L310 209Q313 224 291 224H-291Q-313 224 -310 209Z',shade(0,100,0,224,'#9068b1','#dfadfa'),ink,8)
    line('M-263 140H263M-282 181H282M0 102V222M-239 105L-279 219M239 105L279 219','#58327f80',4)
    for(let i=-5;i<=5;i++)oval(53*i,239,6,6,'#ffe072',null)
    for(const side of [-1,1]) {
      // Two lamps pan towards a matching pair of stage marks.
      const x=side*123
      const light=x+23*Math.sin(t*3+side)
      place(0,0,0,()=>{
        const g=shade(0,-192,0,150,'#ffe8a765','#fffdcb28','#fff6bea3')
        path('M'+(side*61-22)+' -198L'+(light-106)+' 128H'+(light+106)+'L'+(side*61+22)+' -198Z',g,null)
        oval(light,127,106,27,'#fff2b39c',null)
      })
      place(0,0,0,()=>{
        c.scale(side,1)
        path('M249 -248H123C130 -154 166 -74 225 -24Q172 25 182 103Q213 89 230 110Q257 94 288 104L277 -213Q272 -246 249 -248Z',
          shade(166,0,285,0,'#932051','#ed567b','#a92555','#fa7790'),ink,7)
        line('M162 -206Q186 -90 234 -46M246 -42Q220 6 219 72','#ff97a5',8)
        line('M208 -202Q216 -115 254 -45M260 -28Q244 22 253 72','#7f214e',6)
        path('M213 -43L283 -39L280 -8L211 -13Z','#ffc151')
        line('M225 -32L272 -29','#fff095',5)
        path('M0 -256H255Q192 -106 0 -228Z','#ca2e62',ink,8)
        line('M29 -231Q158 -181 220 -234','#fb8796',7)
      })
      place(side*61,-219,-side*.21+.08*Math.sin(3*t+side),()=>{
        box(-32,-28,64,50,9,'#4e4a78')
        box(-39,5,78,28,8,'#ffcf64')
        line('M-23 18H21','#fffbd4',7)
      })
      // Floor and stand get the same hand-drawn numeral at the same instant.
      const pop=1+.12*Math.sin(t*4+side)
      function tag(y,s) {
        place(x,y,0,()=>{
          c.scale(s,s)
          box(-44,-35,88,70,12,'#ed3153',ink,7)
          line(side<0?'M-12 -11L3 -22V21M-10 21H16':'M-14 -11C-13 -28 19 -27 15 -9Q13 1 -15 21H17','#fff9ef',10)
        })
      }
      oval(x,130,76,18,'#34194d45',null)
      place(x,0,0,()=>{
        box(-9,-76,18,199,5,'#b7d1ee')
        box(-55,104,110,33,15,'#60548b')
        line('M-36 115H31','#b8c7f6',6)
        place(0,-81,side*.58+.055*Math.sin(4*t+side),()=>{
          c.scale(-side,1)
          path('M-86 -19L41 -32V32L-86 19Z',shade(0,-27,0,29,'#d5daf1','#6976a3','#363359'),ink,8)
          line('M-71 -7L15 -14','#eefbff',6)
          box(-13,-11,31,19,6,'#181d37',ink,4)
          const head=oval(53,0,47,50,shade(28,-45,67,42,'#fff9ff','#c2d5ec','#7482ac'),ink,8)
          c.clip(head)
          for(let i=-2;i<=2;i++) {
            line('M-2 '+i*15+'h110M'+(54+i*15)+' -61v119','#3534598a',3)
          }
          line('M51 -54V54',ink,9)
          line('M25 -19Q30 -31 39 -32','#fff',7)
        })
      })
      tag(31,pop)
      tag(182,.88*pop)
    }
    gleam(-294,-118,.8,t)
    gleam(290,-267,1.04,t)
    gleam(1,-121,.79,t)
    gleam(-287,24,.69,t)
    c.restore()
  }
})()
