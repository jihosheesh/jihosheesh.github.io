import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import pdf from "../assets/resume.pdf";
import page1 from "../assets/resume-1.webp";
import page2 from "../assets/resume-2.webp";

// 이력서를 화면에서 바로 보여주고 PDF로 저장할 수 있게 합니다.
// 내려받기가 막힌 곳에 올릴 때는 VITE_PREVIEW=1로 빌드하면 저장 버튼이 빠집니다.
export default function Resume({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>{children}</button>
      {open && createPortal(<Paper onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function Paper({ onClose }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className="zoom paper" aria-label="이력서"
      onClose={onClose}
      onClick={(e) => { e.stopPropagation(); if (!e.target.closest("img, a, button")) onClose(); }}>
      <div className="zoom-bar">
        <p>이력서</p>
        {!import.meta.env.VITE_PREVIEW && <a href={pdf} download="신지호_이력서.pdf">PDF 저장</a>}
        <button type="button" aria-label="닫기" title="닫기" onClick={onClose}><Icon name="close" size={22} /></button>
      </div>
      <div className="zoom-view" tabIndex="0">
        <img src={page1} width="1240" height="1754" alt="신지호 이력서 1쪽. 인적사항, 학력, 교육, 경력, 자격증, 수상, 대외 활동" />
        <img src={page2} width="1240" height="1754" alt="신지호 이력서 2쪽. 보유 기술과 프로젝트 6개" />
      </div>
    </dialog>
  );
}
