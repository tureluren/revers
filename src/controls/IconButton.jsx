// ::types ../icons/paths.js
import { Button } from "./Button.jsx";

// IconButtonProps :: {
//   ...BaseProps,
//   icon :: IconName,
//   -- What the button does. Screen readers say it, the mouse shows it.
//   label :: String,
//   variant :: ButtonVariant | Undefined,
//   size :: Size | Undefined,
//   loading :: Boolean | Undefined,
//   disabled :: Boolean | Undefined,
//   -- Why the button is off. It shows on hover and switches the button off.
//   disabledReason :: String | Undefined,
//   pressed :: Boolean | Undefined,
//   href :: String | Undefined,
//   onClick :: (MouseEvent -> ()) | Undefined
// }

// A button with only an icon.
// IconButton :: IconButtonProps -> ReactElement
export const IconButton = ({ label, ...rest }) => <Button aria-label={label} title={label} {...rest} />;
