import { useNow } from "../core/hooks.js";
import { Progress } from "./Progress.jsx";

// CountdownProps :: {
//   ...BaseProps,
//   label :: Node,
//   -- The moments it runs between, in milliseconds since 1970.
//   from :: Number,
//   until :: Number,
//   -- What it says about the milliseconds that are left. Left out: "4:05".
//   text :: (Number -> String) | Undefined,
//   intent :: Intent | Undefined,
//   hideLabel :: Boolean | Undefined
// }

// clock :: Number -> String
const clock = left => {
  const seconds = Math.ceil(left / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

// Fills up by itself until something happens again.
// Countdown :: CountdownProps -> ReactElement
export const Countdown = ({ label, from, until, text = clock, intent = "info", hideLabel, className, id, style }) => {
  const now = useNow(1000);
  const whole = until - from;
  return (
    <Progress
      className={["rv-countdown", className].filter(Boolean).join(" ")}
      hideLabel={hideLabel}
      id={id}
      intent={intent}
      label={label}
      style={style}
      text={text(Math.max(0, until - now))}
      value={whole <= 0 ? 1 : (now - from) / whole}
    />
  );
};
