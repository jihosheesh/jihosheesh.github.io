import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Braces, ChevronDown, ChevronRight, Files, FolderOpen, GitBranch, NotebookText, PanelBottom, PanelLeft, Pause, Play, Search, SquareCode, X } from "lucide-react";
import { about, cases, certs, history, mainSkills, me, projects, skills } from "../data";
import { course, main, partOf, summary } from "../shared/derive";
import Project, { Cover } from "../shared/Project";
import Icon from "../shared/Icon";
import Logo from "../shared/Logo";
import Resume from "../shared/Resume";
import { glide } from "../shared/motion";
import Mark from "../shared/Mark";
import Pixel from "../shared/Pixel";
import photo from "../assets/photo.webp";
import Terminal from "./Terminal";
import "@fontsource/vt323/latin-400.css";
import "../shared/pixel-font.css";
import "./style.css";

const sections = [
  { id: "career", name: "경력 및 교육", color: "#e8ab4f" },
  { id: "projects", name: "프로젝트", color: "#5a9de6" },
  { id: "course", name: "교육 과정", color: "#8bb955" },
  { id: "cases", name: "트러블슈팅", color: "#9a78cf" },
  { id: "skills", name: "기술 스택", color: "#e8794f" },
];

// 별 위치는 항상 같게 나오도록 식으로 만듭니다.
const stars = Array.from({ length: 90 }, (_, i) => ({ left: `${(i * 61.8 + 7) % 100}%`, top: `${(i * 37.3 + i * i * 0.7) % 100}%`, animationDelay: `${(i % 7) * 0.6}s` }));

const File = ({ color }) => (
  <svg className="file" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h7l3 3v11H3z" fill={color} /><path d="M5.5 8h5M5.5 11h3.5" stroke="#191a1b" strokeWidth="1.4" /></svg>
);

function Card({ p, open }) {
  return (
    <article className="card">
      <header><h3>{p.title} <span>| {p.sub || p.short}</span></h3><em>{p.kind}</em><em>{p.team.split(" ")[0]}</em><time>{p.period}</time></header>
      {(p.link || p.repo) && <p className="url"><Icon name={p.repo ? "github" : "open"} size={16} /><a href={p.link || p.repo} target="_blank" rel="noreferrer" title="새 창 열림">{p.link || p.repo}</a></p>}
      <div className="cols">
        <div><Cover p={p} /><div className="screens">{p.screens.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}</div><p className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</p></div>
        <ul><li>{p.line}</li><li>진행 배경: {p.why}</li><li>담당 역할: {p.role}</li>{p.does.map(([t, subs]) => <li key={t}>{t}<ul>{subs.map((x) => <li key={x}>{x}</li>)}</ul></li>)}</ul>
      </div>
      <ul className="more">{p.parts.filter((x) => !p.top || p.top.includes(x.id)).map((x) => <li key={x.id}><NotebookText size={15} /><a href={`#${p.id}`} onClick={() => open(p.id)}>{x.title}</a></li>)}</ul>
    </article>
  );
}

const Head = ({ id, name, pet }) => <h2 id={id}><ChevronRight size={20} />{name}<i />{pet && <Pixel name="cat" size={40} className="pet" />}</h2>;

// 화면이 좁으면 파일 목록이 본문 위에 겹쳐 열립니다.
const narrow = () => innerWidth < 1024;

export default function Editor({ project, open, close }) {
  const scroller = useRef(null);
  const [now, setNow] = useState("");
  const [side, setSide] = useState(() => (narrow() ? "" : "files"));
  const [panel, setPanel] = useState(false);
  const [query, setQuery] = useState("");
  const [files, setFiles] = useState([]);
  const [still, setStill] = useState(false);
  const tabs = useRef(null);
  const first = useRef(true);

  // 연 프로젝트는 탭으로 남습니다.
  useEffect(() => {
    if (project) setFiles((f) => (f.includes(project) ? f : [...f, project].slice(-3)));
    scroller.current.scrollTop = 0;
    // 누른 링크가 화면에서 사라졌으면 초점을 새 본문으로 옮깁니다.
    if (!first.current && document.activeElement === document.body) scroller.current.focus({ preventScroll: true });
    first.current = false;
  }, [project]);

  // 탭이 화면보다 많으면 지금 보는 탭이 보이도록 옆으로 옮깁니다.
  useEffect(() => {
    const bar = tabs.current;
    const on = bar.querySelector(".on");
    if (on) bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2, behavior: glide() });
  }, [project, now, files]);

  useEffect(() => {
    if (project) return undefined;
    const root = scroller.current;
    const on = () => {
      const y = root.scrollTop + 160;
      const hit = sections.filter((s) => root.querySelector(`#${s.id}`)?.offsetTop <= y).at(-1);
      setNow(hit?.id ?? "");
    };
    on();
    root.addEventListener("scroll", on, { passive: true });
    return () => root.removeEventListener("scroll", on);
  }, [project]);

  const move = (id) => {
    if (narrow()) setSide("");
    if (project) close();
    setTimeout(() => {
      const root = scroller.current;
      root.scrollTo({ top: id ? root.querySelector(`#${id}`).offsetTop - 24 : 0, behavior: glide() });
    }, project ? 80 : 0);
  };
  const show = (id) => { if (narrow()) setSide(""); open(id); };
  const shut = (p) => { setFiles((f) => f.filter((x) => x !== p)); if (p === project) close(); };

  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return projects.flatMap((p) => {
      const texts = [p.title, p.sub || "", p.line, p.kind, p.role, p.stack.join(", "), ...p.parts.map((x) => x.title)];
      const hits = texts.filter((t) => t.toLowerCase().includes(q));
      return hits.length ? [[p, hits.slice(0, 3)]] : [];
    });
  }, [query]);

  const current = sections.find((s) => s.id === now);
  const toggle = (name) => setSide(side === name ? "" : name);

  return (
    <div className={`theme editor ${still ? "still" : ""}`}>
      <header className="title">
        <span><button type="button" aria-label="뒤로" title="뒤로" onClick={() => window.history.back()}><ArrowLeft size={18} /></button><button type="button" aria-label="앞으로" title="앞으로" onClick={() => window.history.forward()}><ArrowRight size={18} /></button></span>
        <b>JIHO PORTFOLIO</b>
        <span><button type="button" aria-label="터미널" title="터미널" aria-pressed={panel} onClick={() => setPanel(!panel)}><PanelBottom size={18} /></button><button type="button" aria-label="사이드바" title="사이드바" aria-pressed={!!side} onClick={() => setSide(side ? "" : "files")}><PanelLeft size={18} /></button></span>
      </header>

      <div className="body">
        <nav className="activity" aria-label="도구">
          <button type="button" aria-label="탐색기" title="탐색기" aria-pressed={side === "files"} onClick={() => toggle("files")}><Files size={22} /></button>
          <button type="button" aria-label="검색" title="검색" aria-pressed={side === "search"} onClick={() => toggle("search")}><Search size={22} /></button>
          <a href={me.github} target="_blank" rel="noreferrer" title="새 창 열림" aria-label="GitHub"><GitBranch size={22} /></a>
          <button type="button" aria-label="터미널 열기" title="터미널 열기" aria-pressed={panel} onClick={() => setPanel(!panel)}><SquareCode size={22} /></button>
          <button type="button" className="pause" aria-label={still ? "움직임 다시 켜기" : "움직임 멈추기"} title={still ? "움직임 다시 켜기" : "움직임 멈추기"} onClick={() => setStill(!still)}>{still ? <Play size={22} /> : <Pause size={22} />}</button>
        </nav>
        {side && <div className="scrim" onClick={() => setSide("")} />}

        {side === "files" && (
          <aside aria-label="탐색기">
            <h2>탐색기</h2>
            <details open><summary><ChevronDown size={16} />페이지</summary>
              <button type="button" onClick={() => move("")}><FolderOpen size={16} color="#5a9de6" />홈</button>
              <ul>{sections.map((s) => <li key={s.id}><button type="button" aria-current={!project && now === s.id ? "true" : undefined} onClick={() => move(s.id)}><File color={s.color} />{s.name}</button></li>)}</ul>
            </details>
            <details open><summary><ChevronDown size={16} />프로젝트</summary>
              <ul>{main.map((p) => <li key={p.id}><button type="button" aria-current={project === p ? "true" : undefined} onClick={() => show(p.id)}><File color="#4fb3a5" />{p.title}</button></li>)}</ul>
            </details>
            <details open><summary><ChevronDown size={16} />링크</summary>
              <a href={me.service} target="_blank" rel="noreferrer" title="새 창 열림"><File color="#f39a0d" />브리픽<Icon name="open" size={14} /></a>
              <a href={me.github} target="_blank" rel="noreferrer" title="새 창 열림"><File color="#bfbfbf" />GitHub<Icon name="open" size={14} /></a>
              <Resume><File color="#5a9de6" />이력서</Resume>
            </details>
          </aside>
        )}
        {side === "search" && (
          <aside aria-label="검색">
            <h2>검색</h2>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="React, RAG, 속도 개선" aria-label="프로젝트 검색" autoFocus />
            <p className="count" role="status">{query.trim() && (found.length ? `${found.length}개 프로젝트` : "검색 결과가 없습니다. 기술 이름이나 프로젝트 이름으로 찾아보세요.")}</p>
            {found.map(([p, hits]) => <button type="button" className="hit" key={p.id} onClick={() => show(p.id)}><b>{p.title}</b>{hits.map((h) => <span key={h}>{h}</span>)}</button>)}
          </aside>
        )}

        <div className="work">
          <nav className="tabs" ref={tabs} aria-label="구역과 연 프로젝트">
            {sections.map((s) => <button type="button" key={s.id} className={!project && now === s.id ? "on" : ""} aria-current={!project && now === s.id ? "true" : undefined} onClick={() => move(s.id)}><File color={s.color} />{s.name}</button>)}
            {files.map((p) => <span key={p.id} className={project === p ? "on" : ""}><button type="button" aria-current={project === p ? "true" : undefined} onClick={() => show(p.id)}><File color="#4fb3a5" />{p.title}</button><button type="button" aria-label={`${p.title} 닫기`} onClick={() => shut(p)}><X size={16} /></button></span>)}
          </nav>
          <p className="crumb"><button type="button" onClick={() => move("")}><FolderOpen size={16} color="#5a9de6" />홈</button>{(project || current) && <><ChevronRight size={14} />{project ? project.title : current.name}</>}</p>

          <div className="stage">
            <div className="sky" aria-hidden="true">{stars.map((s, i) => <i key={i} className={i % 11 === 0 ? "bright" : ""} style={s} />)}</div>
            <main ref={scroller} tabIndex={-1}>
              {project ? <div className="doc"><Project key={project.id} p={project} page /></div> : (
                <div className="page">
                  <section className="profile">
                    <div className="cap"><b>PROFILE</b><b>▪ ▪ ▪</b></div>
                    <div className="in">
                      <img className="face" src={photo} width="480" height="640" alt="신지호 증명사진" />
                      <p className="job">Backend Developer</p>
                      <h1>신지호<span>_</span></h1>
                      <p className="lead">{about[0]}</p>
                      <h2>TECH STACK</h2>
                      <ul>{mainSkills.map(([s, i]) => <li key={s}><Logo name={i} />{s}</li>)}</ul>
                      <dl>
                        <div><dt><Icon name="mail" size={18} />Email</dt><dd><a href={`mailto:${me.email}`}>{me.email}</a></dd></div>
                        <div><dt><Icon name="github" size={18} />Github</dt><dd><a href={me.github} target="_blank" rel="noreferrer" title="새 창 열림">jihosheesh</a></dd></div>
                        <div><dt><Icon name="file" size={18} />Resume</dt><dd><Resume>이력서 보기</Resume></dd></div>
                      </dl>
                      <Pixel name="cat" size={52} className="corner" />
                    </div>
                  </section>
                  <button type="button" className="down" aria-label="아래로" onClick={() => move("career")}><ArrowDown size={28} /></button>

                  <Head {...sections[0]} pet />
                  <article className="card">
                    <ul className="log marked">{history.map(([t, n, d, logo]) => <li key={n}><time>{t}</time><Mark logo={logo} /><div><h3>{n}</h3><p>{d}</p></div></li>)}</ul>
                    <ul className="more">{certs.map((c) => <li key={c}><NotebookText size={15} />{c}</li>)}</ul>
                  </article>

                  <Head {...sections[1]} />
                  {main.map((p) => <Card key={p.id} p={p} open={open} />)}

                  <Head {...sections[2]} />
                  <div className="grid">
                    {course.map((p) => <a className="card mini" key={p.id} href={`#${p.id}`}><em>{p.kind}</em><h3>{p.title}</h3><p>{p.why}</p><p className="tags">{p.stack.slice(0, 3).map((s) => <span key={s}>{s}</span>)}</p><time>{p.period}</time></a>)}
                  </div>

                  <Head {...sections[3]} />
                  {cases.filter((c) => c.project !== "kospi").map((c) => {
                    const { p, x } = partOf(c);
                    const [a, b] = summary(x);
                    return <article className="card case" key={c.project + c.part}><header><h3>{x.title}</h3><a href={`#${p.id}`}>{p.title}</a></header><p><code>문제</code>{a}</p><p><code>해결</code>{b}</p></article>;
                  })}

                  <Head {...sections[4]} />
                  <article className="card skill">{skills.map(([k, v]) => <div key={k}><h3>{k}</h3><ul>{v.map(([s, i]) => <li key={s}><Logo name={i} />{s}</li>)}</ul></div>)}</article>
                </div>
              )}
            </main>
          </div>
          {panel && <Terminal open={show} home={() => move("")} onClose={() => setPanel(false)} />}
        </div>
      </div>
      <footer><span><GitBranch size={16} />main</span><span>jiho-portfolio</span><i /><span><Braces size={16} />{project ? project.title : "React"}</span><span>UTF-8</span></footer>
    </div>
  );
}
