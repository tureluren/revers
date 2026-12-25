import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, test, vi } from "vitest";
import { AppShell, Button, CheckboxGroup, ConfirmDialog, DataTable, Dialog, FilterBar, Grid, GridItem, LineChart, Lineup, LoadState, MarginBar, messagesNl, MultiSelect, NoticeList, NumberField, Page, PageHeader, PartNav, ReversProvider, SetScores, SideMenu, Standings, Surface, Toaster } from "../src/index.js";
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
