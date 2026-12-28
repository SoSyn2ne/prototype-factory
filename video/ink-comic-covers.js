// Two carved ink plates and a set of five pocket comics, in the shared film camera.
;(() => {
  function tools(c){
    c.lineJoin=c.lineCap='round'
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
      p.ellipse(x,y,w,h,0,0,Math.PI*2)
      paint(p,...style)
    }
    function star(x,y,r,color){
      group(x,y,0,()=>{
        c.scale(r,r)
        path('M0 -1Q.1 -.1 .85 0Q.1 .1 0 1Q-.1 .1 -.85 0Q-.1 -.1 0 -1',color)
      })
    }
    return {group,path,oval,star}
  }

  window.inkregister=(c,t)=>{
    c.save()
    const {group,path,oval,star}=tools(c)
    const blue='#103953', red='#dc4032', paper='#fff6db'
    function crosses(color){
      for(const x of [-228,228])for(const y of [-283,283]){
        oval(x,y,13,13,null,color,3)
        group(x,y,0,()=>path('M-23 0H23M0 -23V23',null,color,3))
      }
    }
    function sprig(x,y,angle,size,color){
      group(x,y,angle,()=>{
        c.scale(size,size)
        path('M0 0Q-17 -53 0 -112',null,color,5)
        for(const [a,b,r] of [[-7,-25,-1.1],[-8,-46,.98],[-9,-64,-.82],[-6,-85,.77],[0,-108,.19]]){
          group(a,b,r,()=>{
            path('M0 0Q-32 -28 0 -60Q28 -27 0 0',color)
            path('M0 -4Q-6 -26 0 -49Q0 -26 0 -4',paper)
          })
        }
      })
    }
    function flower(x,y,r){
      group(x,y,0,()=>{
        c.scale(r,r)
        for(let i=0;i<8;i++)group(0,0,i*Math.PI/4,()=>{
          path('M0 -6C-46 -58 46 -58 0 -6',red)
          path('M0 -16V-31',null,paper,3)
        })
        oval(0,0,15,15,paper)
        oval(0,0,9,9,red)
      })
    }
    group(-6,2,-.087+.017*Math.sin(2*t),()=>{
      const sheet='M-291 -329L-128 -331L-52 -328L85 -331L292 -329L290 -138L292 -19L290 126L292 329L146 327L58 330L-83 328L-291 331L-290 133L-292 51L-290 -91Z'
      group(0,0,0,()=>{
        c.shadowColor='#7a291e66';c.shadowOffsetY=18;c.shadowBlur=26
        path(sheet,paper,'#ecbf85',3)
      })
      crosses(blue)
      // Navy key block. The wing and tail are cut back to the colour of the paper.
      sprig(-180,62,-.23,.99,blue)
      sprig(159,29,.38,.91,blue)
      sprig(-44,253,-1.22,1.03,blue)
      sprig(36,252,1.31,.70,blue)
      path('M-240 146Q-136 136 -79 148C46 166 117 105 233 99L235 111Q193 112 162 126C-34 206 -116 138 -240 162Z',blue)
      path('M-115 154Q-35 172 84 143M-228 153L-175 149',null,paper,3)
      path('M-40 74L-57 153L-79 161M-57 152L-46 165M29 77L13 150L-9 161M13 150L22 160',null,blue,9)
      path('M68 44Q164 92 236 204Q165 209 93 142L193 243Q95 218 28 84Z',blue)
      path('M86 78Q171 128 219 194Q158 136 86 78M70 102Q137 182 178 231Q112 178 70 102',paper)
      path('M-143 -129L-211 -116L-141 -96L-134 -38C-152 98 -12 170 116 62L169 87C124 -42 81 -71 13 -93C1 -211 -101 -219 -143 -129Z',blue)
      path('M-198 -117L-153 -116L-149 -123ZM-111 -148Q-77 -183 -35 -153Q-75 -170 -111 -148M-93 -73Q-46 -70 -14 -104Q-39 -55 -93 -73',paper)
      oval(-94,-121,23,23,paper)
      oval(-94,-121,14,14,blue)
      oval(-100,-126,5,5,paper)
      path('M-131 -81Q-64 -33 -18 -64Q-20 -5 81 69C-21 161 -147 62 -131 -81',paper)
      path('M-24 -60Q85 -82 151 71Q-24 41 -24 -60Z',null,paper,6)
      for(let i=0;i<5;i++)group(-4+18*i,-38+6*i,.85+.055*i,()=>{
        path('M0 0Q-17 30 7 44Q10 23 0 0',paper)
      })
      path('M19 11Q68 46 131 59Q66 54 19 11M55 8L133 54L80 31ZM84 8L135 49L104 20Z',paper)
      for(let i=0;i<6;i++)group(-109+16*i,-139-8*Math.sin(i*.64),-.42+i*.14,()=>oval(0,0,2,5,paper))
      for(const [x,y,r] of [[-165,-206,25],[-64,-241,12],[9,-190,16],[184,-52,16],[-208,196,12],[18,198,19]])star(x,y,r,blue)

      // The vermilion block slides left until the four sets of crosses coincide.
      const shift=t>=12?0:36*(.5+.5*Math.cos(Math.PI*Math.min(1,t/2.65)))
      group(shift,0,0,()=>{
        c.globalCompositeOperation='multiply'
        crosses(red)
        oval(116,-188,67,67,red)
        for(let i=0;i<20;i++)group(116,-188,i*Math.PI/10,()=>{
          path(i%2?'M0 -74L4 -88L-3 -88Z':'M-3 -76L0 -101L4 -75Z',red)
        })
        c.globalCompositeOperation='source-over'
        flower(-188,83,.92)
        flower(202,51,.92)
        flower(-15,258,.79)
        for(const [x,y] of [[-185,-150],[-220,-178],[-213,-134],[206,131],[228,149],[-207,228],[-189,257]])oval(x,y,10,10,red)
        c.globalCompositeOperation='multiply'
        path('M-127 -64Q-70 -29 -28 -56Q-27 -10 64 69C-10 135 -139 60 -127 -64Z',red)
        c.globalCompositeOperation='source-over'
        for(let i=0;i<3;i++)for(let j=0;j<4-i;j++){
          group(-102+i*20+j*24,-19+i*34+j*6,-.24,()=>path('M-8 -6Q-2 3 9 -4L0 9Z',paper))
        }
        for(let i=0;i<6;i++)group(94+i*8,-171+i*4,-.33,()=>oval(0,0,2,17-i,paper))
      })
      // Deterministic broken fibres keep the paper grain fixed as the sheet moves.
      for(let i=1;i<1800;i++){
        c.fillStyle=i%3?'#fff9de6b':'#75441f29'
        c.fillRect((i*245.33)%573-286,(i*i*6.371)%652-326,1+i%5,1.6)
      }
    })
    c.restore()
  }

  window.comicstack=(c,t)=>{
    c.save()
    const {group,path,oval,star}=tools(c)
    const ink='#352241', cream='#fff7df'
    const colors=['#ff6668','#ffbf33','#34c6b0','#bc7df1','#5893ff']
    function crew(index){
      // Five different space explorers peeking out of the circular portholes.
      const fur=['#ff9551',cream,'#b4a3cf','#aadc6c','#ffcb52'][index]
      oval(0,1,55,59,cream,ink,5)
      oval(0,1,47,50,'#483873',ink,3)
      star(-35,-19,8,cream);star(31,-29,6,cream)
      group(0,0,[-.14,.13,0,-.16,.15][index],()=>{
        if(index===1)for(const side of [-1,1])group(side*16,-29,side*.22,()=>{
          oval(0,0,11,25,fur,ink,4)
          oval(0,0,5,18,'#ff9f9a')
        })
        if(index===2)for(const x of [-25,25]){
          oval(x,-23,15,14,fur,ink,4)
          oval(x,-23,8,8,ink)
        }
        if(index===3)for(const x of [-19,19])oval(x,-17,17,17,fur,ink,4)
        if(index===0||index===4){
          path('M-33 3L-34 -35L-9 -18H9L34 -35L33 3Z',fur,ink,4)
          path('M-29 -12L-29 -25L-17 -14M29 -12L29 -25L17 -14','#ee675d')
        }
        oval(0,6,38,29,fur,ink,4)
        if(index===0)path('M-36 3Q-24 -1 0 14Q26 -2 36 3Q31 31 0 33Q-31 32 -36 3',cream)
        if(index===2)path('M-36 -5Q-28 -12 0 -4Q25 -12 36 -5Q38 14 20 17L0 11L-21 17Q-36 12 -36 -5',ink)
        if(index===4)path('M-11 -20L-6 -10L-4 -21L1 -9L5 -20L10 -12L11 -19',ink)
        for(const side of [-1,1]){
          const eyeY=index===3?-15:2
          if(index===3)oval(side*19,eyeY,11,11,cream)
          oval(side*(index===3?19:15),eyeY,4.5,6,index===2?cream:ink)
          oval(side*24,11,6,4,'#ff8384')
        }
        path(index===3?'M-13 4Q0 21 13 4':'M-8 13Q-2 20 0 12Q6 20 10 12',null,ink,3.5)
        if(index!==3)oval(0,9,4,3,ink)
      })
      path('M-35 39L-19 28Q0 38 19 28L35 39Q0 66 -35 39',cream,ink,3)
      oval(0,39,11,6,colors[index],ink,3)
    }
    function volume(i,lift){
      const color=colors[i]
      group((i-2)*126,-lift,0,()=>{
        // Spine, coated side board, and the paper edges seen from above.
        path('M53 -223L75 -263V244L54 287Z',color,ink,6)
        path('M55 -223L75 -263V244L55 287Z','#35224161')
        path('M-60 -224L-44 -263Q14 -277 75 -263L59 -224Z',cream,ink,5)
        for(let j=0;j<4;j++)path('M'+(-52+3*j)+' '+(-232-8*j)+'q41 -8 104 -2',null,'#b69a88',2)
        path('M-60 -224Q0 -240 60 -224V285Q0 301 -60 285Z',color,ink,6)
        for(let k=0;k<17;k++)for(let j=0;j<7;j++){
          oval(-51+k*6.3,-26+10*j-k*2,2.2,2.2,'#371b4436')
        }
        path('M-57 -179Q0 -189 57 -179V-65Q0 -75 -57 -65Z',cream,ink,4)
        path('M-57 190Q0 173 57 190V240Q0 226 -57 240Z',ink)
        path('M-57 246Q0 233 57 246M-57 -193Q0 -203 57 -193',null,cream,5)
        c.font='900 100px Arial, sans-serif'
        c.textBaseline='middle';c.textAlign='center'
        c.fillStyle=ink;c.fillText(String(i+1),0,-119)
        // A ringed planet is the series mark repeated on each binding.
        group(0,1,-.42,()=>{
          oval(0,0,21,21,'#ffe673',ink,4)
          oval(0,0,38,8,null,ink,6)
          oval(0,0,38,8,null,cream,3)
        })
        star(34,14,10,cream);star(-34,-21,9,cream)
        group(0,103,0,()=>crew(i))
        for(const x of [-25,0,25])star(x,206,x?9:15,cream)
        const shade=c.createLinearGradient(-58,0,58,0)
        ;['#37264465','#ffffff4d','#ffffff00','#ffffff00','#34204e10','#3726447d'].forEach((col,j)=>shade.addColorStop(j/5,col))
        path('M-57 -221Q0 -236 57 -221V282Q0 297 -57 282Z',shade)
        path('M-47 -214V-197M-47 -169V-80M-47 -47V9M-47 255V276',null,'#fffaf79c',5)
        if(lift>26){
          c.globalAlpha*=Math.min(1,(lift-26)/34)
          path('M-36 -299L-50 -318M6 -306V-333M48 -302L63 -326',null,'#6c328b',9)
        }
      })
    }
    group(0,311,0,()=>{
      c.scale(1,.12)
      const shadow=c.createRadialGradient(0,0,20,0,0,349)
      shadow.addColorStop(0,'#682e56a1');shadow.addColorStop(1,'#682e5600')
      oval(0,0,349,349,shadow)
    })
    group(-17,20,-.05+.012*Math.sin(t*2),()=>{
      for(let i=4;i>=0;i--){
        const u=Math.max(0,Math.min(1,((t%12)-.28-i*.12)/.58))
        const lift=i%2?(69+7*Math.sin(4*t+i))*(.5-.5*Math.cos(Math.PI*u)):0
        volume(i,lift)
      }
    })
    c.restore()
  }
})()
