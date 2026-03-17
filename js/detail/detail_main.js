// ==========================================
// 3. 앱 초기화 및 도서 상세 화면 렌더링
// ==========================================

function initDetail() {
  window.scrollTo(0, 0);

  const storedBookStr = localStorage.getItem("selectedBook");

  if (!storedBookStr) {
    alert("잘못된 접근입니다. 메인 페이지로 이동합니다.");
    location.href = "index.html"; 
    return; 
  } 

  const book = JSON.parse(storedBookStr);
  const container = document.getElementById("detail-content");

  const authorText = Array.isArray(book.authors) ? book.authors.join(", ") : book.authors;
  const priceText = book.sale_price > 0 ? book.sale_price.toLocaleString() + "원" : "가격 정보 없음"; 
  const publisher = book.publisher || "출판사 정보 없음";
  const pubDate = book.datetime ? book.datetime.substring(0, 10) : "";
  const currentCategory = book.searchCategory || "한국문학";

  // --- 카테고리별 감성 문구 (명언 슬라이더용) ---
  const quotesData = {
    "한국문학": [
      { text: "문학은 시대를 비추는 거울이며, 우리의 삶을 어루만지는 손길입니다.", author: "한국문학의 울림" },
      { text: "가장 한국적인 정서가 가장 깊은 여운을 만들어냅니다.", author: "한국문학의 울림" },
      { text: "우리 말과 글로 빚어낸 아름다운 문장들을 당신의 마음에 전합니다.", author: "한국문학의 울림" }
    ],
    "인공지능": [
      { text: "기술의 발전은 인간의 상상력을 현실로 만드는 과정입니다.", author: "AI 인사이트" },
      { text: "데이터라는 새로운 언어로 미래의 해답을 읽어보세요.", author: "AI 인사이트" },
      { text: "인간과 인공지능이 함께 그려가는 새로운 지식의 지평선.", author: "AI 인사이트" }
    ],
    "힐링 에세이": [
      { text: "잠시 쉬어가도 괜찮아요. 당신의 속도대로 걸어가면 됩니다.", author: "마음의 쉼표" },
      { text: "지친 하루의 끝, 이 문장들이 당신을 꼭 안아주기를 바랍니다.", author: "마음의 쉼표" },
      { text: "가끔은 하늘을 올려다볼 수 있는 마음의 여유를 가져보세요.", author: "마음의 쉼표" }
    ],
    "한강": [
      { text: "상처를 직시하는 용기, 그것이 곧 치유의 시작입니다.", author: "이달의 작가" },
      { text: "인간의 가장 깊은 곳을 찌르는 섬세하고도 강렬한 문체.", author: "이달의 작가" },
      { text: "문학이 고통을 어떻게 위로할 수 있는지 보여주는 깊은 시선.", author: "이달의 작가" }
    ]
  };

  const targetQuotes = quotesData[currentCategory] || quotesData["한국문학"];
  let quotesHtml = `<div class="quote-slider-wrap" id="quote-slider">`;
  targetQuotes.forEach((q, idx) => {
    quotesHtml += `
      <div class="quote-slide ${idx === 0 ? 'active' : ''}">
        "${q.text}"
        <span class="quote-author">- ${q.author} -</span>
      </div>
    `;
  });
  quotesHtml += `</div>`;


  // --- [추가됨] 하단 기획전/이벤트 데이터 (사진과 동일한 내용) ---
  const eventsData = [
    {
      title: "백온유 『약속의 세대』 출간 기념 이벤트 - 패브릭 북슬리브",
      date: "2026.03.16. ~ 2026.06.30.",
      imgUrl: "img/p-1.png" // 실제 이미지 경로로 수정 필요
    },
    {
      title: "[기획전] 2026 볼로냐 라가치상 수상작 : 축하 댓글 YES포인트 & 미니 키링백",
      date: "2026.03.11. ~ 2026.04.16.",
      imgUrl: "img/p-2.jpg" // 실제 이미지 경로로 수정 필요
    },
    {
      title: "[2026 젊은 작가] 봄을 여는 3개의 시(詩)선 - 고선경, 신이인, 유선혜",
      date: "2026.03.16. ~ 2026.04.30.",
      imgUrl: "img/p-3.jpg" // 실제 이미지 경로로 수정 필요
    },
    {
      title: "조선왕조 500년, 가장 비극적이었던 왕 단종",
      date: "2026.03.06. ~ 2026.04.23.",
      imgUrl: "img/p-4.jpg" // 실제 이미지 경로로 수정 필요
    },
    {
      title: "3월 8일 세계 여성의 날",
      date: "2026.03.06. ~ 2026.03.31.",
      imgUrl: "img/p-5.jpg" // 실제 이미지 경로로 수정 필요
    },
    {
      title: "[소설/시/에세이] 다가오는 초록, 문학 읽기 좋은 봄",
      date: "2026.02.26. ~ 2026.04.30.",
      imgUrl: "img/p-6.jpg" // 실제 이미지 경로로 수정 필요
    }
  ];

  let eventsHtml = `<div class="event-section"><h2 class="section-title">이달의 기획전 및 이벤트</h2><div class="event-grid">`;
  eventsData.forEach(ev => {
    eventsHtml += `
      <div class="event-card" onclick="location.href='index.html'">
        <div class="event-img-wrap">
          <img src="${ev.imgUrl}" alt="${ev.title}">
        </div>
        <div class="event-title">${ev.title}</div>
        <div class="event-date">${ev.date}</div>
      </div>
    `;
  });
  eventsHtml += `</div></div>`;


  // --- 화면 렌더링 ---
  container.innerHTML = `
    <div class="detail-top">
      <div class="detail-img"><img src="${book.highResThumbnail}" alt="${book.title}"></div>
      <div class="detail-info">
        <span class="badge">도서 상세</span>
        <h1 class="title">${book.title}</h1>
        <p class="authors">${authorText} 지음</p>
        <div class="info-row"><span class="label">출판사</span><span class="value">${publisher}</span></div>
        <div class="info-row"><span class="label">출간일</span><span class="value">${pubDate}</span></div>
        <div class="info-row"><span class="label">판매가</span><span class="value price-value">${priceText}</span></div>
        <div class="btn-wrap">
          <button class="btn-cart" onclick="alert('장바구니에 담겼습니다!')">장바구니 담기</button>
          <button class="btn-buy" onclick="alert('결제 페이지로 이동합니다.')">바로 구매</button>
        </div>
      </div>
    </div>
    
    <div class="detail-bottom">
      <h2 class="section-title">책 소개</h2>
      <div class="content-box">
        ${book.contents ? book.contents : "<div class='empty-notice'>제공된 상세 소개가 없습니다.</div>"}
      </div>

      <div class="review-section">
        <h2 class="section-title">독자 리뷰</h2>
        <div class="review-list">
          <div class="review-item">
            <div class="review-header">
              <div class="review-author-wrap">
                <span class="review-author">김**</span>
                <span class="review-stars">★★★★★</span>
              </div>
              <span class="review-date">2026.03.12</span>
            </div>
            <p class="review-text">정말 시간 가는 줄 모르고 읽었습니다. 기대 이상으로 내용이 알차고 배울 점이 많아서 주변에도 적극 추천하고 싶어요!</p>
          </div>
          <div class="review-item">
            <div class="review-header">
              <div class="review-author-wrap">
                <span class="review-author">이**</span>
                <span class="review-stars">★★★★☆</span>
              </div>
              <span class="review-date">2026.02.28</span>
            </div>
            <p class="review-text">전반적으로 흥미로운 주제를 다루고 있어서 좋았습니다. 약간 아쉬운 부분도 있지만 충분히 소장할 만한 가치가 있는 책이네요.</p>
          </div>
        </div>

        ${quotesHtml}

        ${eventsHtml}
      </div>
    </div>
  `;

  // --- 명언 슬라이더 자동 전환 로직 ---
  function startQuoteSlider() {
    const slides = document.querySelectorAll('#quote-slider .quote-slide');
    if (slides.length <= 1) return; 

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 4500); 
  }

  // --- 추천 도서 영역 제목 세팅 ---
  if (currentCategory === "한강") {
    document.getElementById("related-title").innerText = `📖 '한강' 작가의 다른 추천 도서`;
  } else {
    let displayCategoryName = currentCategory;
    if (currentCategory === "인공지능") displayCategoryName = "AI";
    if (currentCategory === "힐링 에세이") displayCategoryName = "쉼";
    document.getElementById("related-title").innerText = `'${displayCategoryName}' 관련 추천 도서`;
  }

  // 함수 실행
  fetchRelatedBooks(currentCategory, book.isbn, book.title);
  setupDetailSearch();
  startQuoteSlider();
}

initDetail();