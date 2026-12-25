import Icon from "./Icon";

// 경력 이름 왼쪽에 놓는 표시. 로고나 사진이 있으면 그 이미지를, 없으면 같은 크기 칸에 아이콘을 보여줍니다.
export default function Mark({ logo }) {
  if (typeof logo === "string") return <span className="mark sign"><Icon name={logo} size={24} /></span>;
  return <img className={`mark ${logo[2] ? "photo" : ""}`} src={logo[0]} alt={logo[1]} />;
}
