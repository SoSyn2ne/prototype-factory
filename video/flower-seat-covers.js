// Flower market and classroom illustrations for the opening and closing shots.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function at(x,y,a,s,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function paint(p,fill,line,width) {
      if(fill){c.fillStyle=fill; c.fill(p)}
      if(line){c.strokeStyle=line; c.lineWidth=width; c.stroke(p)}
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const star=(x,y,r)=>at(x,y,0,r,()=>path('M0-1Q.08-.1.8 0Q.08.1 0 1Q-.08.1-.8 0Q-.08-.1 0-1','#fffde3'))
    return {at,path,box,oval,tint,star}
  }

  window.stemorder=(c,t)=>{
    c.save()
    const {at,path,oval,tint,star}=tools(c)
    const wave=Math.sin(2.3*t), wine='#811137', spruce='#103f36'
    const stems=[
      [-111,-219,63],[-8,-261,69],[105,-228,65],[-167,-127,60],[-69,-152,72],
      [44,-180,73],[151,-133,65],[-101,-62,62],[3,-79,75],[110,-51,57]
    ]
    function rose(x,y,r,i) {
      at(x,y,.56*Math.sin(i*1.7)+.045*Math.sin(2.7*t+i),r/100,()=>{
        const blush=i%3===1?'#ff9d9a':'#ff737f'
        const mid=i%3===1?'#fc4159':'#ef1f4a'
        const silk=tint(0,-92,0,82,blush,mid,'#99002f')
        path('M-90-25Q-104-67-54-74Q-14-111 39-86Q91-88 96-26Q119 13 77 61Q28 110-24 91Q-94 82-92 32Q-114 6-90-25Z',silk,wine,4)
        path('M-79 19Q-99-82-13-70Q38-96 71-45Q111 29 35 63Q-40 94-79 19',tint(-35,-72,24,60,mid,'#ad042e','#7c0630'))
        path('M-67-41Q-21-96 39-50Q-8-66-30-13Q-54 27 23 55Q-57 58-67-41',silk)
        path('M-30 20Q9-74 61-39Q60 34-30 42Q38 21 40-26Q5-36-30 20',blush)
        path('M-9 29C-48 12-31-34 9-32Q-33-8-2 4Q19 8 10-12Q42 4-9 29',mid)
        path('M-93-6C-29 12-46 69 46 59Q-56 132-93-6M86-48Q126 45-22 65Q68 23 86-48',silk,wine,2)
        path('M-85-43Q-73-68-42-70M7-84Q35-86 53-73M-65-41Q-43-62-13-64M-85 4Q-66 12-56 28M85-25Q79 9 43 32',null,'#ffbfac',5)
      })
    }
    function leaf(x,y,a,s) {
      at(x,y,a,s,()=>{
        path('M0 0Q-55-43 0-115Q52-33 0 0',tint(-32,-38,29,-65,'#0d5348','#4d9971','#83b771'),spruce,3)
        path('M0 7Q12-42 0-103M4-36L-16-63M4-50L19-70',null,'#175a46',3)
      })
    }
    function bunch(x,y,a,s) {
      at(x,y,a,s,()=>{
        // Cut ends of the ten stems emerge below the folded florist paper.
        stems.forEach(([,,r],i)=>at((i-4.5)*10,161,(4.5-i)*.047,1,()=>{
          const length=153+(r%9)*4
          path('M0 0V'+length,null,spruce,18)
          path('M0 0V'+length,null,i%2?'#6aa152':'#30744f',13)
          oval(0,length,7,4,'#d4dd8e')
        }))
        path('M-237-94L-171-242L-43-195L122-261L236-137L52 180H-54Z','#e4ad7b','#985650',4)
        path('M-213-97L-88-243L39-225L210-130L61 137H-63Z',spruce)
        for(const d of [-1,1])at(0,0,0,1,()=>{
          c.scale(d,1)
          leaf(134,-169,.92,1.1)
          leaf(117,-206,.36,1.05)
          leaf(40,-241,.39,1.04)
          leaf(167,-87,1.57,.93)
          leaf(136,-65,2,.95)
          leaf(74,3,2.48,.76)
        })
        stems.forEach(([x,y,r],i)=>rose(x,y,r,i))
        for(const d of [-1,1])at(0,0,0,1,()=>{
          c.scale(d,1)
          leaf(58,28,1.24,.98)
          leaf(41,48,.66,.74)
          // Small sprays of baby's breath.
          for(const [x,y] of [[151,-211],[199,-68],[43,-28]]){
            for(let i=0;i<6;i++){
              const u=x+21*Math.cos(2.4*i), v=y+26*Math.sin(2.4*i)
              path('M'+(x-8)+' '+(y+39)+'L'+u+' '+v,null,'#91ab61',3)
              oval(u,v,9,9,'#fff8d4','#e4ad7b',1.5)
              oval(u+1,v+1,3,3,'#f9b549')
            }
          }
        })
        const wrap=tint(-168,-51,126,36,'#fff9e6','#f8d7a7','#ffeac6','#cb8f64')
        path('M-241-123Q-126 27 99 72L62 172L97 259Q-11 229-107 256L-60 171Z',wrap,'#a15d48',4)
        path('M-239-122L-65 144L-161-40L-66 13L-47 128', '#be775638')
        path('M229-119Q134-16-120 65L-58 173L69 182Z',tint(-117,31,205,71,'#e2a371','#fff4d6','#fffce9','#eec393'),'#a15d48',4)
        path('M-105 75Q92 14 192-77M-216-78L-75 148M-48 222L-34 184M-7 184L-13 219',null,'#fffdf4',6)
        path('M129-26L29 154L49 157L177-59L70 151M42 182L74 240L43 236L21 183','#bd704735')
        // Satin ribbon loops and tails.
        const red=tint(0,85,0,220,'#ff7b72','#e82446','#900b3a','#ff5564')
        for(const d of [-1,1])at(0,158,0,1,()=>{
          c.scale(d,1)
          at(0,0,.06*Math.sin(t*3+d),1,()=>{
            path('M1-8Q46 88 161 79L125 112L132 139Q44 137-6 9',tint(56,36,82,127,'#860835','#ff4e5b','#bb103f'),wine,4)
            path('M45 59Q85 91 132 90',null,'#ff8a7c',5)
          })
        })
        for(const d of [-1,1])at(0,0,0,1,()=>{
          c.scale(d,1)
          path('M0 154Q114 42 134 115Q155 196 0 168Z',red,wine,4)
          path('M31 151Q114 99 118 133Q116 155 31 151','#7e1031')
          path('M50 123Q108 80 124 110',null,'#ffafa1',6)
        })
        oval(0,158,28,24,tint(-17,137,15,181,'#ff8e78','#f92c47','#aa0b38'),wine,4)
      })
    }
    c.translate(-13,0)
    c.scale(.97,.97)
    bunch(-153,-34,-.34+.03*wave,.84)
    bunch(82,31,.286-.028*wave,1.04)
    for(const [x,y,a] of [[-308,129,-.5],[-229,249,2.7],[316,138,.2],[254,254,1.4]]){
      at(x+8*wave,y+20*Math.sin(a+t*2.1),a+.29*wave,1,()=>{
        path('M-19-15Q-6-27 24-13Q27 16-19 25Q-5 7-19-15',tint(-14,-20,13,13,'#ffb19e','#fa4766','#bb133e'))
      })
    }
    star(-263,-232,28+6*wave)
    star(293,-40,22-5*wave)
    c.restore()
  }

  window.classseat=(c,t)=>{
    c.save()
    const {at,path,box,oval,tint,star}=tools(c)
    const ink='#193439', cream='#fffbe7', wave=Math.sin(2.2*t)
    const wood=tint(0,-360,0,-73,'#ffe18a','#efa447','#ae5925')
    // Chalk arrows show which way two seats will move.
    box(-306,-345,612,278,21,wood,ink,6)
    box(-289,-327,578,241,11,tint(-281,-331,124,-85,'#29867a','#10645e','#0c3d40'),ink,5)
    box(-321,-95,642,31,8,wood,ink,5)
    box(190,-109,61,12,4,cream)
    for(const d of [-1,1])at(0,-231,0,1,()=>{
      c.scale(d,1)
      at(8*wave,0,0,1,()=>{
        c.scale(1,d)
        path('M-97-21Q-17-96 101-23L84-56M101-23L62-22',null,d===1?'#ffdd76':cream,12)
      })
      box(143,-41,89,82,13,'#fff9de13',cream,5)
      oval(188,-12,14,15,cream)
      path('M159 26Q162 4 188 4Q213 4 217 26Z',cream)
    })
    star(251,-298,15+4*wave)
    star(-245,-164,14-3*wave)
    function pupil(x,girl) {
      at(x,0,0,1,()=>{
        const skin=girl?'#ffcb96':'#e9a16e', shade=girl?'#db7e5e':'#b95a37'
        const hair=girl?'#262039':'#592c25', shine=girl?'#514062':'#8b4b30'
        const sweater=girl?'#138980':'#ffa91f', trim=girl?'#0a575d':'#b85222'
        const bob=3*Math.sin(3*t+x), side=girl?-1:1
        oval(0,346,159,21,'#15444028')
        box(-104,34,208,169,30,'#ad562b',ink,5)
        for(const d of [-1,1]){
          box(d*108-10,202,20,135,8,'#4c7777',ink,5)
          box(d*49-27,185,54,118,19,'#315574',ink,5)
          box(d*49-24,271,48,42,5,cream,ink,5)
          path('M'+(d*49-17)+' 283h34',null,sweater,6)
          at(d*48,313,0,1,()=>{
            c.scale(d,1)
            box(-27,-12,71,32,14,sweater,ink,5)
            box(-29,11,78,16,7,cream,ink,4)
            path('M-9-6L0 1M4-7L13 0',null,cream,5)
          })
        }
        box(-82,19,164,141,35,tint(-74,55,23,159,sweater,trim),ink,5)
        path('M-44 35L0 94L44 35',cream,ink,4)
        box(-24,21,48,47,18,skin,ink,4)
        if(!girl){
          // A hand waves from behind the desk.
          at(67,79,.065*wave,1,()=>{
            path('M-21-9Q17-23 35-116L84-106Q98-8 24 43Q-24 36-21-9Z',sweater,ink,5)
            path('M40-104L35-130Q31-146 42-151L36-178Q32-198 49-193L58-171L62-198Q67-213 78-202L80-172Q101-198 105-178L97-151Q112-144 98-123L84-99Z',skin,ink,5)
            path('M37-148Q67-156 67-140Q57-132 56-122',null,shade,6)
            box(29,-117,61,28,7,trim,ink,5)
            path('M39-107L77-102',null,cream,4)
          })
        }
        at(0,-51+bob,side*.07+.026*wave,1,()=>{
          const cap=tint(-68,-105,10,0,shine,hair)
          if(girl){
            path('M-107-13Q-100-114-3-111Q109-111 111 3L123 85Q96 110 39 94L-77 97L-127 85Z',cap,ink,6)
          }else{
            oval(0,-25,105,88,cap,ink,6)
          }
          for(const d of [-1,1])oval(d*89,18,22,24,skin,ink,5)
          oval(0,1,94,91,tint(0,-39,25,83,shade,skin,skin),ink,5)
          if(girl){
            path('M-99 30Q-123-107-4-112Q111-110 99 30Q78 15 75-29L44-17L34-48L24-17L-35-17L-44-46L-51-18L-77-27Q-78 13-99 30Z',cap,ink,4)
            for(const a of [0,1.26,2.52,3.78,5.04])at(-86,-45,a,1,()=>oval(0,-14,10,14,'#ffca39'))
            oval(-86,-45,10,10,cream)
          }else{
            path('M-96 11Q-119-19-100-57Q-101-95-66-93Q-36-133-14-107Q23-132 45-106Q86-111 89-79Q119-64 100-26L97 9Q75-3 71-44Q50-19 12-40Q-28-9-45-38Q-77-27-76-41Q-81-9-96 11Z',cap,ink,5)
          }
          path('M-61-65Q-48-82-27-85M-12-87L-6-87',null,'#fff5c949',8)
          const blink=Math.pow(Math.max(0,Math.cos(t*3.5+side+.72)),180)
          for(const d of [-1,1]){
            oval(d*61,39,19,10,'#f26a559e')
            oval(d*39-side*5,13,9,15-13*blink,hair)
            if(blink<.3)oval(d*39-side*5-2,8,3.3,3.3,cream)
            if(!girl)oval(d*42,12,36,33,'#fffbee13',ink,6)
          }
          if(!girl)path('M-6 10H6',null,ink,5)
          path('M-20 45Q0 53 20 45Q12 80-12 63Q-19 58-20 45',hair,hair,4)
          path('M-11 57Q-1 51 11 58Q2 70-11 57','#ff7e70')
        })
        // School desk with a curved wooden apron and open workbook.
        box(-132,157,264,88,13,'#894426',ink,6)
        box(-132,157,264,78,12,tint(0,166,0,237,'#bc5928','#ed933d','#f8ad47'),ink,4)
        path('M-103 210H-44M-61 222H14M48 201H97',null,'#c3692e',5)
        for(const d of [-1,1])oval(d*116,193,5,5,ink)
        box(-154,143,308,32,11,'#c96c2c',ink,6)
        path('M-153 144L-130 94Q-127 87-115 87H115Q127 87 130 94L153 144Z',tint(0,92,0,145,'#ec983f','#ffd778'),ink,5)
        path('M-93 133L-74 93Q-26 85 0 96Q31 85 74 93L93 133Q28 128 0 140Q-28 128-93 133',cream,ink,4)
        path('M0 99V133M14 106H60M14 116H71M-14 106H-60M-14 116H-71',null,'#98b3af',3)
        if(girl){
          path('M-73 76Q-130 100-95 120H-63M72 78Q125 96 106 115L77 121',sweater,ink,5)
          oval(73,109,27,15,skin,ink,5)
        }else path('M-72 75Q-124 88-92 119H-70',sweater,ink,5)
        at(-62+5*Math.sin(5*t),104+bob*.5,-.64+.09*wave,1,()=>{
          box(-8,-52,16,78,5,girl?'#ffb929':'#31bdaf',ink,4)
          path('M-8 21H8L0 40Z',cream,ink,4)
          oval(0,1,23,17,skin,ink,4)
        })
      })
    }
    pupil(-165,true)
    pupil(165,false)
    c.restore()
  }
})()
