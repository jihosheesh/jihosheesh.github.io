import Shot from "./Shot";

// 글에서 **로 감싼 부분을 굵게 보여줍니다.
export const rich = (t) => t.split("**").map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s));

const num = (n) => n.toLocaleString("ko-KR");

export const Stats = ({ items }) => (
  <ul className="stats">{items.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
);

function Bars({ unit, items }) {
  const max = Math.max(...items.map((x) => x[1]));
  return (
    <div className="bars">
      {items.map(([label, v, hot]) => (
        <div key={label} style={{ "--v": v / max }}><span>{label}</span><i className={hot ? "hot" : ""} /><b>{num(v)}{unit}</b></div>
      ))}
    </div>
  );
}

// 층별 구성: [층 이름, [[기술, 하는 일], …]]
const Layers = ({ items }) => (
  <dl className="layers">{items.map(([name, boxes]) => <div key={name}><dt>{name}</dt><dd>{boxes.map(([tech, job]) => <p key={tech}><b>{tech}</b><span>{job}</span></p>)}</dd></div>)}</dl>
);

// 평가 항목: [항목, 결과, 방법]
const Checks = ({ items }) => (
  <ul className="checks">{items.map(([name, result, how]) => <li key={name}><b>{name}</b><strong>{result}</strong><span>{how}</span></li>)}</ul>
);

// 비교표: 휴대폰에서는 행마다 묶어 세로로 보여줍니다. 첫 칸의 이름이 길면 wide, 짧은 칸이 많으면 even을 적습니다.
const Table = ({ head, rows, title, wide, even }) => (
  <table className={`versus ${wide ? "wide" : ""} ${even ? "even" : ""}`}>
    <caption className="sr">{title}</caption>
    <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={head[i + 1]} data-head={head[i + 1]}>{c}</td>)}</tr>)}</tbody>
  </table>
);

// 순서가 있는 처리 흐름: [[단계, 하는 일], …]
const Flow = ({ items }) => (
  <ol className="flow" data-n={items.length}>{items.map(([name, text]) => <li key={name}><b>{name}</b><span>{rich(text)}</span></li>)}</ol>
);

export const Rows = ({ items, className = "steps" }) => (
  <dl className={className}>{items.map(([k, v]) => <div key={k} data-k={k}><dt>{k}</dt><dd>{rich(v)}</dd></div>)}</dl>
);

// 한 항목 안에서 표, 흐름, 화면을 번갈아 보여줄 때는 more에 묶음을 순서대로 넣습니다.
export function Block({ x, title, Sub }) {
  const [before, after] = x.labels || ["문제", "해결"];
  return (
    <>
      {x.rows && <Rows items={x.rows} />}
      {x.pairs && <Rows items={x.pairs} className="pairs" />}
      {x.table && <Table {...x.table} title={title} />}
      {x.aside && <div className="aside"><Shot image={x.aside.image} /><Rows items={x.aside.items} className="rings" /></div>}
      {x.flow && <Flow items={x.flow} />}
      {x.shots && <div className="shots">{x.shots.map((s) => <Shot key={s[0]} image={s} />)}</div>}
      {x.list && (
        <ul className="fixes">{x.list.map(([a, b]) => <li key={a}><p><em data-k={before}>{before}</em><span>{rich(a)}</span></p><p><em>{after}</em><span>{rich(b)}</span></p></li>)}</ul>
      )}
      {x.layers && <Layers items={x.layers} />}
      {x.checks && <Checks items={x.checks} />}
      {x.bars && (x.bars.title ? <div className="compare"><Sub>{x.bars.title}</Sub><Bars {...x.bars} /></div> : <Bars {...x.bars} />)}
      {x.compare && x.compare.map(([label, a, b, unit]) => (
        <div className="compare" key={label}><Sub>{label}</Sub><Bars unit={unit} items={[["개선 전", a], ["개선 후", b, 1]]} /></div>
      ))}
      {x.stats && <Stats items={x.stats} />}
      {x.images && x.images.map((s) => <Shot key={s[0]} image={s} />)}
      {x.gallery && <div className={`duo ${x.tall ? "tall" : ""}`}>{x.gallery.map((s) => <Shot key={s[0]} image={s} />)}</div>}
      {x.code && <pre tabIndex="0"><code>{x.code}</code></pre>}
      {x.note && <p className="note">{x.note}</p>}
    </>
  );
}
