import { Grid, RankedBar } from "../index.js";

export default { title: "Charts/RankedBar", component: RankedBar, parameters: { span: 12, tone: "analysis" } };

export const Player = {
  render: () => (
    <Grid gap={8}>
      <RankedBar compareLabel="Average" items={[{ label: "Goals", value: 0.34, rank: 1, part: 1, compare: 0.79 }, { label: "Expected goals", value: 0.27, rank: 5, part: 0.8, compare: 0.75 }]} title="Attack" />
      <RankedBar compareLabel="Average" items={[{ label: "Progressive passes", value: 8.1, rank: 3, part: 0.95, compare: 0.58 }, { label: "Key passes", value: 2.4, rank: 1, part: 1, compare: 0.66 }]} title="Build-up" />
      <RankedBar compareLabel="Average" items={[{ label: "Balls won", value: 5.2, rank: 20, part: 0.48, compare: 0.35 }, { label: "Duels won", value: 47, text: "47%", rank: 34, part: 0.32, compare: 0.52 }]} title="Defence" />
    </Grid>
  )
};
