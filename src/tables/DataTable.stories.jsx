import { useState } from "react";
import { ActionBar, Button, ChangeBadge, DataTable, RangeBar, RowCard, Sparkline, Tag } from "../index.js";
import { shares } from "../demo/data.js";

export default { title: "Tables/DataTable", component: DataTable, parameters: { span: 12, also: ["RowCard"] } };

const two = n => n.toFixed(2);
const COLUMNS = [
  { key: "name", label: "Name", render: s => s.name, sortValue: s => s.name },
  { key: "sector", label: "Sector", render: s => s.sector, sortValue: s => s.sector, hideBelow: "tablet" },
  { key: "price", label: "Price", align: "right", render: s => <strong>{two(s.price)}</strong>, sortValue: s => s.price },
  { key: "today", label: "Today", align: "center", render: s => <ChangeBadge percent value={s.part} />, sortValue: s => s.part },
  { key: "range", label: "Low and high today", align: "center", render: s => <RangeBar format={two} high={s.high} inline low={s.low} value={s.price} />, hideBelow: "tablet" },
  { key: "volume", label: "Volume", align: "right", render: s => s.volume + "×", sortValue: s => s.volume, hideBelow: "tablet" },
  { key: "month", label: "Last month", render: s => <Sparkline label={"Last month of " + s.name} values={s.month} /> }
];
const Demo = () => {
  const [name, setName] = useState("Kwadraat");
  return <DataTable columns={COLUMNS} label="Shares" onSelect={s => setName(s.name)} renderCard={s => <RowCard aside={<ChangeBadge percent value={s.part} />} meta={s.sector} title={s.name}>{two(s.price)}</RowCard>} rowKey={s => s.name} rows={shares} selectedKey={name} />;
};
export const Shares = { render: () => <Demo /> };

const BY_SECTOR = [
  { key: "name", label: "Name", render: s => s.name },
  { key: "price", label: "Price", align: "right", render: s => two(s.price), sortValue: s => s.price },
  { key: "note", label: "", render: () => <Tag intent="warning">busy</Tag>, only: s => Number(s.volume) > 2 }
];
const FIRST = shares[0]?.sector;
// Two levels: a section above its groups.
export const Sections = { render: () => <DataTable columns={BY_SECTOR} groupBy={s => s.sector} label="Shares for each sector, in sections" rowKey={s => s.name} rows={shares.slice().sort((a, b) => a.sector.localeCompare(b.sector))} sectionBy={s => (s.sector === FIRST ? "Home market" : "Elsewhere")} /> };
export const Groups = { render: () => <DataTable columns={BY_SECTOR} groupBy={s => s.sector} label="Shares for each sector" rowKey={s => s.name} rows={shares} /> };

const OpenDemo = () => {
  const [open, setOpen] = useState("Kwadraat");
  return <DataTable columns={BY_SECTOR} label="Shares that open" onSelect={s => setOpen(s.name === open ? "" : s.name)} openKey={open} renderOpen={s => <RangeBar format={two} high={s.high} label={"Low and high of " + s.name} low={s.low} value={s.price} />} rowKey={s => s.name} rows={shares} />;
};
// A press on a row opens it, one at a time.
export const Opens = { render: () => <OpenDemo /> };

const CheckDemo = () => {
  const [checked, setChecked] = useState(["Kwadraat"]);
  return (
    <>
      <DataTable checkLabel={s => s.name} checkedKeys={checked} columns={BY_SECTOR} label="Shares to choose" onCheck={setChecked} onSelect={() => undefined} renderCard={s => <RowCard meta={s.sector} title={s.name}>{two(s.price)}</RowCard>} rowKey={s => s.name} rows={shares} />
      {checked.length === 0 ? null : <ActionBar actions={<><Button onClick={() => setChecked([])}>Clear</Button><Button variant="primary">Compare</Button></>}>{checked.length + " selected"}</ActionBar>}
    </>
  );
};
// Ticks on several rows, and one action for all of them.
export const Checks = { render: () => <CheckDemo /> };
