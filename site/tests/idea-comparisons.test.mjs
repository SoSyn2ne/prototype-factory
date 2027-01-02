import assert from 'node:assert/strict';
import test from 'node:test';
import { ideaComparison } from '../lib/idea-comparisons.ts';

const example = (slot, input) => ideaComparison('2026-12-24-p00' + slot, input);
const values = (slot, input) => example(slot, input).rows.map(([, value]) => value);

test('Jan 2 ideas count only changed mics, complete intervals and distinct positions', () => {
  const chart = (slot, input) => ideaComparison('2027-01-02-p00' + slot, input);
  assert.equal(chart(1).headline, '겹치는 이름표 0개 · 인쇄할 이름표 6개');
  assert.equal(chart(2, 1).headline, '켤 마이크 3개 · 끌 마이크 0개');
  assert.equal(chart(3, 1).headline, '떨어질 조각 1개 · 붙은 조각 1개');
  assert.equal(chart(4, 1).headline, '가린 줄 1개 · 보이는 줄 2개');
  assert.equal(chart(5, 7).headline, '사진 1,028장 · 영상 34.3초');
  assert.equal(chart(5, 30).headline, '사진 240장 · 영상 8초');
  assert.equal(chart(6, 0).headline, '연속 배정 3번 · 총 8경기');
  assert.equal(chart(7, 4).headline, '놓은 조각 4개 · 빈자리 2개');
  assert.equal(chart(8, 11).headline, '그림 11칸 · 한 칸 32.7도');
});

test('Jan 2 films account for budget limits, evening time, room minimums, round trips and backup suppliers', () => {
  assert.equal(ideaComparison('2026-05-28-p004', 4000).headline, '한 사람 10,000원 · 남는 돈 0원');
  assert.equal(ideaComparison('2026-08-04-p007', 30).headline, '하루 90분 · 처음과 같아요');
  assert.equal(ideaComparison('2026-08-04-p007', 60).headline, '하루 120분 · 처음보다 30분 늘었어요');
  for (const rooms of [16, 17, 20]) {
    assert.equal(ideaComparison('2026-06-09-p004', rooms).headline, '부족한 방 0개 · 예상 비용 0원');
  }
  assert.equal(ideaComparison('2026-04-10-p003', 1).headline, '이동 48분 · 24분 단축');
  assert.equal(ideaComparison('2026-03-06-p002', 3).headline, '멈출 제품 0개 · 계속 만들 제품 3개');
});

test('Jan 2 examples keep four choices, three scenes and the fixed costs per order', () => {
  for (const id of ['2026-08-14-p002', '2026-07-15-p004', '2026-07-07-p007']) {
    for (let count = 0; count <= 4; count++) {
      assert.deepEqual(ideaComparison(id, count).rows.map(([, n]) => n), [count, 4 - count]);
    }
  }
  assert.equal(ideaComparison('2026-07-16-p007', 1).headline, '첫 번째 장면 · 남은 장면 2개');
  assert.equal(ideaComparison('2026-07-08-p005', 3000).headline, '앱 6,000원 · 직접 주문 1,000원');
  assert.match(ideaComparison('2026-07-08-p005').note, /3,500원 더/);
});

test('Jan 1 examples preserve whole tiles, distinct markers and shared beats', () => {
  const chart = (slot, input) => ideaComparison('2027-01-01-p00' + slot, input);
  const bars = (slot, input) => chart(slot, input).rows.map(([, value]) => value);
  assert.deepEqual(bars(1, 120), [30, 15]);
  assert.deepEqual(bars(1, 121), [0.5, 15.5]);
  assert.deepEqual(bars(1, 150), [15, 30]);
  assert.deepEqual(bars(2, 2), [2, 0]);
  assert.equal(chart(3, 20).headline, '원액 1,000mL · 물 4,000mL');
  assert.deepEqual(bars(4, 1), [4, 2]);
  assert.deepEqual(bars(6, 3), [3, 0]);
  assert.deepEqual(bars(7, 3), [3, 3]);
  assert.deepEqual(bars(7, 5), [15, 1]);
  assert.deepEqual(bars(8, 7), [20, 8]);
});

test('Dec 31 examples keep both endpoints and split uneven turns and batches fairly', () => {
  const chart = (slot, input) => ideaComparison('2026-12-31-p00' + slot, input);
  assert.deepEqual(chart(1, 11).rows.map(([, n]) => n), [15, 18]);
  assert.equal(chart(2, 98).headline, '구멍 26개 · 간격 3.92mm');
  assert.equal(chart(2, 90).headline, '구멍 24개 · 간격 3.91mm');
  assert.equal(chart(3, 370).headline, '가로 2장 · 세로 1장 · 총 2장');
  assert.equal(chart(3, 371).headline, '가로 3장 · 세로 1장 · 총 3장');
  assert.equal(chart(4, 5).headline, '한 번에 5개');
  assert.equal(chart(4, 11).headline, '3번에 나눠 4개 · 4개 · 3개');
  assert.equal(chart(4, 24).headline, '5번에 나눠 4~5개씩');
  assert.equal(chart(4, 30).headline, '6번에 나눠 5개씩');
  assert.equal(chart(5, 60).headline, '61번에 한 바퀴 · 60번까지 저장');
  assert.equal(chart(6, 6).headline, '열린 방 6개 · 숨은 방 0개');
  assert.equal(chart(7, 0).headline, '기울기 0° · 똑바로 걸려요');
  assert.equal(chart(7, 10).headline, '기울기 27° · 왼쪽으로 기울어요');
  assert.equal(chart(8, 3).headline, '도착 3칸 · 남은 화차 0칸');
});

test('missing items and shift hours count down to zero, while fees add to the order', () => {
  for (const [id, total] of [
    ['2026-09-02-p001', 3], ['2026-08-14-p001', 4],
    ['2026-08-12-p007', 3], ['2026-08-11-p006', 3],
  ]) {
    const { min, max } = ideaComparison(id).control;
    assert.deepEqual([min, max], [0, total]);
    for (let n = min; n <= max; n++) {
      assert.deepEqual(ideaComparison(id, n).rows.map(([, value]) => value), [n, total - n]);
    }
  }
  assert.equal(ideaComparison('2026-07-16-p003', 0).headline, '추가 0원 · 결제 20,000원');
  assert.equal(ideaComparison('2026-07-16-p003').headline, '추가 1,000원 · 결제 21,000원');
});

test('the garage counts only jobs finished in order, and fan orders cover only missing stock', () => {
  const garage = minutes => ideaComparison('2026-04-06-p004', minutes);
  assert.equal(garage(60).headline, '마감 전 2대 · 예상 이익 13만 원');
  assert.equal(garage(61).headline, '마감 전 1대 · 예상 이익 8만 원');
  assert.equal(ideaComparison('2026-06-17-p003', 3).headline, '주문 0개 · 매입비 0원');
  assert.equal(ideaComparison('2026-06-17-p003', 4).headline, '주문 4개 · 매입비 20,000원');
});

test('gallery and detail charts reproduce the films and respond to a second input', () => {
  for (const [id, before, oldRows, newRows] of [
    ['2027-01-02-p001', 0, [3, 3], [3, 0]],
    ['2027-01-02-p002', 2, [1, 0], [0, 2]],
    ['2027-01-02-p003', 0, [2, 0], [0, 2]],
    ['2027-01-02-p004', 0, [2, 1], [0, 3]],
    ['2027-01-02-p005', 10, [24, 24], [24, 60]],
    ['2027-01-02-p006', 0, [3, 3], [3, 0]],
    ['2027-01-02-p007', 1, [1, 5], [6, 0]],
    ['2027-01-02-p008', 8, [45, 45], [45, 30]],
    ['2026-05-28-p004', 0, [6000, 4000], [8000, 2000]],
    ['2026-08-04-p007', 30, [90, 90], [90, 60]],
    ['2026-06-09-p004', 12, [40, 40], [40, 10]],
    ['2026-04-10-p003', 0, [72, 72], [72, 48]],
    ['2026-03-06-p002', 0, [2, 1], [0, 3]],
    ['2026-08-14-p002', 3, [3, 1], [4, 0]],
    ['2026-07-16-p007', 2, [2, 1], [3, 0]],
    ['2026-07-15-p004', 2, [2, 2], [3, 1]],
    ['2026-07-08-p005', 0, [3000, 1000], [4500, 1000]],
    ['2026-07-07-p007', 1, [1, 3], [3, 1]],
    ['2027-01-01-p001', 144, [12, 27], [5, 20]],
    ['2027-01-01-p002', 1, [1, 1], [0, 2]],
    ['2027-01-01-p003', 12, [600, 2400], [1000, 4000]],
    ['2027-01-01-p004', 0, [2, 4], [6, 0]],
    ['2027-01-01-p005', 1, [6, 7], [5, 6]],
    ['2027-01-01-p006', 0, [0, 3], [1, 2]],
    ['2027-01-01-p007', 6, [6, 3], [12, 1]],
    ['2027-01-01-p008', 10, [20, 6], [20, 12]],
    ['2026-10-14-p004', 1, [1, 7], [0, 8]],
    ['2026-03-28-p002', 70, [60, 70], [60, 80]],
    ['2026-03-19-p002', 0, [0, 2], [2, 0]],
    ['2026-04-06-p004', 75, [8, 8], [8, 13]],
    ['2026-06-17-p003', 4, [12, 4], [12, 8]],
    ['2026-09-02-p001', 2, [2, 1], [3, 0]],
    ['2026-08-14-p001', 2, [2, 2], [4, 0]],
    ['2026-08-12-p007', 2, [2, 1], [1, 2]],
    ['2026-08-11-p006', 2, [2, 1], [1, 2]],
    ['2026-07-16-p003', 10, [2000, 22000], [1000, 21000]],
    ['2026-12-31-p001', 10, [18, 18], [15, 15]],
    ['2026-12-31-p002', 90, [23, 24], [25, 26]],
    ['2026-12-31-p003', 360, [2, 1], [3, 2]],
    ['2026-12-31-p004', 10, [5, 5], [5, 4]],
    ['2026-12-31-p005', 120, [120, 121], [360, 361]],
    ['2026-12-31-p006', 2, [2, 4], [1, 5]],
    ['2026-12-31-p007', 20, [45, 45], [45, 0]],
    ['2026-12-31-p008', 0, [0, 3], [1, 2]],
    ['2026-06-09-p003', 2, [34, 6], [36, 4]],
    ['2026-06-30-p003', 5, [10000, 9000], [10000, 10500]],
    ['2026-04-08-p004', 3, [3, 4], [4, 3]],
    ['2026-03-16-p002', 45, [10, 45, 15], [10, 35, 15]],
    ['2026-03-25-p002', 80, [30, 80, 10], [30, 60, 30]],
    ['2026-09-02-p003', 5, [5, 3], [3, 5]],
    ['2026-10-21-p007', 20000, [18000, 19500, 20000], [18000, 19500, 21000]],
    ['2026-10-20-p004', 3, [10, 7], [10, 4]],
    ['2026-07-13-p004', 1, [20, 16], [20, 12]],
    ['2026-10-23-p002', 2, [2, 1], [1, 2]],
    ['2026-03-09-p003', 2, [1, 1], [1, 0]],
    ['2026-04-01-p001', 30, [6000, 6000], [6000, 4000]],
    ['2026-04-13-p004', 3, [166, 255], [255, 87]],
    ['2026-03-27-p001', 40, [320000, 270000], [480000, 330000]],
    ['2026-05-08-p004', 10, [105000, 95000], [105000, 85000]],
    ['2026-07-14-p002', 4, [84, 106], [252, 186]],
    ['2026-08-13-p004', 10, [55, 40], [51, 38]],
    ['2026-09-02-p006', 5, [100000, 105000], [100000, 110000]],
    ['2026-08-11-p005', 3, [15, 3], [10, 2]],
    ['2026-09-03-p008', 2, [2, 1], [3, 0]],
    ['2026-06-01-p008', 6, [3, 4], [3, 2]],
    ['2026-06-04-p004', 3, [4, 3], [4, 2]],
    ['2026-07-06-p006', 30, [480, 510], [480, 570]],
    ['2026-06-17-p006', 2, [1, 2], [2, 1]],
    ['2026-04-27-p004', 2, [2, 4], [2, 3]],
    ['2026-07-16-p002', 20, [10, 10], [10, 8]],
    ['2026-07-15-p005', 1, [7, 8], [6, 8]],
    ['2026-07-10-p005', 1, [7, 8], [7, 10]],
    ['2026-07-08-p003', 5, [6, 12], [7, 15]],
    ['2026-09-02-p008', 1, [3, 1], [6, 2]],
    ['2026-06-17-p008', 30, [60, 30], [60, 0]],
    ['2026-05-05-p004', 0, [12, 19], [8, 19]],
    ['2026-05-13-p004', 2, [3, 1], [3, 0]],
    ['2026-06-18-p006', 100, [600, 800], [600, 700]],
    ['2026-05-04-p004', 1, [18000, 13500], [18000, 9000]],
    ['2026-09-03-p005', 2, [3, 2], [3, 3]],
    ['2026-08-12-p006', 4, [4, 3], [2, 3]],
    ['2026-07-15-p008', 45, [45, 47], [50, 47]],
    ['2026-08-24-p005', 3, [3, 3], [3, 2]],
    ['2026-08-11-p008', 1, [3, 1], [3, 2]],
    ['2026-06-30-p001', 3, [7500, 8700], [5000, 5800]],
    ['2026-07-06-p003', 90, [3, 1], [3, 2]],
    ['2026-07-06-p007', 2, [2, 4], [1, 2]],
    ['2026-06-15-p002', 0, [28000, 28000], [28000, 13000]],
    ['2026-06-22-p007', 2, [2, 2], [3, 2]],
    ['2026-08-13-p007', 0, [0, 3], [1, 2]],
    ['2026-09-03-p004', 4, [4000, 8000], [6000, 6000]],
    ['2026-10-19-p005', 0, [150, 150], [150, 110]],
    ['2026-08-14-p003', 4, [6, 2], [5, 3]],
    ['2026-08-26-p005', 0, [30, 30], [30, 0]],
    ['2026-10-14-p002', 0, [4, 0], [4, 1]],
    ['2026-06-18-p007', 80, [80, 80], [80, 30]],
    ['2026-06-01-p004', 0, [40, 30], [40, 42]],
    ['2026-05-27-p002', 400, [20000, 20000], [20000, 23000]],
    ['2026-07-09-p007', 2, [12, 2], [12, 1]],
    ['2026-12-26-p001', 0, [3, 3], [3, 1]],
    ['2026-12-26-p002', 6, [3, 3], [3, 2]],
    ['2026-12-26-p003', 360, [180, 300], [120, 240]],
    ['2026-12-26-p004', 1, [2, 2], [3, 6]],
    ['2026-12-26-p005', 0, [3, 3], [3, 2]],
    ['2026-12-26-p006', 35, [30, 35], [30, 20]],
    ['2026-12-26-p007', 19, [19, 38], [18, 36]],
    ['2026-12-26-p008', 20, [100, 100], [100, 50]],
    ['2026-12-27-p001', 2, [32, 20], [16, 10]],
    ['2026-12-27-p002', 4, [16, 8], [12, 6]],
    ['2026-12-27-p003', 18, [20, 2], [20, 5]],
    ['2026-12-27-p004', 4, [240, 280], [240, 210]],
    ['2026-12-27-p005', 2, [3, 1], [3, 0]],
    ['2026-12-27-p006', 0, [6, 2], [4, 4]],
    ['2026-12-27-p007', 1, [5, 1], [5, 2]],
    ['2026-12-27-p008', 3, [1, 3], [1, 4]],
    ['2026-12-28-p001', 6, [3, 3], [3, 2]],
    ['2026-12-28-p002', 2, [3, 1], [3, 0]],
    ['2026-12-28-p003', 3, [3, 3], [3, 2]],
    ['2026-12-28-p004', 8, [8, 6], [9, 6]],
    ['2026-12-28-p005', 25, [80, 48], [100, 60]],
    ['2026-12-28-p006', 1, [3, 4], [3, 5]],
    ['2026-12-28-p007', 2, [6, 2], [6, 0]],
    ['2026-12-28-p008', 3, [3, 2], [2, 3]],
    ['2026-12-29-p001', 12, [4, 3], [6, 4]],
    ['2026-12-29-p002', 2, [2, 4], [3, 3]],
    ['2026-12-29-p003', 2, [2, 4], [1, 4]],
    ['2026-12-29-p004', 245, [1, 7], [3, 5]],
    ['2026-12-29-p005', 16, [16, 16], [10, 12]],
    ['2026-12-29-p006', 7, [7, 2], [6, 3]],
    ['2026-12-29-p007', 12, [6, 9], [4, 6]],
    ['2026-12-29-p008', 5, [5, 4], [4, 3]],
    ['2026-12-30-p001', 1, [6, 7], [6, 8]],
    ['2026-12-30-p002', 300, [300, 0], [600, 0]],
    ['2026-12-30-p003', 9, [9, 9], [6, 9]],
    ['2026-12-30-p004', 0, [2, 2], [2, 3]],
    ['2026-12-30-p005', 6, [4, 5], [6, 6]],
    ['2026-12-30-p006', 0, [2, 2], [2, 1]],
    ['2026-12-30-p007', 90, [1, 4], [5, 0]],
    ['2026-12-30-p008', 2, [2, 1], [3, 0]],
    ['2026-07-08-p002', 0, [60, 68], [60, 73]],
    ['2026-07-10-p003', 0, [21000, 18000], [21000, 16000]],
    ['2026-07-15-p002', 20, [60, 60], [60, 45]],
    ['2026-08-14-p006', 0, [2, 2], [2, 3]],
    ['2026-08-26-p007', 0, [10, 10], [13, 7]],
    ['2026-10-23-p001', 0, [48000, 48000], [48000, 44000]],
    ['2026-08-26-p002', 0, [32, 32], [40, 36]],
    ['2026-08-24-p008', 60, [18.4, 18.4], [18.4, 9.5]],
    ['2026-08-24-p006', 0, [12, 8], [12, 10]],
    ['2026-08-13-p002', 0, [48000, 54000], [48000, 46000]],
  ]) {
    const rows = value => ideaComparison(id, value).rows.map(([, n]) => n);
    assert.deepEqual(rows(before), oldRows);
    assert.deepEqual(rows(), newRows);
    assert.deepEqual(rows(ideaComparison(id).control.initial), newRows);
  }
  assert.match(ideaComparison('2026-08-26-p002', 7).headline, /35개/);
  assert.match(ideaComparison('2026-08-13-p002', 6).headline, /같아요/);
});

test('coverage, delivery costs, diary days and appointment limits include the boundary cases', () => {
  assert.equal(ideaComparison('2026-06-09-p003', 0).headline, '화요일과 목요일에 총 8시간이 비어요');
  assert.equal(ideaComparison('2026-06-30-p003', 5).headline, '비빔밥 한 그릇에 1,000원 남아요');
  assert.equal(ideaComparison('2026-06-30-p003', 15).headline, '비빔밥 한 그릇에 남는 돈 0원');
  assert.equal(ideaComparison('2026-06-30-p003', 20).headline, '비빔밥 한 그릇에 500원 손해');
  assert.equal(ideaComparison('2026-04-08-p004', 7).rows[1][1], 0);
  assert.equal(ideaComparison('2026-03-16-p002', 45).headline, '총 70초로 1분보다 10초 길어요');
  assert.equal(ideaComparison('2026-03-25-p002', 90).rows[2][1], 0);
});

test('archived examples keep inventory, price extremes and end states consistent', () => {
  assert.equal(ideaComparison('2026-09-02-p003', 8).headline, '재고 0개 · 청구 12,000원');
  assert.equal(ideaComparison('2026-10-21-p007', 18000).headline, '같은 장바구니에 1,500원 차이');
  assert.equal(ideaComparison('2026-10-20-p004', 0).headline, '원래 10칸이 모두 보여요');
  assert.equal(ideaComparison('2026-07-13-p004', 5).headline, '빈자리 손실 0원');
  assert.equal(ideaComparison('2026-10-23-p002', 3).headline, '세 곳 모두 연습했어요');
});

test('the first unpaid sale depends on the bills left after each customer', () => {
  const change = notes => ideaComparison('2026-12-30-p003', notes).headline;
  assert.equal(change(2), '첫 번째 손님에게 1,000원 부족');
  assert.equal(change(3), '두 번째 손님에게 3,000원 부족');
  assert.equal(change(8), '세 번째 손님에게 1,000원 부족');
  assert.equal(change(9), '손님 3명 모두 계산 완료');
});

test('timing, rotation and equal word frequencies handle exact matches', () => {
  assert.equal(ideaComparison('2026-12-30-p002', 0).headline, '길이 그대로');
  assert.equal(ideaComparison('2026-12-30-p002', 1).headline, '0.001초 줄이기');
  assert.equal(ideaComparison('2026-12-30-p004', 0).headline, '가운데서 동시에 만나요');
  assert.equal(ideaComparison('2026-12-30-p005', 6).headline, '낱말마다 4~5번 나와요');
  assert.equal(ideaComparison('2026-12-30-p005', 8).headline, '낱말마다 6번씩 나와요');
  for (const angle of [0, 179, 180, 181, 359]) {
    assert.equal(ideaComparison('2026-12-30-p007', angle).rows[0][1], angle === 180 ? 5 : 1);
  }
});

test('moving a guest or switching gallery lights changes the example immediately', () => {
  assert.equal(ideaComparison('2026-03-09-p003', 2).headline, '자리 충돌 1건');
  assert.equal(ideaComparison('2026-03-09-p003', 1).headline, '자리 충돌 0건');
  const day = ideaComparison('2026-04-13-p004', 1);
  assert.deepEqual(day.rows.map(([, n]) => n), [255, 152]);
  assert.equal(ideaComparison('2026-04-13-p004', 2).headline, '노을 조명으로 바꿨어요');
});

test('parcel billing rounds up, burger sales can fall short, and ticket fees stay fixed', () => {
  const parcel = height => ideaComparison('2026-04-01-p001', height);
  assert.equal(parcel(10).headline, '예시 요금 4,000원');
  assert.equal(parcel(21).headline, '예시 요금 5,000원');
  const sales = count => ideaComparison('2026-03-27-p001', count);
  assert.equal(sales(0).headline, '모자란 돈 150,000원');
  assert.equal(sales(30).headline, '남는 돈 0원');
  assert.equal(sales(31).headline, '남는 돈 5,000원');
  assert.deepEqual(ideaComparison('2026-05-08-p004', 0).rows.map(([, n]) => n), [105000, 105000]);
  assert.equal(ideaComparison('2026-05-08-p004', 50).rows[1][1], 55000);
});

test('linen costs break even after six months and event prices stop at the requested increase', () => {
  const linen = months => ideaComparison('2026-07-14-p002', months);
  assert.match(linen(5).headline, /빌리면 11만 원/);
  assert.deepEqual(linen(6).rows.map(([, value]) => value), [126, 126]);
  assert.match(linen(6).headline, /두 방법 모두/);
  assert.match(linen(7).headline, /직접 빨면 11만 원/);
  const event = cap => ideaComparison('2026-09-02-p006', cap);
  assert.match(event(0).headline, /유지/);
  for (const cap of [19, 20, 21, 25]) {
    assert.equal(event(cap).rows[1][1], cap === 19 ? 119000 : 120000);
  }
});

test('telescope costs distinguish a tie from a rounded price per use', () => {
  const cost = uses => ideaComparison('2026-06-01-p008', uses);
  assert.deepEqual(cost(8).rows.map(([, n]) => n), [3, 3]);
  assert.match(cost(8).headline, /같아요/);
  assert.match(cost(7).headline, /약 3\.43만 원/);
  assert.equal(cost(7).rows[1][1], 3.43);
});

test('class times, art credits and invitation cards handle the ends of their ranges', () => {
  assert.match(ideaComparison('2026-07-06-p006', 0).headline, /같아요/);
  assert.match(ideaComparison('2026-07-06-p006', 60).headline, /1시간 늘어요/);
  for (let n = 0; n <= 3; n++) {
    assert.deepEqual(ideaComparison('2026-06-17-p006', n).rows.map(([, count]) => count), [3 - n, n]);
    assert.deepEqual(ideaComparison('2026-04-27-p004', n).rows.map(([, count]) => count), [2, 2 + n]);
  }
});

test('material limits, household counts and unfilled camp slots stay visible', () => {
  assert.equal(ideaComparison('2026-07-16-p002', 19).rows[1][1], 9);
  assert.equal(ideaComparison('2026-07-16-p002', 24).rows[1][1], 10);
  for (let cars = 0; cars <= 4; cars++) {
    assert.deepEqual(ideaComparison('2026-07-15-p005', cars).rows.map(([, n]) => n), [8 - cars, 8]);
  }
  assert.match(ideaComparison('2026-07-10-p005', 0).headline, /3칸/);
  assert.match(ideaComparison('2026-07-10-p005', 1).headline, /2칸/);
});

test('packing pools both workers’ minutes and can exceed the number of orders', () => {
  const packing = minutes => ideaComparison('2026-07-08-p003', minutes);
  assert.deepEqual(packing(3).rows.map(([, n]) => n), [10, 20]);
  assert.match(packing(3).headline, /15건/);
  assert.match(packing(5).headline, /3건/);
});

test('packing and wedding limits distinguish an exact fit from a shortfall', () => {
  assert.match(ideaComparison('2026-08-12-p006', 3).headline, /딱 맞/);
  assert.match(ideaComparison('2026-08-12-p006', 4).headline, /1cm 부족/);
  assert.match(ideaComparison('2026-07-15-p008', 47).headline, /딱 맞/);
  assert.match(ideaComparison('2026-07-15-p008', 45).headline, /2만 원 부족/);
});

test('unconfirmed doors are omitted and all three games count even when none are won', () => {
  assert.doesNotMatch(ideaComparison('2026-08-24-p005', 1).headline, /후문으로 오세요/);
  assert.match(ideaComparison('2026-08-24-p005').headline, /후문으로 오세요/);
  assert.deepEqual(ideaComparison('2026-08-11-p008', 0).rows.map(([, n]) => n), [3, 0]);
});

test('December 27 charts explain shortages, completed tasks and balanced fabric', () => {
  assert.match(ideaComparison('2026-12-27-p003', 20).headline, /끝/);
  assert.match(ideaComparison('2026-12-27-p004', 4).headline, /40g 부족/);
  assert.match(ideaComparison('2026-12-27-p005', 3).headline, /모두/);
  assert.match(ideaComparison('2026-12-27-p007', 0).headline, /다 맞/);
  for (const pairs of [0, 1, 2]) {
    const { rows } = ideaComparison('2026-12-27-p006', pairs);
    assert.deepEqual(rows.map(([, n]) => n), [6 - pairs, 2 + pairs]);
  }
});

test('December 28 examples handle full bunches, fixed seats and exact matches', () => {
  assert.match(ideaComparison('2026-12-28-p001', 2).headline, /1단/);
  assert.match(ideaComparison('2026-12-28-p002', 2).note, /4번/);
  assert.match(ideaComparison('2026-12-28-p003', 3).headline, /모두/);
  assert.match(ideaComparison('2026-12-28-p004', 6).headline, /그대로/);
  assert.deepEqual(ideaComparison('2026-12-28-p005', 21).rows.map(([, n]) => n), [95, 57]);
  assert.match(ideaComparison('2026-12-28-p006', 2).headline, /3개/);
  assert.match(ideaComparison('2026-12-28-p007', 6).headline, /6mm/);
  for (let n = 0; n <= 5; n++) {
    assert.deepEqual(ideaComparison('2026-12-28-p008', n).rows.map(([, count]) => count), [n, 5 - n]);
  }
});

test('brownie cuts give the requested count and the squarest pieces on a 30 by 20 cm tray', () => {
  for (let n = 4; n <= 36; n++) {
    const [cols, rows] = ideaComparison('2026-12-29-p001', n).rows.map(([, count]) => count);
    assert.equal(cols * rows, n);
    const ratio = c => Math.max(30 * n / (20 * c * c), 20 * c * c / (30 * n));
    for (let c = 1; c <= n; c++) {
      if (n % c === 0) assert.ok(ratio(cols) < ratio(c) || (ratio(cols) === ratio(c) && cols >= c));
    }
  }
});

test('December 29 examples preserve thresholds, fractional heights and blank counts', () => {
  const pair = (slot, n) => ideaComparison('2026-12-29-p00' + slot, n).rows.map(([, count]) => count);
  assert.deepEqual(pair(2, 0), [0, 6]);
  assert.deepEqual(pair(3, 4), [0, 4]);
  assert.deepEqual(pair(4, 244), [0, 8]);
  assert.deepEqual(pair(4, 255), [7, 1]);
  assert.equal(ideaComparison('2026-12-29-p005', 45).headline, '종이 12장에 빈쪽 3개');
  assert.deepEqual(pair(6, 9), [9, 0]);
  assert.deepEqual(pair(7, 5), [2.5, 3.75]);
  assert.deepEqual(pair(8, 2), [2, 1]);
});

test('waitlist guests must be available for the entire slot starting at 15:00', () => {
  const id = '2026-07-06-p003';
  const { min, max } = ideaComparison(id).control;
  assert.deepEqual([min, max], [30, 90]);
  assert.equal(ideaComparison(id, 30).rows[1][1], 2);
  assert.equal(ideaComparison(id, 61).rows[1][1], 1);
});

test('all eight cards start at the same values as their sliders', () => {
  const expected = [[4, 2], [8, 12], [20, 18], [1, 2], [100, 80], [27, 22], [18, 16], [8, 4]];
  expected.forEach((row, index) => {
    const slot = index + 1;
    const { control } = example(slot);
    assert.deepEqual(values(slot), row);
    assert.deepEqual(values(slot, control.initial), row);
    for (let i = control.min; i <= control.max; i++) {
      assert.ok(values(slot, i).every(n => Number.isFinite(n) && n >= 0));
    }
  });
  assert.equal(ideaComparison('unrelated'), undefined);
});

test('ties, stamp exchanges, and shifted bookings conserve the total', () => {
  assert.match(example(1, 3).headline, /동점/);
  assert.deepEqual(values(2, 2), [10, 10]);
  for (const [slot, total] of [[1, 6], [2, 20], [8, 12]]) {
    for (let i = 0; i <= example(slot).control.max; i++) {
      assert.equal(values(slot, i).reduce((a, b) => a + b), total);
    }
  }
  assert.deepEqual(values(8, 2), [6, 6]);
});

test('workshop measurements round only the displayed length', () => {
  assert.deepEqual(values(3, 10), [11.1, 10]);
  assert.deepEqual(values(5, 20), [100, 100]);
  assert.deepEqual(values(5, 15), [100, 133.3]);
});

test('captions keep all words, queues include the last team and full stickers fit', () => {
  assert.deepEqual(values(4, 4), [1, 2]);
  assert.match(example(4, 4).note, /오늘은 우리 같이 골목을\n걸어 볼까/);
  assert.deepEqual(values(6, 9), [27, 27]);
  assert.match(example(6, 10).headline, /지금 줄이 1분/);
  assert.deepEqual(values(7, 61), [12, 16]);
  assert.match(example(7, 61).headline, /7장/);
});
