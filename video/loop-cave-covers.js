// Cover illustrations for the repeating shot and the tabletop exploration map.
;(() => {
  function drawing(c, ink) {
    c.lineCap = c.lineJoin = 'round'
    function paint(p, fill, stroke=ink, w=7) {
      if (fill) { c.fillStyle=fill; c.fill(p) }
      if (stroke) { c.lineWidth=w; c.strokeStyle=stroke; c.stroke(p) }
      return p
    }
    const path=(d,...args)=>paint(new Path2D(d),...args)
    const line=(d,color=ink,w=6)=>path(d,null,color,w)
    function rect(x,y,w,h,r,...args) {
      const p=new Path2D()
      p.roundRect(x,y,w,h,r)
      return paint(p,...args)
    }
    function oval(x,y,rx,ry,...args) {
      const p=new Path2D()
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI)
      return paint(p,...args)
    }
    function shade(x,y,u,v,...colors) {
      const g=c.createLinearGradient(x,y,u,v)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function pose(x,y,a,s,draw) {
      c.save()
      c.translate(x,y)
      c.rotate(a)
      c.scale(s,s)
      draw()
      c.restore()
    }
    function star(x,y,s,t,fill) {
      pose(x,y,.13*Math.sin(t*3+x),s*(1+.14*Math.cos(5*t+y)),()=>{
        path('M0-28Q4-4 22 0Q4 4 0 28Q-4 4-22 0Q-4-4 0-28Z',fill,ink,4)
      })
    }
    return {path,line,rect,oval,shade,pose,star}
  }

  window.loopedge=(c,t)=>{
    c.save()
    const ink='#281b52', lime='#d9ff60'
    const {pose,rect,oval,path,line,shade,star}=drawing(c,ink)
    oval(0,261,239,32,'#56369b1e',null)
    // The back half of the replay loop goes under the film.
    pose(0,0,.065*Math.sin(2*t),1,()=>{
      const track='M-209 22C-238-231 58-315 185-130C318 63 108 323-109 202'
      line(track,ink,64)
      line(track,'#80c034',48)
      line(track,lime,39)
      line('M-182-105Q-96-268 73-203','#ffffda',10)
    })
    function kite(a,s) {
      pose(0,0,a,s,()=>{
        path('M-87-95L116-5L-87 93L-46 1Z',shade(-70,-80,57,41,'#ecdcff','#b788ff','#7840ed'),ink,9)
        path('M-46 1L116-5L-87 93Z','#7749ea',ink,7)
        path('M-46 1L-31 59L13 44Z','#5032bd',ink,6)
      path('M-87-95L116-5L-46 1Z','#caabff',ink,7)
        path('M-46 1L116-5L-12 32L-31 59Z','#9971fc',ink,6)
        line('M-62-73L58-19','#fff9ff',10)
      })
    }
    pose(0,-8,-.10,1,()=>{
      rect(-316,-109,632,241,23,'#302055',ink,9)
      rect(-316,-121,632,236,23,shade(0,-113,0,113,'#5a4698','#39276e'),ink,8)
      for(let i=0;i<17;i++) {
        for(const y of [-109,86])rect(-298+i*36,y,20,17,4,'#f3eaff',null)
      }
      // Fixed spacing around the seam, with a magnified current frame.
      const a=t*2*Math.PI/3-.83
      for(const side of [-1,1]) {
        rect(215*side-82,-78,164,152,10,'#e7dfff',ink,6)
        pose(218*side,-3,0,.53,()=>kite(a+side*.54,1))
      }
      rect(-133,-143,266,293,23,'#6738b9',ink,8)
      rect(-133,-150,266,285,23,'#a785ff',ink,8)
      rect(-116,-133,232,250,12,shade(0,-118,0,118,'#fcfaff','#f0e7ff'),ink,6)
      pose(0,-8,0,1,()=>kite(a,.9))
      for(const y of [-152,134]) {
        rect(-34,y-10,68,20,9,lime,ink,5)
      }
      // An orange trim cursor marks the last exported frame.
      pose(156+9*Math.cos(t*3),-1,0,1,()=>{
        line('M0-118V117',ink,17)
        line('M0-118V117','#ff895a',8)
        path('M-22-134H22V-106L0-84L-22-106Z','#ff955d',ink,5)
      })
    })
    // Foreground arc and arrowhead.
    pose(0,0,.065*Math.sin(2*t),1,()=>{
      const arc='M194 108C95 284-91 267-183 150'
      line(arc,ink,67)
      line(arc,'#90cd32',52)
      line(arc,lime,42)
      line('M157 148Q102 210 24 218','#fffed0',10)
      path('M-222 98L-105 151L-160 183L-211 225Z',lime,ink,8)
    })
    star(-284,-209,.97,t,lime)
    star(228,-222,1.08,t,'#ffb65b')
    star(292,151,.72,t,'#f2f8ff')
    c.restore()
  }

  window.veilrooms=(c,t)=>{
    c.save()
    const ink='#102e46'
    const {pose,rect,oval,path,line,shade,star}=drawing(c,ink)
    oval(1,247,301,42,'#14516625',null)
    const reveal=(1-Math.cos(Math.min(t/1.65,1)*Math.PI))/2
    // An accordion-fold map with torchlit caverns.
    pose(0,19,-.055,1,()=>{
      const paper='M-292-166L-108-208L76-167L276-205L294 162L91 210L-99 170L-290 212Z'
      pose(0,15,0,1,()=>path(paper,'#cc893f',ink,9))
      path(paper,shade(0,-228,0,220,'#fff4c0','#fadd9f','#e4ae5d'),ink,9)
      path('M-108-208L76-167L91 210L-99 170Z','#edba73',null)
      line('M-108-208L-99 170M76-167L91 210','#7e573b',5)
      const cave=path('M-266-146L-111-180L77-142L251-171L268 142L91 183L-98 144L-265 181Z',
        shade(0,-170,0,180,'#263552','#18465a','#186562'),ink,7)
      c.save()
      c.clip(cave)
      for(let i=0;i<25;i++) {
        const x=-245+(i*91)%475, y=-153+(i*39)%282
        line('M'+x+' '+y+'l9 -7 7 6','#428385',4)
      }
      const torch=c.createRadialGradient(7,58,16,7,58,60+146*reveal)
      torch.addColorStop(0,'#ffe38e')
      torch.addColorStop(.55,'#ffc45b96')
      torch.addColorStop(1,'#ffcf5500')
      rect(-265,-182,540,366,0,torch,null)
      const route='M-201 109Q-124 146-110 67Q-105 16-40 43L0 54Q63 78 87 16Q110-46 163-42L224-35'
      line(route,ink,42)
      line(route,'#327e83',29)
      c.setLineDash([7,17])
      line(route,'#fff49d',8)
      c.setLineDash([])
      for(const [x,y] of [[-202,107],[-102,-71],[1,54],[151,-51],[181,89],[16,-63]]) {
        pose(x,y,0,1,()=>{
          path('M-48-8L-25-38L27-35L48-11L33 29L-11 39L-46 21Z',
            x===1?'#ffd373':'#449c94',ink,6)
          line('M-33-9L-19-24L16-22',x===1?'#fffabb':'#86dfc4',7)
        })
      }
      // A receding scalloped shadow keeps the rooms beyond the pawn hidden.
      pose(5+93*reveal,0,0,1,()=>{
        path('M-282-217H299V228H89Q53 210 88 152Q35 149 50 87Q-10 65 17 17Q-50-2-28-57Q-76-99-142-74Q-224-42-245-120Z',
          shade(0,-125,0,124,'#112339','#202b4b','#13314a'),ink,6)
        line('M95 133Q51 141 66 81Q7 58 35 9Q-25-8-11-56','#344e69',9)
      })
      c.restore()
      path('M122 15C112-21 175-26 171 9Q170 24 150 31L149 42',null,'#9bcbc7',10)
      oval(149,62,6,6,'#9bcbc7',null)
      line('M-283 145L-281 192L-229 180M138 188L225 168','#fff6c7',6)
    })
    function crystal(x,y,a,s) {
      pose(x,y,a,s,()=>{
        path('M-34-4L-39-98L-2-165L34-113L33-3L-2 15Z',
          shade(-33,-48,35,-52,'#5effdc','#01c9cf','#0097a6'),ink,7)
        path('M-39-98L-2-165L34-113L-9-84Z','#a4fff0',ink,5)
        path('M-9-84L34-113L33-3L-3 12Z','#128dba',ink,5)
        line('M-24-76L-21-35','#d5fff6',8)
      })
    }
    crystal(-217,-59,-.69,.75)
    crystal(-207,-64,-.21,1.15)
    crystal(-192,-48,.39,.76)
    crystal(215,180,-.31,.68)
    crystal(254,178,.35,.83)
    // The flame moves above a wrapped wooden handle.
    pose(169,-39,.31,1,()=>{
      oval(2,-139,92+5*Math.sin(9*t),90,'#ffbd3c33',null)
      path('M-27-101H27L16 30Q0 50-16 30Z','#b96532')
      line('M-23-45L20-58M-17-19L20-32M-15 7L17-5','#ffcc66',10)
      pose(0,-95,.09*Math.sin(6*t),1,()=>{
        path('M0 8C-90 4-78-65-55-92Q-47-65-37-61Q-52-124 2-176Q3-129 36-107Q52-96 51-65L65-82Q91-11 0 8Z',
          shade(0,-157,0,3,'#ff6834','#ff9f22','#ffe363'),ink,8)
        path('M-7-5Q-46-13-26-69L-12-54Q-12-86 11-105Q5-81 29-54Q43-19-7-5Z','#fff691',null)
      })
      rect(-50,-114,100,28,8,'#ffc047',ink,7)
      rect(-35,-85,70,18,6,'#e48732',ink,6)
      line('M-34-103L-14-103','#fffbb9',7)
    })
    // The counter steps into the newly lit circle.
    pose(-174+175*reveal,93-18*reveal-40*Math.sin(reveal*Math.PI),0,1,()=>{
      oval(0,3,73,17,'#1027385e',null)
      oval(0,-3,60,22,'#ce641f',ink,8)
      path('M-57-15Q-20-56-23-97H23Q20-56 57-15Q2 7-57-15Z',
        shade(-51,0,49,0,'#ffd655','#ffb125','#f47722'),ink,7)
      oval(0,-114,44,43,shade(-26,-148,32,-83,'#fff185','#ffbe2a','#f4811e'),ink,8)
      line('M-26-117Q-24-136-4-139','#fffad0',9)
    })
    star(-117,-212,.82,t,'#fff496')
    star(-271,37,.8,t,'#96ffed')
    star(81,-244,.9,t,'#ffc645')
    star(314,44,.6,t,'#fff496')
    c.restore()
  }
})()
