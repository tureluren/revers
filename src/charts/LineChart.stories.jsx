import { LineChart } from "../index.js";
import { day, walk } from "../demo/data.js";

export default { title: "Charts/LineChart", component: LineChart, parameters: { span: 8, tone: "market" } };

export const Day = {
  render: () => <LineChart endLabels height={360} label="Noordzee 30 today" lines={[{ axis: "y", at: 4131, label: "Previous close" }]} series={[{ id: "index", label: "Noordzee 30", points: day, area: true }]} xScale="time" />
};

const month = seed => walk(seed, 40, 1500, 24).map((y, x) => ({ x, y }));
export const WithBand = {
  render: () => (
    <LineChart
      label="Rating of two clubs"
      series={[
        { id: "a", label: "FC Noordhaven", points: month(8).map((p, i) => ({ ...p, low: p.y - 45 + i / 2, high: p.y + 45 - i / 2 })) },
        { id: "b", label: "SK Valmere", points: month(21) },
        { id: "c", label: "Average", points: [{ x: 0, y: 1500 }, { x: 39, y: 1500 }], dashed: true }
      ]}
    />
  )
};

// Every bookmaker changes its odds at its own moment: a step keeps the last value until then.
export const Steps = {
  render: () => (
    <LineChart
      formatCursor={x => new Date(x).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })}
      formatY={y => y.toFixed(2)}
      label="Odds of three bookmakers"
      series={[[2.1, 2.05, 2.02, 1.95], [2.15, 2.1, 2], [2.08, 2.08, 1.98, 1.97, 1.92]].map((odds, b) => ({
        id: String(b),
        label: ["Noorderbet", "Zeebet", "Duinbet"][b] ?? "",
        shape: "step",
        points: odds.map((y, i) => ({ x: Date.UTC(2026, 11, 20 + i, 9 + b * 3), y }))
      }))}
      xScale="time"
    />
  )
};

export const Dots = {
  render: () => <LineChart label="Trials" series={[{ id: "trial", label: "Trial", shape: "dots", points: month(4) }, { id: "best", label: "Best so far", shape: "step", points: [{ x: 0, y: 1510 }, { x: 12, y: 1470 }, { x: 39, y: 1450 }] }]} />
};

// A measurement every ten seconds. The last point pulses; a gap is a gap in the measurements.
export const Live = {
  render: () => (
    <LineChart
      formatY={y => `${y.toFixed(0)} °C`}
      height={180}
      label="Temperature of the processor, last half hour"
      live
      series={[{ id: "cpu", label: "Processor", area: true, points: Array.from({ length: 180 }, (_, i) => ({ x: Date.UTC(2026, 11, 26, 12, 0, i * 10), y: i > 60 && i < 70 ? null : 52 + Math.sin(i / 11) * 5 + Math.sin(i / 3) })) }]}
      xScale="time"
      yDomain={[40, 70]}
    />
  )
};
