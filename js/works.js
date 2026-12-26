/*
  작품 목록 — 작품을 추가할 때는 이 파일만 고치면 됩니다.

  1) works/ 폴더 안에 작품별 폴더를 만들고 이미지를 넣으세요. (예: works/jute-01/01.jpg)
  2) 아래 목록에 { ... } 블록 하나를 복사해서 내용을 바꾸세요.
     - slug   : 주소에 쓰일 영문 이름 (띄어쓰기 대신 -)  → /work?id=slug
     - year   : 연도 (숫자). 같은 연도끼리 자동으로 묶이고, 최신 연도가 위로 갑니다.
     - category : 분류 이름 (SIDEBAR_GROUP_BY를 "category"로 바꿨을 때 왼쪽 메뉴 묶음이 됩니다)
     - images : 첫 번째 이미지가 목록 화면의 대표 이미지가 됩니다.
                caption은 비워둬도 됩니다. (예: "앞면", "뒷면", "부분")
  3) 블록 사이에는 쉼표(,)를 꼭 넣으세요.
*/

/*
  왼쪽 메뉴의 Works 아래 작품 목록을 묶는 방식
  - "year"     : 연도별로 묶기 (2026 / 2025 ...)
  - "category" : 각 작품의 category 값으로 묶기 (예: "Solo Exhibitions", "Painting", "Textile")
*/
const SIDEBAR_GROUP_BY = "year";

// category로 묶을 때 메뉴에 나올 순서. 여기 없는 카테고리는 맨 뒤에 붙습니다.
const CATEGORY_ORDER = ["Painting", "Textile", "Exhibitions"];

const WORKS = [
    {
    slug: "nenio",
    category: "Painting",
    year: 2025,
    title: "〈네니오〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "246 × 205.5 cm",
    images: [
      { src: "works/nenio-01.jpg", caption: "" }
    ],
    text: ""
  },
    {
    slug: "poking",
    double: true,
    category: "Painting",
    year: 2025,
    title: "〈찌르거나 가만히 있거나〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "199 × 122.5 cm(double-sided)",
    images: [
      { src: "works/poking-01.png", caption: "" },
      { src: "works/poking-02.png", caption: "" }
    ],
    text: ""
  },
 {
    slug: "smile",
    double: true,
    category: "Painting",
    year: 2025,
    title: "〈smile〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "122.5 × 91.5 cm(double-sided)",
    images: [
      { src: "works/smile-01.png", caption: "" },
      { src: "works/smile-02.png", caption: "" }
    ],
    text: ""
  },
   {
    slug: "nothing",
    category: "Painting",
    year: 2025,
    title: "〈아무것도 이뤄내지 못했을 때〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "126 × 116 cm",
    images: [
      { src: "works/nothing.png", caption: "" }
    ],
    text: ""
  },
    {
    slug: "sibling",
    double: true,
    category: "Painting",
    year: 2024,
    title: "〈형제〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "91.5 × 122.5 cm(double-sided)",
    images: [
      { src: "works/sibling-01.jpg", caption: "", width: 60 },
      { src: "works/sibling-02.jpg", caption: "", width: 40 }
    ],
    text: ""
  },
      {
    slug: "princess",
    double: true,
    category: "Painting",
    year: 2024,
    title: "〈프린세스 메이커〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "122.5 × 91.5 cm(double-sided)",
    images: [
      { src: "works/princess-01.png", caption: "" },
      { src: "works/princess-02.png", caption: "" }
    ],
    text: ""
  },
        {
    slug: "cleangirl",
    category: "Painting",
    year: 2024,
    title: "〈깨끗한 여성〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "122.5 × 91.5 cm",
    images: [
      { src: "works/cleangirl.jpg", caption: "" }
    ],
    text: ""
  },
          {
    slug: "likefairy",
    category: "Painting",
    year: 2024,
    title: "〈선녀처럼〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "33 × 24.2 cm",
    images: [
      { src: "works/likefairy.jpg", caption: "" }
    ],
    text: ""
  },
            {
    slug: "shrimp",
    category: "Painting",
    year: 2024,
    title: "〈아쉬운 산책〉",
    titleEn: "",
    medium: "황마에 아크릴릭",
    mediumEn: "Acrylic on jute",
    size: "37 × 62 cm",
    images: [
      { src: "works/shrimp.jpg", caption: "" }
    ],
    text: ""
  },
  {
    slug: "kachi",
    category: "Painting",
    year: 2023,
    title: "〈자세히 들여다 본 까치〉",
    titleEn: "",
    medium: "황마에 수채 물감",
    mediumEn: "Watercolor on jute",
    size: "45.5 × 53 cm",
    images: [
      { src: "works/kachi.jpg", caption: "" }
    ],
    text: ""
  },
    {
    slug: "justdoit",
    category: "Painting",
    year: 2023,
    title: "〈그냥 해〉",
    titleEn: "",
    medium: "캔버스에 수채 물감",
    mediumEn: "Watercolor on jute",
    size: "40.9 × 53 cm",
    images: [
      { src: "works/justdoit.jpg", caption: "" }
    ],
    text: ""
  },
      {
    slug: "namu",
    category: "Painting",
    year: 2023,
    title: "〈벌레 먹은 나무에 엉덩이 세 번 붙이기〉",
    titleEn: "",
    medium: "캔버스에 유화 물감, 오일파스텔",
    mediumEn: "Oil, Oilpastel on jute",
    size: "100 × 72.7 cm",
    images: [
      { src: "works/namu.jpg", caption: "" }
    ],
    text: ""
  },
        {
    slug: "finger",
    category: "Painting",
    year: 2023,
    title: "〈눅눅한 손가락들〉",
    titleEn: "",
    medium: "종이에 수채 물감",
    mediumEn: "Watercolor on paper(Jangji)",
    size: "90.9 × 72.7 cm",
    images: [
      { src: "works/finger.jpg", caption: "" }
    ],
    text: ""
  },
          {
    slug: "thunder",
    category: "Painting",
    year: 2023,
    title: "〈맴도는 충돌〉",
    titleEn: "",
    medium: "종이에 유화 물감, 오일파스텔",
    mediumEn: "Oil, Oilpastel on paper(Jangji)",
    size: "90.9 × 65.1 cm",
    images: [
      { src: "works/thunder.jpg", caption: "" }
    ],
    text: ""
  },
            {
    slug: "raining",
    category: "Painting",
    year: 2023,
    title: "〈맴도는 충돌〉",
    titleEn: "",
    medium: "종이에 수채 물감, 연필",
    mediumEn: "Watercolor, Pencil on paper(Jangji)",
    size: "60.6 × 90.9 cm",
    images: [
      { src: "works/raining.jpg", caption: "" }
    ],
    text: ""
  },
              {
    slug: "palace",
    category: "Painting",
    year: 2023,
    title: "〈확신의 광장〉",
    titleEn: "",
    medium: "캔버스에 수채 물감",
    mediumEn: "Watercolor on canvas",
    size: "72.7 × 90.9 cm",
    images: [
      { src: "works/palace.jpg", caption: "" }
    ],
    text: ""
  },
                {
    slug: "papershadow",
    category: "Painting",
    year: 2023,
    title: "〈종이그림자방향실험〉",
    titleEn: "",
    medium: "패널에 수채 물감",
    mediumEn: "Watercolor on panel",
    size: "27.3 × 34.8 cm",
    images: [
      { src: "works/papershadow.jpg", caption: "" }
    ],
    text: ""
  },
                  {
    slug: "sadness",
    category: "Painting",
    year: 2023,
    title: "〈슬픔의 삼각형〉",
    titleEn: "",
    medium: "캔버스에 수채 물감",
    mediumEn: "Watercolor on canvas",
    size: "45.5 × 53 cm",
    images: [
      { src: "works/sadness.jpg", caption: "" }
    ],
    text: ""
  },
                    {
    slug: "meeting",
    category: "Painting",
    year: 2023,
    title: "〈우천시 행사 취소〉",
    titleEn: "",
    medium: "캔버스에 수채 물감, 연필",
    mediumEn: "Watercolor, Pencil on canvas",
    size: "41 × 52.5 cm",
    images: [
      { src: "works/meeting.jpg", caption: "" }
    ],
    text: ""
  },
                      {
    slug: "persimon",
    category: "Painting",
    year: 2023,
    title: "〈감 떨어지는 조명〉",
    titleEn: "",
    medium: "캔버스에 수채 물감",
    mediumEn: "Watercolor on canvas",
    size: "130.3 × 80.3 cm",
    images: [
      { src: "works/persimon.jpg", caption: "" }
    ],
    text: ""
  },
                        {
    slug: "soju",
    category: "Painting",
    year: 2023,
    title: "〈천사들의 소주잔〉",
    titleEn: "",
    medium: "캔버스에 수채 물감",
    mediumEn: "Watercolor on canvas",
    size: "64.5 × 50 cm",
    images: [
      { src: "works/soju.jpg", caption: "" }
    ],
    text: ""
  },
                          {
    slug: "goodgirl",
    category: "Painting",
    year: 2023,
    title: "〈착한 일 기차〉",
    titleEn: "",
    medium: "패널에 수채 물감, 오일파스텔, 유리타일",
    mediumEn: "Watercolor, Oilpastel, Glass on canvas",
    size: "36.5 × 51 cm",
    images: [
      { src: "works/goodgirl.jpg", caption: "" }
    ],
    text: ""
  },
];
