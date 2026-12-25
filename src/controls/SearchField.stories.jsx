import { useState } from "react";
import { SearchField } from "../index.js";
import { standings } from "../demo/data.js";

export default { title: "Controls/SearchField", component: SearchField, parameters: { span: 4 } };

const Demo = () => {
  const [query, setQuery] = useState("");
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <SearchField label="Find a club" onChange={setQuery} value={query} />
      <ul>
        {standings.filter(s => s.name.toLowerCase().includes(query.toLowerCase())).slice(0, 4).map(s => <li key={s.id} style={{ display: "flex", justifyContent: "space-between" }}><span>{s.name}</span><span>{s.points} points</span></li>)}
      </ul>
    </div>
  );
};
export const Clubs = { render: () => <Demo /> };
