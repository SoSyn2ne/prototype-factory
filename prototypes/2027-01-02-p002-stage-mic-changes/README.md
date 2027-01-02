# 장면마다 켜고 끌 마이크 찾기

배우가 들어오고 나갈 때 이전 장면과 비교해 켜고 끌 마이크 번호를 알려 줘요.

[데모 열기](demo/index.html) · [소개와 영상](https://prototype-factory-ten.vercel.app/p/2027-01-02-p002) · [촬영 설정](../../video/miccue.json)

## 직접 해 보기

장면별 출연 표시 → 다음 장면 넘기기 → 바뀐 마이크 확인

1. 2장면에서 1·3·4·5번이 켜져 있다. 3장면으로 넘기면 3·5번은 그대로 남고 1·4번을 끈다. “켤 마이크 0개 · 끌 마이크 2개”가 보인다.
2. 다시 2장면을 보면 1장면의 1·3·5번에 4번만 추가된다. “켤 마이크 1개 · 끌 마이크 0개”가 보인다.
3. TXT에서 장면별 번호를 직접 읽고 3장면에 1·4번은 끄고 3·5번은 남기는지 본다.

배우별로 배정한 번호와 장면별 출연 명단을 비교한다. 대사별 음량, 실제 장비 상태와 마이크 교대는 다루지 않는다. 음향 담당자가 대본과 대조해야 한다.

## 왜 만들었나

대본에 배우가 들어오는 장면과 나가는 장면이 따로 적혀 있으면 누가 남는지 다시 세야 한다. 넘긴 순간에 손을 댈 번호만 찾기가 어렵다.

- [2024-01-19 입퇴장 표시](https://www.reddit.com/r/techtheatre/comments/19atksg/micchannel_on_and_off_list_template/) · 음향 담당자가 대본에서 1·3·5 등장, 4 합류 뒤 1·4 퇴장을 읽기 어려워 별도 표를 요청했다.
- [2025-11-10 학교극 마이크 배정](https://www.reddit.com/r/techtheatre/comments/1ooq9th/how_do_you_organize_what_actors_get_what_mics/) · 처음 배정을 맡은 사람이 가능한 조합을 찾았고 댓글에서는 배역별 출연 표와 엑셀을 제안했다.

2027년 1월 2일 확인한 사람들의 경험이다. 특정 고객의 시간 절약이나 향후 결제 의향은 측정하지 않았다.

## 수정과 검수

[설계](spec/prd.md) · [핵심 가정](spec/assumptions.md) · [중단 기준](spec/falsification.md) · [검수 순서](spec/qa-checklist.md) · [7일 유료 시험 가설](commercial.json)

화면과 계산은 `demo/index.html`에서, 소개 문구와 촬영할 동작은 `video/miccue.json`에서 수정한다. 저장소 루트에서 이 데모만 다시 만들고 확인할 수 있다.

```sh
node video/produce.mjs 2027-01-02-p002
node video/produce.mjs --check 2027-01-02-p002
```
