// Illustrated storefront tools. The film camera supplies the paper background.
;(() => {
  const tau = Math.PI * 2
  function desk(c,t) {
    c.lineJoin=c.lineCap='round'
    const group = (x,y,r,draw) => {
      c.save()
      c.translate(x,y)
      c.rotate(r)
      draw()
      c.restore()
    }
    const ink = (shape,fill,stroke,width) => {
      if(fill){ c.fillStyle=fill; c.fill(shape) }
      if(stroke){ c.strokeStyle=stroke; c.lineWidth=width; c.stroke(shape) }
      return shape
    }
    const draw = (d,...style)=>ink(new Path2D(d),...style)
    const rect = (x,y,w,h,r,...style)=>{
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return ink(p,...style)
    }
    const dot = (x,y,r,...style)=>{
      const p=new Path2D()
      p.arc(x,y,r,0,tau)
      ink(p,...style)
    }
    const light = (x,y,u,v,...colors)=>{
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    const gold = (x,y,u,v)=>light(x,y,u,v,'#f5a330','#ffe483','#fff8c1','#ffa12e','#bf551e')
    const cast = (blur,dy,color,draw)=>{
      c.save()
      c.shadowColor=color
      c.shadowBlur=blur
      c.shadowOffsetY=dy
      draw()
      c.restore()
    }
    const won = (x,y,size,color)=>group(x,y,0,()=>{
      c.scale(size,size)
      draw('M-60 -48L-32 48L0 -48L32 48L60 -48 M-69 -12H69 M-65 10H65',null,color,13)
    })
    const spark = (x,y,s,color)=>group(x,y,0,()=>{
      const r=s*(1+.16*Math.cos(t*4+y))
      c.scale(r,r)
      draw('M0 -1C.12 -.14 .16 -.1 .8 0Q.1 .1 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1',color)
    })
    return {group,draw,rect,dot,light,gold,cast,won,spark}
  }

  window.priceproof = (c,t) => {
    c.save()
    const {group,draw,rect,dot,light,gold,cast,won,spark}=desk(c,t)
    const indigo = (x,y,u,v)=>light(x,y,u,v,'#7ba4ff','#365ee5','#283eb6','#1b2577')
    const wave=Math.sin(t*2.2)
    // The sheet has a folded foot, a grid of cells and two cleared rows.
    group(72,6,.1,()=>{
      const page='M-191 -210Q-191 -236 -165 -236H161Q185 -236 185 -211V188L128 249H-167Q-191 249 -191 225Z'
      cast(28,14,'#2334685c',()=>draw(page,'#647bd2'))
      group(-4,-9,0,()=>{
        draw(page,light(-120,-220,190,232,'#e5efff','#fffefa','#fff','#cfdefb'),'#f6feff',4)
        rect(-168,-212,331,74,12,indigo(-110,-230,138,-122))
        for(let j=0;j<2;j++)for(let i=0;i<3;i++)rect(-145+i*18,-193+j*20,15,16,2,'#f3f9ff')
        rect(-66,-189,149,12,6,'#f5fbff')
        rect(-66,-165,94,7,3,'#b6d8ff')
        rect(-165,-115,325,259,10,'#f8fbff','#adc5eb',3)
        for(const x of [-109,-33,72]) rect(x,-115,2,259,0,'#c7dafa')
        for(let row=0;row<4;row++) {
          group(0,-82+64*row,0,()=>{
            if(row===2)rect(-162,-30,318,60,4,'#ffe7dd')
            if(row<3)rect(-164,31,323,2,0,'#c7dafa')
            rect(-93,-5,45,10,5,'#9db7eb')
            rect(-18,-6,row===2?64:50,12,5,row===2?'#f06b44':'#536db9')
            if(row<2) {
              dot(114,0,20,'#18b0a2')
              draw('M104 0L111 8L125 -8',null,'#fff',5)
            }else if(row===2) {
              draw('M114 -21L136 17H92Z','#ed5938','#ed5938',3)
              rect(111,-9,6,13,3,'#fff')
              dot(114,10,3,'#fff')
            }else rect(95,-5,40,10,5,'#b8c9f2')
          })
        }
        rect(-79,171,166,10,5,'#91aceb')
        rect(-79,195,94,9,4,'#c1d3f5')
        cast(10,3,'#48519940',()=>draw('M128 249V202Q128 188 143 188H185Z',light(129,193,151,224,'#bccde8','#fff')))
        draw('M-35 9C-62 16 -58 56 12 57C101 56 90 -10 -4 -1Q-19 0 -31 3',null,'#f0503a',6)
      })
    })

    // A pair of tags threaded with braided cord.
    const tag='M-114 -84Q-114 -98 -102 -109L-36 -167Q-25 -175 -15 -175H15Q26 -175 36 -167L102 -109Q114 -98 114 -84V184Q114 203 95 203H-95Q-114 203 -114 184Z'
    group(-151,10,-.4+.018*wave,()=>{
      cast(20,12,'#1b386156',()=>draw(tag,'#075975'))
      group(-4,-7,0,()=>draw(tag,light(-95,-154,85,160,'#afffe3','#34c9c5','#14878d'),'#d1fff2',3))
      draw('M-102 -68V164Q-102 184 -85 184H72',null,'#c6fcf0',3)
    })
    group(-111,3,-.145+.024*wave,()=>{
      cast(19,10,'#182c7785',()=>draw(tag,'#212977'))
      group(-4,-8,0,()=>{
        draw(tag,indigo(-101,-137,87,197),'#cdeaff',3)
        c.save()
        c.clip(new Path2D(tag))
        for(let i=0;i<150;i++) {
          const x=(i*83)%227-113,y=(i*53)%370-172
          rect(x,y,1+i%5,1,0,'#c1ddff27')
        }
        c.restore()
        draw('M-103 -75V174Q-103 191 -86 191H85Q103 191 103 174V-75',null,'#97b6ff',2)
        dot(0,-127,25,'#172375')
        dot(0,-130,24,gold(-17,-149,18,-113))
        dot(0,-130,12,'#122353','#bd651e',3)
        const cord='M0 -130C-71 -181 -84 -281 -20 -281C60 -281 62 -175 5 -133'
        draw(cord,null,'#925021',12)
        draw(cord,null,'#f6b856',9)
        c.save()
        c.setLineDash([3,7])
        draw(cord,null,'#fff3b7',6)
        c.restore()
        won(0,13,1.14,'#152a88')
        won(0,8,1.14,'#fffbe5')
        rect(-85,106,170,61,10,'#f1f9ff')
        for(let i=0;i<32;i++)rect(-73+i*4.6,118,i%5===0?3.8:1+i%3,37,0,'#293785')
      })
    })

    // The correcting pencil follows the curve of the circled price.
    group(94+9*wave,57+3*Math.cos(t*2.2),-1.165+.032*wave,()=>{
      const body='M0 0L67 -28H285Q305 -28 305 -8V8Q305 28 285 28H67Z'
      cast(18,12,'#6e3a2060',()=>draw(body,'#94451f'))
      draw('M0 0L66 -27H86V27H66Z',light(0,-26,0,27,'#fff4d4','#efbd78','#ae643e'))
      draw('M0 0L21 -8L23 7Z','#25334c')
      draw('M63 -28H246V28H63L71 15L63 0L71 -15Z',light(0,-28,0,28,'#ffd44e','#ff970a','#ed521d'))
      draw('M63 -28H242V-12H70Z','#ffda52')
      rect(80,-22,143,5,2,'#fffaac')
      draw('M68 15H242V27H63Z','#b8331c')
      rect(237,-28,68,56,19,light(0,-29,0,29,'#ffceb4','#ff7764','#bf203b'))
      rect(233,-30,36,60,5,light(0,-31,0,31,'#727fb2','#fff','#bdcbe3','#7185a8','#304277'))
      for(const x of [240,246,258,264])rect(x,-29,2,58,1,'#2e497984')
    })
    spark(-196,-72,22,'#fffbe5')
    spark(246,202,25,'#ffc64b')
    spark(205,-221,20,'#ffffff')
    c.restore()
  }

  window.screencheck = (c,t) => {
    c.save()
    const {group,draw,rect,dot,light,gold,cast,won,spark}=desk(c,t)
    const violet=(x,y,u,v)=>light(x,y,u,v,'#b0a1ff','#8150ee','#6132c8','#362586')
    const wave=Math.sin(2.2*t)
    function browser(front) {
      cast(30,17,'#41258158',()=>rect(-230,-162,468,367,34,'#432196'))
      rect(-230,-162,468,365,34,violet(-224,-160,228,198))
      rect(-240,-179,468,366,34,front?'#fdfaff':'#e3d8ff','#fffdff',4)
      rect(-237,-177,462,64,[32,32,0,0],front?violet(-197,-191,210,-96):light(-216,-175,183,-87,'#dfd2ff','#9c74ec'))
      for(const [i,color] of ['#ff7772','#ffd969','#6de9ce'].entries()){
        dot(-204+i*32,-143,11,'#3a1b8b6b')
        dot(-204+i*32,-146,10,color)
        dot(-207+i*32,-149,3,'#fff9')
      }
      rect(-102,-159,239,27,12,'#f7f1ffbf')
      for(const y of [-154,-145,-136])rect(164,y,29,4,2,'#f9f0ff')
      rect(-218,-90,211,250,22,light(-216,-67,4,168,'#d0b9fe','#f4efff','#d7beff'))
      rect(18,-79,181,16,8,'#452582')
      rect(18,-48,107,11,5,'#a694c7')
      won(41,13,.32,'#7845ce')
      rect(78,5,103,15,7,'#7742cf')
      rect(18,68,182,67,18,front?violet(60,64,93,167):'#9a86c0')
      draw('M91 102H133M117 87L133 102L117 117',null,'#fff',7)
    }
    group(-56,-63,-.172+.025*wave,()=>browser(false))
    group(28,51,.066,()=>{
      browser(true)
      // Paper shopping bag with a folded gusset, cotton handles and a daisy.
      group(-113,36+3*wave,-.088,()=>{
        const cord='M-45 -30C-46 -130 36 -130 32 -29'
        group(15,-10,0,()=>draw(cord,null,'#9b3429',10))
        const bag='M-76 -48L63 -58L85 -43L97 87L70 101L-96 87Z'
        cast(15,9,'#8b392550',()=>draw(bag,'#ac391f'))
        draw('M-76 -48L63 -58L85 -43L-57 -31Z','#b54424')
        draw('M63 -58L85 -43L97 87L70 101Z',light(63,-58,87,95,'#ff9039','#b43226'))
        draw('M75 -42L78 74L95 87L70 101Z','#953120')
        draw('M-76 -48L63 -41L70 101L-96 87Z',light(-57,-48,2,101,'#ffdf79','#ff9441','#f75338'),'#ffd078',2)
        draw('M-76 -48L63 -41L75 -48L85 -43',null,'#ffe4ac',4)
        for(const x of [-45,32])dot(x,-30,9,'#7f2b30','#ffe787',3)
        draw(cord,null,'#982f28',12)
        draw(cord,null,light(-45,0,31,0,'#fc6946','#ffe5a1','#ffd071','#ec6536'),8)
        for(let i=0;i<8;i++)group(-10,28,i*tau/8,()=>rect(-10,-44,20,35,10,'#fffbe4'))
        dot(-10,28,17,gold(-23,20,6,37),'#d27510',2)
      })
      const x=3,y=51,w=212,h=102
      c.save()
      c.setLineDash([10,8])
      c.lineDashOffset=-t*13
      rect(x,y,w,h,10,null,'#7544e5',5)
      c.restore()
      for(const u of [x,x+w])for(const v of [y,y+h])rect(u-8,v-8,16,16,4,'#fff','#5426cf',5)
    })
    // Click ripple and enamel cursor sit over the active difference marker.
    group(159+wave*8,180+8*wave,-.22,()=>{
      const p=(t*.7)%1
      c.save()
      c.globalAlpha*=1-p
      dot(0,0,12+44*p,null,'#ffe668',7)
      c.restore()
      const pointer='M0 0L7 110L33 84L52 126L78 113L57 72L94 69Z'
      group(0,6,0,()=>cast(13,8,'#24095655',()=>draw(pointer,'#452799','#422386',8)))
      draw(pointer,light(33,8,12,103,'#fff','#fff','#d3c3fc'),'#3e228b',7)
    })
    spark(251,-181,36,'#ffc136')
    spark(-255,182,28,'#7641d5')
    spark(-202,214,15,'#a37bfa')
    spark(-169,-131,17,'#fff')
    c.restore()
  }
})()
