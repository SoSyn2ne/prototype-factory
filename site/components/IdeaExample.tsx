'use client';

import { useState, type ReactNode } from 'react';
import { ideaComparison } from '@/lib/idea-comparisons';

const weddingSource = {
  context: '2025년 국내 혼인 신고는 약 24만 건으로, 1년 전보다 8.1% 늘었어요.',
  title: '국가데이터처 · 2025년 혼인 통계',
  url: 'https://mods.go.kr/board.es?act=view&bid=204&list_no=444103&mid=a10301010000',
};
const sources: Record<string, typeof weddingSource> = {
  '2026-03-13-p002': weddingSource,
  '2026-03-14-p002': weddingSource,
  '2026-03-12-p002': weddingSource,
  '2026-03-14-p001': {
    context: '애플의 2025년 연차 보고서에서 위험 요인 설명은 5쪽부터 17쪽까지 이어져요.',
    title: '미국 증권거래위원회 · 애플 연차 보고서',
    url: 'https://www.sec.gov/Archives/edgar/data/320193/000032019325000079/aapl-20250927.htm',
  },
  '2026-03-13-p003': {
    context: '마이크로소프트가 조사한 서버 그룹 한 곳에서 10분 이상 기다린 작업은 GPU 1개를 쓸 때 10%, 5개 이상일 때 25%였어요.',
    title: 'Microsoft Research · 2017년 관측 자료 4쪽',
    url: 'https://www.microsoft.com/en-us/research/wp-content/uploads/2018/05/gpu_sched_tr.pdf#page=4',
  },
};

function Exhibit({ id, headline, note, children, label = '데모 예시' }: {
  id: string; headline: string; note: string; children: ReactNode; label?: string;
}) {
  const source = sources[id];
  return (
    <section className="exhibit-example" aria-label="사용 예시">
      <div className="exhibit-comparison">
        <div>
          <p className="exhibit-label">{label}</p>
          <h2 aria-live="polite">{headline}</h2>
          <p className="exhibit-note whitespace-pre-line">{note}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
      {source && (
        <aside className="exhibit-source">
          <span>{source.context}</span>
          <a target="_blank" rel="noreferrer" href={source.url}>{source.title} ↗</a>
        </aside>
      )}
    </section>
  );
}

function Bars({ rows, unit, max }: { rows: [string, number][]; unit: string; max?: number }) {
  const limit = max ?? Math.max(...rows.map((row) => row[1]), 1);
  return (
    <dl className="exhibit-bars">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span aria-hidden="true"><i style={{ width: value / limit * 100 + '%' }} /></span>
            <b>{value.toLocaleString('ko-KR')}{unit}</b>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Control({ label, value, min = 0, max, display, onChange }: {
  label: string; value: number; min?: number; max: number; display: string; onChange: (n: number) => void;
}) {
  return (
    <label className="exhibit-control">
      <span>{label}</span>
      <input type="range" min={min} max={max} value={value} aria-valuetext={display}
        onChange={event => onChange(Number(event.target.value))} />
      <b>{display}</b>
    </label>
  );
}

// Same ten-second readings as the sample in the GPU replay demo.
const readings = [45,46,47,48,50,52,54,56,60,66,72,78,83,86,88,90,91,89,85,78,72,66,61,57,54,52,50,49,48,47,46];
const curve = readings.map((v, i) => (i * 14 + 10) + ',' + (172 - v * 1.7)).join(' ');

function Thermal({ id }: { id: string }) {
  const [i, setIndex] = useState(16);
  const time = Math.floor(i / 6) + '분 ' + (i % 6 * 10) + '초';
  const x = 10 + i * 14;
  const y = 172 - readings[i] * 1.7;
  return (
    <Exhibit id={id} headline={time + '에 ' + readings[i] + '°C'}
      note="10초마다 남긴 5분짜리 기록이에요. 45°C로 시작해 2분 40초에 최고 91°C를 찍고 다시 내려갔어요.">
      <svg viewBox="0 0 440 118" className="w-full" role="img" aria-label="GPU 온도 변화. 첫 기록 45도, 최고 91도, 마지막 46도">
        <defs><linearGradient id="temperature" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".34" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient></defs>
        <path d="M10 18H430 M10 59H430 M10 100H430" stroke="currentColor" opacity=".25" strokeDasharray="3 5" />
        <polygon points={'10,114 ' + curve + ' 430,114'} fill="url(#temperature)" />
        <polyline points={curve} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="none" />
        <path d={`M${x} ${y}V114`} stroke="currentColor" strokeDasharray="4 3" />
        <circle cx={x} cy={y} r="6" stroke="currentColor" strokeWidth="3" fill="white" />
        <text x={x > 351 ? x - 12 : x + 12} textAnchor={x > 351 ? 'end' : 'start'} y={y+4} fontSize="14" fontWeight="700" fill="white">{readings[i]}°C</text>
      </svg>
      <Control label="시간 이동" value={i} max={30} display={time} onChange={setIndex} />
    </Exhibit>
  );
}

function Coffee({ id }: { id: string }) {
  const [height, setHeight] = useState(90);
  return (
    <Exhibit id={id} headline="덮개 아래에는 뭐가 있을까요?"
      note="덮개부터 바닥판까지 일곱 겹으로 나눠 봤어요. 막대를 오른쪽으로 밀어 맨 위 덮개와 컵 받침 사이를 벌려 보세요.">
      <svg viewBox="0 0 410 180" className="mx-auto max-h-52 w-full" role="img" aria-label="커피 머신의 일곱 겹 구조">
        {['덮개','컵 받침','제어 기판','추출구','보일러','펌프','바닥판'].map((part, index) => {
          const y = index ? 59 + index * 13 : 61 - height * .5;
          return (
            <g key={part} transform={`translate(115 ${y})`}>
              <path d="M0 0 100 -11 168 7 68 19Z" fill="currentColor" fillOpacity={index === 1 ? 1 : .16} stroke="currentColor" />
              <path d="M0 0V6L68 25 168 13V7L68 19Z" fill="var(--surface)" stroke="currentColor" />
              <path d="M68 19v6" stroke="currentColor" />
              <path d={index%2 ? 'M0 2H-25' : 'M168 9h25'} stroke="currentColor" opacity=".6" />
              <text x={index%2 ? -32 : 200} textAnchor={index%2 ? 'end' : 'start'} y={index%2 ? 6 : 13}
                fontSize="14" fill={index < 2 ? 'white' : 'currentColor'}>{part}</text>
            </g>
          );
        })}
      </svg>
      <Control label="덮개 높이" value={height} max={100} display={height+'%'} onChange={setHeight} />
    </Exhibit>
  );
}

function Wedding({ id }: { id: string }) {
  const [delay, setDelay] = useState(20);
  const late = delay - 10;
  const arrival = 20 + delay;
  const time = arrival === 60 ? '정오' : '11시 ' + arrival + '분';
  return (
    <Exhibit id={id} headline={late > 0 ? `촬영에 ${late}분 늦어요` : late < 0 ? `${-late}분 여유가 있어요` : '촬영 시간에 딱 맞아요'}
      note={`메이크업은 11시에 끝날 예정이에요. ${delay ? delay + '분 늦게' : '정시에'} 출발해 20분을 이동하면 ${time}에 도착해요.`}>
      <div className="wedding-track">
        <span style={{ left: '50%' }}>촬영 11:30</span>
        <div className="relative h-4 rounded bg-white/10">
          <i style={{ width: delay / 60 * 100 + '%' }} />
          <i style={{ width: '33.333%' }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-zinc-400">
          <span>11:00</span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-[var(--accent)] opacity-40" />지연
            <span className="ml-2 size-2.5 rounded-sm bg-[var(--accent)]" />이동
          </span>
          <span>12:00</span>
        </div>
      </div>
      <Control label="메이크업 지연" value={delay} max={40} display={delay+'분'} onChange={setDelay} />
    </Exhibit>
  );
}

function Power({ id }: { id: string }) {
  const [hours, setHours] = useState(24);
  const cost = hours * 64;
  return (
    <Exhibit id={id} headline={`${hours}시간에 ${cost.toLocaleString('ko-KR')}원`}
      note="평균 320W, 1kWh에 200원으로 가정했어요. 전기료만 계산한 값으로 장비 대여료는 별도예요.">
      <Bars rows={[[hours+'시간 사용',cost],['하루 종일',1536]]} unit="원" />
      <Control label="사용 시간" value={hours} max={24} display={hours+'시간'} onChange={setHours} />
    </Exhibit>
  );
}

function ComparisonExample({ id }: { id: string }) {
  const [input, setInput] = useState<number>();
  const example = ideaComparison(id, input);
  if (!example) return null;
  const { rows, unit, headline, note, control } = example;
  const value = input ?? control.initial;
  return (
    <Exhibit id={id} headline={headline} note={note} label="값을 바꿔 보는 예시">
      <Bars rows={rows} unit={unit} />
      <Control label={control.label} min={control.min} max={control.max} value={value}
        display={value + control.unit} onChange={setInput} />
    </Exhibit>
  );
}

export function IdeaExample({ id }: { id: string }) {
  switch (id) {
    case '2026-03-08-p003': return <Thermal id={id} />;
    case '2026-10-14-p006': return <Coffee id={id} />;
    case '2026-03-14-p002': return <Wedding id={id} />;
    case '2026-03-10-p003': return <Power id={id} />;
    case '2026-03-13-p003': return (
      <Exhibit id={id} headline="두 작업을 겹치면 25분 차이"
        note="90분짜리 작업이 끝나면 25분과 40분짜리 작업을 함께 시작해요. 두 작업을 동시에 돌릴 수 있는 장비를 가정했어요.">
        <Bars rows={[[ '한 번에 하나씩',155],['두 작업을 함께',130]]} unit="분" />
      </Exhibit>
    );
    case '2026-03-14-p001': return (
      <Exhibit id={id} headline="다시 읽을 표현 8개"
        note="예시 문서에서 미리 정한 표현을 다섯 분야로 나눠 세었어요. 표시한 문장을 앞뒤로 읽고 어떤 상황인지 판단할 수 있어요.">
        <Bars rows={[[ '자금 사정',3],['실적 전망',2],['거래처 쏠림',1],['회계',1],['소송·규제',1]]} unit="개" />
      </Exhibit>
    );
    case '2026-03-13-p002': return (
      <Exhibit id={id} headline="민지에게 보낼 문구 세 가지"
        note="아직 답장이 없는 친구에게 보낼 문구 중 하나예요. 이름과 말투를 바꾸고, 가장 내 말투에 가까운 문장을 복사해요.">
        <blockquote>민지~ 혹시 이번 주에 참석/불참만 알려줄 수 있을까? 준비 때문에 체크가 필요해 🙏</blockquote>
      </Exhibit>
    );
    case '2026-06-12-p002': return (
      <Exhibit id={id} headline="15,000원에 팔면 3,000원"
        note="판매가의 20%를 앱 수수료로 가정했어요. 여기서 인건비와 임대료를 더 빼야 해요.">
        <Bars rows={[[ '재료·포장비',6000],['배달비',3000],['앱 수수료',3000],['남는 금액',3000]]} unit="원" />
      </Exhibit>
    );
    case '2026-07-31-p006': return (
      <Exhibit id={id} headline="둘이서 12,000원에 피크닉"
        note="예산은 2만 원이에요. 빵과 음료 두 잔을 사서 공원에 가면 8천 원이 남아요.">
        <Bars rows={[[ '빵',8000],['음료 두 잔',4000],['남은 예산',8000]]} unit="원" />
      </Exhibit>
    );
    case '2026-03-12-p002': return (
      <Exhibit id={id} headline="식이 끝나도 꺼내 볼 수 있게"
        note="이 브라우저에 모인 축하 글을 한 번에 파일로 내려받아 둘 수 있어요.">
        <blockquote>둘이 매일 함께 웃길!</blockquote>
      </Exhibit>
    );
    case '2026-04-10-p004': return (
      <Exhibit id={id} headline="한 줄 편지가 밤하늘에"
        note="행성의 색과 배경은 그대로 두고 받는 사람마다 다른 한마디를 적어 이미지로 저장해 보세요.">
        <blockquote>보고 싶어, 지구만큼</blockquote>
      </Exhibit>
    );
    default: return <ComparisonExample key={id} id={id} />;
  }
}
