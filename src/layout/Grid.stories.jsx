import { Grid, GridItem, PageColumn, Surface } from "../index.js";

export default { title: "Layout/Grid", component: Grid, parameters: { span: 12, also: ["GridItem", "PageColumn"] } };

export const Spans = {
  render: () => (
    <Grid columns={12}>
      <GridItem span={{ desktop: 8 }}><Surface description="12, on a desktop 8" title="Chart" tone="market" /></GridItem>
      <GridItem span={{ tablet: 6, desktop: 4 }}><Surface description="On a tablet 6, on a desktop 4" title="List" tone="lists" /></GridItem>
      <GridItem span={6}><Surface description="6, on a phone everything" title="Form" tone="match" /></GridItem>
      <GridItem><Surface description="Always everything" title="Table" tone="analysis" /></GridItem>
    </Grid>
  )
};

export const PerScreen = {
  render: () => <Grid columns={{ phone: 1, tablet: 2, desktop: 4 }} gap={3}>{["One", "Two", "Three", "Four"].map(t => <Surface key={t} title={t} tone="range" />)}</Grid>
};

export const AsManyAsFit = {
  render: () => <Grid gap={3} minWidth={180}>{["One", "Two", "Three", "Four", "Five"].map(t => <Surface key={t} title={t} tone="pitch" />)}</Grid>
};

// Uneven columns; on the right two planes below each other.
export const Columns = {
  render: () => (
    <Grid columns="2fr 1fr">
      <Surface description="As tall as the column next to it" style={{ minHeight: 320 }} title="Chart" tone="market" />
      <PageColumn>
        <Surface description="Its own height" title="Facts" tone="lists" />
        <Surface description="The rest of the column" title="News" tone="match" />
      </PageColumn>
    </Grid>
  )
};
