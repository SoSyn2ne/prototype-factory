const byId = id => document.getElementById(id);
const won = amount => amount === 0 ? '0원' : amount.toLocaleString('ko-KR') + '원';
const form = byId('menu');

function calculate() {
  const price = byId('price').valueAsNumber;
  const food = byId('food').valueAsNumber;
  const delivery = byId('delivery').valueAsNumber;
  const percent = byId('fee').valueAsNumber;
  const fee = Math.round(price * Math.round(percent * 100) / 10000);
  const cost = food + delivery + fee;
  const margin = price - cost;

  byId('sales').textContent = won(price);
  byId('ingredients').textContent = won(-food);
  byId('shipment').textContent = won(-delivery);
  byId('commission').textContent = won(-fee);
  byId('summary').textContent = margin < 0 ? '한 건당 손실' : '한 건에 남는 금액';
  byId('profit').textContent = won(margin);
  byId('rate').textContent = '마진율 ' + (margin / price).toLocaleString('ko-KR', {
    style: 'percent', maximumFractionDigits: 1,
  });
  byId('note').textContent = '총비용 ' + won(cost) + ' · 앱 수수료율 ' + percent + '%';
  document.querySelector('.receipt').classList.toggle('loss', margin < 0);
}

form.addEventListener('input', () => {
  byId('summary').textContent = '이전 계산 결과';
  byId('note').textContent = '금액이 바뀌었어요. 다시 계산해 주세요.';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  calculate();
});
form.addEventListener('reset', () => setTimeout(calculate, 0));
calculate();
