import { useEffect, useState, useSyncExternalStore } from "react";
import { Alert, AppShell, Button, DataTable, Dialog, Grid, PageHeader, ReversProvider, SearchField, SegmentedControl, SideMenu, Surface, Text } from "../src/index.js";
import { COUNT, ENTRIES, GROUPS } from "./catalog.js";

// subscribe :: (() -> ()) -> () -> ()
const subscribe = notify => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};
// useRoute :: () -> String
const useRoute = () => useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#\/?/, "").replace(/\?.*$/, ""));

// Show :: { entry :: Entry, example :: Example } -> Node
const Show = ({ entry, example }) => {
  const Component = entry.meta.component;
  const Render = example.story.render;
  return Render ? <Render /> : <Component {...(example.story.args ?? {})} />;
};

// Overview :: () -> ReactElement
const Overview = () => (
  <>
    <Surface className="site-hero" tone="analysis">
      <Text variant="display">Both sides of the numbers.</Text>
      <Text className="site-lead">{COUNT} React components for sport and markets: line-ups, score boards, charts, tables and everything around them. Press, drag and type.</Text>
      <div className="site-row"><Button href="#/start" size="large" variant="primary">Get started</Button><Button href="./storybook/index.html" size="large">Storybook</Button></div>
    </Surface>
    {GROUPS.map(g => (
      <section id={g.id.toLowerCase()} key={g.id}>
        <Surface><Text variant="title">{g.id}</Text><Text muted>{g.about}</Text></Surface>
        <div className="site-planes">
          {ENTRIES.filter(e => e.group === g.id && !e.meta.parameters.hidden).map(e => (
            <Surface
              description={e.about}
              flush={e.meta.parameters.flush}
              key={e.id}
              style={{ gridColumn: `span ${e.meta.parameters.span ?? 12}` }}
              title={<a className="site-name" href={"#/" + e.id}>{e.names[0]}</a>}
              titleAs="h3"
              tone={e.meta.parameters.tone}
            >
              {e.examples[0] ? <Show entry={e} example={e.examples[0]} /> : null}
            </Surface>
          ))}
        </div>
      </section>
    ))}
  </>
);

// Props :: { api :: ComponentApi } -> ReactElement
const Props = ({ api }) => (
  <Surface description={api.about} title={api.name}>
    <DataTable
      columns={[
        { key: "name", label: "Prop", render: p => <code>{p.name}</code>, width: "20%" },
        { key: "type", label: "Type", render: p => <code className="site-type">{p.type}</code>, width: "35%" },
        { key: "about", label: "What it does", render: p => <>{p.required ? <strong>Required. </strong> : null}{p.about}</> }
      ]}
      label={"Props of " + api.name}
      rowKey={p => p.name}
      rows={api.props}
    />
    <pre className="site-code" tabIndex={0}>{api.signature}</pre>
  </Surface>
);

// Component :: { entry :: Entry } -> ReactElement
const Component = ({ entry }) => {
  const [code, setCode] = useState(false);
  return (
    <>
      <PageHeader actions={<Button icon="terminal" onClick={() => setCode(true)}>Code</Button>} description={entry.about} kind={entry.group} title={entry.names.join(", ")} />
      {entry.examples.map(e => (
        <Surface flush={entry.meta.parameters.flush} key={e.name} title={e.name} tone={entry.meta.parameters.tone}><Show entry={entry} example={e} /></Surface>
      ))}
      {entry.api.map(a => <Props api={a} key={a.name} />)}
      <Dialog onClose={() => setCode(false)} open={code} title="The code of these examples" width={860}><pre className="site-code" tabIndex={0}>{entry.examples[0]?.source}</pre></Dialog>
    </>
  );
};

const INSTALL = `git clone https://github.com/tureluren/revers.git
cd revers && npm install
npm run copy -- ../your-app    # builds, and copies to your-app/node_modules/revers`;
const USE = `import { Lineup, messagesNl, ReversProvider, Surface } from "revers";
import "revers/revers.css";

export const App = () => (
  <ReversProvider locale="nl-BE" messages={messagesNl} theme="dark">
    <Surface title="Line-ups" tone="pitch">
      <Lineup first={home} label="Line-ups" second={away} />
    </Surface>
  </ReversProvider>
);`;
const ROUTER = `import { Link } from "react-router-dom";

const RouterLink = ({ href, ...rest }) => <Link to={href} {...rest} />;

<ReversProvider link={RouterLink}>…</ReversProvider>`;
const HM = `// Row :: { id :: String, name :: String, elo :: Number }

// Teams :: { rows :: [Row] } -> ReactElement
export const Teams = ({ rows }) => (
  <DataTable columns={columns} label="Teams" rowKey={r => r.id} rows={rows} />
);

<Button varant="primary" />
// Unknown field 'varant'; expected 'ButtonProps' (did you mean 'variant'?)`;

// Start :: () -> ReactElement
const Start = () => (
  <>
    <PageHeader description="React 18.3 or 19. No other dependencies." title="Get started" tone="pitch" />
    <Surface title="Install"><Alert title="Not on npm yet">For now a script copies the build into your project. Run it again after every npm install.</Alert><pre className="site-code" tabIndex={0}>{INSTALL}</pre></Surface>
    <Surface description="The provider goes around your app once." title="Use"><pre className="site-code" tabIndex={0}>{USE}</pre></Surface>
    <Grid minWidth={420}>
      <Surface description="Every href goes through the link of your router." title="Your router" tone="market"><pre className="site-code" tabIndex={0}>{ROUTER}</pre></Surface>
      <Surface description="Revers ships Hindley-Milner signatures, the ones its own code is checked with. HinMil then checks your plain JavaScript as well." title="HinMil" tone="lists"><pre className="site-code" tabIndex={0}>{HM}</pre></Surface>
    </Grid>
    <Surface description="Yellow is always the first party or the choice, pink the second. Green and red are gain and loss, and there is always a sign or a word with it." title="Colour">
      <div className="site-colours">
        {[["Yellow", "#FFD02E"], ["Pink", "#FFB8D6"], ["Green", "#36C48C"], ["Red", "#FF8A7A"], ["Ink", "#17143D"]].map(([name, hex]) => <div key={name} style={{ background: hex, color: name === "Ink" ? "#fff" : "#17143D" }}><strong>{name}</strong><span>{hex}</span></div>)}
      </div>
    </Surface>
  </>
);

// What the device asks for.
// preferred :: () -> Theme
const preferred = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

// App :: () -> ReactElement
export const App = () => {
  const route = useRoute();
  const [theme, setTheme] = useState(preferred);
  const [search, setSearch] = useState("");
  const entry = ENTRIES.find(e => e.id === route);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = (entry ? entry.names[0] + " · " : "") + "Revers";
  }, [route, entry]);
  const wanted = search.trim().toLowerCase();
  const menu = (
    <SideMenu
      brand={<a href="#/"><img alt="Revers" height={32} src="./logo-dark.svg" /></a>}
      footer={<SegmentedControl label="Theme" onChange={v => setTheme(v === "dark" ? "dark" : "light")} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} small value={theme} />}
      groups={[
        { links: [{ label: "Overview", href: "#/", active: route === "" }, { label: "Get started", href: "#/start", active: route === "start" }] },
        ...GROUPS.map(g => ({
          label: g.id,
          links: ENTRIES.filter(e => e.group === g.id && e.names.some(n => n.toLowerCase().includes(wanted))).map(e => ({ label: e.names[0] ?? "", href: "#/" + e.id, active: e.id === route }))
        })).filter(g => g.links.length > 0)
      ]}
      header={<SearchField label="Find" onChange={setSearch} value={search} />}
      label="Components"
    />
  );
  return (
    <ReversProvider theme={theme}>
      <AppShell brand={<img alt="Revers" height={26} src="./logo-dark.svg" />} menu={menu}>
        {entry ? <Component entry={entry} /> : route === "start" ? <Start /> : <Overview />}
      </AppShell>
    </ReversProvider>
  );
};
