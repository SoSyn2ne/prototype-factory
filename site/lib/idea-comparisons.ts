// The gallery and the detail page start with the same worked example.
type Comparison = {
  rows: [string, number][];
  unit: string;
  headline: string;
  note: string;
  control: { label: string; min: number; max: number; initial: number; unit: string };
};

export function ideaComparison(id: string, input?: number): Comparison | undefined {
  switch (id) {
    case '2027-01-02-p001': {
      const control = { label: '쓴 칸 건너뛰기', min: 0, max: 1, initial: 1, unit: '회' };
      const overlap = (input ?? control.initial) ? 0 : 3;
      return {
        control, rows: [['처음 겹침', 3], ['지금 겹침', overlap]], unit: '개',
        headline: '겹치는 이름표 ' + overlap + '개 · 인쇄할 이름표 6개',
        note: '12칸 중 2·4·6·10번은 썼어요. 여섯 명을 1번부터 놓으면 세 칸이 겹쳐요. 쓴 칸을 건너뛰면 1·3·5·7·8·9번에 들어가요.',
      };
    }
    case '2027-01-02-p002': {
      const control = { label: '확인할 장면', min: 1, max: 3, initial: 3, unit: '장' };
      const scenes = [[], [1, 3, 5], [1, 3, 4, 5], [3, 5]];
      const scene = input ?? control.initial;
      const before = scenes[scene - 1];
      const now = scenes[scene];
      const on = now.filter(n => !before.includes(n)).length;
      const off = before.filter(n => !now.includes(n)).length;
      return {
        control, rows: [['새로 켜기', on], ['끄기', off]], unit: '개',
        headline: '켤 마이크 ' + on + '개 · 끌 마이크 ' + off + '개',
        note: '모두 꺼진 상태에서 1장에 1·3·5번을 켜요. 2장에 4번이 들어오고 3장에 1번과 4번이 나가요. 바로 앞 장면에서 달라진 것만 세요.',
      };
    }
    case '2027-01-02-p003': {
      const control = { label: '이은 곳', min: 0, max: 2, initial: 2, unit: '곳' };
      const joined = input ?? control.initial;
      return {
        control, rows: [['떨어질 조각', 2 - joined], ['붙은 조각', joined]], unit: '개',
        headline: '떨어질 조각 ' + (2 - joined) + '개 · 붙은 조각 ' + joined + '개',
        note: 'ㅂ 안쪽 두 조각을 한 곳씩 바깥 종이에 이어요. 위아래나 양옆으로 이어지면 붙어 있다고 세고, 모서리끼리만 닿으면 제외해요.',
      };
    }
    case '2027-01-02-p004': {
      const control = { label: '옮긴 자막', min: 0, max: 2, initial: 2, unit: '줄' };
      const moved = input ?? control.initial;
      return {
        control, rows: [['가린 줄', 2 - moved], ['보이는 줄', 1 + moved]], unit: '줄',
        headline: '가린 줄 ' + (2 - moved) + '개 · 보이는 줄 ' + (1 + moved) + '개',
        note: '자막 세 줄 중 두 줄을 오른쪽 버튼과 아래 설명 칸이 하나씩 가려요. 빈 곳으로 옮긴 줄은 전부 보여요. 실제 앱마다 버튼 위치가 달라요.',
      };
    }
    case '2027-01-02-p005': {
      const control = { label: '사진 찍는 간격', min: 1, max: 30, initial: 4, unit: '초' };
      const frames = Math.floor(7200 / (input ?? control.initial));
      const seconds = Math.round(frames / 30 * 10) / 10;
      return {
        control, rows: [['10초 간격', 24], ['지금 간격', seconds]], unit: '초',
        headline: '사진 ' + frames.toLocaleString('ko-KR') + '장 · 영상 ' + seconds + '초',
        note: '두 시간은 7,200초예요. 첫 간격이 지나면 첫 장을 찍고 남는 시간은 버려요. 사진을 초당 30장씩 보여 줄 때 영상 길이를 비교해요.',
      };
    }
    case '2027-01-02-p006': {
      const control = { label: '경기 순서 다시 놓기', min: 0, max: 1, initial: 1, unit: '회' };
      const repeats = (input ?? control.initial) ? 0 : 3;
      return {
        control, rows: [['처음 연속', 3], ['지금 연속', repeats]], unit: '번',
        headline: '연속 배정 ' + repeats + '번 · 총 8경기',
        note: '2·3·3·2·1·1·4·4번 순서라면 3·1·4번 구역을 두 번씩 연달아 써요. 구역마다 두 경기씩 유지하며 순서를 바꿔요. 다른 팀과 조율이 필요해요.',
      };
    }
    case '2027-01-02-p007': {
      const control = { label: '놓을 삼각형', min: 1, max: 6, initial: 6, unit: '개' };
      const pieces = input ?? control.initial;
      return {
        control, rows: [['놓은 조각', pieces], ['빈자리', 6 - pieces]], unit: '개',
        headline: '놓은 조각 ' + pieces + '개 · 빈자리 ' + (6 - pieces) + '개',
        note: '같은 무늬의 정삼각형을 한 장씩 60도 돌려 놓으면 여섯 장이 한 바퀴를 채워요. 바느질할 때 남겨 둘 천은 뺐어요.',
      };
    }
    case '2027-01-02-p008': {
      const control = { label: '원판의 그림 수', min: 8, max: 12, initial: 12, unit: '칸' };
      const slots = input ?? control.initial;
      const angle = Math.round(360 / slots * 10) / 10;
      return {
        control, rows: [['여덟 칸일 때', 45], ['지금 한 칸', angle]], unit: '도',
        headline: '그림 ' + slots + '칸 · 한 칸 ' + angle + '도',
        note: '한 바퀴 360도를 그림 수로 똑같이 나눠요. 그림이 많을수록 한 칸의 각도가 작아져요. 소수점 첫째 자리까지 표시해요.',
      };
    }
    case '2026-05-28-p004': {
      const control = { label: '첫 장소에서 쓸 돈', min: 0, max: 4000, initial: 2000, unit: '원' };
      const cost = 6000 + (input ?? control.initial);
      const left = 10000 - cost;
      return {
        control, rows: [['세 곳 합계', cost], ['남는 돈', left]], unit: '원',
        headline: '한 사람 ' + cost.toLocaleString('ko-KR') + '원 · 남는 돈 ' + left.toLocaleString('ko-KR') + '원',
        note: '한 사람당 만 원으로 동네 세 곳을 걸어 다녀요. 첫 장소는 맑으면 무료 공원, 비가 오면 2,000원짜리 실내 놀이터예요. 나머지 두 곳에서 6,000원을 써요.',
      };
    }
    case '2026-08-04-p007': {
      const control = { label: '저녁에 화면 볼 시간', min: 0, max: 60, initial: 0, unit: '분' };
      const total = 15 + 30 + 15 + (input ?? control.initial);
      const change = total === 90 ? '처음과 같아요' : '처음보다 ' + Math.abs(total - 90) + '분 ' + (total < 90 ? '줄었어요' : '늘었어요');
      return {
        control, rows: [['처음 약속', 90], ['지금 약속', total]], unit: '분',
        headline: '하루 ' + total + '분 · ' + change,
        note: '가족이 정한 주말 하루 예시예요. 오전 15분, 점심 후 30분, 오후 15분은 그대로 두고 처음에 30분이던 저녁 시간만 바꿔요.',
      };
    }
    case '2026-06-09-p004': {
      const control = { label: '하객이 예약한 방', min: 0, max: 20, initial: 15, unit: '개' };
      const missing = Math.max(0, 16 - (input ?? control.initial));
      const cost = missing * 10;
      return {
        control, rows: [['처음 비용', 40], ['예상 비용', cost]], unit: '만 원',
        headline: '부족한 방 ' + missing + '개 · 예상 비용 ' + (cost ? cost + '만 원' : '0원'),
        note: '하루 20개 중 80%인 16개를 채우기로 했다고 가정해요. 모자란 방마다 10만 원을 내면 처음 12개를 예약했을 때는 40만 원이 들어요.',
      };
    }
    case '2026-04-10-p003': {
      const control = { label: '방문 순서 바꾸기', min: 0, max: 1, initial: 1, unit: '회' };
      const shorter = input ?? control.initial;
      const minutes = (shorter ? 16 : 24) * 3;
      return {
        control, rows: [['처음 순서', 72], ['선택한 순서', minutes]], unit: '분',
        headline: '이동 ' + minutes + '분 · ' + (shorter ? 72 - minutes + '분 단축' : '처음과 같아요'),
        note: '가상 도로 한 칸에 3분씩 걸려요. 병원에서 출발해 A→B→C→D로 돌면 24칸, A→C→D→B로 바꾸면 16칸이에요. 돌아오는 길을 포함하고 진료 시간은 뺐어요.',
      };
    }
    case '2026-03-06-p002': {
      const control = { label: '충전 단자를 더 받을 곳', min: 0, max: 3, initial: 1, unit: '곳' };
      const stopped = (input ?? control.initial) > 0 ? 0 : 2;
      return {
        control, rows: [['멈출 제품', stopped], ['계속 생산', 3 - stopped]], unit: '개',
        headline: '멈출 제품 ' + stopped + '개 · 계속 만들 제품 ' + (3 - stopped) + '개',
        note: '세 제품 중 두 가지가 같은 충전 단자를 써요. 납품이 끊겨도 다른 공급처가 한 곳만 있으면 필요한 양을 바로 받을 수 있다고 가정해요.',
      };
    }
    case '2026-08-14-p002': {
      const control = { label: '새 담당자를 정한 거래처', min: 0, max: 4, initial: 4, unit: '곳' };
      const assigned = input ?? control.initial;
      return {
        control, rows: [['담당자 지정', assigned], ['미지정', 4 - assigned]], unit: '곳',
        headline: '담당자 지정 ' + assigned + '곳 · 미지정 ' + (4 - assigned) + '곳',
        note: '거래처 네 곳 중 다음에 연락할 사람을 정한 곳을 세요. 마지막 거래처인 소나무 문구에 이지우를 지정하면 빈자리가 사라져요.',
      };
    }
    case '2026-07-16-p007': {
      const control = { label: '지금 보는 장면', min: 1, max: 3, initial: 3, unit: '번째' };
      const scene = input ?? control.initial;
      return {
        control, rows: [['여기까지', scene], ['남은 장면', 3 - scene]], unit: '개',
        headline: ['첫', '두', '세'][scene - 1] + ' 번째 장면 · 남은 장면 ' + (3 - scene) + '개',
        note: '라임 소다 전시를 세 장면으로 나눴어요. 첫 장면부터 지금 위치까지 몇 장면인지, 뒤에 몇 장면이 남았는지 보여 줘요.',
      };
    }
    case '2026-07-15-p004': {
      const control = { label: '안내판에 넣을 상황', min: 0, max: 4, initial: 3, unit: '개' };
      const selected = input ?? control.initial;
      return {
        control, rows: [['안내할 상황', selected], ['미선택', 4 - selected]], unit: '개',
        headline: '안내할 상황 ' + selected + '개 · 미선택 ' + (4 - selected) + '개',
        note: '매장에서 정한 네 가지 상황 중 안내판에 넣을 것만 골라요. 두 가지를 고른 뒤 카드 결제 오류를 더하면 세 가지가 돼요.',
      };
    }
    case '2026-07-08-p005': {
      const control = { label: '한 건당 광고비', min: 0, max: 3000, initial: 1500, unit: '원' };
      const app = 2000 + 1000 + (input ?? control.initial);
      return {
        control, rows: [['배달 앱', app], ['직접 주문', 1000]], unit: '원',
        headline: '앱 ' + app.toLocaleString('ko-KR') + '원 · 직접 주문 1,000원',
        note: '2만 원짜리 주문의 앱 수수료 10%와 가게 부담 할인 1,000원에 광고비를 더해요. 직접 주문 비용을 1,000원으로 잡으면 앱이 한 건에 ' + (app - 1000).toLocaleString('ko-KR') + '원 더 들어요. 원가와 배달료는 뺐어요.',
      };
    }
    case '2026-07-07-p007': {
      const control = { label: '배경색과 맞는 칸', min: 0, max: 4, initial: 3, unit: '칸' };
      const matches = input ?? control.initial;
      return {
        control, rows: [['같은 색', matches], ['다른 색', 4 - matches]], unit: '칸',
        headline: '같은 색 ' + matches + '칸 · 다른 색 ' + (4 - matches) + '칸',
        note: '캐릭터 몸통 네 칸을 바로 뒤 소파와 한 칸씩 비교해요. 원래 무늬는 한 칸, 민트 무늬는 세 칸이 배경색과 같아요.',
      };
    }
    case '2027-01-01-p001': {
      const control = { label: '벽 너비', min: 120, max: 150, initial: 130, unit: 'cm' };
      const width = input ?? control.initial;
      const seam = (width / 2) % 30 || 30;
      const tile = ((width - 30) / 2) % 30 || 30;
      return {
        control, rows: [['중앙에 줄눈', seam], ['중앙에 타일', tile]], unit: 'cm',
        headline: tile === 30 ? '양쪽 끝에 타일 한 장씩 들어가요' : '양쪽 끝이 ' + tile + 'cm씩 남아요',
        note: '벽 가운데에 30cm 타일 한 장을 놓을 때와 줄눈을 놓을 때의 끝 조각 너비예요. 줄눈 두께는 빼고, 자르지 않은 한 장은 30cm로 표시해요.',
      };
    }
    case '2027-01-01-p002': {
      const control = { label: '반대편에서 찍은 장면', min: 0, max: 2, initial: 0, unit: '개' };
      const flips = input ?? control.initial;
      return {
        control, rows: [['좌우 바뀜', flips], ['좌우 유지', 2 - flips]], unit: '번',
        headline: '좌우 바뀜 ' + flips + '번 · 유지 ' + (2 - flips) + '번',
        note: '세 장면에서 두 사람은 그대로 있어요. 첫 장면이나 마지막 장면을 가운데 장면과 반대편에서 찍으면 화면 속 두 사람의 좌우가 바뀌어요.',
      };
    }
    case '2027-01-01-p003': {
      const control = { label: '레모네이드', min: 1, max: 40, initial: 20, unit: '잔' };
      const cups = input ?? control.initial;
      const syrup = cups * 50;
      const water = cups * 200;
      return {
        control, rows: [['원액', syrup], ['물', water]], unit: 'mL',
        headline: '원액 ' + syrup.toLocaleString('ko-KR') + 'mL · 물 ' + water.toLocaleString('ko-KR') + 'mL',
        note: '얼음을 빼고 한 잔에 레몬 원액 50mL와 물 200mL를 담아요. 각각의 양에 만들 잔 수를 곱하면 한 번에 섞을 양이 나와요.',
      };
    }
    case '2027-01-01-p004': {
      const control = { label: '번호를 붙인 소품 쌍', min: 0, max: 2, initial: 2, unit: '쌍' };
      const distinct = 2 + 2 * (input ?? control.initial);
      return {
        control, rows: [['구분 가능', distinct], ['표시 겹침', 6 - distinct]], unit: '개',
        headline: '구분되는 소품 ' + distinct + '개 · 겹치는 소품 ' + (6 - distinct) + '개',
        note: '여섯 개 중 두 개는 색만으로 구별돼요. 빨간색 두 개와 파란색 두 개에 한 쌍씩 서로 다른 번호를 붙이면 같은 색도 구분할 수 있어요.',
      };
    }
    case '2027-01-01-p005': {
      const control = { label: '챙길 초록 셔츠', min: 0, max: 1, initial: 0, unit: '벌' };
      const shirt = input ?? control.initial;
      return {
        control, rows: [['옷(벌)', 5 + shirt], ['조합(가지)', 6 + shirt]], unit: '',
        headline: '옷 ' + (5 + shirt) + '벌 · 조합 ' + (6 + shirt) + '가지',
        note: '상의 두 벌은 하의 세 벌과 모두 어울려 여섯 가지로 입을 수 있어요. 초록 셔츠는 한 벌의 하의에만 어울려 짝이 하나 늘어요.',
      };
    }
    case '2027-01-01-p006': {
      const control = { label: '연달아 맞힌 문제', min: 0, max: 3, initial: 1, unit: '개' };
      const solved = input ?? control.initial;
      return {
        control, rows: [['맞힌 문제', solved], ['남은 문제', 3 - solved]], unit: '개',
        headline: solved === 1 ? '정답은 제비예요 · 2문제 남았어요' : '맞힌 문제 ' + solved + '개 · 남은 문제 ' + (3 - solved) + '개',
        note: '그림 세 장을 처음부터 하나씩 맞힌 예시예요. 첫 그림은 꼬리 끝이 길게 두 갈래로 갈라진 제비예요.',
      };
    }
    case '2027-01-01-p007': {
      const control = { label: '오른손으로 치는 횟수', min: 2, max: 6, initial: 4, unit: '번' };
      const right = input ?? control.initial;
      const together = right % 3 === 0 ? 3 : 1;
      const beats = 3 * right / together;
      return {
        control, rows: [['한 바퀴', beats], ['함께 치는 칸', together]], unit: '칸',
        headline: '한 바퀴 ' + beats + '칸 · 함께 ' + together + '번',
        note: '첫 칸에서 양손이 함께 시작해요. 왼손은 세 번, 오른손은 고른 횟수만큼 고르게 칠 수 있게 한 바퀴를 나눠요. 처음으로 돌아온 칸은 다시 세지 않아요.',
      };
    }
    case '2027-01-01-p008': {
      const control = { label: '씨앗 간격', min: 3, max: 10, initial: 5, unit: 'cm' };
      const gap = input ?? control.initial;
      const seeds = Math.floor(60 / gap);
      return {
        control, rows: [['처음 3cm', 20], ['선택한 간격', seeds]], unit: '개',
        headline: '씨앗 ' + seeds + '개 · 간격 ' + gap + 'cm',
        note: '60cm짜리 띠의 양끝에 간격의 절반 이상을 비워요. 3cm마다 찍으면 20곳이고, 간격을 늘리면 붙일 씨앗 수가 줄어요.',
      };
    }
    case '2026-10-14-p004': {
      const control = { label: '오늘 밤 참여할 컴퓨터', min: 0, max: 8, initial: 0, unit: '대' };
      const active = input ?? control.initial;
      const resting = control.max - active;
      return {
        control, rows: [['참여', active], ['쉬는 컴퓨터', resting]], unit: '대',
        headline: '참여 ' + active + '대 · 쉬는 컴퓨터 ' + resting + '대',
        note: '밤 11시부터 아침 6시까지 컴퓨터 여덟 대 중 몇 대를 쓸지 정하는 예시예요. 참여할 대수를 바꿔도 실제 컴퓨터는 켜지거나 꺼지지 않아요.',
      };
    }
    case '2026-03-28-p002': {
      const control = { label: '완성부터 본 쪽의 3초 뒤 인원', min: 0, max: 100, initial: 80, unit: '명' };
      const finished = input ?? control.initial;
      return {
        control, rows: [['재료부터', 60], ['완성부터', finished]], unit: '명',
        headline: '재료부터 60명 · 완성부터 ' + finished + '명',
        note: '두 영상 모두 100명이 보기 시작한 예시예요. 3초 뒤에 재료로 시작한 영상은 60명이 남았어요. 완성된 케이크로 시작한 영상의 인원을 바꿔 보세요.',
      };
    }
    case '2026-03-19-p002': {
      const control = { label: '맞춘 조건', min: 0, max: 2, initial: 2, unit: '개' };
      const met = input ?? control.initial;
      const missed = control.max - met;
      return {
        control, rows: [['맞춘 조건', met], ['어긋난 조건', missed]], unit: '개',
        headline: '맞춘 조건 ' + met + '개 · 어긋난 조건 ' + missed + '개',
        note: '두 테이블에 네 명씩 앉아요. 서연과 민준은 같이, 서연과 지우는 따로 앉으면 두 조건을 모두 맞출 수 있어요.',
      };
    }
    case '2026-04-06-p004': {
      const control = { label: '엔진오일 교체 시간', min: 30, max: 120, initial: 60, unit: '분' };
      const oilMinutes = input ?? control.initial;
      const fits = 120 + oilMinutes <= 180;
      const profit = fits ? 8 + 5 : 8;
      return {
        control, rows: [['냉각수 먼저', 8], ['오일 먼저', profit]], unit: '만 원',
        headline: '마감 전 ' + (fits ? 2 : 1) + '대 · 예상 이익 ' + profit + '만 원',
        note: '마감까지 180분 중 브레이크 정비에 120분을 써요. 남은 60분에 냉각수 점검(90분)과 오일 교체 중 무엇을 먼저 할지 비교해요. 데모에서는 첫 작업까지 바꿔 모든 순서를 비교해요.',
      };
    }
    case '2026-06-17-p003': {
      const control = { label: '판매할 기간', min: 1, max: 10, initial: 5, unit: '일' };
      const days = input ?? control.initial;
      const order = Math.max(0, days * 4 - 12);
      return {
        control, rows: [['현재 재고', 12], ['추가 주문', order]], unit: '개',
        headline: '주문 ' + order + '개 · 매입비 ' + (order * 5000).toLocaleString('ko-KR') + '원',
        note: '하루에 손선풍기 네 개씩 팔고 새 물건은 사흘째 아침에 들어오는 예시예요. 필요한 수량에서 재고 12개를 빼고 모자란 만큼만 개당 5,000원에 사요.',
      };
    }
    case '2026-09-02-p001': {
      const control = { label: '준비한 자료', min: 0, max: 3, initial: 3, unit: '개' };
      const ready = input ?? control.initial;
      const missing = control.max - ready;
      return {
        control, rows: [['준비한 자료', ready], ['빠진 자료', missing]], unit: '개',
        headline: '준비한 자료 ' + ready + '개 · 빠진 자료 ' + missing + '개',
        note: '수리점에서 커피 머신 영수증, 제품 라벨, 보증서 사진을 요청한 예시예요. 세 가지 중 아직 준비하지 않은 자료를 세요.',
      };
    }
    case '2026-08-14-p001': {
      const control = { label: '배정한 시간', min: 0, max: 4, initial: 4, unit: '시간' };
      const covered = input ?? control.initial;
      const open = control.max - covered;
      return {
        control, rows: [['배정', covered], ['빈 시간', open]], unit: '시간',
        headline: '배정 ' + covered + '시간 · 빈 시간 ' + open + '시간',
        note: '오후 1시부터 5시까지 한 시간씩 네 칸으로 나눠요. 담당자를 정한 칸을 빼면 아직 사람이 필요한 시간이 남아요.',
      };
    }
    case '2026-08-12-p007': {
      const control = { label: '찾은 물건', min: 0, max: 3, initial: 1, unit: '개' };
      const found = input ?? control.initial;
      const left = control.max - found;
      return {
        control, rows: [['찾은 물건', found], ['남은 물건', left]], unit: '개',
        headline: '찾은 물건 ' + found + '개 · 남은 물건 ' + left + '개',
        note: '방 안에 오리와 열쇠, 별이 숨어 있어요. 같은 물건을 여러 번 눌러도 한 번만 세요.',
      };
    }
    case '2026-08-11-p006': {
      const control = { label: '변환 후 남은 항목', min: 0, max: 3, initial: 1, unit: '개' };
      const kept = input ?? control.initial;
      const lost = control.max - kept;
      return {
        control, rows: [['남은 항목', kept], ['빠진 항목', lost]], unit: '개',
        headline: '남은 항목 ' + kept + '개 · 빠진 항목 ' + lost + '개',
        note: '원본의 글과 표, 그림을 한 항목씩 세요. 글만 남으면 두 항목이 빠져요. 뜻이 달라졌는지는 직접 읽고 확인해요.',
      };
    }
    case '2026-07-16-p003': {
      const control = { label: '추가 요금 비율', min: 0, max: 10, initial: 5, unit: '%' };
      const rate = input ?? control.initial;
      const fee = 20000 * rate / 100;
      const total = 20000 + fee;
      return {
        control, rows: [['추가 요금', fee], ['결제 금액', total]], unit: '원',
        headline: '추가 ' + fee.toLocaleString('ko-KR') + '원 · 결제 ' + total.toLocaleString('ko-KR') + '원',
        note: '한 접시에 10,000원인 메뉴 두 개를 주문한 예시예요. 음식값 20,000원에 선택한 비율만큼 더한 금액을 손님이 내요.',
      };
    }
    case '2026-12-31-p001': {
      const control = { label: '경기에 온 선수', min: 10, max: 15, initial: 12, unit: '명' };
      const players = input ?? control.initial;
      const shortest = Math.floor(60 / players) * 3;
      const longest = Math.ceil(60 / players) * 3;
      return {
        control, rows: [['가장 짧게', shortest], ['가장 길게', longest]], unit: '분',
        headline: shortest === longest ? players + '명 모두 ' + shortest + '분씩 뛰어요' : players + '명 출전 · ' + shortest + '분과 ' + longest + '분으로 나눠요',
        note: '36분을 3분씩 나눈 열두 구간에 다섯 명씩 뛰어요. 총 60자리를 차례로 돌려 맡으면 출전 시간 차이는 최대 3분이에요.',
      };
    }
    case '2026-12-31-p002': {
      const control = { label: '양 끝 구멍 사이 길이', min: 80, max: 120, initial: 98, unit: 'mm' };
      const length = input ?? control.initial;
      const gaps = Math.round(length / 4);
      return {
        control, rows: [['간격', gaps], ['구멍', gaps + 1]], unit: '개',
        headline: '구멍 ' + (gaps + 1) + '개 · 간격 ' + (length / gaps).toFixed(2) + 'mm',
        note: '4mm 간격에 가깝게 맞추려고 길이를 4로 나눠 반올림한 만큼 칸을 만들어요. 양 끝에도 구멍이 있어 구멍은 칸보다 하나 더 많아요.',
      };
    }
    case '2026-12-31-p003': {
      const control = { label: '완성할 도안 너비', min: 300, max: 600, initial: 450, unit: 'mm' };
      const width = input ?? control.initial;
      const across = Math.ceil((width - 10) / 180);
      const down = Math.ceil((width * 2 / 3 - 10) / 267);
      return {
        control, rows: [['가로', across], ['세로', down]], unit: '장',
        headline: '가로 ' + across + '장 · 세로 ' + down + '장 · 총 ' + across * down + '장',
        note: '가로세로 비율이 3대 2인 그림이에요. A4 한 장에 190×277mm씩 인쇄하고 10mm씩 겹쳐요. 한 줄에 드는 장수에 줄 수를 곱하면 필요한 종이 수가 나와요.',
      };
    }
    case '2026-12-31-p004': {
      const control = { label: '만들 빵', min: 5, max: 30, initial: 14, unit: '개' };
      const loaves = input ?? control.initial;
      const batches = Math.ceil(loaves / 5);
      const first = Math.ceil(loaves / batches);
      const last = Math.floor(loaves / batches);
      const sizes = batches <= 4
        ? Array.from({ length: batches }, (_, i) => (i < loaves % batches ? first : last) + '개').join(' · ')
        : (first === last ? last : last + '~' + first) + '개씩';
      return {
        control, rows: [['첫 반죽', first], ['마지막 반죽', last]], unit: '개',
        headline: batches === 1 ? '한 번에 ' + loaves + '개' : batches + '번에 나눠 ' + sizes,
        note: '한 개에 400g, 반죽기에 2kg까지 넣으면 한 번에 최대 5개예요. 필요한 횟수를 먼저 구하고 남는 빵은 앞에서부터 하나씩 더해요.',
      };
    }
    case '2026-12-31-p005': {
      const control = { label: '저장할 장면 수', min: 60, max: 360, initial: 360, unit: '장' };
      const frames = input ?? control.initial;
      return {
        control, rows: [['마지막 저장', frames], ['한 바퀴 완성', frames + 1]], unit: '번',
        headline: (frames + 1) + '번에 한 바퀴 · ' + frames + '번까지 저장',
        note: '1번에서 시작해 같은 속도로 한 바퀴 돌아요. 제자리로 돌아온 장면은 처음과 같아서 그 직전까지만 저장하면 같은 자세가 두 번 이어지지 않아요.',
      };
    }
    case '2026-12-31-p006': {
      const control = { label: '탐험한 방', min: 0, max: 6, initial: 1, unit: '개' };
      const opened = input ?? control.initial;
      return {
        control, rows: [['열린 방', opened], ['숨은 방', 6 - opened]], unit: '개',
        headline: '열린 방 ' + opened + '개 · 숨은 방 ' + (6 - opened) + '개',
        note: '동굴에는 방이 여섯 개 있어요. 진행자가 들어간 곳만 열면 참가자 화면에는 나머지 방이 계속 가려져 있어요.',
      };
    }
    case '2026-12-31-p007': {
      const control = { label: '중심에서 오른쪽으로', min: 0, max: 20, initial: 0, unit: 'mm' };
      const offset = input ?? control.initial;
      const degrees = Math.round(Math.atan2(offset, 20) * 180 / Math.PI);
      return {
        control, rows: [['처음', 45], ['옮긴 뒤', degrees]], unit: '°',
        headline: '기울기 ' + degrees + '° · ' + (offset ? '왼쪽으로 기울어요' : '똑바로 걸려요'),
        note: '처음에는 고리가 무게중심보다 위로 20mm, 오른쪽으로 20mm 떨어져 있어요. 평평한 장식에서 고리 무게를 빼고 계산한 각도라 실물과 다를 수 있어요.',
      };
    }
    case '2026-12-31-p008': {
      const control = { label: '도착한 화차', min: 0, max: 3, initial: 1, unit: '칸' };
      const arrived = input ?? control.initial;
      return {
        control, rows: [['도착', arrived], ['남은 화차', 3 - arrived]], unit: '칸',
        headline: '도착 ' + arrived + '칸 · 남은 화차 ' + (3 - arrived) + '칸',
        note: '처음에 화차가 세 칸 있어요. 색이 맞는 창고에 보낼 때만 한 칸씩 줄어요. 잘못 고른 길은 다시 고를 수 있어요.',
      };
    }
    case '2026-06-09-p003': {
      const control = { label: '화요일에 가족이 도울 시간', min: 0, max: 4, initial: 4, unit: '시간' };
      const help = input ?? control.initial;
      return {
        control, rows: [['채운 시간', 32 + help], ['빈 시간', 8 - help]], unit: '시간',
        headline: help === 4 ? '목요일 4시간만 남았어요' : '화요일과 목요일에 총 ' + (8 - help) + '시간이 비어요',
        note: '평일 오전 9시부터 오후 5시까지 총 40시간 중 32시간은 돌볼 사람이 있어요. 화요일과 목요일에 4시간씩 비어 있어요. 화요일에 가족이 맡을 시간을 정해 보세요.',
      };
    }
    case '2026-06-30-p003': {
      const control = { label: '배달 앱 수수료', min: 0, max: 30, initial: 20, unit: '%' };
      const price = 10000;
      const cost = 5500 + 1000 + 2000 + price * (input ?? control.initial) / 100;
      const difference = Math.abs(price - cost).toLocaleString('ko-KR');
      return {
        control, rows: [['판매가', price], ['비용 합계', cost]], unit: '원',
        headline: '비빔밥 한 그릇에 ' + (cost === price ? '남는 돈 0원' : difference + (cost > price ? '원 손해' : '원 남아요')),
        note: '재료비 5,500원, 포장비 1,000원, 가게가 부담하는 쿠폰 2,000원에 판매가 기준 수수료를 더해요. 임대료와 인건비는 계산에 넣지 않았어요.',
      };
    }
    case '2026-04-08-p004': {
      const control = { label: '일주일 중 신난 날', min: 0, max: 7, initial: 4, unit: '일' };
      const happy = input ?? control.initial;
      return {
        control, rows: [['신난 날', happy], ['그 밖의 날', 7 - happy]], unit: '일',
        headline: '보리가 신난 날 ' + happy + '일',
        note: '보호자가 보리의 표정과 행동을 보고 고른 기분이에요. 오늘 기분을 다시 고르면 같은 날의 기록만 바뀌어요.',
      };
    }
    case '2026-03-16-p002': {
      const control = { label: '추억을 이야기할 시간', min: 10, max: 60, initial: 35, unit: '초' };
      const memory = input ?? control.initial;
      const total = 10 + memory + 15;
      return {
        control, rows: [['첫 인사', 10], ['함께한 추억', memory], ['축하', 15]], unit: '초',
        headline: total === 60 ? '첫 인사 · 10초, 축사 전체 · 60초' : '총 ' + total + '초로 1분보다 ' + Math.abs(total - 60) + (total > 60 ? '초 길어요' : '초 짧아요'),
        note: '첫 인사와 축하에 쓸 시간을 정해 두고 추억을 이야기할 시간을 바꿔 보세요. 연습 목표라서 실제로 읽는 시간은 다를 수 있어요.',
      };
    }
    case '2026-03-25-p002': {
      const control = { label: '새 현장 청소 시간', min: 30, max: 90, initial: 60, unit: '분' };
      const cleaning = input ?? control.initial;
      const free = 120 - 30 - cleaning;
      return {
        control, rows: [['이동', 30], ['청소', cleaning], ['남은 시간', free]], unit: '분',
        headline: free ? '예약을 넣고 ' + free + '분 남아요' : '다음 현장에 딱 맞춰 도착해요',
        note: '오후 1시부터 3시까지 120분이 비어요. 새 현장까지 15분, 다음 현장까지 15분을 빼면 청소에 쓸 수 있는 시간은 최대 90분이에요.',
      };
    }
    case '2026-09-02-p003': {
      const control = { label: '쓴 고무 패킹', min: 0, max: 8, initial: 3, unit: '개' };
      const used = input ?? control.initial;
      const left = 8 - used;
      return {
        control, rows: [['쓴 패킹', used], ['남은 패킹', left]], unit: '개',
        headline: '재고 ' + left + '개 · 청구 ' + (used * 1500).toLocaleString('ko-KR') + '원',
        note: '차에 실어 둔 고무 패킹 8개에서 쓴 만큼 빼요. 손님에게는 쓴 패킹 한 개당 1,500원씩 청구해요.',
      };
    }
    case '2026-10-21-p007': {
      const control = { label: '셋째가 본 가격', min: 18000, max: 24000, initial: 21000, unit: '원' };
      const third = input ?? control.initial;
      const gap = Math.max(19500, third) - 18000;
      return {
        control, rows: [['첫째', 18000], ['둘째', 19500], ['셋째', third]], unit: '원',
        headline: '같은 장바구니에 ' + gap.toLocaleString('ko-KR') + '원 차이',
        note: '같은 시각에 본 세 가격 중 가장 비싼 값에서 가장 싼 값을 빼요. 한 번의 차이로 원인을 알 수는 없어요. 쿠폰과 재고도 확인해 보세요.',
      };
    }
    case '2026-10-20-p004': {
      const control = { label: '숨긴 광고와 추천', min: 0, max: 6, initial: 6, unit: '칸' };
      const hidden = input ?? control.initial;
      return {
        control, rows: [['정리 전', 10], ['정리 후', 10 - hidden]], unit: '칸',
        headline: hidden ? '10칸에서 ' + (10 - hidden) + '칸으로 정리했어요' : '원래 10칸이 모두 보여요',
        note: '열 칸 중 필수 기능 네 칸은 언제나 보여요. 나머지 여섯 칸은 숨겼다가 복구할 수 있어요. 실제 TV 설정에는 영향을 주지 않는 연습 화면이에요.',
      };
    }
    case '2026-07-13-p004': {
      const control = { label: '한 건당 예약금', min: 0, max: 5, initial: 2, unit: '만 원' };
      const deposit = input ?? control.initial;
      const loss = 4 * (5 - deposit);
      return {
        control, rows: [['예약금 없음', 20], ['예약금 적용', loss]], unit: '만 원',
        headline: loss ? '빈자리 손실 ' + loss + '만 원' : '빈자리 손실 0원',
        note: '한 달에 5만 원짜리 예약 네 건이 비고 다른 손님이 그 자리를 채우지 않았어요. 받은 예약금을 모두 남긴다고 가정해 20만 원에서 네 건의 예약금을 빼요.',
      };
    }
    case '2026-10-23-p002': {
      const control = { label: '연습을 마친 곳', min: 0, max: 3, initial: 1, unit: '곳' };
      const done = input ?? control.initial;
      return {
        control, rows: [['마친 곳', done], ['남은 곳', 3 - done]], unit: '곳',
        headline: ['지하철부터 연습해요', '교통카드로 통과했어요', '시장 한 곳 남았어요', '세 곳 모두 연습했어요'][done],
        note: '지하철, 편의점, 시장 순으로 결제 연습을 해요. 첫 장소에서는 해외 카드가 거절되면 잔액이 있는 교통카드를 꺼내요. 한 곳을 마칠 때마다 남은 곳이 하나씩 줄어요.',
      };
    }
    case '2026-12-30-p001': {
      const control = { label: '반팔과 긴팔을 둘 다 고른 사람', min: 0, max: 6, initial: 2, unit: '명' };
      const shirts = 6 + (input ?? control.initial);
      return {
        control, rows: [['한 명 한 장', 6], ['실제 주문', shirts]], unit: '장',
        headline: '6명이 주문한 티셔츠 ' + shirts + '장',
        note: '여섯 명이 한 장씩 고르고 두 종류를 다 입을 사람만 한 장씩 더 주문해요. 반팔만 세 명, 긴팔만 한 명, 둘 다 두 명이면 반팔 다섯 장과 긴팔 세 장이 필요해요.',
      };
    }
    case '2026-12-30-p002': {
      const control = { label: '끝 박수가 늦게 들리는 시간', min: 0, max: 1200, initial: 600, unit: '밀리초' };
      const delay = input ?? control.initial;
      return {
        control, rows: [['맞추기 전', delay], ['맞춘 뒤', 0]], unit: '밀리초',
        headline: delay ? delay / 1000 + '초 줄이기' : '길이 그대로',
        note: '첫 박수부터 600초 뒤에 두 녹음의 끝 박수를 맞춰요. 1,000밀리초는 1초예요. 일정하게 밀린다고 가정한 계산이라 중간 소리도 확인해 봐야 해요.',
      };
    }
    case '2026-12-30-p003': {
      const control = { label: '준비한 천 원권', min: 0, max: 15, initial: 6, unit: '장' };
      const notes = input ?? control.initial;
      const served = Math.floor(notes / 3);
      return {
        control, rows: [['준비한 지폐', notes], ['필요한 지폐', 9]], unit: '장',
        headline: served >= 3 ? '손님 3명 모두 계산 완료'
          : ['첫', '두', '세'][served] + ' 번째 손님에게 ' + (3 - notes % 3) + ',000원 부족',
        note: '손님 세 명이 차례로 7,000원짜리를 사고 만 원씩 내요. 한 명에게 천 원권 세 장씩 돌려주려면 처음에 아홉 장이 있어야 해요.',
      };
    }
    case '2026-12-30-p004': {
      const control = { label: '세로로 걷는 사람의 출발 늦추기', min: 0, max: 4, initial: 1, unit: '박' };
      const delay = input ?? control.initial;
      return {
        control, rows: [['가로 이동', 2], ['세로 이동', 2 + delay]], unit: '박 뒤',
        headline: delay ? '가운데서 ' + delay + '박 차이' : '가운데서 동시에 만나요',
        note: '각자 네 박 동안 일정한 속도로 걸어요. 가로로 걷는 사람이 출발한 순간부터 두 사람이 각각 무대 한가운데를 지날 때까지 박자를 세요.',
      };
    }
    case '2026-12-30-p005': {
      const control = { label: '학생 수', min: 1, max: 24, initial: 8, unit: '명' };
      const frequency = (input ?? control.initial) * 9 / 12;
      const low = Math.floor(frequency);
      const high = Math.ceil(frequency);
      return {
        control, rows: [['가장 적게', low], ['가장 많이', high]], unit: '번',
        headline: low === high ? '낱말마다 ' + low + '번씩 나와요' : '낱말마다 ' + low + '~' + high + '번 나와요',
        note: '학생 한 명에게 아홉 칸짜리 빙고판을 한 장씩 줘요. 낱말 12개를 모든 판에 골고루 나누고 같은 판에는 같은 낱말을 한 번만 넣어요.',
      };
    }
    case '2026-12-30-p006': {
      const control = { label: '첫 줄 두 번째 칸 칠하기', min: 0, max: 1, initial: 1, unit: '칸' };
      const filled = input ?? control.initial;
      return {
        control, rows: [['처음 정답', 2], ['지금 정답', filled ? 1 : 2]], unit: '개',
        headline: filled ? '정답이 하나예요' : '정답이 2개예요',
        note: '가로세로로 붙어 있는 칸 수만 보고 그림을 맞혀요. 이 하트 그림은 첫 줄 두 번째 칸을 비우면 두 그림이 가능하고 칠하면 하나로 좁혀져요.',
      };
    }
    case '2026-12-30-p007': {
      const control = { label: '별지도를 돌린 각도', min: 0, max: 359, initial: 180, unit: '도' };
      const aligned = (input ?? control.initial) === 180;
      return {
        control, rows: [['겹친 별', aligned ? 5 : 1], ['어긋난 별', aligned ? 0 : 4]], unit: '개',
        headline: aligned ? '별 5개가 모두 겹쳐요' : '별 1개만 겹쳐요',
        note: '이 예시에서는 가운데 별을 기준으로 지도를 반 바퀴 돌리면 나머지 네 별도 제자리에 와요. 실제로 보이는 방향은 망원경과 보는 자세에 따라 달라요.',
      };
    }
    case '2026-12-30-p008': {
      const control = { label: '내가 찾는 카드 중 상대가 가진 수', min: 0, max: 3, initial: 3, unit: '장' };
      const pairs = input ?? control.initial;
      return {
        control, rows: [['바꿀 수 있어요', pairs], ['더 찾아야 해요', 3 - pairs]], unit: '장',
        headline: pairs ? ['한', '두', '세'][pairs - 1] + ' 쌍을 바꿀 수 있어요' : '서로 바꿀 짝이 없어요',
        note: '나는 3·6·9번을 구하고, 상대는 내가 가진 2·5·8·10번 중 2·5·8번을 원해요. 원하는 세 장을 모두 맞바꿔도 내 10번은 남아요.',
      };
    }
    case '2026-03-09-p003': {
      const control = { label: '수아의 테이블', min: 1, max: 2, initial: 1, unit: '번' };
      const conflicts = (input ?? control.initial) === 1 ? 0 : 1;
      return {
        control, rows: [['처음 충돌', 1], ['남은 충돌', conflicts]], unit: '건',
        headline: '자리 충돌 ' + conflicts + '건',
        note: '같이 앉기로 한 민지와 수아가 처음에는 1번과 2번 테이블로 나뉘어 있어요. 수아를 민지가 있는 1번으로 옮기면 두 사람이 함께 앉아요.',
      };
    }
    case '2026-04-01-p001': {
      const control = { label: '상자 높이', min: 10, max: 40, initial: 20, unit: 'cm' };
      const volumeWeight = 40 * 30 * (input ?? control.initial) / 6000;
      const fee = Math.ceil(Math.max(4, volumeWeight)) * 1000;
      return {
        control, rows: [['처음 30cm', 6000], ['바꾼 상자', fee]], unit: '원',
        headline: '예시 요금 ' + fee.toLocaleString('ko-KR') + '원',
        note: '가로 40cm, 세로 30cm인 상자의 부피를 6,000으로 나눠요. 그 값과 실제 무게 4kg 중 큰 쪽을 1kg 단위로 올려 1kg당 1,000원으로 계산한 예시예요.',
      };
    }
    case '2026-04-13-p004': {
      const control = { label: '전시실 조명', min: 1, max: 3, initial: 2, unit: '번' };
      const lights = [
        { name: '한낮', red: 255, blue: 152 },
        { name: '노을', red: 255, blue: 87 },
        { name: '밤', red: 166, blue: 255 },
      ];
      const light = lights[(input ?? control.initial) - 1];
      return {
        control, rows: [['빨강', light.red], ['파랑', light.blue]], unit: '',
        headline: light.name + ' 조명으로 바꿨어요',
        note: '1번은 한낮, 2번은 노을, 3번은 밤이에요. 전시실 조명에 쓴 색에서 빨강과 파랑이 각각 얼마나 섞였는지 0부터 255까지의 숫자로 보여 줘요.',
      };
    }
    case '2026-03-27-p001': {
      const control = { label: '햄버거 판매량', min: 0, max: 100, initial: 60, unit: '개' };
      const sold = input ?? control.initial;
      const sales = sold * 8000;
      const expenses = sold * 3000 + 2 * 4 * 15000 + 30000;
      const profit = sales - expenses;
      return {
        control, rows: [['매출', sales], ['들어간 돈', expenses]], unit: '원',
        headline: (profit < 0 ? '모자란 돈 ' : '남는 돈 ') + Math.abs(profit).toLocaleString('ko-KR') + '원',
        note: '한 개에 8,000원인 햄버거를 준비한 만큼 다 팔아요. 한 개당 재료비 3,000원, 두 명이 시급 15,000원으로 4시간 일한 인건비와 자리값 30,000원만 빼요.',
      };
    }
    case '2026-05-08-p004': {
      const control = { label: '표값 할인율', min: 0, max: 50, initial: 20, unit: '%' };
      const now = 100000 + 5000;
      const savings = 100000 * (input ?? control.initial) / 100;
      return {
        control, rows: [['지금 예매', now], ['할인 후', now - savings]], unit: '원',
        headline: savings ? '기다리면 ' + savings.toLocaleString('ko-KR') + '원 절약' : '지금 사면 105,000원',
        note: '좌석이 남아 있다고 가정해요. 표 한 장 값 100,000원만 할인하고 수수료 5,000원은 그대로 더해요. 기다리다 매진되면 이 자리는 살 수 없어요.',
      };
    }
    case '2026-07-14-p002': {
      const control = { label: '쓸 기간', min: 1, max: 24, initial: 12, unit: '개월' };
      const months = input ?? control.initial;
      const rent = 21 * months;
      const own = 66 + (7 + 3) * months;
      return {
        control, rows: [['계속 대여', rent], ['직접 세탁', own]], unit: '만 원',
        headline: rent === own ? '두 방법 모두 ' + rent + '만 원이 들어요'
          : (rent > own ? '직접 빨면 ' : '빌리면 ') + Math.abs(rent - own) + '만 원 아껴요',
        note: '월 대여료가 18만 원에서 21만 원으로 올랐어요. 직접 사면 처음에 66만 원, 매달 세탁비 7만 원과 인건비 3만 원이 들어요. 여섯 달째 비용이 같아져요.',
      };
    }
    case '2026-08-13-p004': {
      const control = { label: '색연필 한 세트', min: 1, max: 20, initial: 8, unit: '천 원' };
      const duplicate = (input ?? control.initial) + 5;
      return {
        control, rows: [['각자 사면', 25 + 2 * duplicate], ['나눠 사면', 25 + duplicate]], unit: '천 원',
        headline: (duplicate * 1000).toLocaleString('ko-KR') + '원 덜 써요',
        note: '두 집의 목록에 색연필과 5천 원짜리 가위가 겹쳐요. 두 품목을 한 번씩만 사면 나머지 네 가지 값 25,000원에 색연필과 가위 값을 한 번만 더해요.',
      };
    }
    case '2026-09-02-p006': {
      const control = { label: '인상 한도', min: 0, max: 25, initial: 10, unit: '%' };
      const rate = Math.min(input ?? control.initial, 20);
      const base = 100000;
      const price = base + base * rate / 100;
      return {
        control, rows: [['평소', base], ['빈방 요금', price]], unit: '원',
        headline: rate ? '이틀만 ' + price.toLocaleString('ko-KR') + '원으로 바꿨어요' : '평소 요금을 유지해요',
        note: '가상 축제 사흘 동안 빈방은 2개, 1개, 0개예요. 마지막 날은 빼고 나머지 이틀의 하루 요금에 희망 인상률 20%와 내가 정한 한도 중 작은 값을 적용해요.',
      };
    }
    case '2026-08-11-p005': {
      const control = { label: '살펴볼 시간', min: 1, max: 6, initial: 2, unit: '초' };
      const seconds = input ?? control.initial;
      const moving = seconds * 5;
      return {
        control, rows: [['움직일 때', moving], ['신문 모드', seconds]], unit: '회',
        headline: moving + '회에서 ' + seconds + '회로 줄었어요',
        note: '기차가 움직이면 1초에 5번, 신문 모드에서는 정보만 1초에 한 번 바뀌어요. 첫 화면부터 달라진 횟수를 세요. 실제 잔상은 기기마다 달라요.',
      };
    }
    case '2026-09-03-p008': {
      const control = { label: '색칠할 부분', min: 1, max: 3, initial: 3, unit: '곳' };
      const painted = input ?? control.initial;
      return {
        control, rows: [['칠한 부분', painted], ['남은 부분', 3 - painted]], unit: '곳',
        headline: ['한', '두', '세'][painted - 1] + ' 부분을 방 색으로 칠했어요',
        note: '모자, 상의, 바지 세 곳 중 주변 색을 입힌 곳을 세요. 친구에게 화면을 건네면 10초 안에 숨은 사람을 찾는 놀이가 시작돼요.',
      };
    }
    case '2026-12-29-p001': {
      const control = { label: '조각 수', min: 4, max: 36, initial: 24, unit: '조각' };
      const pieces = input ?? control.initial;
      // Equal areas make the shortest possible long side the closest fit to a square.
      const longSide = (cols: number) => Math.max(30 / cols, 20 / (pieces / cols));
      let across = pieces;
      for (let cols = pieces - 1; cols >= 1; cols--) {
        if (pieces % cols === 0 && longSide(cols) < longSide(across)) across = cols;
      }
      const down = pieces / across;
      return {
        control, rows: [['가로', across], ['세로', down]], unit: '칸',
        headline: '가로 ' + across + '칸, 세로 ' + down + '칸',
        note: '가장자리를 다듬은 가로 30cm, 세로 20cm 판을 나눠요. 같은 크기로 나누는 방법 중 정사각형에 가장 가까운 걸 골라요. 24조각이면 가로세로 5cm씩이에요.',
      };
    }
    case '2026-12-29-p002': {
      const control = { label: '다음 팀이 다르게 쓰는 자리', min: 0, max: 6, initial: 3, unit: '곳' };
      const changes = input ?? control.initial;
      return {
        control, rows: [['바꿀 자리', changes], ['그대로 둘 자리', 6 - changes]], unit: '곳',
        headline: changes ? '바꿀 자리 ' + changes + '곳' : '여섯 곳을 그대로 써요',
        note: '두 팀의 연결표에서 같은 번호끼리 비교해요. 건반 두 자리를 손님 마이크와 빈자리로, 큰북을 카혼으로 바꾸면 3번, 4번, 6번을 확인해요.',
      };
    }
    case '2026-12-29-p003': {
      const control = { label: '안에 붙일 글자', min: 0, max: 4, initial: 3, unit: '줄' };
      const inside = input ?? control.initial;
      return {
        control, rows: [['그냥 자르면', 4 - inside], ['방향 맞추면', 4]], unit: '줄',
        headline: inside ? inside + '줄을 뒤집어 잘라요' : '네 줄 모두 그대로 잘라요',
        note: '유리창 밖에서 똑바로 읽히는 줄 수를 비교해요. 투명 유리에 붙일 단색 글자 네 줄 중 안에 붙이는 줄만 좌우로 뒤집어 잘라요.',
      };
    }
    case '2026-12-29-p004': {
      const control = { label: '흰색 기준', min: 240, max: 255, initial: 250, unit: '' };
      const threshold = input ?? control.initial;
      const samples = [244, 246, 248, 250, 252, 253, 254, 255];
      const marked = samples.filter(value => value < threshold).length;
      return {
        control, rows: [['기준 미만', marked], ['기준 이상', samples.length - marked]], unit: '곳',
        headline: marked ? '8곳 중 ' + marked + '곳을 확인해요' : '8곳 모두 기준에 맞아요',
        note: '모서리와 네 변의 가운데에서 빨강, 초록, 파랑 중 하나라도 기준보다 낮으면 표시해요. 예시 사진에서 찍은 여덟 점의 회색 값은 ' + samples.join(', ') + '예요.',
      };
    }
    case '2026-12-29-p005': {
      const control = { label: '표지 포함 원고', min: 4, max: 48, initial: 10, unit: '쪽' };
      const pages = input ?? control.initial;
      const sheets = Math.ceil(pages / 4);
      const total = sheets * 4;
      return {
        control, rows: [['원고', pages], ['빈쪽 포함', total]], unit: '쪽',
        headline: '종이 ' + sheets + '장에 빈쪽 ' + (total - pages) + '개',
        note: '종이 한 장의 양면에 인쇄해 반으로 접으면 네 쪽이 돼요. 네 쪽씩 묶고 남은 자리는 뒷표지 바로 앞에 빈쪽으로 넣어요.',
      };
    }
    case '2026-12-29-p006': {
      const control = { label: '사진 카드', min: 1, max: 9, initial: 6, unit: '장' };
      const cards = input ?? control.initial;
      return {
        control, rows: [['사진 카드', cards], ['장식 카드', 9 - cards]], unit: '장',
        headline: cards === 9 ? '아홉 칸 모두 사진으로 채웠어요' : '장식 카드 ' + (9 - cards) + '장을 넣었어요',
        note: '아홉 칸에서 사진 수를 빼면 장식할 칸이 남아요. 위아래에 세 장씩 놓으면 가운데 세 칸에 별자리 그림이 이어져요.',
      };
    }
    case '2026-12-29-p007': {
      const control = { label: '공이 튀는 높이', min: 4, max: 16, initial: 8, unit: '칸' };
      const height = input ?? control.initial;
      const curved = height * 3 / 4;
      return {
        control, rows: [['직선으로', height / 2], ['곡선으로', curved]], unit: '칸',
        headline: '세 번째 그림은 높이 ' + curved + '칸',
        note: '땅에서 떠나 다시 닿을 때까지 같은 시간 간격으로 아홉 장을 그려요. 세 번째 그림에서 곧게 오르면 최고 높이의 절반, 포물선을 그리면 4분의 3까지 올라요.',
      };
    }
    case '2026-12-29-p008': {
      const control = { label: '찾아갈 장소', min: 2, max: 6, initial: 4, unit: '곳' };
      const places = input ?? control.initial;
      return {
        control, rows: [['전체 쪽지', places], ['숨길 쪽지', places - 1]], unit: '장',
        headline: '쪽지 ' + places + '장 중 ' + (places - 1) + '장을 숨겨요',
        note: '첫 쪽지는 손에 건네요. 소파, 책장, 식탁, 베개 순서라면 앞의 세 곳에 다음 쪽지를 두고 마지막 베개에 보물을 숨겨요.',
      };
    }
    case '2026-06-01-p008': {
      const control = { label: '쓸 횟수', min: 1, max: 24, initial: 12, unit: '번' };
      const uses = input ?? control.initial;
      const cost = (60 - 36) / uses;
      const rounded = Number(cost.toFixed(2));
      return {
        control, rows: [['빌려 쓰면', 3], ['사서 쓰면', rounded]], unit: '만 원',
        headline: cost === 3 ? '한 번에 3만 원으로 같아요' : '사면 한 번에 ' + (cost === rounded ? '' : '약 ') + rounded + '만 원',
        note: '망원경을 60만 원에 사서 36만 원에 되파는 예시예요. 차액 24만 원을 쓸 횟수로 나눠 한 번 빌리는 값 3만 원과 비교해요. 관리비와 거래 비용은 뺐어요.',
      };
    }
    case '2026-06-04-p004': {
      const control = { label: '청첩장 추천 색', min: 1, max: 4, initial: 2, unit: '가지' };
      const colors = input ?? control.initial;
      return {
        control, rows: [['가진 옷', 4], ['색이 맞는 옷', colors]], unit: '벌',
        headline: '가진 옷 4벌 중 ' + colors + '벌이 맞아요',
        note: '추천 색마다 옷이 한 벌씩 있는 예시예요. 남색과 연두색이면 정장과 원피스가 맞고, 분홍색을 추가하면 한 벌 더 맞아요.',
      };
    }
    case '2026-07-06-p006': {
      const control = { label: '수업을 앞당긴 시간', min: 0, max: 120, initial: 90, unit: '분' };
      const earlier = input ?? control.initial;
      const hours = Math.floor(earlier / 60);
      const minutes = earlier % 60;
      const gain = [hours && hours + '시간', minutes && minutes + '분'].filter(Boolean).join(' ');
      return {
        control, rows: [['지금 반', 480], ['이른 반', 480 + earlier]], unit: '분',
        headline: earlier ? '잠잘 시간 ' + gain + ' 늘어요' : '잠잘 시간은 같아요',
        note: '밤 9시 반에 수업이 끝나면 집까지 30분, 씻고 준비하는 데 1시간이 걸리는 예시예요. 밤 11시부터 아침 7시까지 480분에 수업을 앞당긴 만큼 더해요.',
      };
    }
    case '2026-06-17-p006': {
      const control = { label: 'AI를 쓴 단계', min: 0, max: 3, initial: 1, unit: '단계' };
      const assisted = input ?? control.initial;
      return {
        control, rows: [['AI 없이 작업', 3 - assisted], ['AI 도움', assisted]], unit: '단계',
        headline: ['AI를 쓴 단계가 없어요', '세 단계 중 한 단계에 AI를 썼어요', '세 단계 중 두 단계에 AI를 썼어요', '세 단계 모두 AI를 썼어요'][assisted],
        note: '고래 그림의 밑그림, 채색, 마무리 세 단계를 작가가 직접 표시한 예시예요. AI가 조금이라도 도운 단계는 한 번만 세요. 작품을 인증하는 자료는 아니에요.',
      };
    }
    case '2026-04-27-p004': {
      const control = { label: '새로 만든 카드', min: 0, max: 3, initial: 1, unit: '장' };
      const cards = input ?? control.initial;
      return {
        control, rows: [['만들기 전', 2], ['전체 발자국', 2 + cards]], unit: '개',
        headline: cards ? ['세', '네', '다섯'][cards - 1] + ' 번째 발자국이 생겼어요' : '발자국이 2개 그대로예요',
        note: '발자국 2개로 시작하는 예시예요. 커피, 산책, 게임 중 다른 미션으로 카드를 만들 때마다 하나씩 더해요. 같은 미션은 한 번만 세고 메시지는 보내지 않아요.',
      };
    }
    case '2026-07-16-p002': {
      const control = { label: '남은 실', min: 0, max: 24, initial: 16, unit: 'm' };
      const thread = input ?? control.initial;
      const wallets = Math.floor(Math.min(1200 / 100, thread / 2, 50 / 5, 75 / 5));
      return {
        control, rows: [['주문 수량', 10], ['제작 가능', wallets]], unit: '개',
        headline: '카드지갑 ' + wallets + '개까지 만들 수 있어요',
        note: '가죽은 12개, 염료는 10개, 접착제는 15개 분량인 예시예요. 지갑 하나에 실이 2m 들어요. ' +
          (thread < 20 ? '10개를 만들려면 실이 ' + (20 - thread) + 'm 더 필요해요.' : '실이 더 있어도 염료는 10개 분량뿐이에요.'),
      };
    }
    case '2026-07-15-p005': {
      const control = { label: '먼저 들어온 두 번째 차', min: 0, max: 4, initial: 2, unit: '대' };
      const extra = input ?? control.initial;
      return {
        control, rows: [['도착순', 8 - extra], ['한 대 우선', 8]], unit: '세대',
        headline: extra ? '한 대씩 먼저 배정하면 8세대가 주차할 수 있어요' : '두 규칙 모두 8세대가 주차할 수 있어요',
        note: '8세대가 주차 8칸을 신청한 예시예요. 도착순으로 배정하면 두 번째 차가 차지한 칸만큼 다른 집이 자리를 못 받아요. 한 대 우선은 집마다 한 칸씩 먼저 줘요.',
      };
    }
    case '2026-07-10-p005': {
      const control = { label: '새로 맡은 칸', min: 0, max: 3, initial: 3, unit: '칸' };
      const filled = 7 + (input ?? control.initial);
      return {
        control, rows: [['배정 전', 7], ['배정 후', filled]], unit: '칸',
        headline: filled === 10 ? '담당 10칸을 모두 채웠어요' : '담당 ' + (10 - filled) + '칸이 비어 있어요',
        note: '월요일부터 금요일까지 매일 진행과 귀가를 서로 다른 가족이 맡는 예시예요. 이미 정한 7칸은 그대로 두고 가능한 가족에게 빈 3칸만 나눠 줘요.',
      };
    }
    case '2026-07-08-p003': {
      const control = { label: '한 건 포장 시간', min: 1, max: 10, initial: 4, unit: '분' };
      const minutes = input ?? control.initial;
      const capacity = Math.floor(60 / minutes);
      return {
        control, rows: [['한 명 최대', Math.floor(30 / minutes)], ['두 명 최대', capacity]], unit: '건',
        headline: capacity >= 15 ? '포장 15건을 다 마칠 수 있어요' : '두 명이 포장해도 ' + (15 - capacity) + '건이 남아요',
        note: '포장 주문 15건이 들어온 예시예요. 30분 동안 두 사람이 일을 나눠 맡으면 합쳐서 60분을 쓸 수 있어요. 이 시간을 한 건에 걸리는 시간으로 나눠 끝낼 수 있는 건수만 세요.',
      };
    }
    case '2026-09-02-p008': {
      const control = { label: '소리 하나의 길이', min: 1, max: 3, initial: 2, unit: '초' };
      const seconds = input ?? control.initial;
      return {
        control, rows: [['이어 듣기', seconds * 3], ['겹쳐 듣기', seconds]], unit: '초',
        headline: '소리 3개로 괴물이 태어났어요',
        note: '길이가 같은 소리 세 개를 섞는 예시예요. 차례로 들으면 ' + seconds * 3 + '초가 걸리고, 동시에 시작하면 ' + seconds + '초 만에 모두 끝나요.',
      };
    }
    case '2026-06-17-p008': {
      const control = { label: '동생이 맡는 시간', min: 0, max: 60, initial: 60, unit: '분' };
      const gap = 60 - (input ?? control.initial);
      return {
        control, rows: [['처음 빈 시간', 60], ['남은 빈 시간', gap]], unit: '분',
        headline: '빈 시간 ' + gap + '분',
        note: '오후 2시부터 4시까지 병원에 함께 있어야 하는 예시예요. 누나는 3시부터 4시까지 맡아요. 앞 한 시간에서 동생이 2시부터 맡는 시간을 빼요.',
      };
    }
    case '2026-05-05-p004': {
      const control = { label: '보증으로 빼는 금액', min: 0, max: 4, initial: 4, unit: '만 원' };
      const repair = 12 - (input ?? control.initial);
      return {
        control, rows: [['수리비', repair], ['새 제품 값', 19]], unit: '만 원',
        headline: '수리가 ' + (19 - repair) + '만 원 저렴해요',
        note: '헤드폰 수리 견적 12만 원에서 보증 금액을 뺀 예시예요. 부품을 기다리는 3일은 돈으로 환산하지 않았어요. 실제 보증 금액은 수리점에 확인하세요.',
      };
    }
    case '2026-05-13-p004': {
      const control = { label: '바꾼 표현', min: 0, max: 3, initial: 3, unit: '개' };
      const left = 3 - (input ?? control.initial);
      return {
        control, rows: [['원래 표현', 3], ['남은 표현', left]], unit: '개',
        headline: left === 3 ? '뻔한 표현이 그대로 3개예요' : '뻔한 표현 3개에서 ' + left + '개로',
        note: '예시 글에 ‘고객 중심’, ‘혁신적인’, ‘최고의 가치’가 한 번씩 나와요. 직접 겪은 일로 바꾼 뒤 남은 표현만 세고 누가 쓴 글인지는 추측하지 않아요.',
      };
    }
    case '2026-06-18-p006': {
      const control = { label: '원료 B의 비율', min: 0, max: 100, initial: 50, unit: '%' };
      const original = 2000 - 800 - 20 * 30;
      const left = original + 20 * (30 - 20) * (input ?? control.initial) / 100;
      return {
        control, rows: [['A만 쓸 때', original], ['바꾼 뒤', left]], unit: '원',
        headline: '한 봉지에 ' + left + '원 남아요',
        note: '판매가 2,000원에서 기본 재료 30g 값 800원과 가루 20g 값만 빼요. 1g에 A는 30원, B는 20원이에요. 두 가루의 단백질을 75%, 기본 재료는 0%로 가정해 한 봉지 50g에 단백질은 15g이에요.',
      };
    }
    case '2026-05-04-p004': {
      const control = { label: '덜 살 커피', min: 1, max: 4, initial: 2, unit: '잔' };
      const lastWeek = 4500 * 4;
      const goal = 4500 * (input ?? control.initial);
      return {
        control, rows: [['지난주 지출', lastWeek], ['목표 지출', lastWeek - goal]], unit: '원',
        headline: '이번 주 목표 ' + goal.toLocaleString('ko-KR') + '원 아끼기',
        note: '지난주에 한 잔 4,500원인 커피를 네 번 산 예시예요. 이번 주에 덜 살 잔 수에 한 잔 값을 곱해 목표를 정해요. 실제로 덜 산 횟수는 직접 기록해요.',
      };
    }
    case '2026-09-03-p005': {
      const control = { label: '적은 내용', min: 0, max: 3, initial: 3, unit: '가지' };
      const filled = input ?? control.initial;
      return {
        control, rows: [['확인할 내용', 3], ['글에 담은 내용', filled]], unit: '가지',
        headline: filled === 3 ? '판매 글에 3가지를 모두 담았어요' : '아직 ' + (3 - filled) + '가지를 안 적었어요',
        note: '중고 카메라의 모서리 흠집, 액정 수리, 빠진 카메라 끈을 하나씩 세요. 비워 둔 칸은 판매 글에서 빼요.',
      };
    }
    case '2026-08-12-p006': {
      const control = { label: '완충재 두께', min: 1, max: 5, initial: 2, unit: 'cm' };
      const thickness = input ?? control.initial;
      const gap = Math.min(26 - 20, 20 - 14, 18 - 12) / 2;
      const spare = gap - thickness;
      return {
        control, rows: [['원하는 두께', thickness], ['가장 좁은 틈', gap]], unit: 'cm',
        headline: spare === 0 ? '완충재가 딱 맞아요' : '한쪽에 ' + Math.abs(spare) + 'cm ' + (spare > 0 ? '남아요' : '부족해요'),
        note: '안쪽이 26×20×18cm인 상자 가운데에 20×14×12cm 물건을 둬요. 가로, 세로, 높이 차이를 각각 반으로 나눠 한쪽 틈을 구해요. 파손 여부는 예측하지 않아요.',
      };
    }
    case '2026-07-15-p008': {
      const control = { label: '한 달 예산', min: 30, max: 70, initial: 50, unit: '만 원' };
      const budget = input ?? control.initial;
      const cost = 24 + 8 + 30 / 2;
      const left = budget - cost;
      return {
        control, rows: [['한 달 예산', budget], ['나눠 낸 뒤', cost]], unit: '만 원',
        headline: left === 0 ? '예산에 딱 맞아요' : '예산 ' + Math.abs(left) + '만 원 ' + (left > 0 ? '남아요' : '부족해요'),
        note: '결혼식 세 곳의 축의금 24만 원과 교통비 8만 원에 방값 30만 원을 더하면 62만 원이에요. 둘이 방값만 반씩 내면 47만 원이 들고 휴가는 이틀을 써요.',
      };
    }
    case '2026-08-24-p005': {
      const control = { label: '직원이 확인한 곳', min: 0, max: 3, initial: 2, unit: '곳' };
      const checked = input ?? control.initial;
      return {
        control, rows: [['전체 출입구', 3], ['확인한 곳', checked]], unit: '곳',
        headline: checked < 2 ? '아직 열린 문을 확인하지 못했어요' : '정문은 공사 중이에요. 후문으로 오세요',
        note: '가상 가게에서 정문, 후문, 옆문 순서로 확인해요. ' + (checked === 3 ? '옆문도 닫힌 걸 확인한 예시예요.' : '확인하지 않은 문은 손님 안내문에서 빼요.'),
      };
    }
    case '2026-08-11-p008': {
      const control = { label: '20초 안에 찾은 판', min: 0, max: 3, initial: 2, unit: '판' };
      const wins = input ?? control.initial;
      return {
        control, rows: [['끝낸 게임', 3], ['성공', wins]], unit: '판',
        headline: wins ? '3판 중 ' + wins + '판에서 머그컵을 찾았어요' : '3판 모두 시간이 다 됐어요',
        note: '사무실 그림에서 20초 안에 머그컵을 누르면 한 판 성공이에요. 처음 보이는 기록은 앞선 두 판에서 한 번, 마지막 판에서 한 번 찾은 예시예요.',
      };
    }
    case '2026-06-30-p001': {
      const control = { label: '우유 수량', min: 1, max: 10, initial: 2, unit: '팩' };
      const quantity = input ?? control.initial;
      const shelf = 2500 * quantity;
      const receipt = 2900 * quantity;
      return {
        control, rows: [['매대 합계', shelf], ['결제 합계', receipt]], unit: '원',
        headline: '우유 ' + quantity + '팩에 ' + (receipt - shelf).toLocaleString('ko-KR') + '원 더 냈어요',
        note: '우유 한 팩이 매대에는 2,500원, 영수증에는 2,900원으로 찍힌 예시예요. 매장에 행사 조건과 결제 가격을 물어보세요.',
      };
    }
    case '2026-07-06-p003': {
      const control = { label: '시술 시간', min: 30, max: 90, initial: 60, unit: '분' };
      const duration = input ?? control.initial;
      // Available minutes relative to the 15:00 start.
      const guests = [
        { name: '김하늘', start: -30, end: 90 },
        { name: '이서윤', start: 0, end: 60 },
        { name: '박지우', start: 30, end: 120 },
      ];
      const matches = guests.filter(guest => guest.start <= 0 && guest.end >= duration);
      return {
        control, rows: [['대기 손님', guests.length], ['시간 맞는 손님', matches.length]], unit: '명',
        headline: '오후 3시부터 ' + duration + '분 내내 가능한 손님은 ' + matches.length + '명이에요',
        note: '예시에서 시간을 맞출 수 있는 손님은 ' + matches.map(guest => guest.name).join(', ') + ' 님이에요. 박지우 님은 오후 3시 반부터 올 수 있어요. 문구만 만들고 문자는 보내지 않아요.',
      };
    }
    case '2026-07-06-p007': {
      const control = { label: '인쇄할 수량', min: 1, max: 10, initial: 1, unit: '세트' };
      const sets = input ?? control.initial;
      const cards = sets * 2;
      return {
        control, rows: [['CD 라벨', sets], ['글을 담은 카드', cards]], unit: '장',
        headline: sets + '세트를 인쇄하면 모두 ' + (sets + cards) + '장이에요',
        note: '가상 프로젝트 Moon Garden의 인쇄 예시예요. 한 세트에 CD 라벨과 추억 카드, 인수인계 메모가 한 장씩 들어가요. 실제 CD는 만들지 않아요.',
      };
    }
    case '2026-06-15-p002': {
      const control = { label: '영화 구독 쉬기', min: 0, max: 1, initial: 1, unit: '개월' };
      const pause = input ?? control.initial;
      const movie = 15000;
      const total = 8000 + movie + 5000;
      const next = total - movie * pause;
      return {
        control, rows: [['모두 유지', total], [pause ? '영화 제외' : '영화 포함', next]], unit: '원',
        headline: '다음 달에 ' + next.toLocaleString('ko-KR') + '원을 내요',
        note: '음악 8,000원과 저장 공간 5,000원은 그대로 두고 영화만 12,000원에서 15,000원으로 오르는 예시예요. 실제 구독은 바뀌지 않아요.',
      };
    }
    case '2026-06-22-p007': {
      const control = { label: '일행 수', min: 1, max: 6, initial: 3, unit: '명' };
      const travelers = input ?? control.initial;
      const tomorrow = 2;
      const shortage = Math.max(0, travelers - tomorrow);
      return {
        control, rows: [['필요한 좌석', travelers], ['내일 남은 좌석', tomorrow]], unit: '석',
        headline: shortage ? '내일은 ' + shortage + '명이 현금으로 표를 사야 해요' : '내일도 모두 마일리지로 살 수 있어요',
        note: '마일리지 좌석이 오늘 4석에서 내일 2석으로 줄어드는 가상 여행 예시예요. 한 명당 15,000마일과 40,000원을 내거나 현금으로 290,000원을 내요.',
      };
    }
    case '2026-08-13-p007': {
      const control = { label: '찾은 단서', min: 0, max: 3, initial: 1, unit: '개' };
      const found = input ?? control.initial;
      const left = 3 - found;
      return {
        control, rows: [['찾은 단서', found], ['남은 단서', left]], unit: '개',
        headline: left ? '찾을 단서가 ' + left + '개 남았어요' : '단서 세 개를 다 찾았어요',
        note: '방 그림에 단서 세 개를 숨긴 예시예요. 책상 위 전등을 비추면 첫 단서가 보여요. 같은 곳을 여러 번 비춰도 한 번만 세요.',
      };
    }
    case '2026-09-03-p004': {
      const control = { label: '내가 가져갈 귤', min: 1, max: 11, initial: 6, unit: '개' };
      const mine = input ?? control.initial;
      const theirs = 12 - mine;
      return {
        control, rows: [['내가 낼 돈', mine * 1000], ['이웃이 낼 돈', theirs * 1000]], unit: '원',
        headline: '나는 ' + mine + '개, 이웃은 ' + theirs + '개를 가져가요',
        note: '귤 12개가 든 한 상자가 12,000원인 예시예요. 가져가는 귤 한 개마다 1,000원씩 내요.',
      };
    }
    case '2026-10-19-p005': {
      const control = { label: '견적에서 뺀 앨범', min: 0, max: 1, initial: 1, unit: '권' };
      const removed = input ?? control.initial;
      const price = 150 - removed * 40;
      return {
        control, rows: [['처음 견적', 150], ['새 견적', price]], unit: '만원',
        headline: removed ? '앨범을 빼면 예산 110만원에 딱 맞아요' : '앨범을 넣으면 예산보다 40만원 비싸요',
        note: '기본 촬영 90만원에 보정 20만원, 앨범 한 권 40만원을 더한 예시예요. 촬영과 보정은 그대로 남겨요.',
      };
    }
    case '2026-08-14-p003': {
      const control = { label: 'A 선반의 양파', min: 0, max: 8, initial: 3, unit: '개' };
      const stock = (input ?? control.initial) + 2;
      const shortage = Math.max(0, 8 - stock);
      return {
        control, rows: [['두 선반의 양파', stock], ['주문할 양파', shortage]], unit: '개',
        headline: shortage ? '양파를 ' + shortage + '개 더 주문해요' : '양파는 더 주문할 필요가 없어요',
        note: '양파 8개가 필요한 예시예요. A 선반의 양파에 B 선반의 2개를 더하고, 8개에서 모자란 만큼만 주문해요.',
      };
    }
    case '2026-08-26-p005': {
      const control = { label: '수락한 당번 교환', min: 0, max: 1, initial: 1, unit: '건' };
      const accepted = input ?? control.initial;
      return {
        control, rows: [['처음 겹친 시간', 30], ['지금 겹친 시간', accepted ? 0 : 30]], unit: '분',
        headline: accepted ? '준호가 아이를 데리러 가면 민지의 회의와 겹치지 않아요' : '교환을 기다리는 동안에는 30분이 겹쳐요',
        note: '민지의 회의(17:00~18:00)와 아이 데리러 가기(17:30~18:00)가 겹친 예시예요. 둘이 동의하면 민지는 대신 준호의 설거지(19:00~19:30)를 맡아요.',
      };
    }
    case '2026-10-14-p002': {
      const control = { label: '직접 표시한 차이', min: 0, max: 4, initial: 1, unit: '곳' };
      const marked = input ?? control.initial;
      return {
        control, rows: [['살펴본 부위', 4], ['다시 볼 부위', marked]], unit: '곳',
        headline: marked ? '표시한 ' + marked + '곳을 수리점과 함께 확인해요' : '아직 표시한 곳이 없어요',
        note: '예시 사진에서 아래쪽 나사를 눌러 표시했어요. 사진을 직접 비교한 기록으로, 수리 여부를 자동으로 판단하지 않아요.',
      };
    }
    case '2026-06-18-p007': {
      const control = { label: '실내 변경 비용', min: 0, max: 100, initial: 30, unit: '만원' };
      const hall = input ?? control.initial;
      return {
        control, rows: [['천막 대여', 80], ['실내 변경', hall]], unit: '만원',
        headline: hall === 80 ? '두 선택의 비용이 같아요' : '실내로 바꾸면 ' + Math.abs(80 - hall) + (hall < 80 ? '만원을 아껴요' : '만원이 더 들어요'),
        note: '비 올 확률이 70%인 날, 예식 48시간 전까지 실내로 바꿀 수 있는 계약을 가정했어요. 실제 계약서의 조건을 확인하세요.',
      };
    }
    case '2026-06-01-p004': {
      const control = { label: '그라인더 가격', min: 0, max: 30, initial: 12, unit: '만원' };
      const total = 30 + (input ?? control.initial);
      return {
        control, rows: [['예산', 40], ['장비 합계', total]], unit: '만원',
        headline: total === 40 ? '예산에 딱 맞아요' : total > 40 ? '예산보다 ' + (total - 40) + '만원 더 들어요' : '예산이 ' + (40 - total) + '만원 남아요',
        note: '커피 머신 30만원에 원두를 가는 그라인더 가격을 더했어요. 0만원은 지금 쓰는 기기를 그대로 쓰는 경우예요.',
      };
    }
    case '2026-05-27-p002': {
      const control = { label: '포장 후 무게', min: 300, max: 800, initial: 600, unit: 'g' };
      const price = (input ?? control.initial) > 500 ? 23000 : 20000;
      return {
        control, rows: [['400g일 때', 20000], ['바꾼 무게', price]], unit: '원',
        headline: '무료 배송 판매가는 ' + price.toLocaleString('ko-KR') + '원이에요',
        note: '원가 12,000원과 목표 이익 4,000원, 수수료 0%로 가정했어요. 배송비는 500g까지 4,000원, 그보다 무거우면 7,000원인 예시예요.',
      };
    }
    case '2026-07-09-p007': {
      const control = { label: '찾을 때까지 누른 횟수', min: 1, max: 12, initial: 1, unit: '번' };
      const tries = input ?? control.initial;
      return {
        control, rows: [['하나씩 다 누르면', 12], ['딸기를 찾기까지', tries]], unit: '번',
        headline: '딸기 스티커를 ' + tries + '번 만에 찾았어요',
        note: '열두 칸에 딸기 스티커 한 개를 숨겼어요. 예시에서는 가운데 줄의 빨간 병을 한 번 눌러 바로 찾았어요.',
      };
    }
    case '2026-12-26-p001': {
      const control = { label: '쉼표를 고친 줄', min: 0, max: 2, initial: 2, unit: '줄' };
      const left = 3 - (input ?? control.initial);
      return {
        control, rows: [['고치기 전', 3], ['다시 볼 가격', left]], unit: '줄',
        headline: '직접 확인할 가격이 ' + left + '줄 남았어요',
        note: '1,250과 3,900은 천 단위 쉼표만 지우면 돼요. 12abc는 글자가 섞여 있어 가격을 확인할 때까지 따로 남겨요.',
      };
    }
    case '2026-12-26-p002': {
      const control = { label: '톱날 폭', min: 1, max: 8, initial: 3, unit: 'mm' };
      const kerf = input ?? control.initial;
      const fits = 600 + 390 + kerf * 2 <= 1000;
      return {
        control, rows: [['입력 순서대로', 3], ['긴 조각부터', fits ? 2 : 3]], unit: '개',
        headline: fits ? '각목 두 개면 돼요. 각각 ' + (10 - kerf * 2) + 'mm가 남아요' : '두 조각이 한 각목에 안 들어가서 세 개가 필요해요',
        note: '길이 1,000mm인 각목에서 600·600·390·390mm를 잘라요. 조각마다 톱날 폭을 한 번 더해 긴 조각과 짧은 조각을 짝지어 봐요.',
      };
    }
    case '2026-12-26-p003': {
      const control = { label: '부스 너비', min: 180, max: 450, initial: 300, unit: 'cm' };
      const width = input ?? control.initial;
      return {
        control, rows: [['긴 면이 앞', width - 180], ['짧은 면이 앞', width - 60]], unit: 'cm',
        headline: '탁자를 돌리면 입구에 ' + (width - 60) + 'cm가 남아요',
        note: '깊이 300cm인 부스 앞쪽 왼편에 180×60cm 탁자 하나를 놓았어요. 앞을 막는 면이 짧아지면 입구 폭이 120cm 넓어져요.',
      };
    }
    case '2026-12-26-p004': {
      const control = { label: '치른 경기 수', min: 1, max: 3, initial: 3, unit: '경기' };
      const rounds = input ?? control.initial;
      return {
        control, rows: [['원래 대진', Math.min(3, rounds + 1)], ['짝 바꾼 대진', rounds * 2]], unit: '쌍',
        headline: rounds + '경기에서 서로 다른 짝이 ' + rounds * 2 + '쌍 나와요',
        note: '한 경기마다 두 쌍이 뛰어요. 세 경기 동안 여섯 명이 한 번씩 쉬면서 매번 다른 사람과 짝을 이룰 수 있어요.',
      };
    }
    case '2026-12-26-p005': {
      const control = { label: '비교에서 뺀 시각 표시', min: 0, max: 1, initial: 1, unit: '곳' };
      const skip = input ?? control.initial;
      return {
        control, rows: [['전체 차이', 3], ['검토할 곳', 3 - skip]], unit: '곳',
        headline: skip ? '가격과 버튼만 확인하면 돼요' : '시각까지 세 곳이 달라요',
        note: '상품 가격은 28,000원에서 24,000원으로, 버튼은 찜하기에서 담기로 바뀌었어요. 촬영 시각이 다른 부분은 비교에서 뺄 수 있어요.',
      };
    }
    case '2026-12-26-p006': {
      const control = { label: '내 이동 시간', min: 5, max: 50, initial: 20, unit: '분' };
      const travel = input ?? control.initial;
      return {
        control, rows: [['주자가 달리는 시간', 30], ['내가 이동할 시간', travel]], unit: '분',
        headline: travel === 30 ? '두 번째 지점에 동시에 도착해요' : travel < 30 ? '주자보다 ' + (30 - travel) + '분 먼저 도착해요' : '주자보다 ' + (travel - 30) + '분 늦어요',
        note: '주자가 1km를 6분에 달리면 5km 지점부터 10km 지점까지 30분이 걸려요. 첫 응원 직후 출발한다고 가정했어요.',
      };
    }
    case '2026-12-26-p007': {
      const control = { label: '반쪽에 놓을 땀', min: 1, max: 36, initial: 18, unit: '땀' };
      const half = input ?? control.initial;
      return {
        control, rows: [['그린 반쪽', half], ['양쪽 합계', half * 2]], unit: '땀',
        headline: '완성한 무늬에는 ' + half * 2 + '땀이 필요해요',
        note: '모눈 한 칸에 한 땀씩 놓아요. 왼쪽 무늬를 오른쪽 빈칸에 거울처럼 비추면 색별 땀 수도 두 배가 돼요.',
      };
    }
    case '2026-12-26-p008': {
      const control = { label: '무대까지 거리', min: 20, max: 80, initial: 40, unit: 'm' };
      const size = Math.round(2000 / (input ?? control.initial));
      return {
        control, rows: [['20m 자리', 100], ['비교할 자리', size]], unit: '%',
        headline: '화면 속 무대 너비가 기준의 ' + size + '%로 보여요',
        note: '같은 무대를 정면에서 같은 화각으로 본 예시예요. 기준 거리 20m를 새 거리로 나눠 계산했어요. 실제 좌석 높이와 장애물은 반영하지 않아요.',
      };
    }
    case '2026-12-27-p001': {
      const control = { label: '선반 간격', min: 1, max: 5, initial: 1, unit: 'm' };
      const spacing = input ?? control.initial;
      return {
        control, rows: [['주문 순서', 16 * spacing], ['선반 번호순', 10 * spacing]], unit: 'm',
        headline: '선반 번호순으로 담으면 ' + 6 * spacing + 'm 덜 걸어요',
        note: '통로 한 줄에서 0번 포장대를 출발해 다시 돌아오는 예시예요. 4→1→5→2번을 들르면 16칸, 1→2→4→5번을 들르면 10칸을 걸어요.',
      };
    }
    case '2026-12-27-p002': {
      const control = { label: '사진 한 장 찍는 시간', min: 1, max: 10, initial: 3, unit: '분' };
      const minutes = input ?? control.initial;
      return {
        control, rows: [['원래 순서', 4 * minutes], ['할머니 사진 먼저', 2 * minutes]], unit: '분',
        headline: '할머니는 ' + 2 * minutes + '분 뒤에 끝나요',
        note: '사진 네 장 중 첫 장과 마지막 장에 할머니가 나오시는 예시예요. 두 장을 먼저 찍으면 친구와 직장 동료 사진을 기다리지 않으셔도 돼요. 이동 시간은 뺐어요.',
      };
    }
    case '2026-12-27-p003': {
      const control = { label: '지난 시간', min: 0, max: 20, initial: 15, unit: '분' };
      const remaining = 20 - (input ?? control.initial);
      return {
        control, rows: [['전체 시간', 20], ['남은 시간', remaining]], unit: '분',
        headline: remaining ? '질문할 시간이 ' + remaining + '분 남았어요' : '발표 시간이 끝났어요',
        note: '발표와 질문을 합쳐 20분인 예시예요. 질문 신호를 누르면 화면에 ‘질문 시간’과 함께 전체 시간에서 지난 시간을 뺀 값이 떠요.',
      };
    }
    case '2026-12-27-p004': {
      const control = { label: '출력할 개수', min: 1, max: 6, initial: 3, unit: '개' };
      const needed = 70 * (input ?? control.initial);
      return {
        control, rows: [['남은 필라멘트', 240], ['필요한 양', needed]], unit: 'g',
        headline: needed > 240 ? '필라멘트가 ' + (needed - 240) + 'g 부족해요' : '출력 후 ' + (240 - needed) + 'g 남아요',
        note: '전체 420g에서 빈 실패 180g을 뺀 예시예요. 한 개에 70g씩 최대 3개를 뽑을 수 있어요. 준비 중 버리는 재료는 따로 잡아 주세요.',
      };
    }
    case '2026-12-27-p005': {
      const control = { label: '100KB 이내로 줄인 사진', min: 0, max: 3, initial: 3, unit: '장' };
      const excess = 3 - (input ?? control.initial);
      return {
        control, rows: [['줄이기 전 초과', 3], ['줄인 뒤 초과', excess]], unit: '장',
        headline: excess ? '아직 ' + excess + '장이 100KB를 넘어요' : '세 장 모두 100KB 이내예요',
        note: '한 장당 100KB를 넘는 예시 사진 세 장에서 기준에 맞게 줄인 사진 수를 빼요. 제출 전 해상도와 파일 형식도 확인하세요.',
      };
    }
    case '2026-12-27-p006': {
      const control = { label: '바꾼 조각', min: 0, max: 2, initial: 2, unit: '쌍' };
      const pairs = input ?? control.initial;
      return {
        control, rows: [['왼쪽 진한 천', 6 - pairs], ['오른쪽 진한 천', 2 + pairs]], unit: '개',
        headline: pairs === 2 ? '양쪽에 진한 천 4개씩 있어요' : '왼쪽에 진한 천이 ' + (4 - 2 * pairs) + '개 더 있어요',
        note: '가로세로 네 칸씩인 예시에서 진한 천은 왼쪽에 6개, 오른쪽에 2개예요. 왼쪽의 진한 천과 오른쪽의 밝은 천을 한 쌍씩 바꿔요.',
      };
    }
    case '2026-12-27-p007': {
      const control = { label: '틀린 낱말', min: 0, max: 5, initial: 2, unit: '개' };
      const missed = input ?? control.initial;
      return {
        control, rows: [['처음 친 낱말', 5], ['다시 칠 낱말', missed]], unit: '개',
        headline: missed ? '다시 연습할 낱말은 ' + missed + '개예요' : '다 맞혔어요. 이번 연습은 끝이에요',
        note: '다섯 낱말 중 맞힌 낱말을 빼요. 예시처럼 햇살과 꽃잎을 틀렸다면 두 낱말만 다시 쳐요.',
      };
    }
    case '2026-12-27-p008': {
      const control = { label: '함께 들 사람', min: 2, max: 6, initial: 4, unit: '명' };
      const people = input ?? control.initial;
      return {
        control, rows: [['원래 그림', 1], ['인쇄할 피켓', people]], unit: '장',
        headline: people + '명이 한 장씩 들려면 A4 ' + people + '장이 필요해요',
        note: '‘우리 최고!’를 긴 그림 한 장에 쓴 예시예요. 사람 수만큼 같은 너비로 나누고 왼쪽부터 순서대로 이어 들면 한 문장이 보여요.',
      };
    }
    case '2026-12-28-p001': {
      const control = { label: '꽃다발 수', min: 1, max: 12, initial: 4, unit: '개' };
      const roses = 3 * (input ?? control.initial);
      const separate = Math.ceil(roses / 10) + 1;
      const together = Math.ceil((roses + 4) / 10);
      return {
        control, rows: [['따로 사면', separate], ['합쳐 사면', together]], unit: '단',
        headline: '장미 ' + together + '단이면 돼요',
        note: '한 단에 10송이인 예시예요. 꽃다발에 3송이씩 ' + roses + '송이, 탁자 장식 두 개에 2송이씩 더해요. 같은 장미를 합쳐 사면 ' + (10 * together - roses - 4) + '송이 남아요.',
      };
    }
    case '2026-12-28-p002': {
      const control = { label: '떼어 놓은 짝', min: 2, max: 3, initial: 3, unit: '쌍' };
      const left = 3 - (input ?? control.initial);
      return {
        control, rows: [['바꾸기 전', 3], ['바꾼 뒤', left]], unit: '쌍',
        headline: '붙어 앉은 짝 ' + left + '쌍',
        note: '같은 줄에서 바로 옆에 앉은 세 짝을 고른 예시예요. 1~3번 자리를 고정하면 세 짝을 모두 떼어 놓을 수 있어요. 4번까지 고정하면 3번과 4번 짝은 그대로 남아요.',
      };
    }
    case '2026-12-28-p003': {
      const control = { label: '파일이 하나만 맞는 번호', min: 0, max: 3, initial: 2, unit: '개' };
      const found = input ?? control.initial;
      return {
        control, rows: [['고객이 고른 사진', 3], ['찾은 원본', found]], unit: '장',
        headline: found === 3 ? '사진 3장을 모두 찾았어요' : '사진 ' + found + '장 찾았어요. ' + (3 - found) + '개는 다시 확인해요',
        note: '받은 번호 0102, 0104, 0199를 파일 이름 끝 네 자리와 비교하는 예시예요. 맞는 파일이 없거나 두 개 이상이면 그 번호를 다시 물어봐요.',
      };
    }
    case '2026-12-28-p004': {
      const control = { label: '지금 눈금', min: 1, max: 12, initial: 9, unit: '번' };
      const now = input ?? control.initial;
      return {
        control, rows: [['지금 눈금', now], ['지난번 눈금', 6]], unit: '번',
        headline: now === 6 ? '6번 눈금 그대로 쓰세요' : now + '에서 6으로 ' + Math.abs(now - 6) + '칸 돌려요',
        note: '같은 분쇄기에서 이 원두를 지난번에 6번 눈금으로 간 예시예요. 지금 눈금과 저장한 눈금의 차이만큼 돌려요.',
      };
    }
    case '2026-12-28-p005': {
      const control = { label: '도면 축척 1 대', min: 20, max: 25, initial: 20, unit: '' };
      const scale = input ?? control.initial;
      const bed = Math.round(2000 / scale);
      return {
        control, rows: [['침대 도안', bed], ['책상 도안', Math.round(1200 / scale)]], unit: 'mm',
        headline: '침대 도안 길이 ' + bed / 10 + 'cm',
        note: '침대 200cm와 책상 120cm를 1 대 ' + scale + ' 비율로 줄인 예시예요. 그래프만 1mm 단위로 반올림했어요. 실제 크기로 인쇄하고 확인선을 자로 재 보세요.',
      };
    }
    case '2026-12-28-p006': {
      const control = { label: '옮긴 뒤 가려진 돌', min: 0, max: 2, initial: 0, unit: '개' };
      const visible = 5 - (input ?? control.initial);
      return {
        control, rows: [['옮기기 전', 3], ['옮긴 뒤', visible]], unit: '개',
        headline: visible === 5 ? '정면에서 5개 다 보여요' : '정면에서 ' + visible + '개 보여요',
        note: '돌 다섯 개 중 뒤쪽의 두 개가 처음에 가려진 예시예요. 돌 사이를 벌린 뒤 정면에서 완전히 가려지는 돌만 빼요.',
      };
    }
    case '2026-12-28-p007': {
      const control = { label: '남은 가로 차이', min: 0, max: 6, initial: 0, unit: 'mm' };
      const gap = input ?? control.initial;
      return {
        control, rows: [['처음 차이', 6], ['남은 차이', gap]], unit: 'mm',
        headline: gap ? '왼쪽으로 ' + gap + 'mm 더 옮겨요' : '두 색이 딱 맞았어요',
        note: '두 번째 색이 오른쪽으로 6mm 밀린 예시예요. 두 판의 십자표를 보고 왼쪽으로 옮긴 거리만큼 가로 차이가 줄어요.',
      };
    }
    case '2026-12-28-p008': {
      const control = { label: '책장에 없는 책', min: 0, max: 5, initial: 2, unit: '권' };
      const fresh = input ?? control.initial;
      return {
        control, rows: [['새로 얻는 책', fresh], ['이미 가진 책', 5 - fresh]], unit: '권',
        headline: fresh ? '새로 얻는 책은 ' + fresh + '권' : '다섯 권 모두 이미 있어요',
        note: '1권부터 5권까지 묶어 파는 예시예요. 1권과 3권, 5권이 책장에 있다면 새로 얻는 책은 2권과 4권이에요.',
      };
    }
    case '2026-07-08-p002': {
      const control = { label: '월 주차비', min: 0, max: 15, initial: 5, unit: '만원' };
      const monthly = 68 + (input ?? control.initial);
      return {
        control, rows: [['월세만', 60], ['매달 낼 돈', monthly]], unit: '만원',
        headline: '월세는 60만원, 매달 내는 돈은 ' + monthly + '만원이에요',
        note: '관리비 8만원과 주차비를 월세에 더했어요. 보증금 500만원과 이사비 등 20만원까지 입주 첫날에는 ' + (monthly + 520) + '만원이 필요해요.',
      };
    }
    case '2026-07-10-p003': {
      const control = { label: '포장 할인', min: 0, max: 8, initial: 2, unit: '천원' };
      const discount = (input ?? control.initial) * 1000;
      return {
        control, rows: [['배달', 21000], ['방문 포장', 18000 - discount]], unit: '원',
        headline: '직접 찾으러 가면 ' + (3000 + discount).toLocaleString('ko-KR') + '원 저렴해요',
        note: '같은 수제버거 세트가 18,000원이에요. 배달에는 3,000원을 더하고 포장에는 할인을 적용했어요. 이동 비용은 뺐어요.',
      };
    }
    case '2026-07-15-p002': {
      const control = { label: '화면 틀을 다시 쓸 때 걸리는 시간', min: 1, max: 20, initial: 5, unit: '분' };
      const resize = input ?? control.initial;
      return {
        control, rows: [['직접 크기 변경', 60], ['화면 틀 재사용', 40 + resize]], unit: '분',
        headline: resize < 20 ? '영상 한 편에 ' + (20 - resize) + '분을 아껴요' : '두 방법 모두 한 시간이 걸려요',
        note: '편집 30분과 파일 이동 10분은 같아요. 화면 크기를 매번 직접 바꾸면 20분이 걸려요. 월 구독료 6만원으로 10편을 만들면 한 편에 6천원이에요.',
      };
    }
    case '2026-08-14-p006': {
      const control = { label: '부모가 이어서 맡는 시간', min: 0, max: 1, initial: 1, unit: '시간' };
      const parent = input ?? control.initial;
      return {
        control, rows: [['할머니만 맡을 때', 2], ['가족이 맡는 시간', 2 + parent]], unit: '시간',
        headline: parent ? '세 시간 내내 아이를 돌볼 사람이 있어요' : '오후 5시부터 6시까지 한 시간이 비어요',
        note: '오후 3시부터 6시까지 돌봄이 필요해요. 할머니는 오후 5시까지 맡을 수 있어요. 부모가 마지막 한 시간을 맡을 수 있는지 바꿔 보세요.',
      };
    }
    case '2026-08-26-p007': {
      const control = { label: '이번 문제에 걸 칩', min: 0, max: 5, initial: 3, unit: '개' };
      const bet = input ?? control.initial;
      return {
        control, rows: [['맞히면', 10 + bet], ['틀리면', 10 - bet]], unit: '개',
        headline: '칩 ' + bet + '개를 걸고 틀리면 ' + (10 - bet) + '개가 남아요',
        note: '게임용 칩 10개로 시작해요. 맞히면 건 만큼 얻고 틀리면 그만큼 잃어요. 3시 15분에는 시침이 3을 조금 지나서 두 바늘이 겹치지 않아요.',
      };
    }
    case '2026-10-23-p001': {
      const control = { label: '새우를 빼 달라는 사람', min: 0, max: 4, initial: 1, unit: '명' };
      const avoid = (input ?? control.initial) > 0;
      return {
        control, rows: [['처음 고른 상', 48000], ['다 같이 먹을 상', avoid ? 44000 : 48000]], unit: '원',
        headline: avoid ? '감자전으로 바꾸면 한 사람당 11,000원' : '해물파전을 나누면 한 사람당 12,000원',
        note: '네 명이 각자 8천 원짜리 메뉴를 골랐어요. 한 명이라도 새우를 빼면 함께 먹을 해물파전 16,000원을 감자전 12,000원으로 바꿔요.',
      };
    }
    case '2026-08-26-p002': {
      const control = { label: '버린 크루아상', min: 0, max: 16, initial: 8, unit: '개' };
      const waste = input ?? control.initial;
      const next = 32 + Math.floor(waste / 2);
      return {
        control, rows: [['오늘 준비', 32 + waste], ['다음 준비', next]], unit: '개',
        headline: '내일은 크루아상 ' + next + '개를 구워 봐요',
        note: '오늘 판 32개에 버린 빵의 절반을 더했어요. 소수점 아래는 버려요. 내일도 비슷하게 팔린다고 가정한 예시예요.',
      };
    }
    case '2026-08-24-p008': {
      const control = { label: '경사로 바닥 길이', min: 40, max: 200, initial: 120, unit: 'mm' };
      const run = input ?? control.initial;
      const angle = Number((Math.atan(20 / run) * 180 / Math.PI).toFixed(1));
      return {
        control, rows: [['길이 60mm', 18.4], ['바꾼 경사로', angle]], unit: '°',
        headline: '바닥을 ' + run + 'mm로 잡으면 기울기는 ' + angle + '°예요',
        note: '높이 20mm인 문턱에 맞춘 예시예요. 바닥이 길수록 경사가 완만해져요. 실제로 넘을 수 있는지는 청소기와 바닥에 따라 달라요.',
      };
    }
    case '2026-08-24-p006': {
      const control = { label: '상추를 심을 칸', min: 0, max: 1, initial: 1, unit: '칸' };
      const lettuce = input ?? control.initial;
      return {
        control, rows: [['한 주에 쓸 물', 12], ['필요한 물', 8 + lettuce * 2]], unit: 'L',
        headline: lettuce ? '상추를 더 심어도 물이 2L 남아요' : '세 칸을 가꾸면 물이 4L 남아요',
        note: '봄 텃밭의 당근, 래디시, 시금치에 일주일에 물 8L가 필요해요. 상추 한 칸을 더하면 2L가 더 들어요. 게임에서 정한 양이에요.',
      };
    }
    case '2026-08-13-p002': {
      const control = { label: '쿠폰 할인', min: 0, max: 10, initial: 8, unit: '천 원' };
      const price = 54000 - (input ?? control.initial) * 1000;
      const gap = price - 48000;
      return {
        control, rows: [['지난 최저가', 48000], ['결제 금액', price]], unit: '원',
        headline: gap === 0 ? '지난 최저가와 같아요' :
          '지난 최저가보다 ' + Math.abs(gap).toLocaleString('ko-KR') + '원 더 ' + (gap > 0 ? '비싸요' : '싸요'),
        note: '헤드폰 49,000원에 배송비 3,000원과 추가 옵션 2,000원을 더한 뒤 쿠폰을 적용해요. 지난 최저가는 직접 적은 예시 가격이에요.',
      };
    }
    case '2026-12-24-p001': {
      const control = { label: '밤 산책에 투표', min: 0, max: 6, initial: 4, unit: '표' };
      const votes = input ?? control.initial;
      return {
        control, rows: [['밤 산책', votes], ['달의 정원', 6 - votes]], unit: '표',
        headline: votes === 3 ? '동점이에요. 한 번 더 투표해요' : '다음 책은 《' + (votes > 3 ? '밤 산책' : '달의 정원') + '》이에요',
        note: '여섯 명이 한 표씩 던지는 예시예요. 한쪽에 표를 더하면 다른 책의 표가 그만큼 줄어요.',
      };
    }
    case '2026-12-24-p002': {
      const control = { label: '바꿀 특별 도장', min: 0, max: 2, initial: 1, unit: '개' };
      const swaps = input ?? control.initial;
      return {
        control, rows: [['내 일반 도장', 6 + 2 * swaps], ['친구 일반 도장', 14 - 2 * swaps]], unit: '개',
        headline: swaps === 2 ? '두 사람 모두 도장을 다 모았어요' : '특별 도장 ' + (2 - swaps) + '개를 더 건네면 돼요',
        note: '목표는 각자 일반 10개와 특별 2개예요. 내 특별 도장 1개를 친구의 일반 도장 2개와 바꿔요. 지금 특별 도장은 나 ' + (4 - swaps) + '개, 친구 ' + swaps + '개예요.',
      };
    }
    case '2026-12-24-p003': {
      const control = { label: '완성 지름', min: 9, max: 36, initial: 18, unit: 'cm' };
      const size = input ?? control.initial;
      const wet = Number((size / 0.9).toFixed(1));
      return {
        control, rows: [['빚을 때', wet], ['구운 뒤', size]], unit: 'cm',
        headline: '처음엔 지름 ' + wet + 'cm로 빚어요',
        note: '시험 조각이 10cm에서 9cm로 줄었어요. 접시도 같은 비율로 줄어든다고 보고 원하는 지름을 0.9로 나눴어요. 실제 크기는 흙과 굽는 방법에 따라 달라져요.',
      };
    }
    case '2026-12-24-p004': {
      const control = { label: '한 줄에 넣을 단어', min: 1, max: 6, initial: 3, unit: '개' };
      const count = input ?? control.initial;
      const words = '오늘은 우리 같이 골목을 걸어 볼까'.split(' ');
      const lines = Array.from({ length: Math.ceil(words.length / count) }, (_, i) => words.slice(i * count, i * count + count).join(' '));
      return {
        control, rows: [['원래 자막', 1], ['바꾼 자막', lines.length]], unit: '줄',
        headline: '여섯 단어가 ' + lines.length + '줄로 보여요',
        note: '띄어쓰기를 기준으로 나눈 예시예요.\n' + lines.join('\n'),
      };
    }
    case '2026-12-24-p005': {
      const control = { label: '10cm 안의 코 수', min: 15, max: 30, initial: 25, unit: '코' };
      const stitches = input ?? control.initial;
      const width = Number((200 * 10 / stitches).toFixed(1));
      const diff = Number(Math.abs(100 - width).toFixed(1));
      return {
        control, rows: [['도안', 100], ['내가 뜬 옷', width]], unit: 'cm',
        headline: width === 100 ? '도안과 둘레가 같아요' : '둘레가 ' + diff + 'cm ' + (width < 100 ? '작아져요' : '커져요'),
        note: '몸통은 똑같이 200코예요. 도안은 10cm에 20코가 들어가요. 세탁한 조각을 같은 방법으로 쟀을 때 코가 촘촘할수록 옷은 작아져요.',
      };
    }
    case '2026-12-24-p006': {
      const control = { label: '옆 부스까지 걷기', min: 0, max: 15, initial: 4, unit: '분' };
      const walk = input ?? control.initial;
      const here = (8 + 1) * 3;
      const there = Math.ceil((10 + 1) / 2) * 3 + walk;
      return {
        control, rows: [['지금 줄', here], ['옆 부스', there]], unit: '분',
        headline: here === there ? '어느 쪽이든 똑같이 끝나요' : (here > there ? '옆 부스가 ' : '지금 줄이 ') + Math.abs(here - there) + '분 빨라요',
        note: '지금은 기계 1대에 앞에 8팀, 옆은 2대에 10팀이 있어요. 한 팀당 3분씩 우리 팀까지 계산했어요. 기계가 동시에 시작하고 걷는 동안 줄이 그대로인 예시예요.',
      };
    }
    case '2026-12-24-p007': {
      const control = { label: '스티커 한 칸의 폭', min: 40, max: 90, initial: 60, unit: 'mm' };
      const width = input ?? control.initial;
      const normal = Math.floor(180 / width) * Math.floor(250 / 40);
      const rotated = Math.floor(180 / 40) * Math.floor(250 / width);
      const sheets = Math.ceil(100 / normal);
      const turned = Math.ceil(100 / rotated);
      return {
        control, rows: [['그대로', normal], ['90도 회전', rotated]], unit: '개',
        headline: '100개 인쇄에 종이 ' + Math.min(sheets, turned) + '장이면 돼요',
        note: '종이 한 장에서 180×250mm를 써요. 간격까지 한 칸이 ' + width + '×40mm일 때 그대로 놓으면 ' + sheets + '장, 전부 돌리면 ' + turned + '장이 필요해요. 두 방향을 섞지 않은 예시예요.',
      };
    }
    case '2026-12-24-p008': {
      const control = { label: '3시 반으로 옮길 팀', min: 0, max: 4, initial: 0, unit: '팀' };
      const moved = input ?? control.initial;
      const early = 8 - moved;
      const late = 4 + moved;
      return {
        control, rows: [['오후 3시', early], ['오후 3시 반', late]], unit: '팀',
        headline: early === late ? '두 시간대 모두 6팀씩 딱 맞아요' : (early > late ? '3시' : '3시 반') + ' 예약이 한도보다 ' + Math.abs(2 - moved) + '팀 많아요',
        note: '30분에 최대 6팀을 받을 수 있어요. 오후 3시에 예약한 8팀 중 2팀이 3시 반으로 옮기면 돼요. 이 예시에서 시간을 바꿔도 실제 예약은 그대로예요.',
      };
    }
  }
}
