# Prototype Factory Harness

이 프로젝트는 **Factory Harness v1** 기준을 따른다.

## Pattern
- **Pipeline + Producer-Reviewer**

## Roles
- **PF Planner**
  - 오늘 프로토타입 아이디어 8개 제안
  - 8개 전부에 대한 Stitch prompt 작성
  - scaffold 범위 정의
- **PF Generator**
  - scaffold 생성
  - 제품마다 직접 조작할 수 있는 데모를 만들고 [영상 제작 절차](../skills/pf-demo-video/SKILL.md)에 따라 표지·미리보기·본편과 인덱스를 생성
- **PF Reviewer**
  - preview / build / index / 산출물 상태 검수
- **PF Finalizer**
  - commit / push / report / cleanup

## Default flow
일일 자동 실행과 같은 날의 수동 실행은 다음 단계를 한 번에 마친다.

1. 한국 날짜로 작업 폴더, 최신 `origin/main`, 운영 인덱스와 `.omx/state/pf-daily-release/history.json`의 `days[날짜]`를 대조한다. 같은 작업이 진행 중이면 중복 실행하지 않는다. 배포 대기는 확인만 이어가고, 운영 검수까지 끝난 날은 건너뛴다.
2. 근거와 설계, 아이디어 8개와 Stitch 지시문 8개를 기록한다. 날짜별 `p001~p008` 중 있는 ID를 재사용하고 빈 자리만 만든다. `--status phase-a --no-demo`는 빈 초안을 만들 때만 쓴다.
3. Stitch 원본이 있으면 보존해서 반영한다. 없으면 설계대로 `demo/index.html`에 직접 구현한다. 핵심 입력, 결과의 변화와 잘못된 입력을 확인한 뒤 `meta.json`의 상태를 `demo`로 갱신한다. 공개용 사본은 인덱스 생성기가 만든다.
4. 여덟 제품의 한글 소개, 도식, 그래프, AI 제작 문구와 실제 조작을 맞추고 각 영상을 만든다. 누락분을 재개할 때는 해당 ID만 제작하고 전체를 검사한다.
5. 로컬 검수에 모두 통과한 변경만 커밋하고 main에 푸시한다. 운영 주소에서 같은 검사를 마친 뒤 당일 기록에 ID, 커밋과 검증 결과를 저장한다. 기존 데모 5편 보강 기록은 별도 관리한다.

## Review requirements
- build 통과
- index 재생성 완료
- 데모 유무와 관계없이 새 아이디어마다 메인과 상세 소개 검수 통과
- 신규 데모별 영상 제작과 아래 검수 통과
- report 대상 라우팅 확인
- 당일 기본 배치는 `p001~p008` 8개가 모두 존재해야 함
- `/pf sti`는 당일 8개 demo가 모두 ingest되고 review gate를 통과해야 완료

## Idea presentation

`/pf idea`, 일일 8개, 개별 등록과 `--no-demo`에 모두 적용한다. 제안만 요청받으면 각 후보의 아래 내용까지 기획한다. 처음 게시할 때 구현하고, 데모를 붙이거나 바꿀 때 같은 ID로 다시 확인한다.

1. **메인과 상세의 첫 문장**. 누가 어떤 상황에서 무엇을 하면 무엇을 알 수 있는지 일상 한국어로 쓴다. 새 `meta.json`의 `title`과 `oneLiner`를 `site/lib/idea-captions.json`에 같은 ID로 그대로 옮긴다. 배열은 `[제목, 한 줄 설명, 입력, 조작, 결과]` 순서다. 새 영문 태그는 `site/lib/gallery-tags.json`에 읽기 쉬운 이름을 붙인다. 기존 검색 이름은 보존한다.
2. **세 단계 그림**. 뒤의 세 문구는 서로 다른 짧은 행동과 결과로 쓴다. `IdeaFlow`가 상세에 그림을 그린다. 메인에는 표지나 영상이 없을 때 이 그림을 보여 준다.
3. **결과를 읽는 그래프**. `site/components/IdeaExample.tsx`에 각 ID의 예시를 등록한다. 그림과 별개로 비교할 값과 단위가 있는 막대그래프(`Bars`), 시간에 따른 변화, 또는 선택지와 서로 다른 결과를 잇는 관계 그래프를 보여 준다. 직접 그리면 `svg`에 `role="img"`와 의미를 설명하는 한글 `aria-label`을 넣는다. 제목 한 줄에 결론을 쓴다. 문장이나 숫자 하나, 세 단계 그림을 되풀이한 화면은 부족하다.
4. **숫자의 근거**. 가정은 ‘예시’로 표시하고 입력과 계산을 적는다. 예를 들어 이동에 20분이 걸리고 남은 시간이 10분이면 두 막대와 “10분 늦어요”를 보여 준다. 실제 통계는 원문을 열어 조사 대상·시점·단위를 확인하고 그래프 옆에 원문 링크를 붙인다. 확인할 수 없는 수요, 절감률, 만족도는 쓰지 않는다. 수치가 어울리지 않으면 ‘친구에게 → 편한 말투 / 거래처에 → 정중한 말투’처럼 선택에 따른 결과를 연결한다.
5. **직접 만들어 보기**. `site/lib/idea.ts`의 해당 ID에 같은 예시 입력과 기대 결과를 담은 AI 제작 문구를 넣는다. 데모가 생기면 실제 조작과 영상, 도식, 그래프, 복사한 프롬프트의 결과가 맞는지 대조한다.

저장소 루트에서 인덱스를 갱신하고 빌드한 뒤 아래 순서로 검사한다. 이미 영상 제작으로 인덱스를 갱신했다면 첫 줄은 생략한다.

```sh
node scripts/build-index.mjs
npm --prefix site run build
npm --prefix site test
npm --prefix site run start -- --hostname 127.0.0.1 --port 3100
```

메인의 [최근 업데이트순](https://prototype-factory-ten.vercel.app/?sort=updated)은 `site/public/prototypes-index.json`의 이전 목록과 비교해 새 아이디어, 데모 추가, 영상 추가를 기록한다. 기존 목록을 지우지 말고 새로 만든 목록을 함께 커밋한다. 같은 날(한국 시간) 여러 번 작업한 아이디어는 한 번만 센다. 배포 후 `/?sort=updated`에서 해당 카드의 순서와 변경 종류를 확인한다.

서버를 켜 둔 채 다른 터미널에서 실제 날짜나 ID로 바꿔 한 가지를 실행한다.

```sh
node scripts/verify-idea-pages.mjs http://127.0.0.1:3100 --date YYYY-MM-DD
node scripts/verify-idea-pages.mjs http://127.0.0.1:3100 YYYY-MM-DD-p001
```

검사 도구는 기존 Chrome으로 메인과 상세의 문구, 사용 순서, 별도 그래프와 제작 프롬프트가 표시되는지 확인한다. 검수자는 PC와 모바일에서 말뜻이 분명한지, 그래프의 값과 출처가 맞고 글자가 잘리지 않는지 직접 확인한다. 누락된 ID는 수정 후 다시 검사한다. 배포하는 작업은 운영 주소로도 같은 검사를 통과해야 완료다.

## Demo video

일일 8개는 첫 게시에 데모와 영상을 포함한다. 운영자가 제안이나 시안만 요청한 경우에만 구현과 촬영을 보류한다.

1. 구현 담당자는 [pf-demo-video](../skills/pf-demo-video/SKILL.md)를 읽고 실제 입력과 결과를 검증한다. 프로젝트마다 편집 가능한 설정과 그림·모션 소스를 `video/`에 남긴다.
2. 단건은 `node video/produce.mjs YYYY-MM-DD-p001`, 당일 8개는 `node video/produce.mjs --date YYYY-MM-DD`로 제작한다. 실제 ID와 날짜를 사용한다.
3. 검수자는 `node video/produce.mjs --check YYYY-MM-DD-p001` 또는 `node video/produce.mjs --check --date YYYY-MM-DD`로 결과를 재검사한다. 배치에서 한 편이라도 누락되면 해당 ID와 이유를 보고하고 수정 후 다시 검사한다.
4. 저장소 루트에서 `npm --prefix site run build`를 마친 뒤 `npm --prefix site test`를 실행한다. 빌드한 갤러리에서 질문형 썸네일과 4초 무음 호버, 모바일 탭, `/p/<id>`에서 15초 영상 재생과 데모 바로 열기, `/d/<id>`에서 영상과 같은 결과까지 확인한다. 기존 즐겨찾기 목록은 유지한다.
5. 완료 보고에 대상 수와 통과 수, 상세 페이지 링크와 편집 소스 위치를 남긴다. 배포가 포함된 작업은 운영 주소에서도 확인한다.

일일 8개는 위 소개 검사와 함께 다음 명령으로 실제 영상과 데모 조작을 확인한다. 운영 검수에는 주소를 `https://prototype-factory-ten.vercel.app`으로 바꾼다. 선택 사항인 `--screenshots`를 붙이면 `.tmp/verify-demo-release/`에 확인한 화면도 남긴다.

```sh
node scripts/verify-demo-release.mjs --base http://127.0.0.1:3100 --date YYYY-MM-DD
```

## 기존 아이디어 제작

한국 시간 오전 8시에는 기존 아이디어 중 데모가 없는 항목을 최대 5개 구현하고 촬영한다. 오전 9시의 기존 데모 영상 보강과 오전 10시의 신규 아이디어 8개는 서로 다른 작업이다. 실행 시간을 바꾸더라도 세 대상 목록과 작업 기록을 섞지 않는다.

1. 최신 `origin/main`과 작업 폴더, 운영 사이트를 확인한 다음 저장소 루트에서 `node scripts/idea-backfill.mjs`를 실행한다. 기준 커밋 `4e2bff3`에서 데모와 영상이 없던 기존 ID만 대상이다. 전용 도구나 다른 폴더에 이미 실행 가능한 화면이 있으면 제외한다. 기존 배정이 표시될 때는 새로 고르지 않는다.
2. 일상에서 자주 생기는 문제, 직접 쓸 수 있는 결과, 구현 가능성, 조작 전후 차이와 주제 다양성을 기준으로 우선순위를 정한다. `node scripts/idea-backfill.mjs --claim` 뒤에 선택한 ID를 공백으로 나열한다. 당일 파일이 있으면 두 번째 배정은 실패한다. 남은 수가 5개보다 작으면 그 수만큼만 진행한다.
3. `.omx/state/pf-idea-backfill/YYYY-MM-DD.json`의 날짜와 ID를 유지한다. 같은 작업이 실행 중이면 건드리지 않는다. 중단된 배정은 해당 ID의 빠진 부분만 마치고 그날 새로 배정하지 않는다. 이미 푸시했다면 운영 확인만 이어간다. 전날 작업을 오늘 마쳤다면 오늘 파일에도 같은 ID와 원래 날짜를 남겨 당일 한도를 지킨다.
4. 기존 ID의 기획과 원본을 보존한다. 직접 동작하는 데모와 `demo` 상태, 쉬운 한글 소개, 세 단계 그림, 비교 그래프와 AI 제작 문구를 맞추고 위 영상 제작 절차를 따른다. `node video/produce.mjs`와 `node video/produce.mjs --check`에 배정한 ID만 넘긴다. 이 작업에서는 `--date`를 쓰지 않는다.
5. 빌드·테스트 후 `node scripts/verify-idea-pages.mjs 사이트주소`와 `node scripts/verify-demo-release.mjs --base 사이트주소 --screenshots` 뒤에 같은 ID들을 나열한다. 로컬에서 통과한 파일만 게시하고 운영 주소에서 두 검사를 반복한다. 결과에 따라 배정 파일의 상태를 갱신한다. 전체 통과 시에만 `status`를 `verified`로 바꾸고 커밋, 검증 시각, 확인한 개수와 링크를 기록한다.

## /pf sti hard gate
- `build 성공`만으로 review pass 처리하면 안 된다.
- 오늘 배치의 각 `p001~p008`에 대해 아래를 전부 확인해야 한다.
  - `prototypes/<id-...>/demo/index.html` 존재
  - `site/public/demos/<id>/index.html` 존재
  - public demo 파일이 prototype demo 파일과 byte-level로 동일하거나, 의도된 wrapper 구조인지 명시적으로 확인
  - demo 내용이 공용 placeholder/dashboard 템플릿이 아닌지 확인
  - Stitch ingest 배치라면 `demo/original/code.html` 또는 이에 준하는 원본 보존 artifact 존재 확인
  - Stitch ingest 배치라면 `assets/stitch-screen.png` 또는 동등한 preview artifact 존재 확인
  - `/d/<id>`와 `/p/<id>`에서 실제로 기대한 데모가 뜨는지 확인
  - 위 영상 검수 통과 및 프로젝트별 `site/public/previews/<id>/{poster.webp,preview.mp4,motion.mp4}`와 편집 소스가 커밋 대상에 포함됐는지 확인
- 아래 문자열/패턴이 보이면 무조건 fail로 본다.
  - `Realtime Snapshot`
  - `Active users`
  - `Conversion`
  - `Blockers`
  - 그날 8개 demo html이 서로 거의 동일한 공용 대시보드 템플릿인 경우
- `demo/index.html exists`만 보고 pass 처리하면 안 된다.
- zip 삭제는 위 hard gate가 모두 통과한 뒤에만 가능하다.
- push 보고 전에 반드시 `원본 보존 여부`와 `데모가 진짜로 맞는지`를 따로 한 줄로 명시한다.

## Incident memory
- 2026-04-23 incident: 오늘자 Stitch 배치가 정상 ingest처럼 보였지만, 실제로는 `p001~p004` 모두 공용 대시보드 placeholder html이 들어간 상태였다.
- 재발 방지 원칙: 파일 존재, build 성공, 경로 일치만으로 review pass를 내리지 않는다. 반드시 demo 내용 자체와 원본 보존 artifact까지 확인한다.

## Rule
PF는 단순 생성으로 끝내지 않고, **review 통과 후에만 완료**로 본다.

## Execution ownership
- `/pf sti`의 기본 실행 담당은 **멍멍이(Hermes)** 로 둔다.
- 이유: `/pf sti`는 zip 탐색, ingest, 검수, build, commit, push, cleanup까지 이어지는 반복 실행형 작업이라 전담 executor lane이 더 안전하다.
- 현재 채팅 세션은 기본적으로 다음 역할을 우선한다.
  - harness 규칙 보강
  - failure pattern 기록
  - review 기준 강화
  - operator-facing 보고와 예외 판단
- 예외적으로 현재 세션이 `/pf sti`를 직접 실행하더라도, Hermes executor가 수행한다고 가정한 수준의 hard gate를 반드시 그대로 적용해야 한다.
- 운영 원칙: `sti 실행`과 `sti 정책/검수 기준 관리`를 가능하면 분리한다.

## Ideation mix rule
- **쉬운 일상어 & 1초 직관성 규칙 (최우선):** 아이디어 제목, 한 줄 설명, 운영자 보고 문구는 초·중학생이 봐도 1초 만에 무슨 앱/사이트인지 알 수 있는 쉬운 일상 한국어로 쓴다. 추상적 비유어(`등대`, `릴레이`, `포켓`, `재판소`, `고해성사`, `퍽`, `휘슬`, `클로저`, `감사기`, `가드`), 번역투, 현학적 용어 조합은 금지한다.
- 기본 일일 배치(8개)는 `실전형/상업형 5~6개 + 재미/실험형 또는 현장형 2~3개`를 권장한다.
- 8개 프롬프트는 요약/추리기 없이 전부 운영자에게 전달하는 것을 기본 계약으로 한다.
- 여기서 재미/실험형은 즉시 수익화가 약해도 괜찮다. 대신 시각적 payoff, 공유성, 포트폴리오 매력, 혹은 새로운 톤 실험 가치가 있어야 한다.
- 운영자가 명시적으로 "전부 세일즈형" 또는 "전부 수익화형"을 요청한 날만 예외로 한다.
