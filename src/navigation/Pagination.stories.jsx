import { useState } from "react";
import { Pagination } from "../index.js";

export default { title: "Navigation/Pagination", component: Pagination, parameters: { span: 6 } };

const Demo = () => {
  const [page, setPage] = useState(17);
  return <Pagination label="Matchday" onChange={setPage} page={page} pages={34} />;
};
export const Matchdays = { render: () => <Demo /> };
