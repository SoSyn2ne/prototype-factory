const courses = [
  {
    route: "동네 빵집 → 공원 피크닉",
    duration: "1시간 30분",
    tip: "서로 좋아할 빵을 하나씩 골라 공원 벤치에서 나눠 먹어요.",
    items: [["빵 2개", 8000], ["음료 2잔", 4000]],
  },
  {
    route: "사진관 → 분식집",
    duration: "1시간",
    tip: "둘이 제일 웃긴 표정으로 사진을 찍고 떡볶이를 나눠 먹어요.",
    items: [["네 컷 사진 2장", 5000], ["떡볶이와 튀김", 10000]],
  },
  {
    route: "중고 서점 → 카페",
    duration: "2시간",
    tip: "상대에게 어울리는 책 한 권을 골라 첫 장을 읽어 줘요.",
    items: [["중고 책 2권", 16000], ["커피 2잔", 9000]],
  },
  {
    route: "시장 간식 → 하천 산책",
    duration: "1시간",
    tip: "시장 골목에서 간식을 하나씩 사서 물가를 따라 걸어요.",
    items: [["꽈배기 2개", 3000], ["하천 산책", 0]],
  },
  {
    route: "동네 산책 → 사진전",
    duration: "45분",
    tip: "같은 색 물건을 세 개씩 찍고 휴대폰으로 작은 사진전을 열어요.",
    items: [["동네 산책", 0], ["사진 감상", 0]],
  },
  {
    route: "도서관 → 한 줄 편지",
    duration: "1시간",
    tip: "각자 시집에서 마음에 드는 구절을 골라 문자로 주고받아요.",
    items: [["도서관 열람", 0], ["서로에게 편지 쓰기", 0]],
  },
];

const budget = document.querySelector("#budget");
const ticket = document.querySelector("#ticket");
const welcome = document.querySelector("#welcome");
const button = document.querySelector("#roll span");
const won = amount => amount.toLocaleString("ko-KR") + "원";
const cost = course => course.items.reduce((sum, [, price]) => sum + price, 0);
let previous;

budget.addEventListener("input", () => {
  ticket.hidden = true;
  welcome.hidden = false;
  button.textContent = "주사위 굴리기";
  previous = undefined;
});

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const limit = budget.valueAsNumber;
  const options = courses.filter(course => course !== previous && cost(course) <= limit);
  const course = previous ? options[Math.floor(Math.random() * options.length)] : options[0];
  previous = course;

  document.querySelector("#route").textContent = course.route;
  document.querySelector("#duration").textContent = course.duration;
  document.querySelector("#tip").textContent = course.tip;
  ticket.querySelector("ul").replaceChildren(...course.items.map(([label, price]) => {
    const item = document.createElement("li");
    const amount = document.createElement("b");
    amount.textContent = won(price);
    item.append(label, amount);
    return item;
  }));
  document.querySelector("#cost").textContent = won(cost(course));
  document.querySelector("#left").textContent = won(limit - cost(course));
  button.textContent = "다시 굴리기";
  welcome.hidden = true;
  ticket.hidden = false;
});
