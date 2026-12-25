// Hand-stitched linen and a miniature stage share a small set of drawing tools.
function fandomBrush(c) {
  c.lineJoin = c.lineCap = 'round'
  function group(x,y,a,s,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(a)
    c.scale(s,s)
    draw()
    c.restore()
  }
  function paint(p,fill,line,w) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.strokeStyle=line; c.lineWidth=w; c.stroke(p) }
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
  function tint(g,colors) {
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const light=(x,y,a,b,...colors)=>tint(c.createLinearGradient(x,y,a,b),colors)
  const glow=(x,y,r,...colors)=>tint(c.createRadialGradient(x,y,0,x,y,r),colors)
  function shadow(x,y,w,h,color) {
    group(x,y,0,1,()=>{
      c.scale(1,h/w)
      oval(0,0,w,w,glow(0,0,w,color,color.slice(0,7)+'00'))
    })
  }
  return {group,path,oval,rect,light,glow,shadow}
}

window.stitchart = (c,t) => {
  c.save()
  const {group,path,oval,rect,light,shadow}=fandomBrush(c)
  const sway=Math.sin(t*2.4)
  const berry='#9f184c', rose='#ee6085', silk='#ffb3ba'
  const wood=light(-85,0,85,0,'#a85b3b','#ffdf99','#f3b46d','#a25031')
  shadow(-44,255,283,48,'#96404b66')
  function spool(x,y,a,s,palette) {
    group(x,y,a,s,()=>{
      oval(0,74,89,32,wood,'#a85738',3)
      oval(0,66,88,27,'#ffe1a2')
      rect(-71,-61,142,133,15,light(-71,0,71,0,...palette))
      for(let row=0;row<29;row++) {
        group(0,-62+row*4.4,Math.sin(row*1.4)*.044,1,()=>{
          path('M-70 0Q0 30 70 0',null,'#5f112d71',3.3)
          path('M-69-2Q0 27 69-2',null,'#ffe7ce90',1.8)
        })
      }
      path('M-68-32Q-30-2 66 23M-67-27Q-30 3 67 28',null,palette[1],4)
      oval(0,-57,87,29,wood,'#b96840',3)
      oval(0,-69,87,28,light(0,-98,0,-40,'#f9be78','#fff1c3'),'#ffeab1',3)
      oval(0,-70,31,13,'#9c5133','#ebb066',3)
      oval(0,-72,21,7,'#693532')
    })
  }
  group(-32,-14,.224,1,()=>{
    rect(-143,-233,304,497,23,'#9a445a40')
    rect(-151,-244,300,500,18,light(-145,0,156,0,berry,rose,berry))
    rect(-139,-233,276,471,10,light(-140,-179,134,242,'#ffe7c4','#fffbed','#f3d2ad'))
    // Regular pinholes locate the corners of each crossing.
    for(let n=0;n<18;n++)rect(-132+n*15,-231,1.7,465,0,'#b28a7a40')
    for(let n=0;n<31;n++)rect(-137,-225+n*15,271,1,0,'#b28a7a5c')
    for(let j=-9;j<=9;j++)for(let i=-5;i<=5;i++)oval(i*22,j*22+9,2.8,2.8,'#b48468a3')
    c.setLineDash([5,10])
    rect(-127,-219,252,443,6,null,rose,4)
    c.setLineDash([])
    oval(0,-210,14,14,'#8c3854','#d89250',6)
    const loop='M0-209C-9-296-77-277-134-227S-268-191-244-143'
    path(loop,null,berry,13)
    path(loop,null,'#ff91a2',5)
    group(-243,-140,.13+.055*sway,1,()=>{
      for(let i=-8;i<=8;i++) {
        const end=i*4.7
        path('M0 0Q'+(i*1.7)+' 65 '+end+' '+(109-1.5*Math.abs(i)),null,[berry,rose,silk,rose][(i+8)%4],6)
      }
      oval(0,0,17,21,light(-12,0,12,0,berry,rose,berry))
      rect(-17,11,34,13,5,light(-17,0,17,0,'#bb6826','#fff296','#bf6421'))
    })
    const colors={p:'#ef5471',r:berry,b:'#ff99a3',y:'#f09b1b',g:'#36876a',l:'#76ae58'}
    const flower=[
      '   pp pp   ',
      '  pbprpbp  ',
      '  brrrrrb  ',
      ' ppryyyrpp ',
      'pbrryyyrrbp',
      ' ppryyyrpp ',
      '  brrrrrb  ',
      '  pbprpbp  ',
      '   pp pp   ',
      '     g     ',
      ' ll  g  ll ',
      ' llg g gll ',
      '  llgggll  ',
      '   ggggg   ',
      '     g     ',
    ]
    flower.forEach((row,j)=>[...row].forEach((symbol,i)=>{
      const color=colors[symbol]
      if(!color)return
      group((i-5)*21,-155+j*22,0,1,()=>{
        for(const d of ['M-8-8L8 8','M8-8L-8 8']) {
          path(d,null,'#672e375c',10)
          path(d,null,color,8)
          group(0,-1.8,0,1,()=>path(d,null,'#ffffea79',2.2))
        }
      })
    }))
    for(let i=-4;i<=4;i++)group(i*23,185,0,.77,()=>path('M-9-9L9 9M9-9L-9 9',null,i%2?berry:rose,8))
  })
  // Reflective steel needle and its loose trailing thread.
  group(195,-96,.45+.038*sway,1,()=>{
    path('M-4-102Q-13-139 0-146Q13-139 4-102L1 161Q-3 117-4-102Z',
      light(-8,0,8,0,'#422f4a','#95899c','#fffff4','#716076'),'#735762',2.1)
    oval(0,-124,3.8,14,'#825060')
    const thread='M-7-123C-75-158-95-31-24-36S133-106 132 33S60 166 98 207'
    path(thread,null,berry,8)
    path(thread,null,'#ff8093',3)
  })
  shadow(197,245,131,38,'#7a2b3c70')
  spool(188,148,.177,1.08,['#a41848','#ff87a5','#d32d67','#94143f'])
  shadow(-205,259,127,36,'#823a4f77')
  spool(-206,177,-.29,.88,['#c94d5e','#ffd0b8','#ff8b93','#d65878'])
  c.restore()
}

window.seatview = (c,t) => {
  c.save()
  const {group,path,oval,rect,light,glow,shadow}=fandomBrush(c)
  const cyan='#77f4ff', pink='#ff8bcf', gold='#ffdf87'
  shadow(0,249,325,46,'#37418966')
  group(0,-59,0,1,()=>{
    // Recessed LED wall and overhead lighting truss.
    rect(-287,-194,574,343,21,'#1f214b')
    rect(-292,-203,584,338,21,light(-255,-194,252,100,'#8f9cff','#454891','#5e57ae','#2f315f'))
    rect(-270,-174,540,287,13,glow(0,55,296,'#8c57e7','#313885','#151a4f'))
    rect(-249,-159,498,252,8,null,'#7983e5',5)
    for(let j=0;j<7;j++) {
      const x=-252+72*j
      path('M'+x+' -180l36-18 36 18',null,'#bbc5fc',4)
    }
    for(let i=-5;i<=5;i++){
      oval(i*50,-188,5,5,gold)
      for(const side of [-1,1])oval(281*side,i*24-24,4,4,cyan)
    }
    for(let n=0;n<79;n++){
      const x=(n*89)%472-236, y=(n*n*29)%191-138
      oval(x,y,1.8,1.8,n%3?cyan:pink)
    }
    for(let i=0;i<4;i++){
      const color=[cyan,pink,gold,cyan][i]
      const x=[-191,-86,86,191][i]
      group(x,-143,(i-1.5)*.392+Math.sin(2.6*t+i)*.135,1,()=>{
        path('M-9 0L-88 246H88L9 0Z',light(0,0,0,243,color+'fc',color+'73',color+'00'))
        rect(-21,-20,42,35,9,'#282452','#908ede',3)
        oval(0,13,19,9,'#ffffe9',color,4)
        shadow(0,16,52,48,color+'d1')
      })
    }
    // Amber stage lip and mirrored monitor speakers.
    path('M-312 166V197Q-312 218 0 218T312 197V166Z',light(0,167,0,221,'#9a99ff','#3b327f','#242255'))
    path('M-259 78H259L312 166Q312 192 0 192T-312 166Z',light(0,80,0,180,'#5753ac','#ce90ed','#7759d0'),cyan,4)
    for(let i=-9;i<=9;i++)oval(i*32,205-.2*i*i,5,4,gold)
    for(const side of [-1,1]){
      group(side*206,56,0,1,()=>{
        rect(-47,-88,94,178,10,'#171936','#555895',6)
        for(const [y,r] of [[-46,25],[33,38]]){
          oval(0,y,r,r,glow(-7,y-7,r,'#47558c','#242451','#0c1127','#414c87'),'#727ec0',3)
          oval(0,y,r*.38,r*.38,glow(-7,y-6,r*.76,'#88a3ec','#0c102c'))
        }
      })
    }
    group(0,-42,.125*Math.sin(t*1.3),1,()=>{
      const star='M0-67L19-23L68-20L30 12L42 60L0 32L-42 60L-30 12L-68-20L-19-23Z'
      shadow(0,0,101,101,'#ff8b80bb')
      path(star,light(-43,-51,32,60,'#fff5af','#ffbd5b','#ff6260'),'#fff7cc',5)
      path('M0-67L0 0L19-23M-68-20L0 0L-42 60L-30 12M0 0L42 60L30 12','#fffac479')
    })
    for(const side of [-1,1])group(side*98,84,0,1,()=>{
      path('M-27 20L0 8L27 20M0 8V-67',null,'#181f54',6)
      path('M-23-64L17-82',null,'#20245a',12)
      oval(20,-84,13,13,glow(14,-90,24,'#fffbec','#b9c6f0','#24264d'))
    })
  })
  // Eyepieces sit behind a ribbed bridge and two coated glass objectives.
  group(31,158,-.105,1,()=>{
    rect(-137,-31,274,95,26,'#141938')
    rect(-52,-14,104,67,17,light(-51,0,51,0,'#4e5fb3','#c2c3ff','#6b69bd'))
    for(let i=-3;i<=3;i++)rect(i*6-2,-11,4,54,2,'#35336b')
    for(const side of [-1,1])group(side*123,30,-side*.13,1,()=>{
      rect(-55,-155,110,87,18,light(-55,0,55,0,'#191535','#616391','#181c41'))
      rect(-58,-144,116,18,6,'#111334')
      path('M-92-5L-60-110Q-56-125 0-125T60-110L92-5Z',
        light(-80,0,80,0,'#344681','#9daaff','#4958c4','#2a2f7d','#141d4f'))
      path('M-67-78Q0-113 67-78',null,gold,7)
      oval(0,0,95,91,light(-62,-77,54,90,'#93cfff','#464385','#121334'),'#344485',5)
      oval(0,0,80,77,'#121532','#9ca8e8',3)
      oval(0,0,67,65,glow(15,51,114,'#6be0ff','#3468ba','#202265','#101a41'),'#515ca1',4)
      path('M-54-21Q-19-73 36-44Q-19-49-32-4Z','#b0eeffbe')
      path('M-37 37Q5 58 43 22Q21 67-37 37','#9ee3ff85')
      oval(-14,-31,9,9,'#faf9fc')
      oval(9,-19,4,4,'#bcddff')
    })
  })
  c.restore()
}
