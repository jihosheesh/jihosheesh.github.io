import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { about, me, projects } from "../data";

// 간단한 명령만 받는 터미널
export default function Terminal({ open, home, onClose }) {
  const [lines, setLines] = useState(["help를 입력하면 사용할 수 있는 명령을 볼 수 있습니다."]);
  const [text, setText] = useState("");
  const end = useRef(null);
  useEffect(() => { end.current.scrollIntoView({ block: "nearest" }); }, [lines]);

  const run = (e) => {
    e.preventDefault();
    const [cmd, arg = ""] = text.trim().split(/\s+/);
    setText("");
    if (!cmd) return;
    if (cmd === "clear") { setLines([]); return; }
    const answer = {
      help: () => ["ls  프로젝트 목록", "open 이름  프로젝트 열기 (예: open skope)", "home  처음 화면으로", "whoami  소개", "contact  연락처", "clear  지우기"],
      ls: () => projects.map((p) => `${p.id.padEnd(12)}${p.title}`),
      open: () => {
        const p = projects.find((x) => x.id === arg.toLowerCase() || x.title === arg);
        if (!p) return ["찾을 수 없는 프로젝트입니다. ls로 이름을 확인해 주세요."];
        open(p.id);
        return [`${p.title}을(를) 열었습니다.`];
      },
      home: () => { home(); return ["처음 화면으로 이동했습니다."]; },
      whoami: () => about,
      contact: () => [me.email, me.github],
    }[cmd];
    setLines((l) => [...l, `$ ${cmd} ${arg}`, ...(answer ? answer() : [`없는 명령입니다: ${cmd}`])]);
  };

  return (
    <section className="terminal" aria-label="터미널">
      <header><b>터미널</b><button type="button" aria-label="터미널 닫기" onClick={onClose}><X size={16} /></button></header>
      <div>
        {lines.map((l, i) => <p key={i}>{l}</p>)}
        <form onSubmit={run} ref={end}><label htmlFor="cmd">jiho ~ $</label><input id="cmd" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck="false" autoFocus /></form>
      </div>
    </section>
  );
}
