import { LineChart } from "./LineChart.jsx";

// One moment at which something is added.
// StepEvent :: {
//   at :: Number,
//   amount :: Number
// }

// StepSeries :: {
//   id :: String,
//   label :: String,
//   events :: [StepEvent]
// }

// StepChartProps :: {
//   ...BaseProps,
//   label :: String,
//   series :: [StepSeries],
//   -- Up to where the lines go: now, or the end.
//   until :: Number,
//   xDomain :: [Number, Number] | Undefined,
//   xTicks :: [Number] | Undefined,
//   height :: Number | Undefined,
//   formatX :: (Number -> String) | Undefined,
//   formatY :: (Number -> String) | Undefined
// }

// Adds up the events: a flat line until something happens.
// runningTotal :: ([StepEvent], Number, Number) -> [ChartPoint]
export const runningTotal = (events, from, until) => {
  // points :: [ChartPoint]
  const points = [{ x: from, y: 0 }];
  let total = 0;
  for (const e of events.filter(x => x.at <= until).sort((a, b) => a.at - b.at)) {
    total += e.amount;
    points.push({ x: e.at, y: Number(total.toPrecision(12)) });
  }
  return points.concat({ x: until, y: Number(total.toPrecision(12)) });
};

// A total over time.
// StepChart :: StepChartProps -> ReactElement
export const StepChart = ({ series, until, xDomain, ...rest }) => {
  const from = xDomain?.[0] ?? 0;
  return (
    <LineChart
      endLabels
      series={series.map(s => ({ id: s.id, label: s.label, shape: "step", points: runningTotal(s.events, from, until) }))}
      xDomain={xDomain ?? [from, until]}
      {...rest}
    />
  );
};
