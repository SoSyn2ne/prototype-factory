# 결혼식 일정 시뮬레이터 · 15초 데모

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

1. `wedding.json`을 `my-demo.json`으로 복사한다. `demo`에 이 폴더 기준 HTML 경로를 넣고 촬영 전용 `captureCss`는 비우거나 새 화면에 맞춘다. 원래 앱 파일에는 적용하지 않는다.
2. 입력칸, 실행 버튼, 결과 영역의 CSS 선택자를 `action.input`, `button`, `result`에 각각 적는다. `value`는 문자열로 쓰고, 실행 후 화면에 있어야 하는 결과 일부를 `expect`에 적는다. 결과가 다르면 촬영이 중단된다.
3. `scenes`에서 질문 세 줄, 강조할 첫 단어, 두 시각(자정부터의 분), 설명과 세 지점, 마지막 제품 이름과 문구를 바꾼다. 설명과 지점은 직접 작성한 값이므로 앱의 실제 결과와 대조한다.
4. `node video/render.mjs my-demo preview`로 읽기 쉬운지 살핀 뒤 `node video/render.mjs my-demo motion`으로 출력한다.

이 구성은 한 화면에서 짧은 값을 입력하고 한 번 눌러 결과를 얻는 데모에 맞는다. 여러 화면을 오가는 흐름은 [capture.mjs](capture.mjs)의 조작 순서와 [motion.js](motion.js)의 카메라 이동도 바꿔야 한다. 결혼식 그림은 [illustration.js](illustration.js), 음악과 효과음은 [score.mjs](score.mjs)에 분리했다.

## 측정과 검사

```powershell
node video/render.mjs wedding compare "예식 전에 미리 확인하세요"
node video/check.mjs wedding
```

`compare`는 위 문구로 두 초안을 만든 뒤 설정 파일의 최종 문구로 바꾼다. 원래 설정 파일은 그대로 둔다. 초안은 `*-first.mp4`, 최종본은 `motion.mp4`와 `record.mp4`, 직전 측정은 `timings.json`에 저장한다. `--record-first`를 뒤에 붙이면 순서를 바꾼다. [check.mjs](check.mjs)는 네 파일의 길이, 프레임, 인코딩, 변경 구간과 음원 일치를 검사한다. 동시 재생용 `compare.mp4`는 별도 조립본이며 재생성 명령은 [측정 기록](benchmark.md)에 있다.
