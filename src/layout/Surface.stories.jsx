import { Grid, Surface } from "../index.js";

export default { title: "Layout/Surface", component: Surface, parameters: { span: 12, flush: true } };

// TONES :: [[Tone, String]]
const TONES = [["match", "A match"], ["pitch", "A field"], ["market", "The market"], ["analysis", "Analysis"], ["range", "Between two ends"], ["clay", "Clay"], ["darts", "Darts"], ["lists", "Lists"]];

export const Tones = {
  render: () => <Grid minWidth={200}>{TONES.map(([tone, text]) => <Surface description={text} key={tone} title={tone} tone={tone} />)}</Grid>
};

export const Help = {
  render: () => <Surface help="A longer explanation waits behind the button, so the page stays quiet." title="With an explanation">The content</Surface>
};

export const Levels = {
  render: () => (
    <Grid minWidth={260}>
      <Surface level="main" title="What the page is about">Large</Surface>
      <Surface title="What else there is">Normal</Surface>
      <Surface level="aside" title="What goes with it">Small and quiet</Surface>
    </Grid>
  )
};

export const Plain = {
  render: () => <Surface actions="Top right" description="White, or ink in the dark theme" title="plain">The content</Surface>
};
