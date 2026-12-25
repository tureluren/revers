import { cx } from "../core/cx.js";

// TextTag :: "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "label" | "strong" | "code"
// TextVariant :: "body" | "small" | "label" | "heading" | "title" | "display" | "figure"

// TextProps :: {
//   ...BaseProps,
//   -- `figure` is 132 pixels, `display` 88, `title` 48, `heading` 24, `body` 17.
//   variant :: TextVariant | Undefined,
//   as :: TextTag | Undefined,
//   muted :: Boolean | Undefined,
//   bold :: Boolean | Undefined,
//   -- One line, with dots at the end when it does not fit.
//   ellipsis :: Boolean | Undefined,
//   intent :: Intent | Undefined,
//   title :: String | Undefined,
//   children :: Node | Undefined
// }

// TAGS :: Object String TextTag
const TAGS = { body: "div", small: "div", label: "div", heading: "h3", title: "h2", display: "h1", figure: "div" };

// All type goes through here.
// Text :: TextProps -> ReactElement
export const Text = ({ variant = "body", as, muted, bold, ellipsis, intent, title, children, className, id, style }) => {
  const Tag = as ?? TAGS[variant];
  return (
    <Tag
      className={cx("rv-text", `rv-text-${variant}`, muted && "is-muted", bold && "is-bold", ellipsis && "is-ellipsis", intent && `rv-text-is-${intent}`, className)}
      id={id}
      style={style}
      title={title}
    >
      {children}
    </Tag>
  );
};
