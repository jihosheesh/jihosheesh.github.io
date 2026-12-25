// 기기에서 '동작 줄이기'를 켠 사람에게는 부드러운 이동 대신 바로 이동합니다.
export const glide = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
