// The types in index.d.ts, used the way an app uses them. Only checked, never
// run: `// @ts-expect-error` marks what has to be refused.
import { createRef } from "react";
import { Button, DataTable, Field, Grid, Icon, LineChart, ReversProvider, Select, Surface, formatNumber, sortRows, useBreakpoint } from "revers";
import type { Column, IconName, LinkProps, Option, Tone } from "revers";

interface Share { name: string; price: number }

const shares: Share[] = [{ name: "Acme", price: 12 }];
const columns: Column<Share>[] = [
  { key: "name", label: "Name", render: share => share.name, isTitle: true },
  { key: "price", label: "Price", align: "right", render: share => share.price.toFixed(2), sortValue: share => share.price }
];
const tones: Tone[] = ["plain", "market"];
const icon: IconName = "calendar";
const choices: Option[] = [{ value: "a", label: "A" }];
const ref = createRef<HTMLAnchorElement>();

/** The link of a router. */
const RouterLink = ({ href, ...rest }: LinkProps) => <a href={href} ref={ref} {...rest} />;

export const App = () => (
  <ReversProvider link={RouterLink} locale="nl-BE" messages={{ close: "Dicht" }} theme="dark">
    <Grid columns={{ phone: 1, desktop: 2 }} gap={16}>
      {tones.map(tone => (
        <Surface key={tone} style={{ padding: 0 }} title={tone} tone={tone}>
          <Icon name={icon} /> {useBreakpoint()} {formatNumber(1.5, "nl", { digits: 1 })}
        </Surface>
      ))}
      <DataTable columns={columns} label="Shares" onSelect={share => share.price.toFixed()} rowKey={share => share.name} rows={sortRows(shares, columns, null, "nl")} />
      <Select label="Choice" onChange={value => value.trim()} options={choices} value="a" />
      <Button onClick={() => undefined} variant="primary">Save</Button>
    </Grid>
  </ReversProvider>
);

export const refused = [
  // @ts-expect-error: no such tone
  <Surface key="1" tone="purple" />,
  // @ts-expect-error: no such icon
  <Icon key="2" name="unicorn" />,
  // @ts-expect-error: a table needs a label for screen readers
  <DataTable columns={columns} key="3" rowKey={(share: Share) => share.name} rows={shares} />,
  // @ts-expect-error: a share has no volume
  <DataTable columns={columns} key="4" label="Shares" rowKey={(share: Share) => share.volume} rows={shares} />,
  // @ts-expect-error: a misspelled prop
  <LineChart key="5" lable="Price" series={[]} />
];
void Field;
