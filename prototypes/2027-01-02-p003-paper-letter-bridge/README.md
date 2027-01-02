# 종이를 오리면 떨어질 글자 속 찾기

종이에서 글자를 오려 낼 때 떨어질 부분을 찾고 가느다란 선으로 이어 봐요.

[데모 열기](demo/index.html) · [소개와 영상](https://prototype-factory-ten.vercel.app/p/2027-01-02-p003) · [촬영 설정](../../video/paperjoins.json)

## 직접 해 보기

글자 모양 고르기 → 떨어질 곳 잇기 → 종이 도안 저장

1. ㅂ 안쪽의 두 조각은 각각 종이 바깥 테두리까지 길이 끊겨 있다. 두 곳에 하나씩 종이를 남기면 두 조각 모두 이어진다. “떨어질 조각 0개 · 붙은 조각 2개”가 보인다.
2. 연결한 두 곳을 되돌리면 안쪽이 위아래로 각각 하나씩 분리된다. “떨어질 조각 2개 · 붙은 조각 0개”가 보인다.
3. PNG를 내려받아 두 연결선이 보이는지, 종이 바깥과 이어지는지 확인한다.

격자에서 상하좌우로 이어진 길만 확인한다. 종이의 두께나 잘 찢어지는 방향은 계산하지 않는다. 출력 후 강사가 직접 오려 보고 연결 폭을 결정한다.

## 왜 만들었나

글자의 테두리를 따라 모두 오리면 안쪽 종이가 따로 떨어진다. 줄을 남길 곳을 놓치면 이미 오린 본을 다시 만들게 된다.

- [2024-02-05 글자 안쪽 잇기](https://www.reddit.com/r/Inkscape/comments/1ajdh8q) · 글자를 선으로 바꾸고 사각형을 겹친 뒤 두 번에 걸쳐 O를 연결했다. 다른 글자는 잘 안 됐다.
- [2026-10-01 끊긴 안쪽 확인 도구](https://www.reddit.com/r/stencils/comments/1wv9byw/i_built_stencil_it_to_catch_floating_islands/) · 제작자가 여러 사이트를 시도하고 가운데가 떨어지는 조각을 표시하는 도구를 만들었다. 비슷한 도구가 이미 있다.

2027년 1월 2일 확인한 사람들의 경험이다. 특정 고객의 시간 절약이나 향후 결제 의향은 측정하지 않았다.

## 수정과 검수

[설계](spec/prd.md) · [핵심 가정](spec/assumptions.md) · [중단 기준](spec/falsification.md) · [검수 순서](spec/qa-checklist.md) · [7일 유료 시험 가설](commercial.json)

화면과 계산은 `demo/index.html`에서, 소개 문구와 촬영할 동작은 `video/paperjoins.json`에서 수정한다. 저장소 루트에서 이 데모만 다시 만들고 확인할 수 있다.

```sh
node video/produce.mjs 2027-01-02-p003
node video/produce.mjs --check 2027-01-02-p003
```
