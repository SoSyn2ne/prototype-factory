// A dollhouse grocer's shelf. The turned corner catches the light as the sticker lifts.
window.shelf = (c, t) => {
  c.save()
  c.lineCap = c.lineJoin = 'round'
  const group = (x,y,a,s,draw) => {
    c.save()
    c.translate(x,y)
    c.rotate(a)
    c.scale(s,s)
    draw()
    c.restore()
  }
  function paint(p,fill,line,w) {
    if (fill) { c.fillStyle=fill; c.fill(p) }
    if (line) { c.strokeStyle=line; c.lineWidth=w; c.stroke(p) }
  }
  const path = (d,...colors) => paint(new Path2D(d),...colors)
  function oval(x,y,w,h,...colors) {
    const p=new Path2D()
    p.ellipse(x,y,w,h,0,0,2*Math.PI)
    paint(p,...colors)
  }
  function rect(x,y,w,h,r,...colors) {
    const p=new Path2D()
    p.roundRect(x,y,w,h,r)
    paint(p,...colors)
  }
  function light(x,y,a,b,...colors) {
    const g=c.createLinearGradient(x,y,a,b)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const berry=['#ff9362','#ee4541','#992042']
  const pear=['#c4e779','#65ac63','#216c54']
  const sky=['#a5eee4','#48b7c2','#265d7f']
  const citrus=['#ffeb7d','#ffb324','#d35923']
  const vanilla='#fff8d9'
  const sway=Math.sin(3*t)
  const grain=light(-255,0,252,0,'#d17e34','#fed079','#c27033','#fece7c','#e59543')
  function wood(y) {
    group(0,y,0,1,()=>{
      rect(-263,-3,530,43,9,'#8c4328')
      rect(-268,-9,530,43,9,light(0,-9,0,34,'#ffedac','#ffc971','#db8035'))
      path('M-256 5H248M-255 29H250',null,'#b0602e9a',3)
      for(let i=0;i<6;i++) {
        group(-244+i*77,14+i%3*3,0,1,()=>path('M0 0q17-3 29 0t24 0',null,'#fff1b968',2))
      }
      for(const x of [-229,228]){
        oval(x,18,6,6,'#a44d2a')
        oval(x-1,16,4,4,'#ffd78c')
      }
    })
  }
  function fruit(color) {
    oval(0,3,14,14,light(-8,-10,8,15,...color))
    path('M0-8Q-14-7-14-19Q-3-19 0-8M0-8Q2-18 12-16Q10-8 0-8','#358557')
    oval(-5,-2,3,3,'#fff4bd')
  }
  function bottle(x,y,color,label) {
    group(x,y,0,1,()=>{
      oval(0,1,39,7,'#70312881')
      const body='M-29-6V-80Q-29-95-13-106V-140H13V-106Q29-95 29-80V-6Q29 1 21 1H-21Q-29 1-29-6Z'
      path(body,light(-29,0,29,0,color[2],color[0],color[1],color[2]),'#fff7c7',2)
      rect(-17,-146,34,17,5,light(-17,0,17,0,'#bf643b','#fff4a6','#ea983d','#a84029'))
      for(let i=-12;i<16;i+=6)rect(i,-143,2,10,1,'#8d441b66')
      rect(-29,-74,58,53,4,light(-29,0,29,0,'#dcb372','#fffcea',vanilla,'#e8b97d'))
      group(0,-47,0,1,()=>fruit(label))
      path('M-20-82Q-21-89-8-101M-21-67V-37',null,'#fff9d5b8',5)
      path('M-22-8H20',null,'#ffe5ae77',4)
    })
  }
  function pack(x,y,color) {
    group(x,y,0,1,()=>{
      path('M-37 0L-32-110L-18-137H29L41-109L43-4L34 0Z',color[2])
      path('M-36 0L-34-110H29L35 0Z',light(-37,0,33,0,...color))
      path('M-34-110L-18-137H29V-110Z',color[0])
      path('M-29-106H27M-28-11H30',null,vanilla,3)
      oval(0,-60,25,27,vanilla)
      group(0,-60,-.2,1.1,()=>fruit(berry))
      for(let i=-24;i<=25;i+=9)oval(i,-20,2,2,vanilla)
    })
  }
  function jam(x,y,color) {
    group(x,y,0,1,()=>{
      oval(0,1,59,8,'#86301177')
      rect(-47,-91,94,91,17,light(-47,0,47,0,color[2],color[0],color[1],color[2]),'#fff1c5',2)
      rect(-43,-65,86,47,8,light(-45,0,45,0,'#fad194','#ffffee','#f9dda3'))
      group(0,-40,0,1,()=>fruit(color))
      rect(-47,-106,94,22,6,light(0,-106,0,-84,vanilla,'#edca92'))
      for(let i=-40;i<=40;i+=16)rect(i-4,-106,8,21,2,berry[1])
      path('M-36-74V-28M-32-12Q-25-8-16-10',null,'#fff9ddaa',5)
    })
  }
  group(0,253,-.04,1,()=>{
    c.scale(1,.125)
    const shadow=c.createRadialGradient(0,0,0,0,0,313)
    shadow.addColorStop(0,'#8a392e77')
    shadow.addColorStop(1,'#b3461b00')
    oval(0,0,315,315,shadow)
  })
  group(-20,-8,-.059,1,()=>{
    rect(-245,-237,510,503,19,'#94432b')
    rect(-252,-244,503,501,16,grain)
    for(const y of [-165,51]){
      rect(-213,y,424,185,2,light(0,y,0,y+185,'#76302b','#ba673a','#e6a555'))
      for(let x=-150;x<206;x+=57) rect(x,y,4,185,2,'#70262532')
    }
    for(const side of [-1,1]){
      rect(side*230-15,-206,32,450,6,light(side*230-15,0,side*230+17,0,'#ffdf94','#eea650','#b9662b'))
    }
    wood(218)
    jam(-149,207,berry)
    jam(-36,207,citrus)
    jam(78,207,pear)
    wood(13)
    bottle(-167,3,pear,pear)
    bottle(-97,3,citrus,citrus)
    bottle(-26,3,berry,berry)
    pack(57,1,sky)
    pack(146,1,citrus)
    // Each scallop has an individual seam and rounded hem.
    group(0,-184,0,1,()=>{
      rect(-250,-13,508,62,17,'#722c2d54')
      for(let i=-4;i<=4;i++){
        const left=(i-.5)*62, right=left+62
        const colors=i%2 ? ['#fffdeb','#fff6da','#ffdf99'] : ['#ff997d','#ff5352','#c1283b']
        path('M'+left+' 0 L'+left*.87+' -72H'+right*.87+'L'+right+' 0Z',light(0,-72,0,0,...colors))
        group(i*62,0,0,1,()=>{
          path('M-31-2H31V10A31 30 0 0 1-31 10Z',light(0,-3,0,41,...colors))
          path('M-26 10A26 24 0 0 0 26 10',null,'#fff5ce88',3)
        })
      }
    })
  })
  // Rounded label with a curled paper corner and a hand-coloured strawberry.
  group(184,148+4*sway,.125+.04*sway,1,()=>{
    const label='M-119-90Q-119-121-89-121H87Q119-121 119-88V40L43 119H-90Q-119 119-119 89Z'
    group(2,8,0,1,()=>path(label,'#81342759'))
    path(label,light(-110,-120,110,114,'#fffdf0','#fffdde','#ffd58f'),'#fffefa',10)
    group(-7,-5,-.185,1,()=>{
      const berryShape='M-7 88C-44 85-104-8-71-48Q-51-71 0-56Q48-69 73-41C101-4 31 91-7 88Z'
      group(0,6,0,1,()=>path(berryShape,'#f6a6677f'))
      path(berryShape,light(-44,-54,44,80,'#ff9165','#fe444a','#cf1e40','#981a38'),'#bc293d',3)
      for(let j=0;j<4;j++){
        const n=5-j
        for(let i=0;i<n;i++){
          group((i-(n-1)/2)*26-2,-23+j*25,(i-(n-1)/2)*.18,1,()=>{
            oval(0,0,4,6,'#b92233')
            oval(-1,-2,3,5,'#ffe498')
          })
        }
      }
      path('M-64-24Q-62-39-51-42',null,'#ffe4a5b8',7)
      path('M-4-48Q-6-78 7-88',null,'#266b42',11)
      path('M0-54Q-16-84-58-77L-30-56Q-59-58-70-37Q-30-34-15-43L-9-21Q8-23 20-46Q36-34 64-38Q60-49 38-58L57-81Q18-80 0-54Z',
        light(0,-76,0,-29,'#aed953','#57a143','#14614a'),'#2e7d44',3)
      path('M-4-50L-8-31M-11-56L-37-69M8-54L38-71',null,'#ddef897a',4)
    })
    path('M43 119Q39 66 53 53Q68 41 119 40Z','#a72f2866')
    path('M43 119L51 63Q53 45 72 45L119 40Z',light(57,58,87,89,'#ffd89c','#fffef3','#e9b162'))
  })
  c.restore()
}
