// ==========================================
// 2. 카카오 도서 API 통신 및 화면 그리기
// ==========================================

// [서버에서 책 데이터 가져오기]
async function fetchBooks(query, size = 8) {
  const params = new URLSearchParams({ target: "title", query, size });
  const res = await fetch(`https://dapi.kakao.com/v3/search/book?${params}`, {
    headers: { Authorization: "KakaoAK c8ffc3ab6fd3e90abbd76c604e685526" },
  });
  if (!res.ok) throw new Error(`HTTP 오류! 상태 코드: ${res.status}`);
  const data = await res.json();
  return data.documents || [];
}

// [책 데이터 1개를 HTML 카드 형태로 만들기]
function BookCard(book, query) {
  const {
    thumbnail = "",
    title = "제목 없음",
    authors = [],
    contents = "",
  } = book || {};
  // ui.js에 있는 함수 사용
  const highResThumbnail = getHighResImageUrl(thumbnail);

  const div = document.createElement("div");
  div.className = "box";
  div.innerHTML = `
    <img src="${highResThumbnail}" alt="${title}" class="book-cover" style="cursor: pointer;">
    <h3>${title}</h3>
    <h6>${Array.isArray(authors) ? authors.join(", ") : authors}</h6>
    <p>${contents}</p>
    <button type="button" class="detail-btn">자세히 보기</button>
  `;

  const goToDetail = () => {
    book.highResThumbnail = highResThumbnail;
    book.searchCategory = query;
    localStorage.setItem("selectedBook", JSON.stringify(book));
    location.href = "detail.html";
  };

  div.querySelector(".book-cover").addEventListener("click", goToDetail);
  div.querySelector(".detail-btn").addEventListener("click", goToDetail);

  return div;
}

// [생성된 여러 개의 카드를 화면에 꽂아 넣기]
function renderCards(containerId, books, query) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  books.forEach((b) => container.appendChild(BookCard(b, query)));
}
