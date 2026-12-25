import { Text } from "../index.js";

export default { title: "Layout/Text", component: Text, parameters: { span: 12 } };

export const Sizes = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Text variant="figure">4,182.7</Text>
      <Text variant="title">First division</Text>
      <Text variant="heading">Expected goals</Text>
      <Text>Home, matchday 16</Text>
      <Text muted variant="small">Never smaller than 16 pixels</Text>
    </div>
  )
};

export const Meanings = {
  render: () => <><Text intent="positive">Higher</Text><Text intent="negative">Lower</Text><Text intent="warning">Look at this</Text><Text bold>Bold</Text></>
};
