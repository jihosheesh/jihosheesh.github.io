import { useEffect, useState } from "react";

// 주소의 #은 디자인과 프로젝트가 쓰므로, 구역 이동은 스크롤로 합니다.
export const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

// 지금 보이는 구역의 id
export function useSpy(ids, line = 0.4) {
  const [now, set] = useState(ids[0]);
  useEffect(() => {
    const on = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const hit = end ? ids.at(-1) : ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= innerHeight * line).at(-1);
      set(hit ?? ids[0]);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return now;
}
