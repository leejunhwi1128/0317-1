// ==========================================
// 2. 상세 페이지 전용 검색 기능
// ==========================================

function setupDetailSearch() {
  const detailSearchInput = document.getElementById("myInput");
  const detailSearchBtn = document.getElementById("searchBtn");

  function executeDetailSearch() {
    const keyword = detailSearchInput.value.trim(); 
    if (!keyword) {
      alert("검색어를 입력해주세요!");
      return;
    }
    location.href = `index.html?search=${encodeURIComponent(keyword)}`;
  }

  detailSearchBtn.addEventListener("click", executeDetailSearch);
  detailSearchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") executeDetailSearch();
  });
}