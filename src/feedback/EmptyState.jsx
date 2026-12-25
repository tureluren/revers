import { cx } from "../core/cx.js";
import { Button } from "../controls/Button.jsx";
import { Icon } from "../icons/Icon.jsx";
// ::types ../icons/paths.js
import { Text } from "../layout/Text.jsx";
import { Skeleton, Spinner } from "./Progress.jsx";

// EmptyStateProps :: {
//   ...BaseProps,
//   title :: Node,
//   -- The level of the title in the outline of the page.
//   titleAs :: "h2" | "h3" | "h4" | Undefined,
//   -- What is missing, and what someone can do about it.
//   description :: Node | Undefined,
//   icon :: IconName | Undefined,
//   -- Something is still being worked on: a spinner instead of the icon.
//   busy :: Boolean | Undefined,
//   actions :: Node | Undefined
// }

// Nothing to show yet, but something to do.
// EmptyState :: EmptyStateProps -> ReactElement
export const EmptyState = ({ title, titleAs = "h2", description, icon, busy, actions, className, id, style }) => (
  <div className={cx("rv-empty", className)} id={id} style={style}>
    {busy ? <Spinner size={32} /> : icon ? <Icon name={icon} size={32} /> : null}
    <Text as={titleAs} variant="heading">{title}</Text>
    {description ? <Text>{description}</Text> : null}
    {actions ? <div className="rv-empty-actions">{actions}</div> : null}
  </div>
);

// LoadStatus :: "loading" | "error" | "empty" | "ready"

// LoadStateProps :: {
//   ...BaseProps,
//   status :: LoadStatus,
//   -- For `empty`.
//   emptyTitle :: String | Undefined,
//   emptyDescription :: Node | Undefined,
//   -- For `error`.
//   errorTitle :: String | Undefined,
//   errorDescription :: Node | Undefined,
//   retryLabel :: String | Undefined,
//   onRetry :: (() -> ()) | Undefined,
//   -- Instead of the grey rows.
//   placeholder :: Node | Undefined,
//   -- For `ready`.
//   children :: Node | Undefined
// }

// Loading, wrong, empty, or the content: every screen has these four.
// LoadState :: LoadStateProps -> ReactElement
export const LoadState = ({ status, emptyTitle = "Nothing here yet", emptyDescription, errorTitle = "This did not load", errorDescription, retryLabel = "Try again", onRetry, placeholder, children, className, id, style }) => {
  if (status === "loading") return <div className={className} id={id} style={style}>{placeholder ?? <Skeleton />}</div>;
  if (status === "error") {
    return (
      <EmptyState
        actions={onRetry ? <Button icon="refresh-cw" onClick={onRetry} variant="primary">{retryLabel}</Button> : undefined}
        className={className}
        description={errorDescription}
        icon="circle-x"
        id={id}
        style={style}
        title={errorTitle}
      />
    );
  }
  if (status === "empty") return <EmptyState className={className} description={emptyDescription} icon="inbox" id={id} style={style} title={emptyTitle} />;
  return <>{children}</>;
};
