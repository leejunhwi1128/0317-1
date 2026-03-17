// ==========================================
// 1. UI 및 유틸리티 기능
// ==========================================

// [메인 배너 슬라이더 자동 전환 로직]
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(nextSlide, 5000);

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
