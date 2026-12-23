const form = document.querySelector('form');
const message = document.querySelector('#message');
const save = document.querySelector('#save');
const caption = document.querySelector('figcaption');
const statusText = document.querySelector('[role=status]');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const palettes = {
  rose: ['#5743a0', '#fff7ce', '#ffb08b', '#ff86bf', '#6448b7'],
  sea: ['#1e579c', '#f3ffe9', '#86f9dc', '#44c4f5', '#444ebf'],
  gold: ['#86396c', '#fffbdf', '#ffe285', '#ff9258', '#be406a']
};

function disc(x, y, radius, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawPostcard(sealed) {
  const [sky, light, warm, mid, dark] = palettes[form.mood.value];
  // Repeat the same star field in the editor, the recording and the saved PNG.
  let seed = 42;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const night = ctx.createRadialGradient(357, 216, 40, 360, 233, 428);
  night.addColorStop(0, sky);
  night.addColorStop(.7, '#242052');
  night.addColorStop(1, '#121331');
  ctx.fillStyle = night;
  ctx.fillRect(0, 0, 720, 540);

  for (let i = 0; i < 420; i++) {
    const x = random() * 720, y = random() * 540;
    ctx.globalAlpha = random() * .8 + .2;
    if (y < 404 || x < 50 || x > 670) disc(x, y, .3 + random() ** 6 * 1.3, light);
  }
  ctx.globalAlpha = 1;
  if (form.sky.value === 'snow') {
    for (let i = 0; i < 58; i++) disc(random() * 720, random() * 400, random() * 4 + 1, '#fff9');
  } else if (form.sky.value === 'meteor') {
    for (const [x, y, length] of [[82, 184, 124], [503, 130, 90], [546, 340, 104]]) {
      const tail = ctx.createLinearGradient(x, y, x + length, y - length * .55);
      tail.addColorStop(0, light);
      tail.addColorStop(1, 'transparent');
      ctx.strokeStyle = tail;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + length, y - length * .55);
      ctx.stroke();
      disc(x, y, 2, light);
    }
  }

  ctx.save();
  ctx.translate(360, 224);
  ctx.rotate(-.30);
  function rings(front) {
    for (const [radius, weight, color] of [[244, 1, light], [227, 14, warm], [215, 3, light], [201, 7, mid]]) {
      ctx.lineWidth = weight;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * .21, 0, front ? 0 : Math.PI, front ? Math.PI : 2 * Math.PI);
      ctx.stroke();
    }
  }
  rings(false);
  const globe = ctx.createRadialGradient(-46, -91, 4, 0, 0, 134);
  [light, warm, mid, dark, mid].forEach((color, i) => globe.addColorStop([0, .45, .66, .97, 1][i], color));
  ctx.shadowColor = mid;
  ctx.shadowBlur = 68;
  disc(0, 0, 133, globe);
  ctx.shadowBlur = 0;
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 28; i++) {
    ctx.beginPath();
    ctx.lineWidth = 1 + random() ** 3 * 12;
    ctx.strokeStyle = i % 3 ? '#fff3' : '#38205322';
    ctx.ellipse(0, -150 + random() * 246, 150, 40, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
  rings(true);
  disc(213, -51, 16, light);
  disc(215, -47, 12, warm);
  disc(-171, 91, 7, mid);
  ctx.restore();

  ctx.strokeStyle = '#fff1c976';
  ctx.lineWidth = 1;
  ctx.strokeRect(15, 15, 690, 510);
  ctx.font = '13px Georgia';
  ctx.fillStyle = light;
  ctx.fillText('P O C K E T   P L A N E T', 36, 51);
  ctx.textAlign = 'center';
  ctx.fillText('✦', 360, 402);
  ctx.textAlign = 'start';
  if (sealed) {
    ctx.save();
    ctx.translate(638, 75);
    ctx.rotate(.19);
    ctx.strokeStyle = light;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(-30, -35, 60, 70);
    ctx.fillStyle = warm;
    ctx.fillRect(-26, -31, 52, 62);
    disc(0, -4, 17, sky);
    disc(7, -8, 14, warm);
    ctx.fillStyle = '#221833';
    ctx.font = 'bold 8px Georgia';
    ctx.fillText('AIR MAIL', -21, 24);
    ctx.restore();
  }
}

function preview() {
  save.disabled = true;
  message.setCustomValidity('');
  statusText.textContent = '미리보기';
  caption.removeAttribute('style');
  caption.textContent = 'Dear, Earth';
  drawPostcard(false);
}

form.addEventListener('input', preview);
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = message.value.trim();
  if (!text) {
    message.setCustomValidity('엽서에 담을 편지를 적어 주세요.');
    message.reportValidity();
    return;
  }
  drawPostcard(true);
  const family = '"Noto Serif KR", Batang, serif';
  ctx.font = 'bold 40px ' + family;
  const size = Math.min(40, 620 * 40 / ctx.measureText(text).width);
  caption.style.font = 'bold ' + size / 7.2 + 'cqw/1.2 ' + family;
  caption.textContent = text;
  statusText.textContent = '엽서 완성!';
  save.disabled = false;
  if (matchMedia('(max-width: 800px)').matches) canvas.scrollIntoView({ block: 'nearest' });
});

save.addEventListener('click', () => {
  const output = document.createElement('canvas');
  output.width = canvas.width;
  output.height = canvas.height;
  const pen = output.getContext('2d');
  pen.drawImage(canvas, 0, 0);
  const type = getComputedStyle(caption);
  const size = parseFloat(type.fontSize) * output.width / canvas.getBoundingClientRect().width;
  pen.font = 'bold ' + size + 'px ' + type.fontFamily;
  pen.fillStyle = type.color;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillText(caption.textContent, output.width / 2, output.height * .84, 1240);
  const link = document.createElement('a');
  link.download = 'pocket-planet.png';
  link.href = output.toDataURL('image/png');
  link.click();
});

preview();
