import { Skeleton } from "../index.js";

export default { title: "Feedback/Skeleton", component: Skeleton, parameters: { span: 4 } };

export const Rows = { render: () => <Skeleton rows={3} /> };
