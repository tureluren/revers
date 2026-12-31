import { ActionBar, Button } from "../index.js";

export default { title: "Layout/ActionBar", component: ActionBar, parameters: { span: 8 } };

export const Changes = {
  render: () => <ActionBar actions={<><Button variant="bare">Undo</Button><Button variant="primary">Save</Button></>}>2 changes</ActionBar>
};
