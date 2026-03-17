// ==========================================
// 1. 유틸리티 및 연관(추천) 도서 호출/렌더링
// ==========================================

// [카카오 API 고화질 썸네일 추출 유틸리티]
function getHighResImageUrl(thumbnailUrl) {
  if (!thumbnailUrl) return "";
  try {
    const urlObj = new URL(thumbnailUrl);
    if (urlObj.searchParams.has("fname")) {
      return urlObj.searchParams.get("fname");
    }
  } catch (error) {
    console.error("URL 파싱 에러:", error);
  }
  return thumbnailUrl.replace("R120x174", "R500x500");
}

// [연관 도서 데이터 호출 함수]
async function fetchRelatedBooks(query, currentIsbn, currentTitle) {
  try {
    const targetType = query === "한강" ? "person" : "title";
    const fetchSize = query === "한강" ? 15 : 8;

    const params = new URLSearchParams({ target: targetType, query: query, size: fetchSize });
    const res = await fetch(`https://dapi.kakao.com/v3/search/book?${params}`, {
      headers: { Authorization: "KakaoAK c8ffc3ab6fd3e90abbd76c604e685526" },
    });

    if (!res.ok) throw new Error("API 연동 에러");
    const data = await res.json();
    const docs = data.documents || [];

    const filteredBooks = docs.filter((b) => b.isbn !== currentIsbn && b.title !== currentTitle);
    filteredBooks.sort(() => Math.random() - 0.5);
    const finalBooks = filteredBooks.slice(0, 4);

    renderRelatedCards("related-container", finalBooks, query);
  } catch (error) {
    console.log("추천 도서 로드 에러:", error);
  }
}

// [추천 도서 화면 렌더링 함수]
function renderRelatedCards(containerId, books, query) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  books.forEach((b) => {
    const highResThumbnail = getHighResImageUrl(b.thumbnail);
    const div = document.createElement("div");
    div.className = "box";
    div.innerHTML = `
      <img src="${highResThumbnail}" alt="${b.title}" class="book-cover" style="cursor: pointer;">
      <h3>${b.title}</h3>
      <h6>${Array.isArray(b.authors) ? b.authors.join(", ") : b.authors}</h6>
      <p>${b.contents}</p>
      <button type="button" class="detail-btn">자세히 보기</button>
    `;

    const goToDetail = () => {
      b.highResThumbnail = highResThumbnail;
      b.searchCategory = query;
      localStorage.setItem("selectedBook", JSON.stringify(b));
      location.href = "detail.html";
    };

    div.querySelector(".book-cover").addEventListener("click", goToDetail);
    div.querySelector(".detail-btn").addEventListener("click", goToDetail);

    container.appendChild(div);
  });
}