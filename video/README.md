# PF 15초 데모 영상

일일 8개는 같은 실행에서 구현하고 촬영한다. `ballot.json`은 버튼, `cake.json`은 슬라이더 예시다. 실제 데모에 있는 입력과 결과를 `action`에 연결하고, 도입부와 마지막 장면에 쓸 그림은 `render.mjs`의 해당 묶음에 등록한다. 편집할 한글 문구는 영상별 JSON에 있다.

본편과 녹화 비교본에 공통으로 쓰는 `pf-theme.wav`는 Sound로 만든 15초 연주곡이다. 새 출력에 이 파일을 그대로 사용한다. 이전에 게시한 영상은 다시 출력할 때만 음원이 바뀐다. 4초 미리보기에는 오디오를 넣지 않는다.

새 데모는 [영상 제작 스킬](../skills/pf-demo-video/SKILL.md)에 따라 실제 동작을 확인한 뒤 아래 명령으로 제작한다. ID는 영상 설정의 파일명과 다를 수 있다. 제작 명령은 선택된 데모의 본편과 카드 두 종을 교체하고 사이트 인덱스를 한 번 갱신한다. `--check`는 렌더링과 파일 변경 없이 기존 산출물을 검사한다.

```sh
node video/produce.mjs 2026-07-31-p006
node video/produce.mjs --check 2026-07-31-p006
```

여러 ID는 공백으로 나열한다. 하루 8편은 `node video/produce.mjs --date YYYY-MM-DD`로 만들고 `node video/produce.mjs --check --date YYYY-MM-DD`로 모두 재검사한다. 명령은 저장소 루트에서 Node.js 22, 기존 Playwright와 Chrome, FFmpeg, ffprobe로 실행한다. [브라우저에서 확인할 항목](../docs/HARNESS.md#demo-video)도 함께 검수한다.

촬영할 때 조작부나 숫자가 지나치게 크게 보이면 `ramp.json`처럼 `camera.inputMax`와 `camera.resultMax`로 최대 확대 배율을 줄인다. 조작으로 바뀌는 그림과 결과를 함께 보여 줄 때 유용하다.

## 영상과 상세 페이지 함께 검수하기

1. 처음 게시할 때 작성한 `site/lib/idea-captions.json`의 쉬운 한국어 제목, 한 줄 설명, 세 단계 그림을 실제 조작과 맞춘다. 메인과 상세는 같은 문구를 쓴다.
2. `site/components/IdeaExample.tsx`에서 그림과 별도로 결과를 비교하는 그래프를 보여 준다. 숫자가 어울리지 않으면 선택과 결과를 잇는 관계 그래프를 쓴다. 가정한 값은 ‘예시’로 표시하고 통계에는 원문 링크, 조사 범위와 시점을 적는다.
3. `site/lib/idea.ts`에 같은 입력과 기대 결과를 넣고 [소개 검수](../docs/HARNESS.md#idea-presentation)를 실행한다. 영상, 도식, 그래프, 복사한 프롬프트와 데모 결과를 대조한다.

## 슬라이더와 버튼으로 시연한 다섯 편

| 설정 | 시연 내용 |
| --- | --- |
| [thermal](thermal.json) | GPU 온도 그래프를 2분 40초로 옮기면 최고 온도 91°C와 그때의 전력, 팬 속도가 나타난다. |
| [peel](peel.json) | 커피 머신의 덮개를 올려 그 아래에 있는 컵 받침을 확인한다. |
| [nudge](nudge.json) | 결혼식 참석 여부를 묻는 문구 세 가지를 친구에게 맞춰 만든다. |
| [radar](radar.json) | 예시 기업 보고서에서 주의해서 읽을 표현을 색으로 표시한다. |
| [queue](queue.json) | GPU 작업 세 개 중 두 개를 동시에 돌리면 총 130분 걸리는 예시다. |

슬라이더는 `action.input`에 해당 요소를, `action.value`에 도착할 값의 문자열을 쓴다. 중간 값도 실제 데모에 입력해 캡처한다. 버튼은 `action.input`에 첫 버튼을, `action.value`에 빈 문자열을 쓴다. 두 방식 모두 추가 클릭이 필요할 때만 `action.button`에 다음 버튼을 지정하고, 나머지는 `null`로 둔다. 그림은 [instruments.js](instruments.js), [peel.js](peel.js), [paperwork.js](paperwork.js)에서 수정한다.

## 즐겨찾기에 담긴 다섯 편

| 설정 | 시연 내용 |
| --- | --- |
| [dice](dice.json) | 두 사람의 예산 2만 원으로 빵과 음료를 사서 공원에 가는 코스를 뽑는다. |
| [margin](margin.json) | 판매가 15,000원에서 재료·포장비 6,000원, 배달비 3,000원, 앱 수수료 3,000원을 뺀다. 인건비와 임대료는 제외한 예시다. |
| [planet](planet.json) | 한 줄 편지를 넣어 이미지로 저장할 수 있는 행성 엽서를 만든다. |
| [guestbook](guestbook.json) | 하객 이름과 관계를 미리 입력하고 축하 글을 같은 브라우저의 방명록에 남긴다. |
| [gpu](gpu.json) | 평균 320W로 24시간 사용하고 kWh당 200원을 적용한다. 계산한 전기료 1,536원에는 시간 비용이 포함되지 않는다. |

아래 명령은 저장소 루트에서 실행한다. 한 편을 고쳐서 다시 만들 때는 이름만 바꾸면 된다.

```powershell
node video/render.mjs dice preview
node video/render.mjs dice motion
node video/cards.mjs dice
node scripts/build-index.mjs
```

`preview`로 먼저 `video/out/dice/preview/`의 장면을 확인한다. `motion`은 데모를 직접 조작해서 입력과 결과를 캡처하고 1920×1080, 30fps, 15초 본편을 만든다. `cards.mjs`는 2.1초의 질문 표지와 무음 4초 영상을 만들고 본편과 함께 `site/public/previews/<id>/`의 파일 세 개를 교체한다. 여러 편을 묶어서 처리하려면 `node video/cards.mjs dice margin planet guestbook gpu`를 쓴다.

문구와 색은 각 JSON, 카메라와 장면 구성은 [series.js](series.js), 그림은 [keepsakes.js](keepsakes.js)와 [objects.js](objects.js), 행성은 [series.js](series.js)의 planet 함수에서 바꾼다. 데모 선택자와 결과 문구를 [capture.mjs](capture.mjs)가 확인한다. 입력 즉시 계산되는 경우 `action.button`을 null로 두고, 미리 입력할 값은 `action.setup`에서 지정한다. 아래 화면 녹화와 비교 실험은 기존 결혼식 일정 영상용이다.

## 결혼식 일정 시뮬레이터

[모션 영상](../site/public/previews/2026-03-14-p002/motion.mp4) · [4초 미리보기](../site/public/previews/2026-03-14-p002/preview.mp4) · [질문형 표지](../site/public/previews/2026-03-14-p002/poster.webp) · [측정 기록](benchmark.md)

[원본 데모](../prototypes/2026-03-14-p002-wedding-timeline-stress-tester/demo/index.html)에서 첫 일정이 20분 늦어지면 메이크업은 11시 20분에 끝난다. 11시 30분 촬영까지 10분이 남는다. 이동에 20분이 걸리므로 바로 출발해도 10분 늦는다. 마지막 시간표의 11시 40분은 이 조건에서 계산한 도착 예정 시각이다.

## 다시 만들기

이 저장소 루트에서 실행한다. 제작 PC에 있던 Node.js 22, `site/node_modules/playwright`, Chrome, FFmpeg와 ffprobe를 쓴다. Windows의 Noto Serif KR, Noto Sans KR, Georgia를 사용했다. 설치 단계와 외부 API 호출은 없다. 출력은 Git에서 제외되는 `video/out/wedding/`에 생성되며 다시 실행하면 같은 이름의 파일을 교체한다.

```powershell
node video/render.mjs wedding preview
node video/render.mjs wedding motion
node video/render.mjs wedding record
```

`preview`는 대표 프레임을 JPEG로 남긴다. `motion`은 화면을 캡처하고 시계, 포인터, 확대, 자막, 시간표를 프레임마다 그린다. `record`는 Chrome 탭을 실제 15초 동안 녹화한 뒤 자막을 덧붙인다. 두 파일에 같은 음악을 쓴다.

## 문구 수정

[wedding.json](wedding.json)에서 `scenes.end.caption`만 바꿨다면 같은 방식으로 한 번 이상 전체 출력한 폴더에서 아래 명령을 쓴다. 이전 12초와 음원은 유지하고 마지막 3초를 다시 합친다.

```powershell
node video/render.mjs wedding motion --end-only
node video/render.mjs wedding record --end-only
```

다른 설정, 시각 요소, 데모 코드, 음악을 바꾸거나 중간 파일을 지웠다면 전체를 다시 출력한다. `--end-only`는 마지막 자막 외의 JSON 변경만 감지한다.

## 다른 데모에 적용

1. 위 설정 중 조작 방식이 비슷한 파일을 `video/<id>.json`으로 복사한다. `demo`는 이 폴더 기준 `../prototypes/<폴더>/demo/index.html`로 지정한다. 데모 하나에 설정 하나만 유지한다. 촬영 전용 `captureCss`는 비우거나 새 화면에 맞춘다.
2. 입력칸, 실행 버튼, 결과 영역의 CSS 선택자를 `action.input`, `action.button`, `action.result`에 적는다. 입력은 `action.value`에 문자열로, 실행 후 표시될 결과는 `action.expect`에 적는다. 여러 화면을 오가면 [capture.mjs](capture.mjs)의 조작 순서와 [series.js](series.js)의 카메라도 조정한다.
3. `palette`, `art`, `scenes`를 제품에 맞춘다. 새 그림은 `window[art]`로 접근할 수 있는 그림 함수로 만들고 [render.mjs](render.mjs)의 `stage`에서 해당 스크립트를 불러온다. 질문은 물음표로 끝낸다. 설명과 계산 수치는 실제 결과와 대조한다.
4. `node video/render.mjs <id> preview`로 장면을 살핀 뒤 위의 제작 명령을 실행한다. 별도의 결혼식 일정 템플릿은 [wedding.json](wedding.json), [motion.js](motion.js), [illustration.js](illustration.js)를 쓴다.

## 측정과 검사

```powershell
node video/render.mjs wedding compare "예식 전에 미리 확인하세요"
node video/check.mjs wedding
```

`compare`는 위 문구로 두 초안을 만든 뒤 설정 파일의 최종 문구로 바꾼다. 원래 설정 파일은 그대로 둔다. 초안은 `*-first.mp4`, 최종본은 `motion.mp4`와 `record.mp4`, 직전 측정은 `timings.json`에 저장한다. `--record-first`를 뒤에 붙이면 순서를 바꾼다. [check.mjs](check.mjs)는 네 파일의 길이, 프레임, 인코딩, 변경 구간과 음원 일치를 검사한다. 동시 재생용 `compare.mp4`는 별도 조립본이며 재생성 명령은 [측정 기록](benchmark.md)에 있다.
