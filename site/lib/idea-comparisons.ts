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
