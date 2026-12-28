// The centre capsule bursts open and a three-eyed sound creature springs out.
window.soundhatch = (c,t) => {
  c.save()
  c.translate(-28,0)
  c.lineCap=c.lineJoin='round'
  const ink='#342049', cream='#fff9df', mint='#71ffe0', violet='#7334c5'
  const pulse=Math.sin(t*4)
  const ramp=(start,length)=>Math.min(1,Math.max(0,(t-start)/length))
  const open=ramp(.16,.49), jump=1-(1-ramp(.22,.65))**3

  function group(x,y,angle,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function paint(p,fill,line,width) {
    if(fill) { c.fillStyle=fill; c.fill(p) }
    if(line) { c.lineWidth=width; c.strokeStyle=line; c.stroke(p) }
  }
  const path=(d,...style)=>paint(new Path2D(d),...style)
  function oval(x,y,w,h,...style) {
    const p=new Path2D()
    p.ellipse(x,y,w,h,0,0,Math.PI*2)
    paint(p,...style)
  }
  function tint(x,y,u,v,...colors) {
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function glint(x,y,r) {
    group(x,y,0,()=>{
      c.scale(r,r)
      path('M0-1Q.13-.14 .84 0Q.13.14 0 1Q-.13.14-.84 0Q-.13-.14 0-1','#fffef9')
    })
  }
  function dome() {
    path('M-91 0A91 91 0 0 1 91 0Q0 29-91 0Z',
      tint(-57,-80,48,17,'#fffef8','#fff3cd','#fffdf5','#cbbee7'),ink,9)
    path('M-71-23Q-63-56-31-67M-12-72H-6',null,'#fff',10)
    path('M-19-47C-16-71 24-65 19-46C16-34 0-38 0-24',null,ink,13)
    oval(0,-5,7.5,7.5,ink)
  }
  function shell(colors) {
    path('M-91 0Q0 31 91 0A91 91 0 0 1-91 0Z',tint(-50,9,20,93,...colors),ink,8)
    path('M-89 4Q0 34 89 4',null,ink,7)
    path('M-80 14Q0 40 80 14M-68 29Q-62 45-50 53',null,'#fffbcbbd',5)
    path('M17 76Q45 72 62 48',null,'#58205b41',6)
    for(let i=-2;i<=2;i++) {
      const h=[15,27,43,24,11][i+2]*(.83+.17*Math.cos(8*t+i*2))
      path('M'+i*12+' '+(51-h/2)+'v'+h,null,ink,7)
    }
  }
  function capsule(side) {
    const left=side<0
    const colors=left?['#b3fff2','#33e8cd','#049da7']:['#ffb4d9','#ff6990','#c82d78']
    const y=(left?86:-84)+18*Math.sin(3*t+side)
    group(side*((left?298:310)+7*pulse),y,side*.38+.12*pulse,()=>{
      c.scale(.95,.95)
      dome()
      shell(colors)
      glint(-69,-55,19+4*pulse)
    })
  }
  function horn() {
    path('M72-148Q115-184 126-247Q131-274 149-250C192-199 170-125 145-105Z',
      tint(137,-252,143,-119,'#fff981','#ffac3f','#f4631c'),ink,10)
    path('M123-217Q136-196 163-197L163-180Q134-177 114-200Z','#f47027')
    path('M135-240L131-229',null,cream,7)
  }
  function eye(side) {
    group(109*side,side?-51:-103,.11*side,()=>{
      const blink=Math.max(0,Math.cos(2.56*t-3.23-.09*side))**55
      const scale=side ? .83 : 1
      c.scale(scale,scale*(1-.94*blink))
      oval(0,0,64,70,tint(0,-66,0,66,cream,'#fff','#fff','#d2b7ff'),ink,9)
      group(13*Math.sin(3*t)-side*9,7+9*Math.sin(4*t+side),0,()=>{
        oval(0,0,31,39,ink)
        oval(2,20,19,11,'#7842ab')
        oval(-11,-15,11,13,'#fff')
        oval(12,6,5,5,'#fff')
      })
    })
  }
  function monster() {
    for(const side of [-1,1]) group(0,0,0,()=>{
      c.scale(side,1)
      horn()
      group(93,140+side*8*pulse,.3+side*.12*pulse,()=>{
        oval(0,0,48,57,tint(0,-40,0,50,'#6d2ba4','#9a5ae9','#602499'),ink,9)
        oval(3,16,26,19,'#d393ff')
        for(const i of [-1,0,1]) oval(i*19,-12-7*(1-i*i),7,8,'#e6acff')
      })
    })
    const fur=c.createRadialGradient(-47,-125,29,0,-37,221)
    ;['#df9aff','#a85df7','#813ad4','#512092'].forEach((s,i)=>fur.addColorStop(i/3,s))
    path('M-173-88Q-192-128-178-156L-152-146Q-162-172-148-190Q-116-172-88-175Q-108-190-97-210L-66-200Q-51-230-11-222L-20-205Q10-237 56-215L32-191Q67-204 94-184Q113-173 147-184L145-160Q175-166 187-152Q178-136 172-94Q203-74 193-32L179-40Q212-3 191 23L180 15Q202 71 155 87L158 105Q121 125 96 119Q81 150 37 136L27 154Q-12 158-33 139Q-50 159-86 150L-81 133Q-123 138-129 106Q-181 110-191 77L-174 75Q-212 44-186 11L-202 5Q-206-28-184-49Q-196-72-173-88Z',fur,ink,10)
    path('M-157-115Q-153-135-131-143M-116-148L-110-150M-49-189Q-30-205-17-198M112-138L148-146',null,'#efbaff',9)
    path('M-150 71L-121 88L-114 78Q-95 111-53 116M49 114L72 105L80 113L107 91',null,'#6930b4',9)
    eye(-1); eye(1); eye(0)
    for(const side of [-1,1]) {
      oval(120*side,34,9,9,mint)
      oval(147*side,30,7,7,mint)
      oval(138*side,53,6,6,mint)
    }
    group(0,33,.035*pulse,()=>{
      c.scale(1,1+.08*Math.sin(t*8))
      path('M-85-13Q0 1 85-13C73 103-73 103-85-13Z',ink,ink,10)
      path('M-57 39Q-40 24-13 34Q15 12 54 42Q-2 98-57 39Z','#ff7092')
      path('M-21 43Q-12 38-8 37',null,'#ffc1c5',7)
      path('M-71-6L-30-3Q-42 58-71-6ZM29-3L72-6Q48 57 29-3Z',cream)
    })
  }

  oval(0,345,214+4*pulse,24,'#48167824')
  oval(0,343,130,15,'#48167827')
  group(0,144,.065*Math.sin(41*t)*(1-jump),()=>{
    oval(0,0,180,33,'#fa8d31',ink,10)
    oval(0,0,158,22,'#883744')
    if(jump>0) group(0,6-229*jump-38*Math.sin(Math.PI*jump)+9*pulse,-.085+.052*pulse,()=>{
      c.scale(jump,jump)
      monster()
    })
    group(0,0,0,()=>{
      c.scale(1.96,1.96)
      shell(['#ffda66','#ff9a30','#f95828'])
    })
    if(open<1) group(163*open,4-357*(1-(1-open)**2),1.18*open,()=>{
      c.globalAlpha*=1-open**2
      c.scale(1.96,1.96)
      dome()
    })
  })
  for(const side of [-1,1]) {
    capsule(side)
    group(side*244,side<0?-147:112,side*.18,()=>{
      c.scale(side,1)
      for(let i=0;i<3;i++) {
        const h=[35,60,23][i]*(.8+.25*Math.sin(7*t+i))
        path('M'+i*28+' '+(-h)+'v'+(2*h),null,violet,14)
      }
    })
  }
  glint(-258,253+8*pulse,33)
  glint(218,-246+7*pulse,29)
  glint(-248,-283,19-6*pulse)
  c.restore()
}
