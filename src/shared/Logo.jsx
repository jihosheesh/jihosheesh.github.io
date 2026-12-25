import aws from "../assets/tech/aws.svg?raw";
import express from "../assets/tech/express.svg?raw";
import scikitlearn from "../assets/tech/scikitlearn.svg?raw";
import testcontainers from "../assets/tech/testcontainers.svg?raw";

// 검은색이 들어간 로고는 어두운 화면에서도 보이도록 글자 색을 따라간다.
const inline = { aws, express, scikitlearn, testcontainers };
// 배경이 투명한 공식 로고. 파일 이름이 곧 name이다.
const files = import.meta.glob(["../assets/tech/*.svg", "!**/aws.svg", "!**/express.svg", "!**/scikitlearn.svg", "!**/testcontainers.svg"], { eager: true, query: "?url", import: "default" });

export default function Logo({ name }) {
  if (inline[name]) return <i className="logo" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inline[name] }} />;
  return <img className="logo" src={files[`../assets/tech/${name}.svg`]} alt="" />;
}
