import { useEffect } from "react";
import useRoute from "./shared/route";
import { byId } from "./shared/derive";
import Editor from "./editor";

export default function App() {
  const [id, open] = useRoute();
  const project = byId[id];

  useEffect(() => {
    document.title = project ? `${project.title} | 신지호 포트폴리오` : "신지호 | 백엔드 개발자 포트폴리오";
  }, [project]);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.querySelector("main")?.focus(); }}>본문 바로가기</a>
      <Editor project={project} open={open} close={() => open("")} />
    </>
  );
}
