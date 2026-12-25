<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/public/logo-dark.svg" />
    <img alt="Revers" height="72" src="site/public/logo-light.svg" />
  </picture>
</h1>

Both sides of the numbers. React components for sport and markets: line-ups, scoreboards, league tables, rate charts, and everything around them to build an app.

- **Two sides, two colours.** The first party is always yellow, the second always pink, in a scoreboard, on the field and in a chart.
- **Written for sport.** `Lineup`, `Pitch`, `Court`, `Dartboard`, `Standings`, `MatchList`, `Timeline`.
- **No dependencies** besides React 18.3 or 19. The charts and the fields are plain SVG.
- **Light and dark**, usable with the keyboard, and checked with axe.
- **Written in JavaScript with [HinMil](https://github.com/tureluren/hinmil) signatures.** The TypeScript types are generated from them, so both kinds of project get checked props.

## Install

Revers is not on npm yet. Clone it and copy the build into your app:

```sh
git clone https://github.com/tureluren/revers.git
cd revers && npm ci
./scripts/copy-to.sh ~/code/my-app
```

This puts the package in `node_modules/revers`. Run it again after `npm install` in your app, because npm removes packages it does not know.

## Use

```jsx
import { Lineup, ReversProvider, Surface } from "revers";
import "revers/revers.css";

const home = {
  name: "FC Noordhaven",
  formation: "4-3-3",
  // First the goalkeeper, then from the back to the front, each line from left to right.
  starters: [
    { id: "1", name: "Milan Claes", number: 1, rating: 7.1 }
    // and ten more
  ],
  bench: [],
  missing: [{ id: "19", name: "Jonas Pauwels", reason: "Hamstring" }]
};

export const App = () => (
  <ReversProvider theme="dark">
    <Surface title="Line-up" tone="pitch">
      <Lineup first={home} label="Line-up of FC Noordhaven" ratingScale={{ min: 5, max: 9, digits: 1 }} />
    </Surface>
  </ReversProvider>
);
```

### Provider

| Prop | What it does |
|---|---|
| `theme` | `light`, `dark` or `system` |
| `density` | `comfortable` or `compact` |
| `locale` | For numbers: `nl-BE` writes 4.182,7 |
| `messages` | The texts inside components. English by default, `messagesNl` for Dutch, or your own |
| `link` | The link component of your router. It gets `href`, `className` and `children` |

### Colour planes

A page is made of planes that touch, not of loose cards. `Surface` takes a `tone`: `plain`, `match`, `pitch`, `market`, `analysis`, `range`, `clay`, `darts` or `lists`. Every component adapts to the plane it is on.

A `Surface` has a weight as well: `level="main"` for what the page is about, `level="aside"` for what only goes with it. The space between things is always 4, 8, 12, 16, 24 or 32 pixels.

A quiet page has one coloured plane at most; the rest is `plain`. Put a long explanation in `help` (on `Surface` and `PageHeader`): it opens behind a button next to the title. A `Tag` is soft unless you make it `strong`.

### A long page

`Page` goes around a `PageHeader` and its planes. On a phone, a page of more than two and a half screens gets a row below the header with the titles of its planes. Press one to go there; the row stays in view and shows where you are. It follows the page by itself; `<Page jump={false}>` leaves it out.

### Grid

`Grid` needs no media queries of your own. There are three kinds of screen: phone (below 768 pixels), tablet (below 1025) and desktop.

```jsx
// As many columns as fit, at least 240 pixels wide
<Grid gap={4} minWidth={240}>{cards}</Grid>

// One column on a phone, two on a tablet, four on a desktop
<Grid columns={{ phone: 1, tablet: 2, desktop: 4 }} gap={4}>{cards}</Grid>

// Twelve columns: below each other on a phone, 8 and 4 next to each other on a desktop
<Grid columns={12} gap={4}>
  <GridItem span={{ desktop: 8 }}>Chart</GridItem>
  <GridItem span={{ tablet: 6, desktop: 4 }}>List</GridItem>
</Grid>

// Your own proportions, with planes below each other in a column
<Grid columns="2fr 1fr">
  <Surface title="Chart" />
  <PageColumn><Surface title="Facts" /><Surface title="News" /></PageColumn>
</Grid>
```

A `DataTable` can put rows below headings with `groupBy`, for example one for each day. A column with `only` shows its exceptions and nothing in the other rows; without any the column is gone.

`Lineup` draws everything it knows. For a quiet one: `marks={["goal", "red"]} bench="used" dense`.

A `DataTable` looks at its own width, not at that of the screen. Columns with `hideBelow` also go when the table stands in a narrow column.

## HinMil

HinMil reads the signatures in the code of Revers itself, so there is nothing to set up. Import a component, and its types are known in your own signatures too. A file that imports nothing from Revers loads them with `// ::types revers`.

```
Lineup :: LineupProps -> ReactElement
```

## TypeScript

`index.d.ts` has the same types for TypeScript, generated from the same signatures. There is nothing to set up: `import { DataTable, type Column } from "revers"`.

## Develop

Needs Node 20.19 or later.

The code is plain JavaScript. The type of everything stands above it as a comment, and HinMil checks the code against it:

```js
// FormGuideProps :: {
//   ...BaseProps,
//   -- The newest one last.
//   results :: [Result]
// }

// The last results, the newest on the right.
// FormGuide :: FormGuideProps -> ReactElement
export const FormGuide = ({ results, className, id, style }) => …
```

A line with `--` is the explanation of a prop. It ends up on the website, in `index.d.ts` and in the hover of your editor. Types that several files share are in `src/core/types.hm`.

| Command | What it does |
|---|---|
| `npm start` | The website, with every component and its props |
| `npm run storybook` | Storybook, to try props one by one |
| `npm test` | The tests |
| `npm run hm` | Checks the code against its signatures |
| `npm run check` | Signatures, types, lint, tests and build |
| `npm run site:build` | The website with Storybook in `site/dist`, as on GitHub Pages |
| `npm run api` | Writes `index.d.ts` again after a change of props |

Every component has a `*.stories.jsx` next to it. The website and Storybook both read those files, so an example is written once.

A new component is generic: it knows about players, prices and rows, not about the app that uses it. It takes its data through props, its texts through `messages`, and its colours from the plane.

## License

MIT. The icons and the font have their own licenses, see [THIRD-PARTY.md](THIRD-PARTY.md).
