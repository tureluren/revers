// ::types ../icons/paths.js
import { cx } from "../core/cx.js";
import { Button } from "./Button.jsx";

// FavoriteButtonProps :: {
//   ...BaseProps,
//   -- What it marks, for example "Favorite: Ghent". It stays the same when pressed: screen readers say whether it is on.
//   label :: String,
//   checked :: Boolean,
//   onChange :: (Boolean -> ()) | Undefined,
//   icon :: IconName | Undefined,
//   size :: Size | Undefined,
//   disabled :: Boolean | Undefined
// }

// A heart that fills when pressed. Inside a row or card that can be pressed, only the heart answers.
// FavoriteButton :: FavoriteButtonProps -> ReactElement
export const FavoriteButton = ({ label, checked, onChange, icon = "heart", size, disabled, className, id, style }) => (
  <Button
    aria-label={label}
    className={cx("rv-favorite", className)}
    disabled={disabled}
    icon={icon}
    id={id}
    onClick={e => {
      e.stopPropagation();
      onChange?.(!checked);
    }}
    pressed={checked}
    size={size}
    style={style}
    title={label}
    variant="bare"
  />
);
