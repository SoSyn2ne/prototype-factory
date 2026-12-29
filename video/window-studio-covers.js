// Opening and closing illustrations, centred on the camera used by series.js.
;(() => {
  function brush(c) {
    c.lineJoin = c.lineCap = 'round'
    function group(x,y,a,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      draw()
      c.restore()
    }
    function paint(p,fill,line,w=5) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (line) { c.lineWidth=w; c.strokeStyle=line; c.stroke(p) }
      return p
    }
    function path(d,...style) { return paint(new Path2D(d),...style) }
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
    function grad(x,y,X,Y,...colors) {
      const gradient=c.createLinearGradient(x,y,X,Y)
      colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color))
      return gradient
    }
    function glint(x,y,size,color) {
      group(x,y,0,()=>{
        c.scale(size,size)
        path('M0 -1Q.07 -.08 .86 0Q.08 .08 0 1Q-.08 .08 -.86 0Q-.08 -.08 0 -1',color)
      })
    }
    return {path,box,oval,group,grad,glint}
  }

  window.glasswords=(c,t)=>{
    c.save()
    const {path,box,oval,group,grad,glint}=brush(c)
    const ink='#113e34', cream='#fff4d1', gold='#ffce77'
    const brass=grad(-285,0,285,0,'#c47939','#fff2ac','#efb259','#a2582d')
    oval(0,301,322,32,'#0c62522b')
    box(-277,-243,554,530,18,grad(-256,0,261,75,'#208e6d',ink,'#125c4a'),ink,8)
    box(-245,-197,490,426,6,brass,ink,6)
    // Blue sky, shaded interior and passing reflections on the pane.
    group(0,0,0,()=>{
      c.clip(box(-235,-191,470,408,5,grad(-124,-206,115,225,'#123b3c','#176653','#113f38','#2d8162'),ink,5))
      path('M-250 -155L-164 -60V38H-111V20H-36V155L-250 117ZM250 -151L175 -92V12H121V101H53V165L250 182Z','#91e6c42d')
      for (const side of [-1,1]) group(side*189,-175,0,()=>{
        path('M0 0V51',null,ink,5)
        oval(0,71,14,14,'#fff6ac')
        path('M-32 68Q-20 42 0 42Q20 42 32 68Z',gold,ink,4)
      })
      const k=60*Math.sin(t*1.9)
      group(k,0,.47,()=>{
        for(const [x,w] of [[-209,59],[-139,18],[171,41],[225,14]])
          box(x,-360,w,720,0,'#f6ffed21')
      })
      // Three strips of cut vinyl turn over before the poster frame.
      const flip=-Math.cos(Math.PI*Math.max(0,Math.min(1,(t-.51)/.92)))
      group(0,0,0,()=>{
        c.scale(flip,1)
        c.fillStyle=cream
        c.textAlign='center'
        c.textBaseline='middle'
        c.font='900 91px "Noto Sans KR", sans-serif'
        c.fillText('아침 정원',0,17,384)
        path('M-106 -52Q0 -97 106 -52M-155 93Q-121 73 -91 87M91 87Q121 73 155 93',null,cream,6)
        glint(0,-90,22,gold)
        for(const x of [-118,118])glint(x,123,16,cream)
        path('M33 112C101 88 83 155 37 147',null,cream,10)
        path('M-54 107H49Q45 163 0 163Q-50 163 -54 107Z',cream)
        path('M-67 168Q-3 181 65 168',null,cream,8)
        for (let i=-1;i<=1;i++) group(i*21,94-3*Math.sin(t*4+i),0,()=>{
          path('M0 0C14 -10 -14 -14 0 -24',null,cream,6)
        })
      })
    })
    box(-294,224,588,28,7,grad(0,224,0,252,cream,'#deb06b','#ac622f'),ink,6)
    box(-292,273,584,20,6,'#0f5d43',ink,5)
    box(-255,-321,510,38,13,brass,ink,6)
    // Awning ribs fan outward. The scallops sway a little at the hem.
    for(let i=0;i<9;i++) {
      const x=(i-4.5)*55, X=(i-4.5)*69
      const green=i%2===0
      const face=green?grad(0,-304,0,-173,'#58b784','#22925e','#11704e'):grad(0,-304,0,-173,'#fffbdc','#ffedbd','#ffd894')
      path(`M${x} -302h55L${X+69} -181h-69Z`,face,ink,3)
      group(X,-181,0,()=>{
        c.scale(1,1+.045*Math.sin(4*t+i))
        path('M0 0H69V18C69 66 0 66 0 18Z',green?'#116043':'#f7d799',ink,4)
        path('M5 2H63',null,green?'#95ddb0':cream,5)
        path('M9 20C10 50 59 50 60 20',null,green?'#74c692':cream,3)
      })
    }
    // Plant pots frame the sign without covering its text.
    for(const side of [-1,1])group(side*265,222,0,()=>{
      c.scale(side,1)
      for (let i=-2;i<=2;i++) group(0,0,i*.43+.045*Math.sin(3*t+i),()=>{
        c.scale(.91,1.03-.14*Math.abs(i))
        path('M0 3Q-61 -74 0 -134Q55 -73 0 3Z',grad(0,0,12,-118,'#17624a',i%2?'#7cba3f':'#c5db55'),ink,4)
        path('M0 0Q-8 -72 0 -108',null,'#f3ee9177',4)
      })
      path('M-52 2H52L40 77Q0 91 -40 77Z',grad(-50,0,50,0,'#b95731','#ffa350','#ea7540'),ink)
      box(-58,-13,116,30,7,'#ffae60',ink)
      path('M-30 32H28M-24 46H24',null,cream,4)
    })
    for(const [x,y] of [[-310,-300],[310,-64],[-315,31],[279,-287]])
      glint(x,y,20+7*Math.sin(4*t+x),'#de872b')
    c.restore()
  }

  window.whitepoints=(c,t)=>{
    c.save()
    const {path,box,oval,group,grad,glint}=brush(c)
    const ink='#1f2656', blue='#234da8', white='#fff'
    const metal=['#a65b22','#f9c769','#fffee2','#e89b35','#7d3c1b']
    oval(12,303,286,26,'#48336521')
    group(0,20,-.08+.02*Math.sin(t*2),()=>{
      // The photo holds the same bottle as the sample in the uploader.
      box(-298,-225,607,505,24,'#6886c2',ink,7)
      box(-303,-255,606,512,22,grad(0,-256,0,256,'#eff1f4',white),ink,7)
      group(0,0,0,()=>{
        c.setLineDash([13,14])
        box(-273,-225,546,452,5,null,'#a7b7d2',4)
      })
      oval(28,195,181,17,'#9d53262d')
      oval(2,187,122,10,'#bd642d44')
      box(-42,-148,84,64,10,grad(-39,0,42,0,...metal),'#714530')
      box(-56,-117,112,25,9,grad(-56,0,56,0,...metal),'#714530')
      box(-72,-192,144,70,14,grad(-71,0,71,0,'#141a36','#4b5279',ink,'#101432'),'#111630')
      for(let i=-59;i<=61;i+=8) {
        box(i,-187,3,60,2,'#99bcde70')
        box(i+3,-187,3,60,2,'#040c2b99')
      }
      box(-130,-94,260,290,55,grad(-127,0,127,0,'#e05813','#ffcb6e','#fff6be','#ffba53','#db4d08'),'#923618',6)
      box(-111,-75,222,246,38,grad(0,-74,0,165,'#ffb035','#ff991c','#e95706','#ff8816'),'#d84905',4)
      path('M-109 -46Q-80 -36 0 -43T109 -46',null,'#f75d01',5)
      path('M-109 -49Q-80 -39 0 -46T109 -49',null,'#ffdf82',3)
      path('M-118 104V-40Q-118 -81 -81 -82H40',null,'#fff6b4',9)
      path('M118 -11V120Q119 181 75 181H-65',null,'#ffd776',6)
      path('M-16 -74Q19 20 59 144',null,'#a32f0952',5)
      box(-90,-20,180,154,7,'#e6690b')
      box(-90,-24,180,154,7,'#fff5d7','#e19b43',3)
      box(-82,-16,164,138,4,null,'#dfa24b',2)
      oval(-3,26,24,22,grad(-23,6,21,45,'#ffb226','#f56805'))
      path('M0 9Q4 -12 32 -11Q26 8 0 9','#25613d')
      path('M-19 22Q-17 16 -12 14',null,'#fffbb8',3)
      c.textAlign='center'
      c.textBaseline='middle'
      c.fillStyle=ink
      c.font='italic bold 50px Georgia, serif'
      c.fillText('Citrus',0,80,147)
      path('M-40 109H40',null,'#d58c31',3)
      glint(-110,-67,26+8*Math.cos(t*4),white)
      glint(114,154,15+7*Math.sin(t*4),white)
      // Clockwise from top left. Only the three upper readings fall below 250.
      const points=[[-273,-225],[0,-225],[273,-225],[273,0],[273,226],[0,226],[-273,226],[-273,0]]
      points.forEach(([x,y],i)=>{
        const warn=i<3, pulse=Math.max(0,Math.min(1,(t-.48-i*.32)/.31))
        const r=warn?16+20*pulse:16
        if(warn && pulse>0)oval(x,y,r+8,r+8,'#3d7ed32c')
        oval(x,y,r,r,white,warn?blue:'#6279a3',warn?10:6)
        if(warn)oval(x,y,r*.43,r*.43,blue)
      })
    })
    // The pipette tips towards the photograph as the readings appear.
    group(99+6*Math.cos(3*t),241+5*Math.sin(3*t),1.08+.045*Math.sin(t*2),()=>{
      path('M-24 -158V-29L-10 -7V12Q0 24 10 12V-7L24 -29V-158Z',grad(-24,0,24,0,'#94baf5','#fff','#a7cef7'),ink,6)
      path('M-15 -94H15V-32L0 -8L-15 -32Z',blue)
      box(-32,-239,64,115,32,grad(-32,0,32,0,ink,'#567ddb',blue,ink),ink,6)
      box(-51,-154,102,36,15,grad(-50,0,50,0,'#3255b8','#81a3ff',blue),ink,6)
      path('M-12 -210V-176M-12 -112V-40',null,'#e4f4ff',5)
      oval(0,38,9,11,blue)
    })
    for (const [x,y] of [[-314,-303],[232,-305],[-330,104],[341,173]])
      glint(x,y,21+9*Math.sin(t*3+x),blue)
    c.restore()
  }
})()
