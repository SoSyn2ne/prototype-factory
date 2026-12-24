# 다 같이 외식 메뉴 고르기

못 먹는 음식과 먹고 싶은 양, 예산을 익명으로 모아 함께 시킬 메뉴와 각자 먹을 메뉴를 정해요.

[소개와 영상](https://prototype-factory-ten.vercel.app/p/2026-10-23-p001) · [데모 직접 해 보기](demo/index.html) · [영상 편집 설정](../../video/supper.json) · [기획 문서](spec/)

식사 조건 익명 입력 → 함께 먹을 메뉴 선택 → 개인 메뉴 정하기

한 기기를 네 명이 돌려 가며 메뉴와 양, 예산을 정해요. ‘새우 빼기’를 누르면 해물파전이 감자전으로 바뀌고 총액이 48,000원에서 44,000원으로 줄어요. 주문표를 복사할 수 있고 실제 주문은 전송하지 않아요.

## 처음 기획한 화면

- Prototype type: practical-commercial
- Market: Korea
- Design profile: premium-editorial
- Theme: 외로움 — belonging without silently sacrificing appetite or doing all the table labor.

## Target user

Korean family groups, mixed-preference friends, foreign residents, and barbecue restaurants.

## Key UX

each diner privately taps avoid, crave, appetite, budget, and willingness to grill/refill; all reveal at once into a table map with individual exceptions and short role rotations.

## Required UI sections

- table join
- sealed diner chips
- private preference sheet
- simultaneous reveal
- shared/personal plate composer
- budget split
- grill/refill rotation
- conflict state
- final table card.

## Source signals

- S01: https://www.reddit.com/r/Living_in_Korea/comments/1xci38i/going_out_to_eat_in_korea_is_so_much_work/ — Shared-meal etiquette, appetite compromise, and table-labor discussion.

## Development start prompt

Build a tabletop companion with four mocked diners, private preference states, synchronized reveal, shared-versus-personal dish composition, budget split, rotating grill/refill roles, one conflict resolution, and a shareable table agreement. Do not build a restaurant discovery or menu analytics dashboard.

## Stitch prompt

Create a responsive Korean tabletop companion called “한상 눈치해제” for families, mixed-preference friends, foreign residents, and Korean barbecue restaurants. The observed pull is social: diners report eating less than they want while one person orders, grills, cuts, and refills for everyone. Open on an elegant empty round table with four sealed diner chips and one sentence: “또 한 명이 다 굽고, 한 명은 덜 먹나요?” Each diner privately chooses foods to avoid, one craving, appetite size, budget comfort, and whether they can grill or refill. Flip all chips together after 20 seconds, then compose shared dishes, personal exceptions, a fair budget split, and short rotating table roles. Show allergy conflict, abstention, unequal budget, no-shared-dish, and late-join states. Required sections: join, private chips, synchronized reveal, shared/personal plate map, budget, role rotation, conflict resolution, and final table card. Emotional pressure: belonging without hunger, shame, or invisible labor. Design direction: use the premium-editorial profile with warm paper, deep charcoal type, one muted persimmon accent, refined plate-like cards, 44px controls, gentle reveal motion, and no restaurant-discovery grid or analytics dashboard.
