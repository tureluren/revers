import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";
import { IconButton } from "../controls/IconButton.jsx";

// PaginationProps :: {
//   ...BaseProps,
//   -- What you page through, for example "Matchday".
//   label :: String,
//   page :: Number,
//   pages :: Number,
//   onChange :: Number -> (),
//   -- How many numbers are in view.
//   visible :: Number | Undefined
// }

// Pages or matchdays, one by one.
// Pagination :: PaginationProps -> ReactElement
export const Pagination = ({ label, page, pages, onChange, visible = 5, className, id, style }) => {
  const { messages } = useRevers();
  const shown = Math.min(visible, pages);
  const first = Math.max(1, Math.min(page - Math.floor(shown / 2), pages - shown + 1));
  return (
    <nav aria-label={label} className={cx("rv-pagination", className)} id={id} style={style}>
      <IconButton disabled={page <= 1} icon="chevron-left" label={messages.previous} onClick={() => onChange(page - 1)} variant="bare" />
      {Array.from({ length: shown }, (_, i) => first + i).map(n => (
        <button aria-current={n === page ? "page" : undefined} aria-label={`${label} ${n}`} className="rv-tab" key={n} onClick={() => onChange(n)} type="button">{n}</button>
      ))}
      <IconButton disabled={page >= pages} icon="chevron-right" label={messages.next} onClick={() => onChange(page + 1)} variant="bare" />
    </nav>
  );
};
