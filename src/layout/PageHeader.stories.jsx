import { useState } from "react";
import { Button, FilterBar, PageHeader, SearchField, Select, TabBar } from "../index.js";

export default { title: "Layout/PageHeader", component: PageHeader, parameters: { span: 12, flush: true, also: ["FilterBar"] } };

const Detail = () => {
  const [tab, setTab] = useState("lineup");
  return (
    <PageHeader
      actions={<Button icon="star">Follow</Button>}
      facts={[{ label: "Kick-off", value: "Saturday, 18:15" }, { label: "Competition", value: "First division" }, { label: "Referee", value: "A. Vermeer" }]}
      kind="Match"
      navigation={<TabBar active={tab} label="Match" onChange={setTab} tabs={[{ id: "lineup", label: "Line-ups" }, { id: "odds", label: "Odds" }, { id: "form", label: "Form" }]} />}
      onBack={() => undefined}
      sticky={false}
      title="Noordhaven – Valmere"
      tone="match"
    />
  );
};
export const DetailPage = { render: () => <Detail /> };

const List = () => {
  const [search, setSearch] = useState("");
  const [land, setLand] = useState("be");
  return (
    <PageHeader description="Every match with odds" sticky={false} title="Matches">
      <FilterBar
        active={land === "" ? 0 : 1}
        count="1,234 matches"
        onClear={() => setLand("")}
        panel={<Select label="Country" onChange={setLand} options={[{ value: "be", label: "Belgium" }, { value: "nl", label: "Netherlands" }]} placeholder="All countries" value={land} />}
      >
        <SearchField label="Find a club" onChange={setSearch} value={search} />
      </FilterBar>
    </PageHeader>
  );
};
export const ListPage = { render: () => <List /> };
