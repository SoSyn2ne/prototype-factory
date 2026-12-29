// A late bus under the moon, and a painted whale breaching the sketchbook.
;(() => {
  function tools(c) {
    c.lineCap=c.lineJoin='round'
    function group(x,y,angle,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      draw()
      c.restore()
    }
    function paint(p,fill,stroke,width) {
      if(fill){ c.fillStyle=fill; c.fill(p) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    function oval(x,y,w,h,...style) {
      const p=new Path2D()
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      return paint(p,...style)
    }
    function box(x,y,w,h,r,...style) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...style)
    }
    function tint(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const path=(d,...style)=>paint(new Path2D(d),...style)
    function star(x,y,r,color) {
      group(x,y,0,()=>{
        c.scale(r,r)
        path('M0 -1Q.12 -.1 .82 0Q.12 .1 0 1Q-.12 .1 -.82 0Q-.12 -.1 0 -1',color)
      })
    }
    return {group,oval,box,path,tint,star}
  }

  window.eveningbell=(c,t)=>{
    c.save()
    const {group,oval,box,path,tint,star}=tools(c)
    const ink='#142752', cream='#fff5cf', gold='#ffc455', coral='#fc6249'
    const time=t>=12?t-12:t
    const drift=time*36
    // Distant tower, hillside flats and the bridge move at different speeds.
    group(2,-12,0,()=>{
      c.shadowColor='#19245644'; c.shadowBlur=30; c.shadowOffsetY=20
      const sky=oval(0,0,337,337,tint(0,-325,0,200,'#102252','#314895','#b074a8','#ffbc6f'),ink,7)
      c.shadowColor='transparent'
      c.clip(sky)
      for(let i=1;i<78;i++){
        const x=(i*131.7)%644-322,y=-322+(i*i*23.48)%262
        const size=1+.43*Math.sin(t*3+i)
        if(i%7===0)star(x,y,9*size,cream)
        else oval(x,y,1.9*size,1.9*size,'#fff5cdda')
      }
      group(97,-194,0,()=>{
        c.shadowColor='#ffd66a99'; c.shadowBlur=35
        path('M6 -88C-62 -48 -11 51 77 12C45 122 -103 80 -88 -17Q-78 -81 6 -88',tint(0,-90,0,68,cream,'#ffcb57'))
        star(29,-33,25,cream)
      })
      for(const [x,y,s] of [[-186,-192,.71],[-38,-127,.58],[237,-96,1]]){
        group(x-drift*.18,y,0,()=>{
          c.scale(s,s)
          path('M-96 0Q-87 -21 -61 -18Q-31 -73 2 -30Q43 -54 56 -16Q88 -17 95 0Z','#bad1ff55')
          path('M-78 10H-21M-9 10H12',null,'#f9dddb94',4)
        })
      }
      group(-108-drift*.28,-34,0,()=>{
        path('M-14 0L-5 -119H5L14 0M0 -120V-202',ink,ink,4)
        box(-11,-150,22,52,4,ink)
        box(-22,-140,44,20,5,ink)
        box(-19,-136,38,7,3,gold)
        oval(0,-198,4+Math.sin(t*5),4,coral)
      })
      path('M-360 12Q-115 -187 76 -40T353 -31V180H-360Z','#45438a')
      for(let i=0;i<16;i++){
        const x=i*49-365-drift*.44,y=-27-89*Math.cos(i*7)**4
        box(x,y,47,200,2,i%3?'#273476':'#3a5493')
        box(x+7,y-9,22,10,1,'#273476')
        for(let j=0;j<18;j++){
          box(x+6+j%3*13,y+9+Math.floor(j/3)*16,8,9,1,(j*5+i*8)%11<4?'#ffe695':'#657ec4')
        }
      }
      box(-337,85,674,280,0,ink)
      for(let i=0;i<10;i++)box(-342+91*i-drift,71,10,69,2,ink)
      box(-335,62,670,11,2,'#97bccf',ink,4)
      box(-337,152,674,198,0,tint(0,152,0,315,'#354875','#162757'))
      for(let i=0;i<6;i++)box(i*160-388-drift,253,92,9,3,'#ffd079')
    })
    // The wheels turn with the road markings, independently of the suspension.
    group(67+drift*.28,2*Math.sin(6*t),-.045,()=>{
      oval(5,219,254,23,'#0c183ad6')
      path('M195 140L291 158L291 192L197 183Z',tint(216,0,294,0,'#fffcaeaf','#fffcae00'))
      box(-124,-63,163,37,14,'#fff3c3',ink,6)
      for(let j=0;j<9;j++)box(-106+j*15,-55,7,14,3,'#ca9260')
      const shell=path('M-214 -45H158Q202 -45 211 3L233 96V157Q233 185 205 185H-225Q-255 185 -255 155V-1Q-255 -45 -214 -45Z',tint(0,-35,0,163,'#fff4c1','#ffca56','#ffa838'),ink,8)
      group(0,0,0,()=>{
        c.clip(shell)
        box(-256,107,495,17,0,cream)
        box(-256,129,492,9,0,coral)
        box(-256,166,495,20,0,'#c85b36')
        path('M118 -45Q150 -45 150 -16V186H250V-45Z','#f9822a')
      })
      box(-235,-20,278,109,14,ink)
      for(let j=0;j<4;j++){
        group(-198+j*68,35,0,()=>{
          c.clip(box(-29,-46,58,91,7,tint(0,-43,0,53,cream,'#ffa346')))
          box(-29,-46,58,10,2,'#feb35b')
          if(j!==2) {
            box(-29,19,24,32,10,'#965b53')
            oval(1,49,24,29,ink)
            oval(4,9,18,18,ink)
            path('M4 0L14 10L20 10L21 18L13 23L6 23L1 13Z','#ffbc7f')
            path('M9 12Q11 15 14 12',null,ink,2)
          }
          path('M-31 5L-3 -48H14L-31 34M-19 46L25 -43L-11 46Z','#fff9d958')
        })
      }
      box(52,-20,86,196,10,ink)
      for(const x of [60,99]){
        box(x,-12,31,158,5,tint(0,0,0,145,'#ffcd73','#a8554a'))
        box(x,68,31,7,2,ink)
        box(x+3,4,5,43,2,cream)
      }
      path('M157 2H205L225 84H157Z',tint(171,0,220,84,'#92c5ec','#365584'),ink,7)
      path('M163 31L181 6H197L163 56M167 65L200 14L174 64Z','#ccf1ff9c')
      path('M187 84L211 64M203 67L217 63M215 9H239V32',null,ink,5)
      box(229,23,19,36,8,'#48658f',ink,5)
      box(156,-27,39,20,6,ink)
      for(let i=0;i<4;i++)box(161+i*8,-22,5,10,2,cream)
      box(164,115,52,12,4,ink)
      box(164,133,52,6,3,ink)
      box(206,148,26,17,7,'#fffcc4',ink,4)
      box(-254,117,17,31,5,coral,ink,4)
      for(const x of [-135,147])group(x,180,drift*1.28/43,()=>{
        oval(0,0,43,43,ink)
        oval(0,0,27,27,'#a7c8dc')
        for(let j=0;j<5;j++)group(0,0,j*Math.PI*.4,()=>oval(0,-18,4,4,'#46638b'))
        oval(0,0,11,11,cream,ink,3)
      })
    })
    // Seven o'clock wake-up alarm. Only the second hand advances.
    group(-192,184,-.16+.022*Math.sin(4*t),()=>{
      path('M-66 87L-85 122M66 87L85 122M-64 -85L-105 -136M64 -85L105 -136M0 -89V-134',null,ink,17)
      path('M-66 87L-85 122M66 87L85 122',null,gold,6)
      box(-22,-140,44,17,6,gold,ink,5)
      for(const side of [-1,1])group(side*81,-105,side*.68,()=>{
        path('M-51 0C-51 -61 51 -61 51 0Z',coral,ink,7)
        path('M-31 -18Q-19 -35 4 -33',null,'#ffb994',6)
      })
      oval(0,0,123,123,coral,ink,8)
      oval(0,0,103,103,cream,ink,6)
      for(let i=0;i<12;i++)group(0,0,i*Math.PI/6,()=>box(-4,-93,8,i%3?12:21,4,ink))
      path('M-28 49L0 0V-66',null,ink,13)
      group(0,0,t*Math.PI/30,()=>path('M0 19V-75',null,coral,4))
      oval(0,0,11,11,coral,ink,4)
    })
    c.restore()
  }

  window.whaleproof=(c,t)=>{
    c.save()
    const {group,oval,box,path,tint,star}=tools(c)
    const ink='#093659', paper='#fff9e4', pale='#b5f6eb', blue='#1268ac', sea='#01aebd', red='#f45b39'
    const tide=Math.sin(t*2.4)
    // Open sketchbook, with the thickness of the page block visible at the front.
    group(0,0,-.045,()=>{
      const cover='M-246 78Q-115 40 0 96Q126 48 251 84L344 296Q221 270 29 339H-28Q-187 270 -343 296Z'
      group(0,10,0,()=>{
        c.shadowColor='#004f575c'; c.shadowBlur=30; c.shadowOffsetY=15
        path(cover,'#048589',ink,8)
      })
      const leaf='M-239 69Q-121 39 0 91Q112 44 243 75L327 270Q201 248 0 321Q-163 252 -327 271Z'
      for(const y of [26,17,9,0])group(0,y,0,()=>path(leaf,y?'#ffe1a5':paper,y?'#97684a':ink,y?2:5))
      path('M0 90L-34 88L-46 304L0 319L57 300L30 91Z',tint(-39,0,47,0,paper,'#ecc68a',paper))
      path('M0 91V321',null,ink,3)
      for(let i=0;i<10;i++){
        const y=99+i*22
        oval(-16,y,6,6,ink)
        oval(16,y,6,6,ink)
        group(0,y,0,()=>{
          path('M-16 0C-23 -23 21 -23 16 0',null,ink,7)
          path('M-15 -7Q-6 -20 11 -11',null,paper,2)
        })
      }
      // A graphite thumbnail and swatches on the margins.
      group(-193,217,.12,()=>{
        path('M-87 4Q-66 -53 -6 -29Q46 -5 72 -27Q60 -34 60 -47Q83 -44 82 -33Q95 -49 106 -44Q103 -26 86 -24Q55 15 11 16Q-51 44 -87 4Z',null,'#597678',3)
        path('M-87 4Q-53 15 -23 -3M-54 12Q-41 22 -27 23M-44 9Q-22 22 -14 20M-9 5Q11 26 32 24Q22 13 13 9',null,'#597678',2)
        oval(-51,-7,3,3,ink)
      })
      ;[ink,blue,sea,red].forEach((color,i)=>group(56+i*41,254-i*10,-.23,()=>{
        path('M-15 -13L13 -15L10 -10L16 -12L14 9L-16 15L-12 9L-17 9Z',color)
      }))
    })

    // A disk of orange gouache and a pair of distant gulls.
    oval(69,-217,120,120,tint(0,-325,0,-115,'#f97341','#ffbf4f'))
    path('M-29 -245H54M-4 -230H26M93 -189H174M64 -180H112',null,'#ffe69a',3)
    for(const [x,y,s] of [[106,-270,1],[217,-304,.72],[274,-253,.58]])group(x+tide*5,y,0,()=>{
      c.scale(s,s)
      path('M-37 -14Q-15 -15 0 0Q12 -20 35 -22Q12 -10 1 13Q-12 -6 -37 -14',ink)
    })
    for(const [x,y,r] of [[-267,-275,22],[34,-367,13],[307,-52,19],[-336,-71,12]])star(x,y,r+2*tide,sea)

    function crest(x,y,s,side){
      group(x,y,0,()=>{
        c.scale(s*side,s)
        path('M-125 74C4 48 -110 -85 32 -111C83 -120 105 -82 90 -62C65 -87 30 -65 49 -22Q63 8 100 17Q42 24 1 74Z',sea,ink,5)
        path('M-70 46C-7 15 -58 -57 21 -89C-21 -50 39 5 56 10Q-10 0 -47 68Z',blue)
        path('M-77 21Q-54 -5 -55 -34Q-51 -55 -35 -60Q-39 -87 -14 -91Q-9 -115 16 -110Q38 -134 61 -108Q88 -116 91 -92Q108 -79 95 -62Q80 -81 67 -70Q50 -67 46 -46Q22 -60 39 -81Q17 -83 9 -48Q-13 -54 -7 -68Q-30 -58 -28 -34Q-42 -33 -51 -8Z',paper,ink,4)
        path('M-62 45Q-8 12 -23 -30M-52 59Q-5 29 -4 -5M5 -20Q12 2 31 8',null,pale,4)
      })
    }
    path('M-310 139Q-274 89 -246 18Q-159 85 -101 43L105 32Q192 49 251 4L297 127Q233 115 152 160Q-35 208 -159 149Q-235 121 -310 139Z',blue,ink,5)
    crest(-251,101-7*tide,.88,1)
    crest(215,69+9*tide,1.04,-1)

    // The flukes and far flipper sit behind the body. The throat pleats and
    // pebble markings are clipped to the hand-drawn silhouette as it rises.
    group(-1,-5+11*tide,.028*Math.sin(2*t),()=>{
      group(200,-82,.12*Math.sin(2.4*t-.65),()=>{
        path('M-6 28C-10 -59 -94 -44 -94 -126Q-60 -103 -28 -100Q12 -92 19 -52C55 -104 92 -70 146 -105C129 -20 46 -49 17 19Z',tint(0,-98,24,-14,sea,blue,ink),ink,6)
        path('M-84 -106Q-43 -72 -19 -80Q0 -74 10 -38Q-14 -68 -35 -64Q-71 -78 -84 -106M28 -34Q53 -66 86 -65Q112 -66 129 -83Q115 -56 81 -55Q47 -51 28 -34',pale)
      })
      path('M-109 20Q-140 99 -208 114Q-206 69 -179 28Z',blue,ink,6)
      const whale='M-307 -120C-314 -179 -206 -230 -112 -226C10 -221 43 -127 122 -93Q144 -90 155 -110L160 -79Q189 -68 194 -96L221 -84C209 3 113 67 2 70C-123 76 -295 -6 -307 -120Z'
      const body=path(whale,tint(-69,-228,-93,61,'#39c6cc','#0578bd','#103976',ink),ink,7)
      group(0,0,0,()=>{
        c.clip(body)
        path('M-320 -88Q-283 -201 -120 -199C-8 -200 67 -61 163 -64Q109 -57 53 -105Q-68 -206 -146 -177Q-245 -174 -307 -77Z','#8cf6dd77')
        path('M-269 -166Q-198 -222 -103 -213Q-212 -211 -269 -166M-106 -213Q-64 -214 -31 -189L-61 -199Z',pale)
        for(let i=0;i<99;i++){
          const x=(i*97.87)%516-309,y=-223+(i*i*53.1)%200
          group(x,y,.4*Math.sin(i),()=>oval(0,0,1+i%6,1+i%4,i%4?'#b5f9ec68':'#003b6e55'))
        }
        const throat=path('M-309 -116C-251 -55 -213 -62 -154 -65C-68 -75 28 59 208 -50L226 82L-186 110Z',tint(-149,-80,-188,46,paper,pale,'#83d8de'),ink,5)
        group(0,0,0,()=>{
          c.clip(throat)
          for(let i=0;i<12;i++)path('M'+(-279+i*21)+' -99q33 119 192 178',null,'#14658a',3)
        })
        path('M-313 -117C-248 -60 -194 -75 -152 -77Q-121 -79 -107 -63',null,ink,6)
      })
      path(whale,null,ink,6)
      oval(-173,-102,15,15,paper,ink,4)
      oval(-176,-101,10,10,ink)
      oval(-178,-105,3.6,3.6,paper)
      path('M-192 -127Q-180 -139 -165 -130',null,ink,4)
      group(-81,-26,.07*tide,()=>{
        path('M4 -4C50 1 66 50 163 97Q132 110 92 95Q56 94 17 59Q-5 49 -16 18',tint(62,0,15,73,sea,blue,ink),ink,6)
        path('M11 12Q34 19 64 53Q26 25 11 12M30 45Q74 85 130 89Q93 97 30 45',pale)
        for(let i=0;i<5;i++)oval(14+i*10,28+9*i,4,3,pale)
      })
      group(-120,-222,.03*tide,()=>{
        c.scale(1,1+.08*tide)
        path('M-6 0Q-17 -73 -75 -75C-108 -72 -108 -109 -79 -108Q-35 -111 -5 -46Q5 -131 68 -135C98 -134 99 -96 69 -95Q15 -94 5 0Z',sea,ink,5)
        path('M3 -34Q14 -109 60 -114M-14 -45Q-36 -92 -76 -93',null,pale,5)
        for(const [x,y,r] of [[-98,-44,8],[-51,-139,11],[-20,-106,6],[84,-66,9],[55,-43,6]])oval(x,y+8*Math.sin(t*3+x),r,r*1.19,sea,ink,3)
      })
    })
    // Foam spreads across both pages while the wet brush follows the right curl.
    group(0,4*tide,0,()=>{
      path('M-294 130Q-233 125 -211 61Q-199 124 -144 112Q-82 113 -66 72Q-26 137 97 100Q153 55 170 17Q192 83 225 64Q252 55 286 50Q208 84 251 127Q189 123 148 152Q41 198 -107 161Q-223 119 -294 130Z',sea,ink,5)
      path('M-260 123Q-210 101 -211 61Q-191 89 -164 76Q-160 129 -96 106Q-73 71 -49 79Q-37 97 -6 101Q34 115 72 103Q11 140 -48 121Q-65 106 -75 123Q-148 153 -215 110Z',paper,ink,4)
      path('M-217 138Q-135 142 -84 151M-67 147Q36 175 135 139M43 146Q109 143 158 103M164 132Q191 94 227 91',null,pale,6)
      for(const [x,y,r] of [[-305,-16,8],[-286,-36,6],[-314,53,8],[254,-38,8],[308,41,11],[324,6,6],[-158,67,7],[-133,88,5],[111,59,8]])oval(x,y+7*Math.sin(4*t+x),r,r*1.2,paper,ink,3)
    })
    group(147,161+7*tide,-.78+.025*tide,()=>{
      path('M71 -18Q271 -13 302 0Q278 13 71 18Z',red,ink,5)
      path('M90 -9Q151 -9 255 -3',null,'#ffb273',4)
      path('M0 0Q24 -31 57 -19L57 19Q25 28 0 0',ink,ink,4)
      path('M-13 -2Q12 5 39 -19Q23 0 38 17Q7 15 -13 -2',sea)
      box(52,-20,55,40,5,tint(0,-20,0,20,'#518798',paper,'#66a9b4'),ink,4)
      for(const x of [61,96])box(x,-17,3,34,1,ink)
    })
    c.restore()
  }
})()
