import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// 화면 이미지: [파일, 설명, 대체 문구, 가로 / 세로]. 누르면 크게 볼 수 있습니다.
// small은 휴대폰에서 대신 보여줄 이미지, now는 처음 화면에 보여 바로 불러올 이미지입니다.
export default function Shot({ image: [src, text, alt = "", ratio], small, className, now }) {
  const [open, setOpen] = useState(false);
  const [w, h] = ratio ? ratio.split("/") : [];
  // 가로로 넓은 화면은 잘리지 않고 한 화면에 다 보이도록 높이에 맞춥니다.
  const fit = w / h > 1.5 ? "fit" : "";
  return (
    <figure className={`shot ${fit} ${className || ""}`} style={ratio && { "--ratio": ratio }}>
      <button type="button" onClick={() => setOpen(true)}>
        <picture>
          {small && <source media="(max-width: 767px)" srcSet={small} />}
          <img src={src} alt={alt} loading={now ? "eager" : "lazy"} />
        </picture>
        <span className="zoom-in"><Icon name="zoom" size={18} /><span className="sr">크게 보기</span></span>
      </button>
      <figcaption>{text}</figcaption>
      {open && <Zoom src={src} text={text} alt={alt} wide={w / h > 1} onClose={() => setOpen(false)} />}
    </figure>
  );
}

// 이미지 전체가 화면에 들어오게 띄우고, 확대하면 움직이며 볼 수 있습니다.
// 프로젝트 창 안에서 열리므로, 닫기 이벤트가 바깥 창까지 전달되지 않게 막습니다.
// 휴대폰에서는 가로로 넓은 화면의 글자가 작아 확대한 상태로 엽니다.
function Zoom({ src, text, alt, wide, onClose }) {
  const ref = useRef(null);
  const view = useRef(null);
  const [full, setFull] = useState(() => wide && matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  // 확대했을 때 이미지 가운데부터 보여줍니다.
  useEffect(() => {
    const v = view.current;
    v.scrollTo({ left: (v.scrollWidth - v.clientWidth) / 2, top: (v.scrollHeight - v.clientHeight) / 2, behavior: "instant" });
  }, [full]);
  return (
    <dialog ref={ref} className={`zoom ${full ? "full" : ""}`} aria-label={text}
      onCancel={(e) => e.stopPropagation()}
      onClose={(e) => { e.stopPropagation(); onClose(); }}
      onClick={(e) => { e.stopPropagation(); if (!e.target.closest("img, button")) onClose(); }}>
      <div className="zoom-bar">
        <p>{text}</p>
        <button type="button" aria-pressed={full} onClick={() => setFull(!full)}>확대</button>
        <button type="button" aria-label="닫기" title="닫기" onClick={onClose}><Icon name="close" size={22} /></button>
      </div>
      <div ref={view} className="zoom-view" tabIndex="0"><img src={src} alt={alt} /></div>
    </dialog>
  );
}
