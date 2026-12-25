import { useEffect, useRef, useState } from "react";
import { Block, Rows, Stats, rich } from "./Part";
import Shot from "./Shot";
import Icon from "./Icon";
import { glide } from "./motion";

// 표지: 실제 랜딩페이지나 서비스 화면, 화면 캡처, 글자 표지 중 있는 것을 보여줍니다.
export function Cover({ p }) {
  if (p.cover) return <div className="cover hero"><img src={p.cover} alt={p.coverAlt} /></div>;
  if (p.wide) return <div className={`cover ${p.contain ? "contain" : ""}`}><img src={p.wide} alt={p.wideAlt} /></div>;
  return <div className="cover big"><b>{p.big[0]}</b><span>{p.big[1]}</span></div>;
}

export const Links = ({ p }) => (p.link || p.repo) && (
  <p className="links">
    {p.link && <a href={p.link} target="_blank" rel="noreferrer" title="새 창 열림">서비스 바로가기<Icon name="open" size={16} /></a>}
    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" title="새 창 열림">GitHub<Icon name="open" size={16} /></a>}
  </p>
);

// 요약을 먼저 보여주는 상세 화면입니다. 페이지로 보여줄 때는 제목이 h1, 창으로 띄울 때는 h2입니다.
// key가 있는 항목은 펼쳐서 보여주고, 나머지는 제목과 한 줄 요약만 보여준 뒤 누르면 펼칩니다.
// phases가 없는 짧은 프로젝트는 단계 메뉴 없이 항목만 보여줍니다.
export default function Project({ p, page }) {
  const top = page ? 1 : 2;
  const Title = `h${top}`;
  const Phase = `h${top + 1}`;
  const root = useRef(null);
  const [now, setNow] = useState(0);
  const [all, setAll] = useState(false);
  const phases = p.phases || [];
  // 과제, 배경, 목표를 자세히 쓴 글은 첫 단계의 접힌 항목으로 보여줍니다.
  const parts = p.intro ? [{ id: "intro", phase: phases[0]?.[0], title: "프로젝트 배경과 목표", point: p.why, rows: p.intro }, ...p.parts] : p.parts;
  // 대표 화면은 첫 화면에 다 보여야 해서, 탭에 이름이 이미 있는 페이지에서는 제목보다 먼저 둡니다.
  const lead = p.lead && <><Shot image={p.lead.image} small={p.lead.small} className="lead" now /><p className="note">{p.lead.note}</p></>;

  // 지금 읽는 단계를 위쪽 메뉴에 표시합니다.
  useEffect(() => {
    if (!phases.length) return;
    const on = () => {
      const seen = [...root.current.querySelectorAll(".phase")].filter((x) => x.getBoundingClientRect().top < innerHeight * 0.4).length;
      setNow(Math.max(0, seen - 1));
    };
    on();
    document.addEventListener("scroll", on, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", on, { capture: true });
  }, []);
  // 좁은 화면에서는 메뉴가 옆으로 넘치므로, 지금 단계의 이름이 보이도록 옮깁니다.
  useEffect(() => {
    if (!phases.length) return;
    const list = root.current.querySelector(".toc ol");
    const on = list.children[now];
    list.scrollTo({ left: on.offsetLeft - list.offsetLeft - 16, behavior: glide() });
  }, [now]);

  const go = (i) => {
    const phase = root.current.querySelectorAll(".phase")[i];
    phase.scrollIntoView({ behavior: glide(), block: "start" });
    phase.focus({ preventScroll: true });
  };
  const toggle = () => {
    root.current.querySelectorAll(".fold").forEach((d) => { d.open = !all; });
    setAll(!all);
  };

  // 표지로 보여줄 화면이 없으면 이름과 정보를 나란히 둡니다.
  const flat = lead || p.big;
  const meta = (
    <dl className="meta">
      <div><dt>개발 기간</dt><dd>{p.period}</dd></div>
      <div><dt>팀 구성</dt><dd>{p.team}</dd></div>
      <div><dt>담당 역할</dt><dd>{p.role}</dd></div>
      <div><dt>기술 스택</dt><dd>{p.stack.map((x, i) => <span key={x}><i>{x}{i < p.stack.length - 1 && ","}</i> </span>)}</dd></div>
    </dl>
  );

  return (
    <article className="project story" ref={root}>
      {page && lead}
      <div className={`top ${flat ? "flat" : ""}`}>
        <header>
          <p className="kind">{p.kind}</p>
          <Title>{p.title}</Title>
          {p.sub && <p className="alias">{p.sub}</p>}
          <p>{p.line}</p>
          {!flat && meta}
          <Links p={p} />
        </header>
        {flat ? meta : <Cover p={p} />}
      </div>
      {!page && lead}
      <Rows items={p.brief} className="steps brief" />
      <Stats items={p.stats} />

      {phases.length ? (
        <>
          <nav className="toc" aria-label="목차">
            <ol>{phases.map(([name], i) => <li key={name}><button type="button" aria-current={i === now ? "true" : undefined} onClick={() => go(i)}>{name}</button></li>)}</ol>
            <button type="button" className="all" aria-label={all ? "모두 접기" : "모두 펼치기"} onClick={toggle}><span>모두 </span>{all ? "접기" : "펼치기"}</button>
          </nav>
          {phases.map(([name, text]) => (
            <section className="phase" key={name} tabIndex="-1" aria-label={name}>
              <Phase>{name}</Phase>
              <p className="about">{text}</p>
              <Parts items={parts.filter((x) => x.phase === name)} level={top + 2} />
            </section>
          ))}
        </>
      ) : <div className="phase"><Parts items={parts} level={top + 1} /></div>}
      {p.wideNote && <p className="note">{p.wideNote}</p>}
    </article>
  );
}

function Parts({ items, level }) {
  const folds = items.filter((x) => !x.key);
  return (
    <>
      {items.filter((x) => x.key).map((x) => <Key key={x.id} x={x} level={level} />)}
      {folds.length > 0 && <div className="folds">{folds.map((x) => <Fold key={x.id} x={x} level={level} />)}</div>}
    </>
  );
}

const Body = ({ x, level }) => [x, ...(x.more || [])].map((b, i) => <Block key={i} x={b} title={x.title} Sub={`h${level + 1}`} />);

// split: 세로로 긴 화면은 글 옆에 나란히 둡니다.
function Key({ x, level }) {
  const Title = `h${level}`;
  const head = <><Title>{x.title}</Title><p className="point">{rich(x.point)}</p></>;
  if (!x.split) return <section className="part key" data-b={x.id}>{head}<Body x={x} level={level} /></section>;
  const { rows, ...rest } = x;
  return (
    <section className="part key split" data-b={x.id}>
      <div>{head}{rows && <Rows items={rows} />}</div>
      <div><Body x={rest} level={level} /></div>
    </section>
  );
}

function Fold({ x, level }) {
  const Title = `h${level}`;
  return (
    <details className="part fold" data-b={x.id}>
      <summary><Title>{x.title}</Title><p>{rich(x.point)}</p><Icon name="down" size={20} /></summary>
      <div className="fold-in"><Body x={x} level={level} /></div>
    </details>
  );
}
