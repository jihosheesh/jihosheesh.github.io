// data.js의 내용을 화면에서 쓰는 형태로 정리합니다.
import { projects } from "../data";

export const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
export const main = projects.filter((p) => p.main);
export const course = projects.filter((p) => !p.main);

export const partOf = ({ project, part }) => {
  const p = byId[project];
  return { p, x: p.parts.find((y) => y.id === part) };
};

// 문제 한 줄, 해결 한 줄
const plain = (t) => t.replaceAll("**", "");
export const summary = (x) => {
  if (x.list) return x.list[0].map(plain);
  const row = (...keys) => x.rows.find(([k]) => keys.includes(k))?.[1];
  return [row("문제", "원인", "배경", "결과") ?? x.rows[0][1], row("해결", "구현", "검증", "개인 분석", "배운 점") ?? x.rows.at(-1)[1]].map(plain);
};
