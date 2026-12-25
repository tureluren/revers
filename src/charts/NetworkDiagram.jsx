import { cx } from "../core/cx.js";
import { useWidth } from "../core/hooks.js";

// A box in the diagram.
// NetworkNode :: {
//   id :: String,
//   title :: String,
//   -- Below the title, one line each.
//   lines :: [String] | Undefined,
//   intent :: Intent | Undefined,
//   -- What the colour means, for screen readers.
//   status :: String | Undefined,
//   selected :: Boolean | Undefined,
//   -- The row, from the top.
//   row :: Number
// }

// NetworkLink :: {
//   from :: String,
//   to :: String,
//   broken :: Boolean | Undefined
// }

// NetworkDiagramProps :: {
//   ...BaseProps,
//   label :: String,
//   nodes :: [NetworkNode],
//   links :: [NetworkLink],
//   onSelect :: (String -> ()) | Undefined
// }

// Parts and how they hang together, in rows.
// NetworkDiagram :: NetworkDiagramProps -> ReactElement
export const NetworkDiagram = ({ label, nodes, links, onSelect, className, id, style }) => {
  const [ref, measured] = useWidth(720);
  const rows = Array.from(new Set(nodes.map(n => n.row))).sort((a, b) => a - b).map(r => nodes.filter(n => n.row === r));
  const width = Math.max(measured, Math.max(...rows.map(r => r.length), 1) * 170);
  let top = 4;
  const places = new Map();
  for (const row of rows) {
    const height = 50 + Math.max(...row.map(n => n.lines?.length ?? 0)) * 21;
    const slot = width / row.length;
    row.forEach((n, i) => {
      const size = Math.min(280, slot - 20);
      places.set(n.id, { x: slot * (i + 0.5) - size / 2, y: top, width: size, height });
    });
    top += height + 56;
  }
  const height = Math.max(40, top - 48);
  return (
    <div className={cx("rv-network", className)} id={id} ref={ref} style={style}>
      <svg aria-label={label} height={height} role="group" width={width}>
        {links.map(l => {
          const a = places.get(l.from);
          const b = places.get(l.to);
          if (!a || !b) return null;
          const [x1, y1, x2, y2] = [a.x + a.width / 2, a.y + a.height, b.x + b.width / 2, b.y];
          return <path className={cx("rv-network-link", l.broken && "is-broken")} d={`M${x1} ${y1}C${x1} ${y1 + 28} ${x2} ${y2 - 28} ${x2} ${y2}`} key={l.from + l.to} />;
        })}
        {nodes.map(n => {
          const p = places.get(n.id);
          if (!p) return null;
          return (
            <g
              aria-label={[n.title, n.status, ...(n.lines ?? [])].filter(Boolean).join(", ")}
              aria-pressed={onSelect ? Boolean(n.selected) : undefined}
              className={cx("rv-network-node", `is-${n.intent ?? "neutral"}`, n.selected && "is-selected", onSelect && "is-clickable")}
              key={n.id}
              onClick={() => onSelect?.(n.id)}
              onKeyDown={e => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                onSelect?.(n.id);
              }}
              role={onSelect ? "button" : "img"}
              tabIndex={onSelect ? 0 : undefined}
              transform={`translate(${p.x} ${p.y})`}
            >
              <rect height={p.height} rx={10} width={p.width} />
              <circle cx={20} cy={25} r={6} />
              <foreignObject height={p.height} width={p.width - 44} x={36} y={10}>
                <div className="rv-network-words"><strong>{n.title}</strong>{(n.lines ?? []).map((line, i) => <span key={i}>{line}</span>)}</div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
