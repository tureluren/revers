import { Alert, Button } from "../index.js";

export default { title: "Feedback/Alert", component: Alert, parameters: { span: 7 } };

export const Kinds = {
  render: () => (
    <div style={{ display: "grid", gap: 10 }}>
      <Alert intent="positive" title="List saved">You find it in the menu under Favourites.</Alert>
      <Alert intent="warning" title="The numbers are two minutes behind">They catch up as soon as the connection is back.</Alert>
      <Alert actions={<Button size="small" variant="strong">Try again</Button>} intent="negative" title="The export failed">Try again or choose a shorter period.</Alert>
      <Alert title="New season">The table starts again on Friday.</Alert>
    </div>
  )
};
