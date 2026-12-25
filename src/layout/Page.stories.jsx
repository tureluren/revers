import { Page, PageHeader, Surface, Text } from "../index.js";

export default { title: "Layout/Page", component: Page, parameters: { span: 12, flush: true, hidden: true } };

// On a phone the row to jump with appears below the header.
export const LongPage = {
  render: () => (
    <Page>
      <PageHeader kind="Team" title="FC Noordhaven" />
      {["Strength", "Matches", "Squad", "Transfers", "Coaches"].map(title => (
        <Surface key={title} title={title}>{Array.from({ length: 14 }, (_, i) => <Text key={i} muted>{`Row ${i + 1}`}</Text>)}</Surface>
      ))}
    </Page>
  )
};
