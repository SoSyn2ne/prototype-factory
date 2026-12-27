// A speaker's cue monitor and a filament scale, in the shared film camera's local coordinates.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,draw){
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width){
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style){
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,2*Math.PI)
      paint(p,...style)
    }
    function box(x,y,w,h,r,...style){
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function light(x,y,u,v,...colors){
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function shadow(x,y,w,h,color){
      group(x,y,0,()=>{
        c.scale(1,h/w)
        const g=c.createRadialGradient(0,0,0,0,0,w)
        g.addColorStop(0,color)
        g.addColorStop(1,color.slice(0,7)+'00')
        oval(0,0,w,w,g)
      })
    }
    // Both instruments use angled, seven-segment LED numerals.
    function digit(n,x,y,size,color){
      group(x,y,0,()=>{
        c.scale(size,size)
        const segments=['012456','25','02346','02356','1235','01356','013456','025','0123456','012356']
        const bars=[[0,-56,0],[-29,-28,1],[29,-28,1],[0,0,0],[-29,28,1],[29,28,1],[0,56,0]]
        bars.forEach(([u,v,vertical],i)=>group(u,v,vertical*Math.PI/2,()=>{
          path('M-27 0L-19 -8H19L27 0L19 8H-19Z',segments[n].includes(i)?color:'#acdcff12')
        }))
      })
    }
    return {group,path,oval,box,light,shadow,digit}
  }

  window.stagecue=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,shadow,digit}=tools(c)
    const ink='#101c48', silver=['#334975','#edffff','#a1c2e8','#49639b','#152353']
    const gold=['#b05a20','#fff5a9','#ffbc36','#d96b16','#8d3924']
    const pulse=Math.cos(Math.PI*2*t)
    shadow(0,264,353,61,'#152d7ba0')
    path('M-327 171H327V226C327 322 -327 322 -327 226Z',
      light(-326,0,326,0,'#0e245f','#2055c9','#476ee7','#17429e','#0c1c51'),ink,4)
    oval(0,173,327,74,light(0,99,0,251,'#385cba','#86d2ff','#3569d9'),ink,4)
    path('M-322 189C-259 277 259 277 322 189',null,'#a3edff',5)
    for(let i=-6;i<=6;i++){
      const x=318*Math.sin(i*.22), y=197+77*Math.cos(i*.22)
      oval(x,y,9*Math.cos(i*.17),9,ink)
      oval(x,y,6.8*Math.cos(i*.17),6.8,i%2?'#ffda7b':'#fffde2')
    }

    // Two suspended, pivoting lamps sweep across the stage.
    for(const side of [-1,1])group(side*228,-273,side*(.46+.07*Math.sin(t*2+side)),()=>{
      path('M-38 35H38L150 492H-150Z',light(0,30,0,460,'#fffde8ed','#fffad88a','#c9faff0a'))
      path('M-49 3V-21Q-49 -43 -25 -43H25Q49 -43 49 -21V3',null,ink,11)
      box(-41,-31,82,71,14,light(-41,0,41,0,...silver),ink,4)
      for(const y of [-15,-3,9])box(-23,y,46,6,3,ink)
      box(-51,20,102,27,8,light(-50,0,50,0,'#0c2158','#3d64c2','#0d1c45'),ink,4)
      oval(0,43,48,15,'#ffce65',ink,4)
      oval(0,46,38,9,'#ffffe0')
      shadow(0,52,70,39,'#ffed9fe3')
    })
    shadow(-34,185,233,37,'#102b6390')
    for(const x of [-191,105]){
      oval(x,180,62,14,ink)
      box(x-17,49,34,130,7,light(x-17,0,x+17,0,...silver),ink,4)
      oval(x,174,60,12,light(x-58,0,x+58,0,...silver),ink,4)
    }
    group(-45,-47,-.052,()=>{
      box(-261,-154,536,337,31,light(0,-155,0,182,'#617dd0','#2e4e9a','#101d4e'),ink,5)
      box(-273,-167,536,337,31,light(-240,-168,180,178,'#edfaff','#85caff','#264da6'),ink,5)
      box(-260,-154,510,310,23,light(-106,-154,106,152,'#182b59','#07122a','#112853'),ink,6)
      path('M-231 -128H21L-169 128H-231Z',light(-213,-128,-89,112,'#a5edff13','#a5edff00'))
      for(const x of [-240,230])for(const y of [-133,135])oval(x,y,4,4,'#7997cf')
      c.textAlign='center';c.textBaseline='middle'
      c.font='900 49px "Noto Sans KR", sans-serif'
      c.fillStyle='#ffda66'
      c.fillText('질문 시간',-5,-97)
      const s=t<12?302-Math.floor(t):300-Math.floor(t-12)
      const numbers=[0,Math.floor(s/60),Math.floor(s%60/10),s%10]
      numbers.forEach((n,i)=>digit(n,[-165,-68,58,155][i],13,1.14,'#b7fffb'))
      for(const y of [-14,40]){
        oval(-5,y,11,11,'#b7fffb')
        oval(-5,y,11,11,'rgba(8,23,59,'+(.38-.38*pulse)+')')
      }
      box(-208,113,406,11,6,'#40557e')
      box(-208,113,406*s/1200,11,6,'#ffc954')
    })

    // A wired stage microphone with a woven grille and a weighted stand.
    shadow(247,211,96,22,'#11254a96')
    path('M298 156C368 188 319 241 271 209',null,ink,9)
    oval(247,203,75,21,ink)
    oval(247,197,73,19,light(174,196,316,195,...silver),ink,4)
    box(241,61,24,132,7,light(241,0,265,0,...silver),ink,4)
    box(231,119,44,33,8,light(231,0,275,0,...gold),ink,4)
    group(267,46,-.27,()=>{
      box(-15,77,30,46,7,light(-15,0,15,0,...silver),ink,4)
      path('M-39 -86H39L25 92Q25 107 0 107Q-25 107 -25 92Z',light(-36,0,40,0,...gold),ink,5)
      box(-43,-90,86,32,8,light(-43,0,43,0,...silver),ink,5)
      oval(0,-141,66,71,light(-56,-197,37,-79,'#ffffff','#ceeaff','#6176a2','#17264e'),ink,5)
      group(0,-141,0,()=>{
        const grille=new Path2D()
        grille.ellipse(0,0,63,68,0,0,Math.PI*2)
        c.clip(grille)
        for(let i=-120;i<=120;i+=12)path('M'+i+' -75l108 150M'+i+' -75l-108 150',null,'#17254e88',3)
      })
      path('M-65 -150Q-4 -129 65 -150',null,ink,15)
      path('M-65 -152Q-4 -131 65 -152',null,light(-67,0,67,0,...gold),9)
      path('M-44 -179Q-33 -196 -12 -198',null,'#ffffffcb',7)
      box(-37,-10,74,58,11,light(-37,0,37,0,'#101534','#446bb8','#121838'),ink,4)
      oval(-19,18,19,19,light(-38,0,0,0,...silver),ink,4)
      oval(-19,18,8,8,ink)
    })
    c.restore()
  }

  window.spoolcheck=(c,t)=>{
    c.save()
    const {group,path,oval,box,light,shadow,digit}=tools(c)
    const ink='#082f38', mint='#a7ffdc', wave=Math.sin(t*2.6)
    const teal=['#0d3943','#2d7a83','#0e5762','#12404d','#082935']
    const orange=['#a83217','#ff7930','#ffe091','#ff943b','#ee5925','#a62616']
    shadow(-8,259,347,65,'#1041419a')
    for(const x of [-220,157])box(x,242,63,39,12,ink)
    // A stainless weighing tray over an enamel base.
    path('M-290 145L-243 48H243L290 145V238Q290 264 260 264H-260Q-290 264 -290 238Z',
      light(-287,0,287,0,...teal),ink,5)
    path('M-290 145L-249 49Q-242 30 -210 30H210Q242 30 249 49L290 145Z',
      light(0,25,0,146,'#529493','#cff9e8','#8abdba'),'#1a5758',4)
    box(-290,133,580,117,30,light(0,133,0,250,'#fffef1','#e3f7e6','#add8d4'),ink,4)
    box(-148,143,296,97,17,light(0,143,0,240,'#587f7a','#103938'),ink,4)
    box(-139,152,278,80,11,light(0,152,0,232,'#051e2a','#104746'))
    ;[4,2,0].forEach((n,i)=>digit(n,-78+55*i,192,.51,mint))
    c.font='700 41px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    c.fillStyle=mint;c.fillText('g',87,199)
    for(const x of [-215,215]){
      oval(x,195,38,35,ink)
      oval(x,188,36,34,x<0?light(x,154,x,222,'#47c3ba','#005450'):light(x,154,x,222,'#ffbd5a','#ec5524'),ink,4)
      group(x,189,0,()=>path(x<0?'M-14 0H14':'M-14 0H14M0 -14V14',null,'#ffffed',7))
    }
    oval(0,65,249,71,ink)
    oval(0,53,248,70,light(-239,83,242,32,'#7aa3a9','#f8fffb','#6e9ca1','#f2fff5','#578587'),ink,4)
    shadow(-6,63,225,56,'#072430db')

    // Wound copper-orange PLA sits between two flanges.
    oval(-8,28,220,81,light(-220,20,213,20,...teal),ink,4)
    oval(-8,11,220,81,light(0,-54,0,91,'#106468','#093039'),ink,4)
    const wound=light(-190,0,175,0,...orange)
    box(-190,-208,364,224,5,wound)
    for(let y=15;y>=-188;y-=9){
      oval(-8,y,182,61,wound,'#b33517',2)
      path('M-179 '+(y+19)+'c40 47 274 51 340 3',null,'#ffefb34d',2)
    }
    const tail='M-188 -41C-158 37 173 -2 254 -12C320 -20 224 86 289 100Q333 113 '+(335+5*wave)+' '+(52+13*wave)
    path(tail,null,'#a73110',15)
    path(tail,null,'#ff792d',11)
    path(tail,null,'#ffda79',4)
    oval(-8,-187,220,84,light(-226,0,211,0,...teal),ink,4)
    oval(-8,-208,220,84,light(-192,-268,159,-157,'#6db7ba','#1a626c','#0c3747'),ink,4)
    oval(-8,-208,210,76,null,'#94dede91',4)
    group(-8,-208,0,()=>{
      c.scale(1,.37)
      // Shallow openings expose the bright filament just under the rotating rim.
      group(0,0,.1+.11*wave,()=>{
        for(let i=0;i<6;i++)group(0,0,i*Math.PI/3,()=>{
          path('M-43 -87L-71 -145Q-74 -154 -63 -159Q0 -181 63 -159Q74 -154 71 -145L43 -87Q38 -76 26 -79Q0 -87 -26 -79Q-38 -76 -43 -87Z',
            light(0,-176,0,-78,'#451e20','#db5722','#fead49','#ff752e'),ink,9)
          path('M-54 -130Q0 -149 54 -130M-46 -110Q0 -125 46 -110',null,'#ffdf8b91',5)
          oval(0,-188,8,8,ink)
        })
      })
      oval(0,0,76,76,light(-73,0,76,0,...teal),ink,5)
      oval(0,-10,76,76,'#337581','#a5e4db',6)
      oval(0,-10,53,53,light(0,-61,0,49,'#010f19','#0c3343','#245963'),ink,6)
    })
    path('M-196 -242Q-171 -264 -103 -275',null,'#eaffeaab',6)
    c.restore()
  }
})()
