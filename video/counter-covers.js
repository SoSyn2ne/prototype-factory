// Two shop counters for the shared film camera. Coordinates are local to each prop.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    const group=(x,y,angle,scale,draw)=>{
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      c.scale(scale,scale)
      draw()
      c.restore()
    }
    const paint=(p,fill,line,width)=>{
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(line){ c.strokeStyle=line; c.lineWidth=width; c.stroke(p) }
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    const oval=(x,y,rx,ry,...style)=>{
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      paint(p,...style)
    }
    const rect=(x,y,w,h,r,...style)=>{
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    const light=(x,y,u,v,...colors)=>{
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
      return g
    }
    const shadow=(x,y,w,h,col)=>group(x,y,0,1,()=>{
      c.scale(1,h/w)
      const g=c.createRadialGradient(0,0,0,0,0,w)
      g.addColorStop(0,col)
      g.addColorStop(1,col.slice(0,7)+'00')
      oval(0,0,w,w,g)
    })
    const spark=(x,y,s)=>group(x,y,0,s,()=>{
      path('M0 -26Q3 -3 21 0Q3 3 0 26Q-3 3 -21 0Q-3 -3 0 -26','#fffef1')
    })
    return {group,path,oval,rect,light,shadow,spark}
  }

  window.tagcheck=(c,t)=>{
    c.save()
    const {group,path,oval,rect,light,shadow,spark}=tools(c)
    const cream='#fffde9', ink='#093f42'
    const sea=['#82e8ce','#19ae9b','#047b74','#085356']
    const berry=['#ffbe92','#ff7866','#eb4453','#ac2441']
    const wave=Math.sin(3*(t-2.1))
    function cow(){
      for(const i of [-1,1]) group(0,0,0,1,()=>{
        c.scale(i,1)
        path('M22 -32Q43 -43 35 -64Q19 -49 8 -50Z','#ffcc61',ink,3)
        path('M34 -24C49 -53 89 -40 70 -18Q51 -3 34 -24Z',ink)
        path('M43 -24Q53 -33 66 -29Q56 -16 43 -24','#fa9d84')
      })
      path('M-46 21C-54 -14 -44 -51 0 -51C44 -51 54 -14 46 21Z',cream,ink,4)
      path('M7 -50Q3 -27 15 -12Q23 -3 47 -11Q44 -43 7 -50',ink)
      oval(0,21,51,30,light(0,-9,0,51,'#ffcc9a','#ff9986'),ink,4)
      for(const side of [-1,1]){
        oval(24*side,-16,6,8,ink)
        oval(24*side-1,-18,3,3,cream)
        oval(23*side,19,5,6,ink)
      }
      path('M-10 29Q0 38 10 29',null,ink,3)
    }
    function strawberry(){
      path('M-2 -42C-96 -78 -60 38 0 64C61 40 92 -73 -2 -42Z',
        light(-39,-39,40,55,'#ff8661','#ee2e42','#b5143b'),'#b41c3d',3)
      for(let row=0;row<4;row++) for(let i=0;i<5-row;i++)
        oval((i-(4-row)/2)*18,-15+17*row,3,5,'#ffed9e')
      path('M-48 -22Q-53 -9 -46 0',null,'#ffeac1be',5)
      path('M1 -42L-9 -79M1 -43Q19 -65 46 -58L26 -46L48 -36L13 -37L3 -19L-11 -37L-46 -30L-28 -46L-48 -55Q-23 -65 1 -42Z',
        light(0,-63,0,-19,'#81be45','#00694e'),'#126644',4)
    }
    function carton(x,y,angle,s,palette,logo){
      const [pale,mid,rich,dark]=palette
      group(x,y,angle,s,()=>{
        path('M-108 -119L-73 -199H89L121 -116V155L63 185H-108Z',dark,dark,5)
        rect(-74,-229,164,32,4,light(0,-230,0,-196,cream,pale,rich),dark,3)
        path('M-67 -211H83',null,cream,3)
        path('M-108 -119L-73 -199H89L59 -119Z',light(0,-202,0,-118,pale,mid,rich))
        path('M60 -119L89 -196L121 -116Z',pale)
        path('M61 -119L90 -170L120 -115Z',rich)
        path('M63 -119L88 -143L121 -116Z',dark)
        oval(-14,-151,34,17,dark)
        oval(-14,-161,34,17,light(0,-176,0,-142,cream,'#e0dcc3'),'#fffdf1',4)
        oval(-14,-162,25,10,null,'#cdbfa6',2)
        path('M59 -119L121 -116V155L63 185Z',light(59,-119,120,167,rich,dark))
        path('M59 -100L121 -99V-66L59 -62M63 155L121 129V143L63 171',pale)
        for(let i=0;i<6;i++) rect(74,-36+i*14,i%3===1?20:34,5,2,pale+'80')
        path('M-108 -119H60L63 185H-108Z',light(-80,-119,47,188,mid,rich,dark))
        path('M-108 -119H60V-67C-19 -109 -48 -34 -108 -70Z',cream)
        path('M-108 113Q-62 66 -13 105Q36 137 62 97L63 184H-108Z',mid)
        path('M-108 134C-38 158 -17 85 62 116L63 184H-108Z',pale)
        path('M-108 156Q-41 121 -13 143Q23 165 63 144V184H-108Z',cream)
        path('M-101 -111V174M55 -109V174',null,'#fff9dd5e',4)
        oval(-24,13,74,77,cream)
        group(-24,15,.03,.93,logo)
        for(let i=0;i<7;i++) oval(-87+i*21,168,3,3,rich)
      })
    }
    shadow(-60,229,308,48,'#22514783')
    shadow(-192,249,136,35,'#234a3f77')
    shadow(-68,186,157,24,'#1b665558')
    carton(-66,-31,-.117,1.16,sea,cow)
    carton(-233,104,-.056,.8,berry,strawberry)

    // The same price marks appear through the moving glass at a larger scale.
    const marks=()=>{
      path('M-88 -34H-4M-88 -10H-34M-88 17H-14',null,'#659993',9)
      path('M-50 45H21',null,'#e65046',10)
      path('M-2 14L27 -15L50 -15L50 8L20 36Z','#ed332d','#ba292b',2)
      oval(39,-4,4,4,cream)
      path('M26 -26V-50M12 -38L26 -52L40 -38',null,'#e64038',8)
    }
    group(111,-15,.13,1,()=>{
      const paper='M-164 -254H104Q129 -254 129 -224V159Q129 231 83 231H-158Q-129 214 -129 158V-220Q-129 -254 -164 -254Z'
      path('M-176 -190Q-190 -254 -154 -254H21V-190Z',light(0,-254,0,-189,'#40988d','#0b574f'))
      group(6,9,0,1,()=>path(paper,'#06534b65'))
      path(paper,light(0,-254,0,228,'#fff6d9','#fffefa','#fff8d8'),'#7bbda8',3)
      for(let row=0;row<2;row++)for(let i=0;i<12;i++)
        if((i+row)%2===0)rect(-108+i*18,-229+row*18,18,18,0,'#177c6b')
      for(let i=0;i<3;i++){
        rect(-103,-168+34*i,i===1?76:112,12,6,i===0?ink:'#76a49b')
        rect(53,-168+34*i,52,12,6,i===0?ink:'#76a49b')
      }
      group(0,0,0,1,()=>{
        c.setLineDash([8,10])
        path('M-103 -67H105M-103 119H105',null,'#86a99b',4)
      })
      group(-8,27,0,1,marks)
      for(let i=0;i<29;i++)rect(-101+7*i,137,i%3===1?5:2,30,0,ink)
      path('M-129 176H123Q120 226 89 230H-158Z',light(0,172,0,235,'#ddb980','#fff6d7'))
      path('M-198 173H53Q51 230 89 231H-159Q-195 229 -198 173Z',
        light(0,172,0,232,cream,'#fff1c8','#dab97e'),'#d1b57c',3)
    })
    const dx=12*wave, dy=7*Math.sin(4*(t-2.1))
    group(119+dx,45+dy,-.07+.05*wave,1.08,()=>{
      const brass=light(-119,-106,95,92,'#ae5a1d','#fff6ad','#de8122','#ffdd72','#a74c1f')
      group(0,0,-.72,1,()=>{
        rect(-20,97,40,78,8,light(-20,0,20,0,'#a35322','#ffe484','#b55c1b'),ink,4)
        rect(-32,149,64,117,30,light(-32,0,32,0,'#043e46','#139e91','#025764','#05333e'),ink,5)
        rect(-34,142,68,27,8,light(-34,0,34,0,'#be661f','#ffed91','#c86a21'),ink,3)
        path('M-14 181V231',null,'#8ae6cda3',6)
      })
      oval(1,8,120,120,'#0b4948')
      oval(0,0,119,119,brass,ink,5)
      oval(0,0,102,102,'#fffee8',ink,7)
      group(0,0,0,1,()=>{
        const lens=new Path2D()
        lens.arc(0,0,98,0,Math.PI*2)
        c.clip(lens)
        group(-12-dx*1.65,5-dy*1.65,.2-.05*wave,1.53,marks)
        c.fillStyle=light(-83,-86,77,94,'#9cf4ef99','#fffed800','#4bcbd54d')
        c.fill(lens)
        path('M-96 15L-26 -96H-5L-85 35M-71 44L9 -94H15L-67 49','#ffffff63')
      })
      path('M-84 -24Q-77 -55 -52 -68M-39 -76L-34 -78',null,'#fff',9)
      spark(-80,-81,.64+.18*wave)
    })
    c.restore()
  }

  window.salonwait=(c,t)=>{
    c.save()
    const {group,path,oval,rect,light,shadow,spark}=tools(c)
    const brick='#962f26', espresso='#552631', cream='#fff4d9'
    const leather=['#ffcd99','#ff9271','#ec5b48','#b32e32']
    const gold=['#a75628','#ffda79','#fff5bf','#d6903e','#7a331d']
    const steel=['#5e5159','#fffef5','#ecf3f1','#9ba4a8','#4f4251']
    const tick=t*Math.PI*2
    shadow(-55,256,288,59,'#88322280')

    // A hydraulic pedestal with a projecting, ribbed footrest.
    group(-76,0,0,1,()=>{
      oval(0,238,163,40,espresso)
      oval(0,230,163,40,light(-155,216,147,256,...gold),espresso,3)
      oval(0,224,156,34,light(0,194,0,260,'#682e29','#cc7b3c','#ffdd91'))
      oval(0,218,98,25,'#66282275')
      path('M-33 119H33V197L52 213Q0 237 -52 213L-33 197Z',light(-42,0,42,0,...steel),espresso,4)
      rect(-44,107,88,64,10,light(-44,0,44,0,...gold),espresso,3)
      rect(-88,91,176,42,13,light(0,85,0,133,'#541729','#943c2e','#481c2c'))
      for(const side of [-1,1])group(0,0,0,1,()=>{
        c.scale(side,1)
        path('M75 98L96 207Q99 226 81 231',null,espresso,19)
        path('M73 98L94 207Q98 224 81 228',null,'#dc8936',13)
        path('M70 109L91 208',null,'#fff0ac',5)
      })
      path('M-106 218H106L125 251Q129 264 115 264H-115Q-129 264 -125 251Z',
        light(0,217,0,263,'#a14f39','#4c2632'),espresso,4)
      path('M-121 256H121',null,'#ffc568',8)
      for(let i=-4;i<=4;i++)path('M'+(i*22)+' 228l'+(i*2)+' 16',null,'#efac6e',5)

      // The headrest and scalloped channels are stitched in the same coral leather.
      for(const x of [-46,28])rect(x,-242,18,71,5,light(x,0,x+18,0,...gold),brick,2)
      rect(-95,-282,190,74,26,light(0,-282,0,-208,...leather),brick,4)
      rect(-86,-274,172,56,20,null,'#ffdeb1ac',3)
      path('M-73 -264H50',null,'#fff1cb75',6)
      const back='M-122 24L-156 -111Q-173 -184 -89 -193Q0 -206 89 -193Q173 -184 156 -111L122 24Z'
      path(back,light(0,-193,0,8,...leather),brick,5)
      path('M-145 -128Q-151 -175 -86 -183Q0 -196 86 -183Q151 -175 145 -128',null,'#ffedbdc9',5)
      group(0,0,0,1,()=>{
        c.clip(new Path2D(back))
        for(let i=-2;i<=2;i++){
          const left=i*58-29
          const strip='M'+left+' -145q29 -58 58 0L'+((i+.5)*42)+' 31h-42Z'
          path(strip,light(left,-60,left+58,-60,'#dd553a','#ffa572','#ff835f','#dd503e'),'#c04734',3)
          path(strip,light(0,-174,0,12,'#ffe8ae9e','#ffad7200','#851528a6'))
          oval(i*53,-75,8,9,'#ffbe84')
          oval(i*53,-78,8,9,'#a73028')
          oval(i*53-1,-77,5,5,'#f9905d')
        }
      })
      const apron='M-142 30H142L165 67Q174 107 141 111Q0 127 -141 111Q-174 107 -165 67Z'
      path(apron,light(0,61,0,121,'#d33e29','#8d2425','#5c1b29'),espresso,4)
      path('M-157 92Q0 116 157 92',null,'#ffb059',8)
      const seat='M-118 -9Q0 -23 118 -9L164 37Q181 76 145 83Q0 101 -145 83Q-181 76 -164 37Z'
      path(seat,light(0,-11,0,93,'#c34739','#ffb785','#ff946b','#c83d37'),brick,4)
      path('M-159 48Q0 74 159 48M-148 78Q0 95 148 78',null,'#ffdd9cbe',4)
      path('M-92 29Q-23 36 41 32',null,'#ffdfaa9c',7)
      for(const side of [-1,1])group(0,0,0,1,()=>{
        c.scale(side,1)
        rect(149,-4,38,90,14,light(149,0,187,0,...gold),espresso,3)
        oval(168,52,10,10,espresso)
        oval(167,51,7,7,light(159,43,172,58,...gold))
        const arm='M125 -47Q120 -74 153 -70Q181 -68 201 -10Q208 26 169 26Q132 26 134 -8Z'
        path(arm,light(125,-52,173,25,...leather),brick,4)
        path('M138 -48Q142 -66 161 -48Q174 -33 180 -18',null,'#ffdda3',6)
        path('M135 -4Q168 11 200 -4',null,'#ad3227',3)
      })
    })
    // A small appointment calendar with a ticking dial in place of the date.
    group(194,-189+4*Math.sin(t*3),.13,.91,()=>{
      rect(-114,-102,228,226,25,'#a6392a',brick,3)
      rect(-114,-109,228,224,25,light(0,-105,0,111,'#fff5cf','#fffcf1','#ffe5ac'),brick,4)
      path('M-114 -56V-85Q-114 -109 -89 -109H89Q114 -109 114 -85V-56Z',
        light(0,-110,0,-55,'#ff9063','#e34839','#b22c2d'))
      for(const x of [-71,71]){
        oval(x,-82,14,14,espresso)
        rect(x-8,-130,16,53,8,light(x-8,0,x+8,0,...gold),espresso,2)
      }
      group(0,24,-.13,1,()=>{
        oval(0,3,79,79,'#c67631')
        oval(0,0,78,78,light(-60,-60,63,56,...gold),brick,3)
        oval(0,0,67,67,'#fffbeb',espresso,4)
        for(let i=0;i<12;i++)group(0,0,i*Math.PI/6,1,()=>{
          rect(-3,-60,6,i%3?7:13,3,i%3?'#de9347':brick)
        })
        path('M-29 -21L0 0L31 -35',null,espresso,10)
        group(0,0,tick/10+.69,1,()=>path('M0 15V-51',null,'#ef382b',5))
        oval(0,0,8,8,brick)
        oval(-1,-1,4,4,cream)
      })
    })

    // Each half of the shears turns around the central screw.
    group(191,108,.25,1,()=>{
      const open=.433+.046*Math.cos((t-2.1)*5)
      for(const side of [-1,1])group(0,0,side*open,1,()=>{
        c.scale(side,1)
        path('M0 -169Q-21 -122 -15 -3Q-13 18 0 32Q9 26 8 2Z',
          light(-15,0,9,0,...steel),'#4b4352',4)
        path('M0 -161L3 5L-6 -15Z','#faffff')
        path('M-1 21Q16 41 2 74',null,espresso,21)
        path('M-1 21Q16 41 2 74',null,light(-3,0,18,0,...gold),15)
        if(side===1)spark(-7,-102,.6+.17*Math.cos(tick))
        if(side===-1)path('M-17 150Q-6 168 -26 176',null,espresso,11)
        oval(0,114,32,40,null,espresso,23)
        oval(0,114,32,40,null,light(-27,74,32,151,'#ffc779','#e76e3f','#982429','#661b2b'),16)
        path('M-29 94Q-22 73 -1 74',null,'#ffec9d',4)
      })
      oval(0,0,19,19,light(-12,-14,11,17,...gold),espresso,4)
      path('M-7 5L7 -5',null,espresso,5)
    })
    c.restore()
  }
})()
