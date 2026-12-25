import { cx } from "../core/cx.js";
import { useRevers } from "../core/provider.jsx";

// Crumb :: {
//   label :: String,
//   href :: String | Undefined
// }

// BreadcrumbsProps :: {
//   ...BaseProps,
//   -- For screen readers.
//   label :: String,
//   -- From the top to where you are.
//   crumbs :: [Crumb]
// }

// Where you are, and the way back up.
// Breadcrumbs :: BreadcrumbsProps -> ReactElement
export const Breadcrumbs = ({ label, crumbs, className, id, style }) => {
  const { link: Link } = useRevers();
  return (
    <nav aria-label={label} className={cx("rv-crumbs", className)} id={id} style={style}>
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.label}>
            {c.href !== undefined && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};
