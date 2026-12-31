// Illustrations share the film clock so the poster and the final frame can be drawn independently.
;(() => {
  function kit(c, ink) {
    c.lineJoin=c.lineCap='round'
    function draw(p, fill, stroke=ink, width=6) {
      if(fill) { c.fillStyle=fill; c.fill(p) }
      if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
      return p
    }
    function at(x,y,angle,fn) {
      c.save()
      c.translate(x,y)
      c.rotate(angle)
      fn()
      c.restore()
    }
    const path=(d,...args)=>draw(new Path2D(d),...args)
    const line=(d,color=ink,width=6)=>path(d,null,color,width)
    function box(x,y,w,h,r,...args) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return draw(p,...args)
    }
    function oval(x,y,rx,ry,...args) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,Math.PI*2)
      return draw(p,...args)
    }
    function tone(y,h,...colors) {
      const g=c.createLinearGradient(0,y,0,y+h)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function star(x,y,t) {
      at(x,y,Math.sin(t*2)*.15,()=>{
        const size=1+.17*Math.sin(4*t)
        c.scale(size,size)
        path('M0 -24Q3 -3 20 0Q3 4 0 24Q-3 4 -20 0Q-3 -3 0 -24Z','#ffcf53',ink,4)
      })
    }
    return {at,path,line,box,oval,tone,star}
  }

  window.duckhuntroom=(c,t)=>{
    c.save()
    const ink='#163f35', wood='#7c4125'
    const {at,path,line,box,oval,tone,star}=kit(c,ink)
    oval(4,240,298,30,'#62482822',null)
    // A little oak bookcase, seen through the camera.
    path('M-252 215V-8 A252 236 0 0 1 252 -8V215Z',tone(-240,440,'#ffd18b','#c37644'),ink,9)
    path('M-225 180V-7 A225 210 0 0 1 225 -7V180Z',tone(-217,397,'#568d72','#b4d290','#efdc98'),ink,7)
    line('M-239 114V0A239 223 0 0 1 -3 -230','#ffe8a3',5)
    box(-252,176,504,55,13,'#a45c38',ink,8)
    box(-280,164,560,46,12,tone(164,46,'#ffe1a0','#dd8c50'),ink,8)
    line('M-260 175H159 M199 175H252','#fff2bd',5)
    line('M-137 193H-60M26 190H174M188 190H205',wood,4)

    function book(x,y,tilt,h,w,color) {
      at(x,y,tilt,()=>{
        box(-w/2,-h,w,h,8,color,ink,7)
        box(8-w/2,14-h,w-16,31,4,'#ffefbd',ink,4)
        line('M'+(6-w/2)+' -25h'+(w-12)+'M'+(6-w/2)+' -39h'+(w-12),'#ffebac',5)
        line('M'+(8-w/2)+' '+(53-h)+' V-52','#ffffff59',4)
      })
    }
    book(219,160,0,208,55,'#cb6655')
    book(160,160,0,246,62,'#498c99')
    book(102,158,.09,195,54,'#e8a644')

    // The duck peeks above two stacked books.
    at(12,4+7*Math.cos(t*3.6),-.045*Math.sin(t*2.6),()=>{
      path('M-85 -12C-158 -70 -83 -187 -2 -143Q-15 -158 -7 -175Q16 -170 26 -140Q38 -161 55 -156Q54 -137 39 -124Q91 -79 52 -23Q94 0 129 -19C146 86 70 122 -8 120Q-178 112 -85 -12Z',
        tone(-159,265,'#fffa9d','#ffdc33','#f7a524'),ink,9)
      path('M-73 57Q-27 91 40 72Q81 58 109 15Q82 105 5 112Q-44 108 -73 57Z','#ed9623',null)
      path('M-23 37Q-2 -6 42 13Q63 20 84 7Q80 55 35 63Q-20 67 -23 37Z',tone(10,55,'#fff38d','#ffc12b'))
      line('M-66 -106 Q-50 -128 -23 -127','#ffffe4',10)
      oval(-48,-69,14,18,'#1b332f',null)
      oval(-52,-76,5.5,6,'#fff',null)
      oval(-8,-44,20,12,'#ff9963',null)
      path('M-86 -57Q-98 -45 -127 -48Q-146 -49 -139 -32Q-121 -3 -89 -8Q-61 -13 -68 -36Q-71 -48 -86 -57Z','#ff802b')
      line('M-136 -34Q-111 -25 -84 -36','#ad3e1b',4)
      line('M-11 28Q2 15 16 21','#fff8ac',6)
    })
    for(const [x,y,w,color] of [[-95,121,228,'#c95147'],[-123,82,238,'#37897b']]) {
      box(x,y,w,40,11,color,ink,6)
      box(x+29,y+7,w-29,26,5,'#fff5d8',ink,4)
      line('M'+(x+46)+' '+(y+20)+'h'+(w-63),'#d39251',3)
    }
    path('M42 100H69V142L55 133L42 142Z','#ffad44',ink,4)

    // Leaves sway around their own stems, with the pot fixed to the shelf.
    function leaf(x,y,a,k,color) {
      at(x,y,a+.05*Math.cos(3*t+a),()=>{
        c.scale(k,k)
        path('M0 0Q-78 -51 -4 -132Q74 -55 0 0Z',color,ink,7)
        line('M0 1Q-10 -35 -3 -94 M-3 -34L16 -56 M-4 -67L-21 -84','#e0f4a3',5)
      })
    }
    leaf(-171,50,-.3,1.19,'#409967')
    leaf(-166,47,.32,.94,'#8dc95f')
    leaf(-179,60,-.98,.87,'#78bb62')
    leaf(-164,68,1.13,.74,'#47a672')
    path('M-245 57L-226 144Q-222 160 -202 160H-137Q-115 160 -113 142L-98 57Z',tone(70,87,'#c55734','#ff9658'))
    box(-254,45,167,35,11,'#ffac6d',ink,7)
    line('M-235 57H-155','#ffe0ad',6)
    line('M-207 100Q-173 132 -132 99','#ffe1aa',8)

    const pad=5*Math.sin(3.1*t)
    for(const a of [-1,1]) for(const b of [-1,1]) at(a*(311+pad),b*(269+pad),0,()=>{
      c.scale(-a,-b)
      line('M0 64V16Q0 0 16 0H72',ink,13)
    })
    oval(239,-211,14,14,'#ff6440',ink,5)
    star(-195,-175,t)
    star(127,-123,t+1)
    c.restore()
  }

  window.pagegaps=(c,t)=>{
    c.save()
    const ink='#142e49', mint='#3edbb7', coral='#fa6557'
    const {at,path,line,box,oval,tone,star}=kit(c,ink)
    oval(0,227,297,28,'#0545541e',null)
    // The two sheets have matching text, chart and image positions.
    function page(missing) {
      const edge=missing?'#ecaaa2':'#6ec7ca'
      box(-124,-185,252,386,15,edge,ink,7)
      path('M-106 -199H58L125 -132V173Q125 188 108 188H-108Q-125 188 -125 171V-181Q-125 -199 -106 -199Z',
        tone(-200,388,'#fff','#f5fafc','#cee8ed'),ink,8)
      path('M58 -199V-147Q58 -132 73 -132H125Z',edge,ink,6)
      box(-96,-162,119,18,9,ink,null)
      line('M-91 -119H20 M-91 -97H83','#5f899e',8)
      line('M-91 151H12','#7b9bac',7)
      if(missing) {
        c.setLineDash([13,12])
        for(const y of [-69,39]) box(-95,y,190,84,9,'#ffe4db',coral,7)
        c.setLineDash([])
        line('M-15 66L15 96 M15 66L-15 96',coral,8)
      } else {
        box(-95,-69,190,84,9,tone(-69,85,'#8dedde','#dcfff0'),ink,5)
        path('M-94 -37H94M-94 -10H94M-18 13V-67M40 13V-67',null,ink,4)
        box(-95,-68,190,30,[8,8,0,0],'#26bda5',ink,5)
        box(-95,39,190,84,9,'#a2e1ff',ink,5)
        oval(52,65,13,13,'#ffe270',ink,4)
        path('M-93 108L-37 57L9 98L31 81L94 111Q95 123 84 123H-84Q-95 123 -93 108Z',mint,ink,5)
      }
    }
    at(-139,-13+5*Math.sin(t*2),-.115,()=>page(false))
    at(135,-12-5*Math.sin(t*2),.09,()=>page(true))
    // A mint-rimmed loupe tracks the missing block.
    at(74+13*Math.sin(t*2.1),75+13*Math.cos(2.1*t),-.04*Math.sin(3*t),()=>{
      c.scale(.78,.78)
      at(0,0,-.73,()=>{
        box(-18,91,36,86,10,'#91b5c8',ink,7)
        box(-32,142,64,161,24,tone(142,161,'#335f83',ink),ink,8)
        box(-35,141,70,29,10,mint,ink,6)
        line('M-15 191V263','#709db1',9)
      })
      oval(0,6,117,117,'#0e8e95',ink,8)
      oval(0,0,116,116,tone(-112,224,'#bbfff3',mint,'#16b89f'),ink,8)
      oval(0,0,95,95,tone(-95,190,'#e7fffb','#ffffff','#c6e8e9'),ink,7)
      path('M-62 33L-13 -55Q0 -76 13 -55L62 33Q74 54 49 54H-49Q-74 54 -62 33Z',
        tone(-57,110,'#ff9c72',coral),ink,7)
      line('M0 -25V9','#fff',14)
      oval(0,31,8,8,'#fff',null)
      line('M-71 -38Q-58 -65 -27 -77 M-75 -20L-76 -15','#fff',9)
    })
    star(-272,-221,t)
    star(8,-242,t+1)
    star(-54,221,t+2)
    c.restore()
  }
})()
