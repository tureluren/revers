import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, test, vi } from "vitest";
import { ActivityRow, AppShell, Button, CheckboxGroup, ConfirmDialog, DataTable, Dialog, FilterBar, Gauge, Grid, GridItem, LineChart, Lineup, LoadState, MarginBar, messagesNl, MultiSelect, NoticeList, NumberField, Page, PageHeader, PartNav, ReversProvider, Sea, SetScores, Ship, ShipLoad, ShipPart, SideMenu, Standings, Surface, Toaster } from "../src/index.js";
import { scaleOf } from "../src/figures/gaugeScale.js";
import { linesOf } from "../src/figures/seaLines.js";
import { show } from "./helpers.jsx";

const player = n => ({ id: `p${n}`, name: `Player ${n}`, number: n, rating: 7 });
const team = (name, from) => ({ name, formation: "4-3-3", starters: Array.from({ length: 11 }, (_, i) => player(from + i)) });

describe("Button", () => {
  it("says why it is disabled, keeps the focus and does nothing", async () => {
    const onClick = vi.fn();
    const onSubmit = vi.fn();
    show(<form onSubmit={onSubmit}><Button disabledReason="Choose a player first" onClick={onClick} type="submit">Transfer</Button></form>);
    await userEvent.tab();
    const button = screen.getByRole("button", { name: "Transfer" });
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Choose a player first");
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("saves a file outside the router", () => {
    render(<ReversProvider link={({ children, href }) => <a data-router href={href}>{children}</a>}><Button download="a.csv" href="/a">Save</Button></ReversProvider>);
    const link = screen.getByRole("link", { name: "Save" });
    expect(link).toHaveAttribute("download", "a.csv");
    expect(link).not.toHaveAttribute("data-router");
  });
});

describe("Surface", () => {
  it("keeps a long explanation behind a button", async () => {
    show(<Surface help="The long story." title="Return">content</Surface>);
    expect(screen.queryByText("The long story.")).toBeNull();
    await userEvent.click(within(screen.getByRole("heading", { name: /Return/ }).parentElement).getByRole("button"));
    expect(screen.getByText("The long story.")).toBeInTheDocument();
  });
});

describe("Grid", () => {
  it("gives a screen that is left out the number of the smaller one, and a phone the whole width", () => {
    show(<Grid columns={{ phone: 1, tablet: 2 }} id="grid"><GridItem id="wide" span={{ tablet: 6 }} /><GridItem id="full" /></Grid>);
    const read = (id, name) => document.getElementById(id)?.style.getPropertyValue(name);
    expect(["phone", "tablet", "desktop"].map(s => read("grid", `--rv-cols-${s}`))).toEqual(["1", "2", "2"]);
    expect(["phone", "tablet", "desktop"].map(s => read("wide", `--rv-span-${s}`))).toEqual(["1 / -1", "span 6", "span 6"]);
    expect(read("full", "--rv-span-desktop")).toBe("1 / -1");
  });
});

describe("DataTable in a column", () => {
  it("gives every column its width, also for a narrow table", () => {
    show(<DataTable columns={[{ key: "a", label: "A", render: () => "x", width: "20%", narrowWidth: "50%" }, { key: "b", label: "B", hideBelow: "phone", render: () => "y" }]} label="t" rowKey={() => "1"} rows={[{}]} />);
    const head = screen.getByRole("columnheader", { name: "A" });
    expect(["--rv-col", "--rv-col-narrow"].map(v => head.style.getPropertyValue(v))).toEqual(["20%", "50%"]);
    expect(screen.getByRole("columnheader", { name: "B" })).toHaveClass("rv-col-phone");
  });
});

describe("LineChart", () => {
  it("says the point at the cursor, with its band and its own text for x", async () => {
    show(<LineChart formatCursor={x => `match ${x}`} label="Rating" series={[{ id: "r", label: "Rating", points: [{ x: 1, y: 10, low: 8, high: 12 }, { x: 2, y: 11 }] }]} />);
    screen.getByRole("img", { name: "Rating" }).focus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByText("match 1: Rating 10 (8 – 12)")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText("match 2: Rating 11")).toBeInTheDocument();
  });
  it("fills an area up to zero, also below it", () => {
    show(<LineChart height={132} label="Drop" series={[{ id: "d", label: "Drop", area: true, points: [{ x: 0, y: 0 }, { x: 1, y: -10 }] }]} yDomain={[-10, 10]} />);
    const fill = screen.getByRole("img", { name: "Drop" }).querySelector("path[fill^=url]");
    expect(fill?.getAttribute("d")).toMatch(/V56\.0H/);
  });
});

describe("CheckboxGroup", () => {
  it("is one group with a name, and gives the whole choice", async () => {
    const onChange = vi.fn();
    show(<CheckboxGroup help="Nothing: all" label="Show" onChange={onChange} options={[{ value: "a", label: "Goals" }, { value: "b", label: "Cards" }]} values={["a"]} />);
    expect(screen.getByRole("group", { name: "Show" })).toHaveAccessibleDescription("Nothing: all");
    await userEvent.click(screen.getByLabelText("Cards"));
    await userEvent.click(screen.getByLabelText("Goals"));
    expect(onChange.mock.calls).toEqual([[["a", "b"]], [[]]]);
  });
});

describe("DataTable: groups and exceptions", () => {
  const rows = [{ id: "a", day: "Monday", n: 2 }, { id: "b", day: "Tuesday", n: 1 }, { id: "c", day: "Monday", n: 1 }];
  const columns = [
    { key: "id", label: "Name", render: r => r.id },
    { key: "n", label: "Number", render: r => r.n, sortValue: r => r.n },
    { key: "late", label: "Late", render: () => "late", only: r => r.id === "b" },
    { key: "never", label: "Never", render: () => "never", only: () => false }
  ];

  test("rows stand below the heading of their group, sorted inside it", async () => {
    show(<DataTable columns={columns} groupBy={r => r.day} label="Days" rowKey={r => r.id} rows={rows} />);
    const names = () => screen.getAllByRole("rowheader").map(h => h.textContent);
    expect(names()).toEqual(["Monday", "a", "c", "Tuesday", "b"]);
    await userEvent.click(screen.getByRole("button", { name: /Number/ }));
    expect(names()).toEqual(["Monday", "c", "a", "Tuesday", "b"]);
  });

  test("a section stands once above the groups that belong to it", () => {
    show(<DataTable columns={columns} groupBy={r => r.day} label="Days" rowKey={r => r.id} rows={rows} sectionBy={() => "This week"} sectionLabel={s => s + "!"} />);
    expect(screen.getAllByRole("rowheader").map(h => h.textContent)).toEqual(["This week!", "Monday", "a", "c", "Tuesday", "b"]);
  });

  test("a column with exceptions shows only those, and is gone without any", () => {
    show(<DataTable columns={columns} label="Days" rowKey={r => r.id} rows={rows} />);
    expect(screen.getAllByText("late")).toHaveLength(1);
    expect(screen.queryByText("Never")).not.toBeInTheDocument();
  });
});

describe("NoticeList", () => {
  test("each notice is one line with a link; without any it says that all is well", () => {
    const { rerender } = show(<NoticeList empty="All is well" items={[{ key: "a", title: "Server down", detail: "since 9", href: "/server" }]} label="Attention" />);
    expect(screen.getByRole("link", { name: /Server down/ })).toHaveAttribute("href", "/server");
    expect(screen.queryByText("All is well")).not.toBeInTheDocument();
    rerender(<ReversProvider><NoticeList empty="All is well" items={[]} label="Attention" /></ReversProvider>);
    expect(screen.getByText("All is well")).toBeInTheDocument();
  });

  test("a notice can carry a button; its words still lead to the page", async () => {
    const onClick = vi.fn();
    show(<NoticeList items={[{ key: "a", title: "Feed refused", href: "/feed", action: <Button onClick={onClick}>Try again</Button> }]} label="Attention" />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: "Feed refused" })).toHaveAttribute("href", "/feed");
  });
});

describe("PartNav", () => {
  test("every part with its state; the open one is marked", async () => {
    const onChange = vi.fn();
    show(<PartNav active="a" label="Rules" onChange={onChange} parts={[{ key: "a", label: "Squad", state: "saved" }, { key: "b", label: "Points" }, { key: "c", label: "Races", href: "/races" }]}>Squad form</PartNav>);
    expect(screen.getByRole("button", { name: /Squad/ })).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("Squad form")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Points" }));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("link", { name: "Races" })).toHaveAttribute("href", "/races");
  });
});

describe("Lineup", () => {
  test("quiet: who came on, and the whole bench behind a button", async () => {
    const bench = [{ ...player(50), events: [{ kind: "on", minute: 63 }] }, player(51)];
    show(<Lineup bench="used" dense first={{ ...team("Home", 1), bench }} label="Line-up" marks={["goal"]} />);
    expect(screen.getByText("Came on")).toBeInTheDocument();
    expect(screen.getByText("63'")).toBeInTheDocument();
    expect(screen.queryByText("Player 51")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Whole bench (2)" }));
    expect(screen.getByText("Player 51")).toBeInTheDocument();
  });

  it("shows both teams, and who is on the bench or missing", () => {
    show(<Lineup first={{ ...team("Home", 1), bench: [player(50)], missing: [{ id: "m", name: "Absent One", reason: "Knee" }] }} label="Line-ups" second={team("Away", 20)} />);
    expect(screen.getAllByRole("img", { name: /Player/ })).toHaveLength(22);
    expect(screen.getByText("Player 50")).toBeInTheDocument();
    expect(screen.getByText("Knee")).toBeInTheDocument();
  });
  it("chooses a player with the mouse and the keyboard", async () => {
    const onSelect = vi.fn();
    show(<Lineup first={team("Home", 1)} label="Line-up" onSelect={onSelect} />);
    const marker = screen.getByRole("button", { name: /Player 9/ });
    await userEvent.click(marker);
    marker.focus();
    await userEvent.keyboard("{Enter}");
    expect(onSelect.mock.calls).toEqual([["p9"], ["p9"]]);
  });
  it("says what happened to a player", () => {
    const first = team("Home", 1);
    first.starters[8] = { ...player(9), events: [{ kind: "goal", minute: 14 }] };
    show(<Lineup first={first} label="Line-up" lists={false} />);
    expect(screen.getByRole("img", { name: /Player 9.*14'/ })).toBeInTheDocument();
  });
});

describe("DataTable", () => {
  const rows = [{ id: "a", name: "Alfa", n: 2 }, { id: "b", name: "Beta", n: 1 }];
  const columns = [
    { key: "name", label: "Name", isTitle: true, render: r => r.name },
    { key: "n", label: "Number", sortValue: r => r.n, render: r => r.n }
  ];
  const names = () => screen.getAllByRole("rowheader").map(e => e.textContent);
  it("sorts by a press on the head", async () => {
    show(<DataTable columns={columns} label="Rows" rowKey={r => r.id} rows={rows} />);
    expect(names()).toEqual(["Alfa", "Beta"]);
    await userEvent.click(screen.getByRole("button", { name: "Number" }));
    expect(names()).toEqual(["Beta", "Alfa"]);
    expect(screen.getByRole("columnheader", { name: "Number" })).toHaveAttribute("aria-sort", "ascending");
  });
  it("selects a row once, also through its button", async () => {
    const onSelect = vi.fn();
    show(<DataTable columns={columns} label="Rows" onSelect={onSelect} rowKey={r => r.id} rows={rows} />);
    await userEvent.click(screen.getByRole("button", { name: "Beta" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(rows[1]);
  });
  it("shows what to do without rows", () => {
    show(<DataTable columns={columns} empty={<p>Nothing yet</p>} label="Rows" rowKey={r => r.id} rows={[]} />);
    expect(screen.getByText("Nothing yet")).toBeInTheDocument();
  });
});

// Pretends that the screen is this wide.
const withWidth = (width, run) => async () => {
  const original = window.matchMedia;
  window.matchMedia = (query => ({ matches: width <= Number(/max-width: (\d+)px/.exec(query)?.[1] ?? 0), addEventListener: () => undefined, removeEventListener: () => undefined }));
  try {
    await run();
  } finally {
    window.matchMedia = original;
  }
};

describe("SideMenu", () => {
  it("shows the parts of an app, a number, and an entry that does something", async () => {
    const onSelect = vi.fn();
    show(<SideMenu areas={[{ label: "Tennis", href: "/tennis", icon: "circle-dot", active: true }]} groups={[{ links: [{ label: "Runs", href: "/runs", count: 2, attention: "One is stuck" }, { label: "Log out", onSelect }] }]} label="Menu" />);
    expect(screen.getByRole("link", { name: "Tennis" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /Runs.*2.*One is stuck/ })).toHaveAttribute("href", "/runs");
    await userEvent.click(screen.getByRole("button", { name: "Log out" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});

describe("on a phone", () => {
  it("closes the menu after a choice", withWidth(390, async () => {
    show(<AppShell menu={<SideMenu groups={[{ links: [{ label: "Log out", onSelect: () => undefined }] }]} label="Menu" />}>page</AppShell>);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.click(screen.getByRole("button", { name: "Log out" }));
    expect(screen.queryByRole("button", { name: "Log out" })).toBeNull();
  }));
  it("tucks the filters away, and lets the tabs scroll with the page", withWidth(390, async () => {
    show(<PageHeader navigation={<span>tabs</span>} title="List"><FilterBar tuck><input aria-label="Search" /></FilterBar></PageHeader>);
    expect(screen.queryByLabelText("Search")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Filters" }));
    expect(screen.getByLabelText("Search").closest(".is-sticky")).not.toBeNull();
    expect(screen.getByText("tabs").closest(".is-sticky")).toBeNull();
  }));
  describe("on a long page", () => {
    const planes = <><PageHeader title="A team"><span>filters</span></PageHeader><Surface title="Form" /><Surface title="Matches"><Surface title="Inside" /></Surface><Surface /><Surface title="Squad" /></>;
    const withHeight = (height, run) => withWidth(390, async () => {
      vi.stubGlobal("ResizeObserver", class {
        constructor(notify) { this.notify = notify; }
        observe() { this.notify(); }
        disconnect() { /* nothing to stop */ }
      });
      const measured = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(height);
      try { await run(); }
      finally { measured.mockRestore(); vi.unstubAllGlobals(); }
    });
    it("jumps to the titled planes, and only that row stays in view", withHeight(5000, async () => {
      const scroll = vi.fn();
      Element.prototype.scrollIntoView = scroll;
      show(<Page>{planes}</Page>);
      const row = screen.getByRole("navigation", { name: "On this page" });
      expect(Array.from(row.querySelectorAll("button"), b => b.textContent)).toEqual(["Form", "Matches", "Squad"]);
      expect(screen.getByText("filters").closest(".is-sticky")).toBeNull();
      await userEvent.click(screen.getByRole("button", { name: "Squad" }));
      expect(scroll).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("heading", { name: "Squad" }).closest("section")).toHaveFocus();
    }));
    it("leaves the row out on a short page", withHeight(900, async () => {
      show(<Page>{planes}</Page>);
      expect(screen.queryByRole("navigation")).toBeNull();
    }));
    it("leaves the row out with jump={false}", withHeight(5000, async () => {
      show(<Page jump={false}>{planes}</Page>);
      expect(screen.queryByRole("navigation")).toBeNull();
    }));
  });
});

describe("Dialog", () => {
  it("closes and gives the focus back", async () => {
    const Demo = () => {
      const [open, setOpen] = useState(false);
      return <><button onClick={() => setOpen(true)} type="button">Open</button><Dialog onClose={() => setOpen(false)} open={open} title="Title"><input aria-label="Inside" /></Dialog></>;
    };
    show(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog", { name: "Title" });
    // jsdom has no modal dialogs; scripts/shots.mjs tries Escape in a real browser.
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Open" })).toHaveFocus();
  });
  it("confirms or cancels", async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    show(<ConfirmDialog confirmLabel="Delete" danger onCancel={onCancel} onConfirm={onConfirm} open title="Sure?" />);
    await userEvent.click(await screen.findByRole("button", { name: "Delete" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect([onConfirm.mock.calls.length, onCancel.mock.calls.length]).toEqual([1, 1]);
  });
});

describe("NumberField", () => {
  const Demo = ({ onChange }) => {
    // start :: Number | Null
    const start = 0.2;
    const [value, setValue] = useState(start);
    return <NumberField label="Stake" max={1} min={0} onChange={n => { setValue(n); onChange(n); }} step={0.1} value={value} />;
  };
  it("adds without rounding errors, takes a comma, and stays inside its limits", async () => {
    const onChange = vi.fn();
    show(<Demo onChange={onChange} />);
    const input = screen.getByRole("spinbutton", { name: /Stake/ });
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith(0.3);
    await userEvent.clear(input);
    expect(onChange).toHaveBeenLastCalledWith(null);
    await userEvent.type(input, "0,75");
    expect(onChange).toHaveBeenLastCalledWith(0.75);
    await userEvent.clear(input);
    await userEvent.type(input, "9");
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(1);
  });
});

describe("MultiSelect", () => {
  it("searches, adds with Enter and removes with Backspace", async () => {
    const Demo = () => {
      const [values, setValues] = useState([]);
      return <><MultiSelect label="Teams" onChange={setValues} options={[{ value: "a", label: "Alfa" }, { value: "b", label: "Beta" }]} values={values} /><output>{values.join()}</output></>;
    };
    show(<Demo />);
    const input = screen.getByRole("combobox", { name: "Teams" });
    await userEvent.type(input, "be{Enter}");
    expect(screen.getByText("b")).toBeInTheDocument();
    await userEvent.type(input, "{Backspace}");
    expect(screen.queryByText("Beta", { selector: ".rv-tag *, .rv-tag" })).toBeNull();
  });
  it("asks for options and keeps the names of what was chosen", async () => {
    const onSearch = vi.fn();
    const onChange = vi.fn();
    const props = { label: "Teams", chosen: [{ value: "z", label: "Zeta" }], onChange, onSearch, options: [], values: ["z"] };
    const { rerender } = show(<MultiSelect {...props} loading />);
    const input = screen.getByRole("combobox", { name: "Teams" });
    await userEvent.click(input);
    expect(onSearch.mock.calls).toEqual([[""]]);
    expect(screen.getByText("Zeta")).toBeInTheDocument();
    expect(screen.getByRole("option")).toHaveTextContent("Loading");
    await userEvent.type(input, "x");
    expect(onSearch).toHaveBeenLastCalledWith("x");
    // What the server finds is shown, also when the name does not have the text.
    rerender(<MultiSelect {...props} options={[{ value: "a", label: "Alfa" }]} />);
    await userEvent.click(screen.getByRole("option", { name: "Alfa" }));
    expect(onChange).toHaveBeenCalledWith(["z", "a"]);
    expect(onSearch).toHaveBeenLastCalledWith("");
  });
});

describe("something that runs", () => {
  it("gives a gauge the colour of its value, and a dash without one", () => {
    const { container, rerender } = show(<Gauge dangerFrom={85} label="Processor" max={100} text="72 °C" value={72} warningFrom={70} />);
    expect(screen.getByText("72 °C")).toBeInTheDocument();
    expect(container.querySelector(".rv-gauge")).toHaveClass("is-warning");
    expect(container.querySelector(".rv-gauge-needle").style.transform).toBe("rotate(129.6deg)");
    rerender(<Gauge label="Processor" max={100} value={null} />);
    expect(screen.getByText("–")).toBeInTheDocument();
    expect(container.querySelector(".rv-gauge-needle")).toBeNull();
  });
  it("lets you choose the load of a ship, and says all about it", async () => {
    const onClick = vi.fn();
    show(<Sea label="Machines"><Ship flag title="Office"><ShipLoad checked={false} icon="mail" label="Mail on Office, runs" onClick={onClick} title="Mail" /><ShipLoad icon="key" label="Only a picture" title="Key" /></Ship></Sea>);
    await userEvent.click(screen.getByRole("checkbox", { name: "Mail on Office, runs" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  });
  it("shows the same ships from the side", () => {
    const { container } = show(<Sea label="Machines" view="side"><Ship flag footer="46 °C" title="Office"><ShipLoad icon="mail" label="Mail" title="Mail" /></Ship></Sea>);
    expect(screen.getByText("Office")).toBeInTheDocument();
    expect(screen.getByText("Mail")).toBeInTheDocument();
    expect(container.querySelector(".rv-ship-flag")).not.toBeNull();
    expect(container.querySelector(".rv-ship-bow")).toBeNull();
  });
  it("says what a ship is doing, with its menu, from both sides", () => {
    [false, true].forEach(side => {
      const { unmount } = show(<Sea label="Machines" view={side ? "side" : "top"}><Ship actions={<button type="button">Menu</button>} footer="Planning" large status="Healthy" title="Office"><ShipPart icon="mail" note="Sends the mail" status="Ready" title="Mail">12 sent</ShipPart></Ship></Sea>);
      expect(screen.getByRole("button", { name: "Menu" })).toBeInTheDocument();
      expect(screen.getByText("Planning")).toHaveClass("rv-ship-foot");
      expect(screen.getByText("Healthy")).toHaveClass("rv-status");
      expect(screen.getByRole("group", { name: "Mail" })).toHaveTextContent("Sends the mail");
      expect(screen.getByText("12 sent")).toBeInTheDocument();
      unmount();
    });
  });
  it("draws a line for every link whose ends are there", () => {
    const links = [{ from: "a", to: "b-mail" }, { from: "a", to: "gone" }];
    const { container } = show(<Sea label="Machines" links={links}><Ship id="a" title="A" /><Ship id="b" title="B"><ShipLoad icon="mail" id="b-mail" label="Mail" title="Mail" /></Ship></Sea>);
    expect(container.querySelectorAll(".rv-sea-lines path")).toHaveLength(1);
  });
  it("runs lines under a row of ships, over it from the side, and behind ships below each other", () => {
    const [a, b, low] = [{ x: 0, y: 40, w: 100, h: 60 }, { x: 200, y: 20, w: 100, h: 100 }, { x: 0, y: 200, w: 100, h: 60 }];
    const to = { ship: b, at: { x: 210, y: 30, w: 40, h: 20 } };
    const tie = ship => ({ from: { ship, at: ship }, to, lane: 0, intent: "positive" });
    expect(linesOf(false, 1, [a, b, low])([tie(a)])[0]).toMatchObject({ d: "M50 100V122Q50 130 58 130H222Q230 130 230 122V120", behind: false });
    expect(linesOf(true, 1, [a, b, low])([tie(a)])[0].d).toBe("M50 40V18Q50 10 58 10H222Q230 10 230 18V30");
    expect(linesOf(false, 1, [a, b, low])([tie(low)])[0]).toMatchObject({ d: "M50 230L230 70", behind: true });
  });
  it("writes a round scale in even steps, with the value on the dial", () => {
    expect(scaleOf(20, 95)).toEqual([20, 40, 60, 80]);
    expect(scaleOf(0, 5)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(scaleOf(5, 5)).toEqual([]);
    const { container } = show(<Gauge dangerFrom={85} label="Processor" max={100} round text="50 °C" value={50} warningFrom={70} />);
    expect(screen.getByText("50 °C")).toBeInTheDocument();
    expect(container.querySelector(".rv-gauge-needle").style.transform).toBe("rotate(0deg)");
  });
  it("turns only while it is busy", () => {
    const { container, rerender } = show(<ActivityRow busy icon="download" status="Working" title="Importer" />);
    expect(container.querySelector(".rv-activity-row")).toHaveClass("is-busy");
    rerender(<ActivityRow icon="download" status="Ready" title="Importer" />);
    expect(container.querySelector(".rv-activity-row")).not.toHaveClass("is-busy");
  });
});

describe("messages and states", () => {
  it("shows a toast from outside React and takes it away", () => {
    vi.useFakeTimers();
    // toast :: ToastMessage -> ()
    let toast = () => undefined;
    show(<Toaster onReady={f => { toast = f; }} />);
    act(() => toast({ text: "Saved", intent: "positive" }));
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    act(() => { vi.advanceTimersByTime(4100); });
    expect(screen.queryByText("Saved")).toBeNull();
    vi.useRealTimers();
  });
  it("tries again after an error, and shows the content when it is ready", async () => {
    const onRetry = vi.fn();
    const { rerender } = show(<LoadState onRetry={onRetry} status="error">content</LoadState>);
    expect(screen.queryByText("content")).toBeNull();
    await userEvent.click(screen.getByRole("button"));
    expect(onRetry).toHaveBeenCalledTimes(1);
    rerender(<LoadState status="ready">content</LoadState>);
    expect(screen.getByText("content")).toBeInTheDocument();
  });
  it("speaks Dutch and uses the link of the router", () => {
    render(
      <ReversProvider link={({ children, href, className }) => <a className={className} data-router href={href}>{children}</a>} messages={messagesNl}>
        <Lineup first={{ ...team("Thuis", 1), bench: [player(50)] }} label="Opstelling" />
        <SideMenu groups={[{ links: [{ href: "/teams", label: "Teams" }] }]} label="Menu" />
      </ReversProvider>
    );
    expect(screen.getByRole("heading", { name: messagesNl.bench })).toBeInTheDocument();
    expect(within(screen.getByRole("navigation")).getByRole("link", { name: "Teams" })).toHaveAttribute("data-router");
  });
});

describe("MarginBar", () => {
  it("writes the margin and keeps the band on the scale", () => {
    const { container } = show(<MarginBar center={50} centerLabel="average" items={[{ label: "Clay", value: 95, margin: 10 }]} />);
    expect(screen.getByText("95 ± 10")).toBeInTheDocument();
    expect(screen.getByText("average")).toBeInTheDocument();
    expect(container.querySelector(".rv-margin-track > span")).toHaveStyle({ left: "85%", width: "15%" });
  });
});

describe("SetScores", () => {
  it("shows the sets of both parties, the tie-break with the loser", () => {
    show(<SetScores label="Sets" names={["Vermeer", "Lindqvist"]} sets={[{ first: 7, second: 6, tiebreak: 4 }, { first: 3, second: 6 }]} />);
    const rows = screen.getAllByRole("row").slice(1);
    expect(within(rows[0]).getAllByRole("cell").map(c => c.textContent)).toEqual(["7", "3"]);
    expect(within(rows[1]).getAllByRole("cell").map(c => c.textContent)).toEqual(["64", "6"]);
  });
});

describe("Standings", () => {
  it("takes columns of your own before the points", () => {
    show(<Standings extra={[{ key: "strength", label: "Strength", render: () => "81" }]} label="League" rows={[{ id: "a", name: "A", rank: 1, won: 1, drawn: 0, lost: 0, goalsFor: 2, goalsAgainst: 0, points: 3 }]} />);
    const heads = screen.getAllByRole("columnheader").map(h => h.textContent);
    expect(heads.at(-2)).toContain("Strength");
  });
});
