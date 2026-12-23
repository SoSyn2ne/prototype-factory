// Film illustrations are drawn around the origin. All dimensions are in 1080p pixels.
;(() => {
  const turn = Math.PI * 2
  function tools(c) {
    c.lineCap = c.lineJoin = 'round'
    const grad = (x, y, u, v, ...colors) => {
      const g = c.createLinearGradient(x, y, u, v)
      colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
      return g
    }
    const draw = (path, fill, stroke, width = 1) => {
      if (fill) { c.fillStyle = fill; c.fill(path) }
      if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(path) }
    }
    const line = (d, color, width) => draw(new Path2D(d), null, color, width)
    const disc = (x, y, r, ...colors) => {
      const path = new Path2D()
      path.arc(x, y, r, 0, turn)
      draw(path, ...colors)
    }
    const arc = (r, a, b, stroke, width) => {
      const p = new Path2D()
      p.arc(0, 0, r, a, b)
      draw(p, null, stroke, width)
    }
    function glow(x, y, r, color) {
      const light = c.createRadialGradient(x, y, 0, x, y, r)
      light.addColorStop(0, color)
      light.addColorStop(1, color.slice(0, 7) + '00')
      disc(x, y, r, light)
    }
    function at(x, y, angle, paint) {
      c.save()
      c.translate(x, y)
      c.rotate(angle)
      paint()
      c.restore()
    }
    return {grad, draw, line, disc, arc, glow, at}
  }

  window.thermal = (c, t) => {
    const {grad, line, disc, arc, glow, at} = tools(c)
    const chrome = grad(-210, -280, 120, 310, '#ffe7cf', '#9f8075', '#3a3237', '#a17c66', '#ffe9ca')
    const hot = '#ff723f'
    // The same 10-second readings shown in the replay, through the peak.
    const temp = [45, 46, 47, 48, 50, 52, 54, 56, 60, 66, 72, 78, 83, 86, 88, 90, 91]
    const i = Math.min(16, Math.floor((t % 12) * 9.6))
    const angle = n => turn * (.375 + .75 * n / 100)
    const end = angle(temp[i])
    glow(0, 30, 415, '#ff612d7c')
    for (const side of [-1, 1]) for (let j = 0; j < 4; j++) {
      const y = (j * 108 + 75 * t) % 432 - 232
      const x = side * (332 + (j % 2) * 39)
      line('M' + x + ' ' + y + 'v68', grad(x, y, x, y+68, '#ff945700', hot), 2)
      disc(x, y+68, 4, '#ffcca5')
    }
    disc(0, 13, 303, '#201a1f', '#9b6a50', 4)
    disc(0, 0, 304, chrome, '#fcd9bc', 2)
    disc(0, 0, 288, grad(0, -240, 0, 270, '#101420', '#2a2023'), '#321f1c', 7)
    disc(0, 0, 224, grad(-80, -180, 70, 205, '#373441', '#161a28', '#211d29'), chrome, 3)
    arc(253, angle(0), angle(100), '#403941', 22)
    arc(253, angle(0), end, grad(-238, 90, 235, 40, '#ffecb5', '#ffb259', '#ff8245', '#ff463e'), 22)
    for (let j = 0; j <= 100; j++) {
      at(0, 0, angle(j), () => {
        line(j % 5 ? 'M270 0h4' : 'M266 0h12', '#fff0dd', j % 5 ? 1.5 : 3)
      })
    }
    at(0, 0, end, () => {
      glow(253, 0, 72, '#ff5625e6')
      disc(253, 0, 14, '#fff4ca', '#ffab72', 3)
    })
    for (const side of [-1, 1]) {
      disc(side*110, 231, 9, chrome, '#080812', 3)
      at(side*110, 231, -.65, () => line('M-6 0H6', '#4b352f', 3))
    }
    for (let j=0; j<9; j++) line('M'+ (j*13-52)+' 245v17', '#100e18', 7)
    c.textAlign='center'
    c.font='bold 27px Consolas,monospace'
    c.fillStyle='#ffd4ba'
    c.fillText('GPU  /  TEMP', 0, -107)
    c.fillStyle='#fff8ee'
    c.font='bold 126px Arial'
    c.fillText(temp[i]+'°C', 0, 26)
    // Sweep across the embedded trace, leaving the future curve dimmed.
    const trace = n => temp.slice(0,n+1).map((v,k) => (k ? 'L' : 'M')+(k*17-136)+' '+(224-1.65*v)).join(' ')
    line(trace(16), '#6f5e60', 5)
    line(trace(i), hot, 7)
    const x=i*17-136, y=224-1.65*temp[i]
    glow(x,y,38,'#ff6226c9')
    disc(x,y,8,'#ffeddc')
  }

  window.queue = (c, t) => {
    const {grad, draw, line, disc, arc, glow, at} = tools(c)
    const aqua='#7dfaff', violet='#bdafff'
    const steel=grad(-270,-180,140,216,'#a2ebff','#435994','#12285b','#5a7bbd','#a0e9ff')
    glow(-25,30,400,'#2585ff91')
    // Three individually animated server bays with running progress lights.
    for (let row=2; row>=0; row--) {
      const led=[aqua,violet,'#9bffd1'][row]
      at(-49,-64+row*118+7*Math.sin(t*2.1-row*.55),0,() => {
        draw(new Path2D('M-273 -10L-60 -111L263 -50V36L49 144L-273 75Z'),'#0e2047',steel,3)
        draw(new Path2D('M-273 -10L-60 -111L263 -50L49 53Z'),
          grad(0,-108,0,62,'#577cce','#132755','#3455a5'),'#93c6ff',3)
        draw(new Path2D('M49 53L263 -50V36L49 144Z'),
          grad(48,50,264,35,'#2c4683','#0c1638'),'#577abd',2)
        for (let j=0;j<16;j++) {
          const x=65+j*12
          line('M'+x+' '+(62-5.9*j)+'v49','#071633',6)
        }
        at(-260,7,.198,() => {
          line('M6 26H276','#010b26',41)
          for(let j=0; j<14; j++) {
            const on = (j + row*3 + Math.floor(t*7)) % 14
            line('M'+(j*12+7)+' 18v16',on < 10 ? led : '#243a67',6)
          }
          disc(226,26,8,led)
          disc(256,26,8,'#6085ca')
          glow(226,26,36,led+'9e')
          line('M0 57H292','#526da8',2)
        })
        if(row===0) for(let k=0;k<6;k++) {
          line('M'+(-193+k*18)+' '+(-14+k*3.5)+'l121 -58','#101e49',8)
        }
      })
    }
    // A floating chronograph with a separate sweeping second hand.
    at(132,-135+Math.sin(t*2.3)*10,0,() => {
      const bezel=grad(-100,-145,140,190,'#edfdff','#829bd3','#284692','#aacdff')
      disc(-7,11,178,'#172359',bezel,8)
      disc(0,0,176,bezel,'#c6eaff',3)
      disc(0,0,158,grad(-80,-140,25,158,'#283c75','#081333'),'#131e49',5)
      arc(148,-turn*.25,turn*.37,aqua,6)
      arc(148,turn*.39,turn*.73,violet,6)
      for (let k=0;k<60;k++) at(0,0,turn*k/60,()=>{
        line(k%5 ? 'M130 0h4' : 'M118 0h16',k%5 ? '#7892c5' : '#e5f4ff', k%5 ? 2 : 6)
      })
      const minutes = Math.min(10, (t%12)*5)
      at(0,0,turn*((2+minutes/60)/12-.25),()=>line('M0 0H76','#d2e6ff',16))
      at(0,0,turn*(minutes/60-.25),()=>line('M0 0H105','#fff',11))
      at(0,0,.42+t*1.55,()=>line('M-24 0H118',aqua,4))
      disc(0,0,13,aqua,'#21376f',5)
      glow(-111,-114,55,'#b3faffab')
    })
  }
})()
