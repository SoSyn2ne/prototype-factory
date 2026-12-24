// Keep the meaning in the labels. Line drawings make each action easier to scan.
const drawings: [RegExp, string][] = [
  [/두 권/, 'M18 9Q11 4 3 7V28Q11 25 18 30Q25 25 33 28V7Q25 4 18 9V30'],
  [/투표/, 'M11 18H5L3 23V31H33V23L31 18H25M3 23H33M12 13L17 18L27 7M12 3H6V10'],
  [/도장 수/, 'M6 27V21L13 17V13A6 6 0 1 1 23 13V17L30 21V27ZM6 32H30'],
  [/교환 비율/, 'M4 11H31L24 4M32 25H5L12 32'],
  [/시험 조각|종이 크기|10cm/, 'M4 6H32V29H4ZM10 6V15M16 6V11M22 6V15M28 6V11'],
  [/지름|빚을 크기/, 'M4 18A14 14 0 1 0 32 18A14 14 0 1 0 4 18M8 18H28M12 14L8 18L12 22M24 14L28 18L24 22'],
  [/자막/, 'M3 6H33V30H3ZM8 20H16M21 20H28M8 25H24'],
  [/스티커/, 'M7 4H29Q32 4 32 7V20L20 32H7Q4 32 4 28V7Q4 4 7 4M20 32V23Q20 20 23 20H32M10 12H23'],
  [/앞 팀|팀 수/, 'M10 6A5 5 0 1 0 10 16A5 5 0 1 0 10 6M2 30V27Q2 21 10 21Q18 21 18 27V30M21 6Q30 11 21 16M24 21Q33 21 33 30'],
  [/시간|시각|일정|날짜|예약|달력|언제|늦어|기한/, 'M18 4a14 14 0 1 0 .01 0 M18 10v9l6 3 M18 4v2 M4 18h2 M30 18h2 M18 30v2'],
  [/온도|소비전력|전력|차이|그래프|추세|분석|비교|점수/, 'M4 5v26h28 M8 23l7-9 5 5L30 7 M23 7h7v7'],
  [/이름|하객|친구|가족|사람|관계|동료|참석|상대/, 'M13 5a6 6 0 1 0 .01 0 M3 30c0-12 20-12 20 0 M24 6a6 6 0 0 1 0 11 M25 21q8 1 8 9'],
  [/문구|편지|글 |메시지|답장|문장|대화|의견/, 'M8 5h20q4 0 4 4v14q0 4-4 4H15l-8 5v-5q-3 0-3-4V9q0-4 4-4 M10 13h16 M10 19h10'],
  [/덮개|부품|머신|구조|층|받침/, 'M18 3 2 11l16 8 16-8z M3 18l15 8 15-8 M3 25l15 8 15-8'],
  [/금액|가격|비용|요금|수수료|예산|돈|전기료|단가|지출/, 'M4 12h25v18H4z M4 12l21-7 1 7 M32 17h-9a4 4 0 0 0 0 8h9z M24 21h1'],
  [/사진|엽서|행성|그림|배경|이미지|촬영/, 'M4 6h28v24H4z M4 24l9-10 10 11 5-6 4 4 M24 10a3 3 0 1 0 .01 0'],
  [/주사위|뽑기|게임|놀이/, 'M7 4h22q3 0 3 3v22q0 3-3 3H7q-3 0-3-3V7q0-3 3-3 M11 11h.5 M25 11h.5 M18 18h.5 M11 25h.5 M25 25h.5'],
  [/받기|저장|내보내기|다운로드/, 'M18 4v19l-7-7 M18 23l7-7 M5 22v8h26v-8'],
  [/찾기|검색|검토|살펴|분류/, 'M15 4a11 11 0 1 0 .01 0 M23 23l9 9 M10 15h10'],
  [/지도|장소|길 |경로|코스|도착/, 'M18 33S7 23 7 14a11 11 0 0 1 22 0c0 9-11 19-11 19 M18 10a4 4 0 1 0 .01 0'],
  [/열기|보고서|파일|목록|서류|기록|작성|입력/, 'M7 4h15l7 7v21H7z M22 4v8h7 M12 17h12 M12 23h8'],
];
const defaults = [
  'M5 5h26v26H5z M12 13h12 M12 19h8 M12 25h4',
  'M4 10h8m6 0h14 M4 26h16m6 0h6 M15 7a3 3 0 1 0 .01 0 M23 23a3 3 0 1 0 .01 0',
  'M18 4a14 14 0 1 0 .01 0 M11 18l5 5 10-11',
];

export function IdeaFlow({ steps, large, compact }: { steps: string[]; large?: boolean; compact?: boolean }) {
  const paths: string[] = [];
  return (
    <ol aria-label="사용 순서" className={compact ? 'gallery-flow' : `idea-flow ${large ? 'large' : ''}`}>
      {steps.map((step, i) => {
        const path = drawings.find(([pattern, icon]) => pattern.test(step) && !paths.includes(icon))?.[1] || defaults[i];
        paths.push(path);
        return (
          <li key={i}>
            <svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={path} />
            </svg>
            <span>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
