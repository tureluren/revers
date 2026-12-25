import { useLayoutEffect, useRef } from "react";

// ReadoutProps :: {
//   -- Where the point or the group starts and ends, in pixels.
//   from :: Number,
//   to :: Number,
//   -- The width of the chart.
//   width :: Number,
//   children :: Node
// }

const GAP = 12;

// The numbers at the cursor: on the side with the most room, and never outside the chart.
// Readout :: ReadoutProps -> ReactElement
export const Readout = ({ from, to, width, children }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const own = element.offsetWidth;
    const wanted = from > width - to ? from - GAP - own : to + GAP;
    element.style.left = `${Math.max(0, Math.min(width - own, wanted))}px`;
  });
  return <div className="rv-readout" ref={ref}>{children}</div>;
};
