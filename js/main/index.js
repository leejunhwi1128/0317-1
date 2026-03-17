// ==========================================
// 4. 앱 초기화 (최초 실행 지점)
// ==========================================

async function init() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const searchKeyword = urlParams.get("search");
    let initialQuery;

    if (searchKeyword) {
      initialQuery = searchKeyword;
      document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
      document.getElementById("myInput").value = searchKeyword;
    } else {
      initialQuery = document.querySelector(".tab-btn.active").getAttribute("data-query");
    }

    // api.js 및 events.js의 함수들 실행
    const books = await fetchBooks(initialQuery, 8);
    renderCards("card-container", books, initialQuery);

    setupApiSearch();
    setupTabs();
    loadHanKangBooks();
  } catch (e) {
    console.log("에러발생", e);
  }
}

// 모든 준비가 끝나면 초기화 함수를 호출
init();