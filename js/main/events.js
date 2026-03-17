// ==========================================
// 3. 사용자 이벤트 제어 (검색창, 탭 클릭 등)
// ==========================================

// [검색 기능 설정]
function setupApiSearch() {
  const input = document.getElementById("myInput");
  const searchBtn = document.getElementById("searchBtn");

  const executeSearch = async () => {
    const keyword = input.value.trim();
    if (!keyword) return alert("검색어를 입력해주세요!");

    try {
      // api.js에 있는 함수들 사용
      const books = await fetchBooks(keyword, 8);
      if (books.length === 0) return alert("검색 결과가 없습니다.");

      renderCards("card-container", books, keyword);
      document
        .querySelectorAll(".tab-btn")
        .forEach((btn) => btn.classList.remove("active"));
    } catch (error) {
      console.log("검색 에러:", error);
    }
  };

  searchBtn.addEventListener("click", executeSearch);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") executeSearch();
  });
}

// [카테고리 탭 동작 설정]
function setupTabs() {
  const allTabs = document.querySelectorAll(".tab-btn, .gnb-tab");

  allTabs.forEach((tab) => {
    tab.addEventListener("click", async (e) => {
      e.preventDefault();
      const query = e.currentTarget.getAttribute("data-query");
      if (!query) return;

      const middleTabs = document.querySelectorAll(".tab-btn");
      middleTabs.forEach((t) => t.classList.remove("active"));
      const matchingTab = document.querySelector(
        `.tab-btn[data-query="${query}"]`,
      );
      if (matchingTab) matchingTab.classList.add("active");

      try {
        const books = await fetchBooks(query, 8);
        renderCards("card-container", books, query);
        document.getElementById("myInput").value = "";
      } catch (error) {
        console.log("에러발생", error);
      }
    });
  });
}

// [하단 '한강' 작가 섹션 로딩]
async function loadHanKangBooks() {
  try {
    const params = new URLSearchParams({
      target: "person",
      query: "한강",
      size: 12,
    });
    const res = await fetch(`https://dapi.kakao.com/v3/search/book?${params}`, {
      headers: { Authorization: "KakaoAK c8ffc3ab6fd3e90abbd76c604e685526" },
    });
    if (!res.ok) throw new Error("API 연동 에러");
    const data = await res.json();

    renderCards("han-kang-container", data.documents || [], "한강");
  } catch (error) {
    console.log("한강 작가 도서 로드 에러:", error);
  }
}
