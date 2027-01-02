// Generated from the signatures in the code by scripts/api.mjs (npm run api): do not edit.
import type { CSSProperties, ComponentType, MouseEvent, ReactElement, ReactNode } from "react";

/** The background of a colour plane. Everything on it adapts by itself. */
export type Tone = "plain" | "match" | "pitch" | "market" | "analysis" | "range" | "clay" | "darts" | "lists";

/** The two parties: yellow is always the first one or the choice, pink the second. */
export type Side = "first" | "second";

/** What a message or a label means. */
export type Intent = "neutral" | "info" | "positive" | "warning" | "negative";

export type Theme = "light" | "dark";

export type Density = "comfortable" | "compact";

export type Size = "small" | "medium" | "large";

export type Result = "win" | "draw" | "loss";

export type Breakpoint = "phone" | "tablet" | "desktop";

/** The props that every component takes. */
export interface BaseProps {
  id?: string;
  className?: string;
  style?: CSSProperties;
}

/** What Revers asks of a link. Plug in the link of your router with `ReversProvider link`. */
export interface LinkProps {
  href: string;
  className?: string;
  title?: string;
  style?: CSSProperties;
  onClick?: (event: MouseEvent) => void;
  "aria-label"?: string;
  "aria-current"?: "page" | "true";
  role?: string;
  tabIndex?: number;
  children?: ReactNode;
}

export type LinkComponent = ComponentType<LinkProps>;

/** A choice in a list. */
export interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface BarSeries {
  id: string;
  label: string;
  /** One for every category; `null` has no bar. */
  values: (number | null)[];
  /** Left out: yellow, pink and further. */
  color?: string;
}

export interface BarChartProps extends BaseProps {
  label: string;
  categories: string[];
  series: BarSeries[];
  /** On top of each other instead of next to each other. */
  stacked?: boolean;
  /** With one series: green above zero and red below. */
  signed?: boolean;
  height?: number;
  formatY?: (value: number) => string;
  legend?: boolean;
  /** A press on a category, with its place in the list. */
  onSelect?: (value: number) => void;
}

/** A day with how much there is, from 0 to 1. `null` is a day without anything to expect. */
export interface CalendarDay {
  /** For example "2026-12-31". */
  day: string;
  share: number | null;
  /** What it says when you point at it. */
  text: string;
}

export interface DayCalendarProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  /** In any order; a day that is left out stays empty. */
  days: CalendarDay[];
  /** The first and the last day it shows. */
  from: string;
  to: string;
  /** The words at the two ends of the colours. Left out: no legend. */
  scale?: [string, string];
  onSelect?: (value: string) => void;
}

export interface DonutChartProps extends BaseProps {
  label: string;
  /** From the top, clockwise. A part without a colour gets one of its own. */
  parts: SharePart[];
  /** In the middle, for example "84 %". */
  text?: string;
  /** Small, below it. */
  note?: string;
  /** Left out: with names and values beside or below the ring. */
  legend?: boolean;
}

export interface HeatRow {
  key: string;
  label: ReactNode;
  /** A number per column, in the order of the columns. */
  values: number[];
  /** The column where it is now, with an outline. */
  marked?: number;
  side?: Side;
}

export interface HeatGridProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  columns: string[];
  rows: HeatRow[];
  /** Above the names. */
  corner?: string;
  format?: (value: number) => string;
  /** Values below this stay empty. */
  smallest?: number;
}

export interface LegendItem {
  label: string;
  /** A CSS colour. */
  color: string;
}

export interface LegendProps extends BaseProps {
  items: LegendItem[];
  /** After the colours, one more remark. */
  children?: ReactNode;
}

/** A point on a line. A `null` is a gap; `low` and `high` draw a band around it. */
export interface ChartPoint {
  x: number;
  y: number | null;
  low?: number;
  high?: number;
}

export type SeriesShape = "line" | "step" | "dots";

export interface ChartSeries {
  id: string;
  label: string;
  points: ChartPoint[];
  shape?: SeriesShape;
  /** Fills the space between the line and zero, or the edge when zero is out of view. */
  area?: boolean;
  dashed?: boolean;
  /** A dot on every point. */
  marked?: boolean;
  /** A CSS colour. Left out: yellow, pink and further. */
  color?: string;
}

/** A straight line with a word, for example the previous close. */
export interface ChartLine {
  axis: "x" | "y";
  at: number;
  label?: string;
}

export interface LineChartProps extends BaseProps {
  /** What the chart shows, for screen readers. */
  label: string;
  series: ChartSeries[];
  /** With `time`, x is in milliseconds. */
  xScale?: "number" | "time";
  height?: number;
  formatX?: (value: number) => string;
  formatY?: (value: number) => string;
  /** The x at the cursor, when there is room for more than on the axis. Left out: `formatX`. */
  formatCursor?: (value: number) => string;
  xDomain?: [number, number];
  yDomain?: [number, number];
  xTicks?: number[];
  lines?: ChartLine[];
  /** The lowest value at the top, for example for places in a table. */
  reversed?: boolean;
  /** The last value of every line at the right edge. */
  endLabels?: boolean;
  /** New points keep coming: the last one of every line pulses. */
  live?: boolean;
  /** Left out: as soon as there are two lines. */
  legend?: boolean;
  /** A press on the chart, with the x of the nearest point. */
  onSelect?: (value: number) => void;
}

export interface MarginItem {
  label: string;
  /** Instead of the label, for example a `Term`. */
  explained?: ReactNode;
  value: number;
  /** How sure it is: the band runs from the value minus this to the value plus this. */
  margin?: number;
  /** How the number is written, for example "+0.02 ± 0.04". */
  text?: string;
  /** Small, below the bar. */
  note?: ReactNode;
  /** A scale of its own. */
  low?: number;
  high?: number;
  /** What to compare with on this scale. */
  center?: number;
}

export interface MarginBarProps extends BaseProps {
  items: MarginItem[];
  low?: number;
  high?: number;
  /** The line to compare with: the average, or no effect. */
  center?: number;
  /** What the line in the middle is, for example "average". Once, below the bars. */
  centerLabel?: string;
}

export interface MiniBarsProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  /** The oldest first; the last one stands out. */
  values: number[];
  height?: number;
  /** What it shows, in view above the bars. */
  caption?: ReactNode;
  /** At the end of that line, for example the total. */
  aside?: ReactNode;
  /** What each bar is, for example "14:00 – 15:00". Pointing at a bar then shows its number. */
  names?: string[];
  /** Below the bars, spread from the first to the last. */
  axis?: string[];
  /** When there was nothing to measure, for example because the machine was off: a shade instead of an empty place. In the same order as `values`. */
  off?: boolean[];
  /** What to say then instead of the number. */
  offLabel?: string;
  formatValue?: (value: number) => string;
}

/** A piece of a bar. */
export interface MirrorPart {
  value: number;
  /** On the bar; needs some room. */
  text?: string;
  /** What it is, for screen readers and on hover. */
  label?: string;
}

export interface MirrorHalf {
  /** Counted from the middle; the second part is darker. */
  parts: MirrorPart[];
  /** Above the bar, at the outside. */
  title?: ReactNode;
  /** Small, after the title. */
  note?: ReactNode;
  /** A full bar, for example the record. Left out: `high`. */
  of?: number;
}

export interface MirrorItem {
  key: string;
  /** In the middle. */
  label?: ReactNode;
  first: MirrorHalf | null;
  second: MirrorHalf | null;
}

export interface MirrorBarsProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  items: MirrorItem[];
  /** A full bar on both sides. Left out: the highest in the list. */
  high?: number;
  size?: "small" | "large";
}

/** A box in the diagram. */
export interface NetworkNode {
  id: string;
  title: string;
  /** Below the title, one line each. */
  lines?: string[];
  intent?: Intent;
  /** What the colour means, for screen readers. */
  status?: string;
  selected?: boolean;
  /** The row, from the top. */
  row: number;
}

export interface NetworkLink {
  from: string;
  to: string;
  broken?: boolean;
}

export interface NetworkDiagramProps extends BaseProps {
  label: string;
  nodes: NetworkNode[];
  links: NetworkLink[];
  onSelect?: (value: string) => void;
}

export interface RadarAxis {
  id: string;
  label: string;
}

export interface RadarSeries {
  label: string;
  /** A value per axis, by its `id`; `null` is not known. */
  values: Record<string, number | null>;
  side: Side;
}

export interface RadarChartProps extends BaseProps {
  /** What the chart shows, for screen readers. */
  label: string;
  /** At least three. */
  axes: RadarAxis[];
  series: RadarSeries[];
  /** The value in the middle and at the edge. */
  low?: number;
  high?: number;
  format?: (value: number) => string;
}

export interface ScatterPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  /** One of the parties it is about: large, in its colour, with its name. */
  side?: Side;
}

export interface ScatterChartProps extends BaseProps {
  /** What the chart shows, for screen readers. */
  label: string;
  points: ScatterPoint[];
  xLabel: string;
  yLabel: string;
  /** What the left and the right edge mean, for example "Defensive" and "Attacking". */
  ends?: [string, string];
  /** A line at this x, for example the average. */
  middle?: number;
  height?: number;
  formatX?: (value: number) => string;
  formatY?: (value: number) => string;
}

/** A score with its probability, from 0 to 1. */
export interface ScoreCell {
  home: number;
  away: number;
  p: number;
}

export interface ScoreMatrixProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  cells: ScoreCell[];
  /** Above the scores, and above the column with the winning margin. */
  resultsLabel?: string;
  marginLabel?: string;
  /** Beside the scores: about the first party, the draw and the second party. */
  captions?: ReactNode[];
  /** The score it became, with an outline. */
  actual?: { home: number; away: number };
  /** Scores below this probability are left out. */
  smallest?: number;
}

export interface SparklineProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  values: number[];
  /** The difference that fills the height, at least. Without it a line that hardly moves looks as wild as any other. */
  span?: number;
  width?: number;
  height?: number;
}

/** A state that things can be in, with its CSS colour. */
export interface StatePart {
  id: string;
  label: string;
  color: string;
}

export interface StateBar {
  key: string;
  /** What it is, for example "20:00 – 21:00". */
  name: string;
  /** How many per state, by the `id` of a part. */
  values: Record<string, number>;
  /** A dark plane behind it, for example because the machine was off. */
  shaded?: boolean;
}

/** A word below the bars; `at` counts in bars from the left, so 0 is the left edge. */
export interface BarTick {
  at: number;
  label: string;
}

export interface StateBarsProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  parts: StatePart[];
  bars: StateBar[];
  ticks?: BarTick[];
  /** A line across the bars, for example at this moment. */
  marker?: BarTick;
  /** What is left and right of the marker. */
  sides?: [string, string];
  /** What a dark plane means. */
  shadedLabel?: string;
  /** When a bar holds nothing. */
  emptyLabel?: string;
  height?: number;
  selectedKey?: string | null;
  /** A press on a bar that holds something. */
  onSelect?: (value: string) => void;
}

/** One moment at which something is added. */
export interface StepEvent {
  at: number;
  amount: number;
}

export interface StepSeries {
  id: string;
  label: string;
  events: StepEvent[];
}

export interface StepChartProps extends BaseProps {
  label: string;
  series: StepSeries[];
  /** Up to where the lines go: now, or the end. */
  until: number;
  xDomain?: [number, number];
  xTicks?: number[];
  height?: number;
  formatX?: (value: number) => string;
  formatY?: (value: number) => string;
}

export interface TimelineEvent {
  at: number;
  side: Side;
  label: string;
  /** A circle for a goal, a square for a card. */
  shape?: "circle" | "square";
}

/** The pressure at a moment: above zero is the first party, below the second. */
export interface TimelineValue {
  at: number;
  value: number;
}

export interface TimelineProps extends BaseProps {
  label: string;
  values: TimelineValue[];
  events?: TimelineEvent[];
  /** The start and the end. */
  domain: [number, number];
  /** Where the handle is. */
  position?: number;
  defaultPosition?: number;
  onPositionChange?: (value: number) => void;
  /** Nothing is known after this moment: the match is still going on. */
  until?: number;
  ticks?: number[];
  format?: (value: number) => string;
  /** What yellow and pink mean. */
  names?: [string, string];
  /** With a button that plays it. */
  playable?: boolean;
  height?: number;
}

export interface CompareItem {
  label: string;
  first: number;
  second: number;
  /** How the numbers are written, for example "54%". */
  firstText?: string;
  secondText?: string;
}

export interface CompareProps extends BaseProps {
  items: CompareItem[];
  /** The names of the two parties, for screen readers. */
  names?: [string, string];
}

export interface ResultItem {
  label: string;
  result: Result;
  /** How big the difference was. */
  margin: number;
  /** For the mouse and for screen readers, for example "Westmeer 2-1". */
  title?: string;
}

export interface ResultBarsProps extends BaseProps {
  label: string;
  items: ResultItem[];
  height?: number;
  onSelect?: (value: number) => void;
  /** Below it, for example "Higher is a bigger difference". */
  note?: ReactNode;
}

export interface RatingBarItem {
  label: string;
  /** `null` did not play. */
  value: number | null;
  title?: string;
}

export interface RatingBarsProps extends BaseProps {
  label: string;
  items: RatingBarItem[];
  /** From here on a bar is yellow. */
  highlightFrom: number;
  /** Where the bars start. */
  min?: number;
  max?: number;
  digits?: number;
  height?: number;
  note?: ReactNode;
}

export interface RankedItem {
  label: string;
  value: number;
  text?: string;
  /** The place in the group. */
  rank?: number;
  /** From 0 to 1: how far the bar goes. */
  part: number;
  /** From 0 to 1: the pink mark to compare with, for example the average. */
  compare?: number;
}

export interface RankedBarProps extends BaseProps {
  title?: ReactNode;
  items: RankedItem[];
  /** What the pink mark is, for screen readers. */
  compareLabel?: string;
}

export interface RangeBarProps extends BaseProps {
  label?: string;
  low: number;
  high: number;
  value: number;
  format?: (value: number) => string;
  /** On one line, for in a table. */
  inline?: boolean;
}

export interface DivergingItem {
  label: string;
  value: number;
  text?: string;
}

export interface DivergingBarProps extends BaseProps {
  items: DivergingItem[];
}

export interface BarListItem {
  label: string;
  value: number;
  text?: string;
  href?: string;
}

export interface BarListProps extends BaseProps {
  items: BarListItem[];
  /** The value of a full bar. Left out: the highest one. */
  max?: number;
}

export interface SharePart {
  label: string;
  value: number;
  text?: string;
  color?: string;
}

export interface ShareBarProps extends BaseProps {
  label: string;
  parts: SharePart[];
  /** Left out: with names and shares below the bar. */
  legend?: boolean;
  /** The shares are written in the bar itself. */
  inside?: boolean;
}

export type ButtonVariant = "primary" | "strong" | "quiet" | "danger" | "bare";

export interface ButtonProps extends BaseProps {
  /** One `primary` button per plane, the rest is calm. */
  variant?: ButtonVariant;
  size?: Size;
  icon?: IconName;
  /** After the text. */
  endIcon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  /** Why it cannot be used now. It is disabled then, but can have the focus, and shows the reason. */
  disabledReason?: string;
  /** Takes the full width. */
  fill?: boolean;
  type?: "button" | "submit" | "reset";
  /** Then it is a link that looks like a button. */
  href?: string;
  /** The file name: the browser saves what is at `href`, instead of opening it. */
  download?: string;
  title?: string;
  pressed?: boolean;
  onClick?: (event: MouseEvent) => void;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  "aria-describedby"?: string;
  children?: ReactNode;
}

export interface FavoriteButtonProps extends BaseProps {
  /** What it marks, for example "Favorite: Ghent". It stays the same when pressed: screen readers say whether it is on. */
  label: string;
  checked: boolean;
  onChange?: (value: boolean) => void;
  icon?: IconName;
  size?: Size;
  disabled?: boolean;
}

export interface FieldProps extends BaseProps {
  label?: ReactNode;
  /** The label is only for screen readers. */
  hideLabel?: boolean;
  help?: ReactNode;
  /** What is wrong. Takes the place of the help. */
  error?: ReactNode;
  /** After the label, for example an `InfoTip`. */
  aside?: ReactNode;
  /** The id of your own control inside the field. */
  controlId?: string;
  children?: ReactNode;
}

export interface IconButtonProps extends BaseProps {
  icon: IconName;
  /** What the button does. Screen readers say it, the mouse shows it. */
  label: string;
  variant?: ButtonVariant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  /** Why the button is off. It shows on hover and switches the button off. */
  disabledReason?: string;
  pressed?: boolean;
  href?: string;
  onClick?: (event: MouseEvent) => void;
}

export interface LevelSliderProps extends BaseProps {
  label: string;
  /** The names of the levels, the lowest first: three to six. */
  levels: string[];
  /** From 1. */
  value: number;
  onChange: (value: number) => void;
  help?: ReactNode;
  /** On one line, for in a table: the label is only for screen readers. */
  compact?: boolean;
  disabled?: boolean;
}

export interface LevelTagProps extends BaseProps {
  /** The names of the levels, the lowest first: three to six. */
  levels: string[];
  /** From 1. */
  value: number;
}

export interface MultiSelectProps extends BaseProps {
  label: string;
  hideLabel?: boolean;
  options: Option[];
  /** For options from a server: gets what is typed, and an empty text when the list opens. `options` is then shown as it is. */
  onSearch?: (value: string) => void;
  /** The options are on their way. */
  loading?: boolean;
  /** The names of chosen values that are not in `options` now. */
  chosen?: Option[];
  values: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  help?: ReactNode;
  error?: ReactNode;
  /** After the label, for example an `InfoTip`. */
  aside?: ReactNode;
  disabled?: boolean;
}

export interface NumberFieldProps extends BaseProps {
  label: string;
  hideLabel?: boolean;
  /** `null` is an empty field. */
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** After the number, for example "%". */
  unit?: string;
  help?: ReactNode;
  error?: ReactNode;
  aside?: ReactNode;
  disabled?: boolean;
}

export interface SearchFieldProps extends BaseProps {
  /** What you search, for example "Find a club". Also the placeholder. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
}

export interface SegmentedControlProps extends BaseProps {
  /** What you choose, for screen readers. */
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  /** Smaller, for in a table or a header. */
  small?: boolean;
}

export interface SelectProps extends BaseProps {
  label: string;
  hideLabel?: boolean;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  /** Shown while the value is empty. */
  placeholder?: string;
  help?: ReactNode;
  error?: ReactNode;
  aside?: ReactNode;
  disabled?: boolean;
  name?: string;
}

export interface SliderProps extends BaseProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (value: number) => string;
  /** The value large above the bar. */
  showValue?: boolean;
  help?: ReactNode;
  disabled?: boolean;
}

export interface TextControlProps extends BaseProps {
  label: string;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  help?: ReactNode;
  error?: ReactNode;
  aside?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  autoFocus?: boolean;
  name?: string;
  maxLength?: number;
}

export interface TextFieldProps extends TextControlProps {
  type?: "text" | "email" | "password" | "url" | "tel" | "date" | "time" | "datetime-local";
  icon?: IconName;
  /** Before the text, for example "from". */
  start?: ReactNode;
  /** After the text, for example a unit or a button. */
  end?: ReactNode;
  autoComplete?: string;
  /** Text to choose from while typing. */
  suggestions?: string[];
  onEnter?: () => void;
}

export interface TextAreaProps extends TextControlProps {
  rows?: number;
}

export interface ToggleProps extends BaseProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  name?: string;
  /** What it does, for the pointer. */
  title?: string;
  /** Without a visible label. */
  "aria-label"?: string;
}

export type SwitchProps = ToggleProps;

export interface CheckboxProps extends ToggleProps {
  /** Some, but not all, of the items below it. */
  indeterminate?: boolean;
}

export interface CheckboxOption extends Option {
  description?: ReactNode;
}

export interface CheckboxGroupProps extends BaseProps {
  /** What you choose. */
  label: string;
  /** The label is only for screen readers. */
  hideLabel?: boolean;
  options: CheckboxOption[];
  values: string[];
  onChange: (value: string[]) => void;
  /** Next to each other. */
  inline?: boolean;
  help?: ReactNode;
  /** What is wrong. Takes the place of the help. */
  error?: ReactNode;
  /** After the label, for example an `InfoTip`. */
  aside?: ReactNode;
}

export interface RadioProps extends BaseProps {
  /** What you choose. */
  label: string;
  /** The label is only for screen readers. */
  hideLabel?: boolean;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  /** Next to each other. */
  inline?: boolean;
}

export interface NumberFormat {
  /** Digits after the decimal mark. Left out: as many as the number has, at most two. */
  digits?: number;
  /** Always a sign, also for a gain. */
  signed?: boolean;
  /** The value is a fraction: 0.54 becomes 54%. */
  percent?: boolean;
}

export type Placement = "top" | "bottom" | "bottom-start" | "bottom-end";

/** Every text that Revers itself puts on the screen. */
export interface Messages {
  close: string;
  cancel: string;
  confirm: string;
  clear: string;
  search: string;
  loading: string;
  filters: string;
  clearFilters: string;
  sortBy: string;
  noSorting: string;
  ascending: string;
  descending: string;
  previous: string;
  next: string;
  back: string;
  openMenu: string;
  /** The row with the parts of a long page. */
  onThisPage: string;
  /** The parts of an app, in a menu. */
  areas: string;
  decrease: string;
  increase: string;
  remove: string;
  explain: string;
  play: string;
  pause: string;
  noResults: string;
  /** The box in front of a row, and the one above them all. */
  selectRow: string;
  selectAll: string;
  won: string;
  drawn: string;
  lost: string;
  wonShort: string;
  drawnShort: string;
  lostShort: string;
  bench: string;
  /** The button that shows who did not come on. */
  wholeBench: string;
  cameOn: string;
  missing: string;
  coach: string;
  captain: string;
  goal: string;
  ownGoal: string;
  assist: string;
  yellowCard: string;
  redCard: string;
  substitutedOn: string;
  substitutedOff: string;
  team: string;
  played: string;
  goals: string;
  difference: string;
  form: string;
  points: string;
  breakOfServe: string;
  againstThrow: string;
  inProgress: string;
  rank: (value: number) => string;
}

export interface ReversSettings {
  /** For numbers: `nl-BE` writes 4.182,7. */
  locale: string;
  messages: Messages;
  /** The link of your router. Without it, a normal `<a>`. */
  link: LinkComponent;
  /** Where dialogs, popovers and toasts are drawn. */
  portal: HTMLElement | null;
}

export interface ReversProviderProps extends BaseProps {
  theme?: Theme;
  density?: Density;
  locale?: string;
  /** Your own texts, or a ready-made set such as `messagesNl`. */
  messages?: Partial<Messages>;
  link?: LinkComponent;
  children?: ReactNode;
}

export interface AlertProps extends BaseProps {
  intent?: Intent;
  title?: ReactNode;
  icon?: IconName;
  /** What someone can do now: buttons. */
  actions?: ReactNode;
  onClose?: () => void;
  children?: ReactNode;
}

export interface CountdownProps extends BaseProps {
  label: ReactNode;
  /** The moments it runs between, in milliseconds since 1970. */
  from: number;
  until: number;
  /** What it says about the milliseconds that are left. Left out: "4:05". */
  text?: (value: number) => string;
  intent?: Intent;
  hideLabel?: boolean;
}

export interface PanelProps extends BaseProps {
  onClose: () => void;
  title: ReactNode;
  /** At the bottom; the most important one first. */
  actions?: ReactNode;
  /** In pixels. Never wider than the screen. */
  width?: number;
  children?: ReactNode;
}

export interface DialogProps extends PanelProps {
  open: boolean;
}

export interface ConfirmDialogProps extends BaseProps {
  open: boolean;
  title: ReactNode;
  /** Name what happens: "Delete list", not "OK". */
  confirmLabel: string;
  cancelLabel?: string;
  /** For what you cannot undo. */
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}

export interface EmptyStateProps extends BaseProps {
  title: ReactNode;
  /** The level of the title in the outline of the page. */
  titleAs?: "h2" | "h3" | "h4";
  /** What is missing, and what someone can do about it. */
  description?: ReactNode;
  icon?: IconName;
  /** Something is still being worked on: a spinner instead of the icon. */
  busy?: boolean;
  actions?: ReactNode;
}

export type LoadStatus = "loading" | "error" | "empty" | "ready";

export interface LoadStateProps extends BaseProps {
  status: LoadStatus;
  /** For `empty`. */
  emptyTitle?: string;
  emptyDescription?: ReactNode;
  /** For `error`. */
  errorTitle?: string;
  errorDescription?: ReactNode;
  retryLabel?: string;
  onRetry?: () => void;
  /** Instead of the grey rows. */
  placeholder?: ReactNode;
  /** For `ready`. */
  children?: ReactNode;
}

export interface LogViewProps extends BaseProps {
  label: string;
  text: string;
  /** Stays at the last line while text comes in, unless someone scrolled up. */
  follow?: boolean;
  maxHeight?: number;
}

export interface Notice {
  key: string;
  title: ReactNode;
  /** One line: why, or since when. */
  detail?: ReactNode;
  intent?: Intent;
  icon?: IconName;
  /** Where to solve it. */
  href?: string;
  /** A button that solves it right here.  With `href` the words still lead to the page. */
  action?: ReactNode;
}

export interface NoticeListProps extends BaseProps {
  /** What the list is about, for screen readers. */
  label: string;
  items: Notice[];
  /** Without items: that all is well. */
  empty?: ReactNode;
  /** Each notice on its own soft tile, for a list that is a block of its own on the page. */
  tiles?: boolean;
}

export interface TooltipProps extends BaseProps {
  content: ReactNode;
  placement?: Placement;
  /** One element that can have the focus. */
  children: ReactElement;
}

export interface PopoverProps extends BaseProps {
  /** What it shows, for screen readers. */
  label: string;
  content: ReactNode;
  placement?: Placement;
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
  /** The button that opens it. */
  children: ReactElement;
}

export interface MenuAction {
  label: string;
  icon?: IconName;
  description?: string;
  active?: boolean;
  disabled?: boolean;
  danger?: boolean;
  onSelect: () => void;
}

export interface MenuProps extends BaseProps {
  label: string;
  items: MenuAction[];
  placement?: Placement;
  /** The button that opens it. */
  children: ReactElement;
}

export interface ProgressProps extends BaseProps {
  label: ReactNode;
  /** From 0 to 1. Left out: it is busy, but nobody knows how far. */
  value?: number;
  /** Instead of the percentage, for example "3 of 8". */
  text?: string;
  intent?: Intent;
  hideLabel?: boolean;
}

export interface SpinnerProps extends BaseProps {
  size?: number;
  /** Left out: "Loading". */
  label?: string;
}

export interface SkeletonProps extends BaseProps {
  rows?: number;
  /** A round shape in front, as for a player or a club. */
  avatar?: boolean;
}

export interface TermProps extends BaseProps {
  /** The word in full. */
  term: string;
  /** One sentence, on hover. */
  short: string;
  /** The whole story, on a click. Left out: the short one. */
  long?: ReactNode;
  /** Below the long text, for example a link to all terms. */
  footer?: ReactNode;
  /** How the word is written here. Left out: the term. */
  children?: ReactNode;
}

export interface InfoTipProps extends BaseProps {
  title: string;
  footer?: ReactNode;
  children?: ReactNode;
}

export interface ToastMessage {
  text: ReactNode;
  intent?: Intent;
  /** One thing to do, for example "Undo". */
  actionLabel?: string;
  onAction?: () => void;
  /** In milliseconds. Zero stays until it is closed. */
  duration?: number;
}

export interface ToastProps extends BaseProps {
  message: ToastMessage;
  onClose: () => void;
}

export interface ToasterProps {
  /** Gives the function that shows a message to code outside React, for example a store. */
  onReady?: (value: (value: ToastMessage) => void) => void;
  children?: ReactNode;
}

export interface ActivityListProps extends BaseProps {
  /** What these have in common. */
  title?: ReactNode;
  children: ReactNode;
}

export interface ActivityRowProps extends BaseProps {
  title: string;
  icon: IconName;
  /** In a few words, for example "Working" or "Stopped". */
  status: ReactNode;
  intent?: Intent;
  /** It is working on something right now: a light runs along the line. */
  busy?: boolean;
  /** Quietly next to the title. */
  note?: ReactNode;
  /** At the end of the line: a `Menu` or an icon button. */
  actions?: ReactNode;
  /** Below the line, for the few that have more to say. */
  children?: ReactNode;
}

export interface BigNumberProps extends BaseProps {
  label?: ReactNode;
  value: ReactNode;
  /** How sure it is: "0.04" is written small as ± 0.04 behind the number. */
  margin?: ReactNode;
  /** Below it: the change, or what it means. */
  note?: ReactNode;
}

export interface StatItem {
  label: string;
  value: ReactNode;
  /** How sure it is, small as ± behind the number. */
  margin?: ReactNode;
  /** One short line. Longer than that belongs in `help`. */
  note?: ReactNode;
  /** The explanation, behind an info button next to the label. */
  help?: ReactNode;
  intent?: Intent;
  /** Opens what is behind the number. */
  href?: string;
  /** Instead of the label, for example a `Term`. */
  explained?: ReactNode;
}

export interface StatProps extends BaseProps {
  items: StatItem[];
}

export interface ChangeBadgeProps extends BaseProps {
  /** `null` is unknown and becomes a dash. */
  value: number | null;
  digits?: number;
  /** The value is a fraction: 0.0241 becomes +2.41%. */
  percent?: boolean;
  /** Only coloured text, for in a table with many of them. */
  bare?: boolean;
  /** Lower is better, as for a rank or a cost. */
  lowerIsBetter?: boolean;
  title?: string;
}

export interface FeedItem {
  key: string;
  /** When, in a few characters: "20:14:07". */
  time?: ReactNode;
  /** Before the title, for example a `Mark`: what kind of thing this is. */
  mark?: ReactNode;
  title: ReactNode;
  /** Where the title leads. */
  href?: string;
  /** Quietly after the title. */
  note?: ReactNode;
  /** At the end of the line. */
  aside?: ReactNode;
}

export interface FeedProps extends BaseProps {
  /** For a screen reader. */
  label: string;
  /** The newest first. */
  items: FeedItem[];
}

export interface FormGuideProps extends BaseProps {
  /** The newest one last. */
  results: Result[];
}

export interface InstrumentPanelProps extends BaseProps {
  /** What it measures, for screen readers. */
  label: string;
  /** `Gauge`s. */
  children: ReactNode;
}

export interface GaugeProps extends BaseProps {
  label: string;
  /** `null` has not been measured: a dial without a needle. */
  value: number | null;
  /** How the number is written, for example "54 °C". What follows the number goes below it, small. */
  text?: string;
  min?: number;
  max: number;
  /** From here on it is orange. */
  warningFrom?: number;
  /** From here on it is red. */
  dangerFrom?: number;
  /** Small, below the label. */
  note?: ReactNode;
}

export interface MarkProps extends BaseProps {
  icon: IconName;
  /** Which of the eight colours of the parts of a whole, from 1. Give one thing the same colour everywhere. */
  color: number;
  /** In pixels. */
  size?: number;
  /** Only when no name stands next to it. */
  label?: string;
}

export interface MeterListProps extends BaseProps {
  /** What it measures, for screen readers. */
  label: string;
  /** `Meter`s. */
  children: ReactNode;
}

export interface MeterProps extends BaseProps {
  label: string;
  /** `null` has not been measured. */
  value: number | null;
  /** How the number is written, for example "54 °C". */
  text?: string;
  min?: number;
  max: number;
  /** From here on it is yellow. A notch in the line shows where. */
  warningFrom?: number;
  /** From here on it is red. */
  dangerFrom?: number;
  /** Quietly next to the label. */
  note?: ReactNode;
}

export interface PlayerMarkerProps extends BaseProps {
  side?: Side;
  /** The shirt number, or initials. */
  number?: ReactNode;
  name?: ReactNode;
  /** Below the name, for example the position. */
  note?: ReactNode;
  href?: string;
}

export interface RatingBadgeProps extends BaseProps {
  /** `null` has no rating yet. */
  value: number | null;
  /** The ends of the scale, for the colour. */
  min?: number;
  max?: number;
  digits?: number;
  /** Other text in the same colour, for example points instead of a rating. */
  text?: string;
  /** What the number is, for the mouse and for screen readers. */
  title?: string;
  /** Provisional: gets a dashed edge. */
  uncertain?: boolean;
  large?: boolean;
}

/** A party on the scoreboard. */
export interface ScoreParty {
  name: string;
  /** Below the name, for example "1st in the table". */
  note?: ReactNode;
  /** Left out: the match has not started. */
  score?: number | string;
  /** A crest or a photo. */
  image?: ReactNode;
  href?: string;
}

export interface ScoreboardProps extends BaseProps {
  first: ScoreParty;
  second: ScoreParty;
  /** Below the score: the minute, the end, or when it starts. */
  status?: ReactNode;
  /** Between the names while there is no score. */
  versus?: string;
  /** More below it, for example the sets. */
  children?: ReactNode;
}

export type SeaView = "top" | "side";

/** -- A line between two things in the sea, by the `id` of a `Ship` or a `ShipLoad`. */
export interface SeaLink {
  from: string;
  to: string;
  /** "negative" is broken: red and dashed. */
  intent?: Intent;
}

export interface SeaProps extends BaseProps {
  /** What sails here, for screen readers. */
  label: string;
  /** How you look at them: from above (the default), or from the side. */
  view?: SeaView;
  /** What is connected. An `id` that is not there is left out. Decoration: say it in the labels too. */
  links?: SeaLink[];
  /** `Ship`s, and `ShipLoad`s that are not on board of one. */
  children: ReactNode;
}

export interface ShipProps extends BaseProps {
  /** Its name; may hold a link. */
  title: ReactNode;
  /** How it is doing, in a word or two, next to a dot in the colour of `intent`. */
  status?: ReactNode;
  /** "neutral" lies still: nothing is known about it. */
  intent?: Intent;
  /** The one that leads the fleet: a star, or from the side a flag. */
  flag?: boolean;
  /** What the star or flag means, for screen readers and the mouse. */
  flagLabel?: string;
  /** It is working: it leaves a wake, or from the side there is smoke. */
  busy?: boolean;
  /** In the header: a `Menu` or an icon button. */
  actions?: ReactNode;
  /** What it does now and what it measures. */
  footer?: ReactNode;
  /** One ship that tells everything, as wide as its place. Holds `ShipPart`s. */
  large?: boolean;
  /** `ShipLoad`s, on deck. */
  children?: ReactNode;
}

export interface ShipLoadProps extends BaseProps {
  title: string;
  icon: IconName;
  /** Small, after the title. */
  note?: ReactNode;
  intent?: Intent;
  busy?: boolean;
  /** All of it, for screen readers and as a tooltip. */
  label: string;
  /** With this it can be chosen, like a checkbox. */
  checked?: boolean;
  /** Dimmed and not to be chosen for now: something is being done to it. Say what in `note` and `label`. */
  disabled?: boolean;
  /** Without this it is only a picture. */
  onClick?: () => void;
}

export interface ShipPartProps extends BaseProps {
  title: string;
  icon: IconName;
  /** What it is, or where: one quiet line. */
  note?: ReactNode;
  /** In a few words, for example "Working" or "Stopped". */
  status: ReactNode;
  intent?: Intent;
  /** It is working on something right now: a light runs along its edge. */
  busy?: boolean;
  /** Dimmed: something is being done to it. Say what in `status`; its `actions` keep working. */
  disabled?: boolean;
  /** Twice as wide, for the few that have more to say. */
  wide?: boolean;
  /** In its corner: a `Menu` or an icon button. */
  actions?: ReactNode;
  /** Below: numbers, or what is wrong. */
  children?: ReactNode;
}

export interface TagProps extends BaseProps {
  intent?: Intent;
  /** On its own colour. Only for the one label nobody may miss. */
  strong?: boolean;
  icon?: IconName;
  title?: string;
  onRemove?: () => void;
  onClick?: () => void;
  children?: ReactNode;
}

export interface StatusDotProps extends BaseProps {
  intent?: Intent;
  /** Something is going on right now. */
  busy?: boolean;
  /** Next to the dot. A colour alone says nothing. */
  children: ReactNode;
}

export interface IconProps extends BaseProps {
  name: IconName;
  /** In pixels. */
  size?: number;
  /** Only when the icon says something that no text says. */
  label?: string;
}

/** Generated by scripts/icons.mjs from Lucide (ISC license, see THIRD-PARTY.md), with a few of our own. */
export type IconName = "activity" | "archive" | "arrow-left" | "arrow-left-right" | "arrow-right" | "bandage" | "bell" | "bike" | "book-open" | "cake" | "calendar" | "cards" | "chart-column" | "chart-line" | "check" | "chevron-down" | "chevron-left" | "chevron-right" | "chevron-up" | "chevrons-up-down" | "circle-dot" | "circle-x" | "clipboard" | "clock" | "cloud" | "cloud-fog" | "cloud-lightning" | "cloud-rain" | "cloud-snow" | "cloud-sun" | "coach" | "coins" | "columns-2" | "copy" | "crown" | "database" | "download" | "ellipsis" | "euro" | "external-link" | "eye" | "flag" | "flask-conical" | "football" | "funnel" | "funnel-x" | "gauge" | "git-branch" | "git-compare" | "globe" | "goal" | "hammer" | "heart" | "history" | "house" | "import" | "inbox" | "info" | "key" | "landmark" | "layers" | "layout-dashboard" | "lightbulb" | "lock" | "log-in" | "log-out" | "mail" | "map-pin" | "medal" | "menu" | "minus" | "moon" | "mountain" | "network" | "pause" | "pencil" | "percent" | "person-running" | "plane" | "play" | "plus" | "power" | "refresh-cw" | "repeat" | "rocket" | "rotate-ccw" | "route" | "save" | "scale" | "search" | "server" | "settings" | "shield" | "ship" | "shirt" | "sliders-horizontal" | "square" | "standings" | "star" | "store" | "substitution" | "sun" | "swords" | "target" | "tennis-ball" | "terminal" | "thermometer" | "trash" | "trending-down" | "trending-up" | "trophy" | "undo-2" | "upload" | "user" | "user-x" | "users" | "warning" | "whistle" | "wind" | "x" | "zap";

export interface ActionBarProps extends BaseProps {
  /** What is waiting, for example "2 changes" or "3 selected". */
  children: ReactNode;
  /** The buttons; the most important one last. */
  actions: ReactNode;
}

export interface AppShellProps extends BaseProps {
  /** Usually a `SideMenu`. On a small screen it opens over the page. */
  menu: ReactNode;
  /** In the bar on a small screen, next to the menu button. */
  brand?: ReactNode;
  /** A dot on the menu button: something inside asks for attention. */
  attention?: boolean;
  menuOpen?: boolean;
  onMenuOpenChange?: (value: boolean) => void;
  children?: ReactNode;
}

export type Align = "start" | "center" | "end" | "stretch" | "baseline";

export type Justify = "start" | "center" | "end" | "between";

export type BoxTag = "div" | "section" | "article" | "header" | "footer" | "main" | "aside" | "form" | "ul" | "ol" | "li" | "span";

export interface BoxProps extends BaseProps {
  direction?: "row" | "column";
  /** The space between the children, in steps of 4 pixels. */
  gap?: number;
  /** The space inside: one to four numbers in steps of 4 pixels, as in CSS ("4 2"). */
  padding?: string;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  /** Takes the space that is left. */
  fill?: boolean;
  /** Stands below each other from this screen down. */
  stackBelow?: Breakpoint;
  /** Is not shown on this screen and smaller. */
  hideBelow?: Breakpoint;
  as?: BoxTag;
  onClick?: (event: MouseEvent) => void;
  children?: ReactNode;
}

export interface CollapseProps extends BaseProps {
  title: ReactNode;
  description?: ReactNode;
  /** To the right of the title, always visible. */
  aside?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (value: boolean) => void;
  children?: ReactNode;
}

/** A number for each kind of screen. A screen that is left out takes the number of the smaller one. */
export interface PerScreen {
  phone?: number;
  tablet?: number;
  desktop?: number;
}

export interface GridProps extends BaseProps {
  /** As many columns as fit, none narrower than this many pixels. */
  minWidth?: number;
  /** A number of equal columns, or one for each kind of screen; or your own as in CSS ("2fr 1fr"), which is one column below 1025 pixels. */
  columns?: number | string | PerScreen;
  /** In steps of 4 pixels. Zero lets colour planes touch. */
  gap?: number;
  children?: ReactNode;
}

export interface GridItemProps extends BaseProps {
  /** How many columns wide. A plain number counts from 768 pixels; on a phone the part then has the whole width. */
  span?: number | PerScreen;
  children?: ReactNode;
}

export interface PageColumnProps extends BaseProps {
  children?: ReactNode;
}

export interface PageProps extends BaseProps {
  /** A `PageHeader` and the content. */
  children?: ReactNode;
  /** On a phone a long page gets a row under the `PageHeader` to jump to its titled planes. `false` leaves it out. */
  jump?: boolean;
}

/** A key fact in the header. */
export interface Fact {
  label: string;
  value: ReactNode;
}

export interface PageHeaderProps extends BaseProps {
  title: ReactNode;
  /** In place of the title, for example a `Scoreboard`. The title is then for screen readers only. */
  hero?: ReactNode;
  /** Small, above the title: what kind of thing this is. */
  kind?: ReactNode;
  /** Before the title, belongs to `kind`: a coach, a referee, a match. */
  icon?: IconName;
  /** One short line. Longer than that belongs in `help`. */
  description?: ReactNode;
  /** The explanation, behind an info button next to the title. */
  help?: ReactNode;
  facts?: Fact[];
  /** Goes back with a link. */
  backHref?: string;
  /** Goes back with your own function. */
  onBack?: () => void;
  /** Buttons, top right. */
  actions?: ReactNode;
  /** Usually a `TabBar`. Stays in view while scrolling. */
  navigation?: ReactNode;
  tone?: Tone;
  /** The navigation and the filters stay in view. On a phone only the filters, when there are both; on a long page there the row with its parts instead. */
  sticky?: boolean;
  children?: ReactNode;
}

export interface FilterBarProps extends BaseProps {
  /** On the button. Left out: "Filters". For a second bar on the same page. */
  label?: string;
  /** How many filters are filled in. */
  active?: number;
  onClear?: () => void;
  /** For example "1,234 matches". */
  count?: ReactNode;
  /** Always in view: a search field, a period. */
  children?: ReactNode;
  /** Behind the button Filters. */
  panel?: ReactNode;
  actions?: ReactNode;
  /** On a phone `children` go behind the button too. */
  tuck?: boolean;
}

export interface SurfaceProps extends BaseProps {
  tone?: Tone;
  /** How much it weighs: the one thing the page is about, or what only goes with it. */
  level?: "main" | "normal" | "aside";
  title?: ReactNode;
  /** Quietly before the title: what this is about. */
  icon?: IconName;
  /** The level of the title in the outline of the page. */
  titleAs?: "h2" | "h3" | "h4";
  /** One short line. Longer than that belongs in `help`. */
  description?: ReactNode;
  /** The explanation, behind an info button next to the title. */
  help?: ReactNode;
  /** Top right, for example a `SegmentedControl`. */
  actions?: ReactNode;
  /** No space inside: for a picture or a table up to the edge. */
  flush?: boolean;
  children?: ReactNode;
}

export type TextTag = "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "label" | "strong" | "code";

export type TextVariant = "body" | "small" | "label" | "heading" | "title" | "display" | "figure";

export interface TextProps extends BaseProps {
  /** `figure` is 132 pixels, `display` 88, `title` 48, `heading` 24, `body` 17. */
  variant?: TextVariant;
  as?: TextTag;
  muted?: boolean;
  bold?: boolean;
  /** One line, with dots at the end when it does not fit. */
  ellipsis?: boolean;
  intent?: Intent;
  title?: string;
  children?: ReactNode;
}

export interface Crumb {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps extends BaseProps {
  /** For screen readers. */
  label: string;
  /** From the top to where you are. */
  crumbs: Crumb[];
}

export interface PaginationProps extends BaseProps {
  /** What you page through, for example "Matchday". */
  label: string;
  page: number;
  pages: number;
  onChange: (value: number) => void;
  /** How many numbers are in view. */
  visible?: number;
}

export interface Part {
  key: string;
  label: string;
  /** One or two words: how this part stands, for example "saved". */
  state?: string;
  intent?: Intent;
  /** Then the part is a link. */
  href?: string;
}

export interface PartNavProps extends BaseProps {
  /** For screen readers. */
  label: string;
  parts: Part[];
  active: string;
  /** For parts without `href`. */
  onChange?: (value: string) => void;
  /** The active part. */
  children?: ReactNode;
}

export interface MenuLink {
  label: string;
  /** Where it goes. Left out: it does something, see `onSelect`. */
  href?: string;
  onSelect?: () => void;
  icon?: IconName;
  active?: boolean;
  /** Something behind this link asks for attention: say what. */
  attention?: string;
  /** A number behind the label, for example how many are running. */
  count?: number;
}

export interface MenuGroup {
  label?: string;
  links: MenuLink[];
}

export interface SideMenuProps extends BaseProps {
  /** For screen readers. */
  label: string;
  brand?: ReactNode;
  /** The parts of a larger app, as a row of icons. Every part has its own `groups`. */
  areas?: MenuLink[];
  /** Below the brand. */
  header?: ReactNode;
  groups: MenuGroup[];
  /** At the bottom, for example the theme and logging out. */
  footer?: ReactNode;
}

export interface TabItem {
  id: string;
  label: ReactNode;
  /** Then the tab is a link. */
  href?: string;
}

export interface TabBarProps extends BaseProps {
  /** For screen readers. */
  label: string;
  tabs: TabItem[];
  active: string;
  /** For tabs without `href`. */
  onChange?: (value: string) => void;
}

export interface CourtPoint {
  /** From 0 to 100 over the length, from left to right. */
  x: number;
  /** From 0 to 100 over the full width, doubles lines included. */
  y: number;
  side: Side;
  label?: string;
}

export interface CourtProps extends BaseProps {
  label: string;
  points: CourtPoint[];
}

export interface SetGame {
  /** Who won the game. */
  side: Side;
  /** Won on the serve of the other one. */
  isBreak?: boolean;
}

export interface SetItem {
  label: string;
  games: SetGame[];
  /** Left out: counted from the games. */
  score?: string;
}

export interface SetOverviewProps extends BaseProps {
  sets: SetItem[];
  /** Room for this many games. */
  length?: number;
}

export type DartRing = "bull" | "outerBull" | "single" | "treble" | "double" | "miss";

/** A dart, from -1 to 1 seen from the centre: 1 is the outside of the doubles, y goes down. */
export interface Dart {
  x: number;
  y: number;
  side: Side;
  label?: string;
}

export interface DartboardProps extends BaseProps {
  label: string;
  darts: Dart[];
}

export interface Leg {
  /** Left out: the leg is still going on. */
  winner?: Side;
  /** To the right, for example "16 darts". */
  text?: string;
  /** Won while the other one threw first. */
  isBreak?: boolean;
}

export interface LegListProps extends BaseProps {
  /** The names of the two players. */
  names: [string, string];
  legs: Leg[];
  /** For example "Leg" or "Frame". */
  legLabel?: string;
}

export type LineupEventKind = "goal" | "ownGoal" | "assist" | "yellow" | "red" | "on" | "off";

export interface LineupEvent {
  kind: LineupEventKind;
  minute?: number;
}

export interface LineupPlayer {
  id: string;
  name: string;
  number?: number | string;
  /** For example "Centre-back". */
  position?: string;
  rating?: number | null;
  captain?: boolean;
  events?: LineupEvent[];
  href?: string;
  /** His own place on the field, from 0 to 100 seen from his team. Left out: from the formation. */
  x?: number;
  y?: number;
}

export interface MissingPlayer {
  id: string;
  name: string;
  /** Injured, suspended, or something else. */
  reason?: string;
  /** Before the reason, for example `bandage` or `cards`. */
  icon?: IconName;
  rating?: number | null;
  href?: string;
}

export interface LineupTeam {
  name: string;
  /** For example "4-2-3-1". */
  formation?: string;
  /** First the goalkeeper, then from the back to the front, each line from left to right. */
  starters: LineupPlayer[];
  bench?: LineupPlayer[];
  missing?: MissingPlayer[];
  coach?: string;
}

/** The colour scale and the digits of the ratings. */
export interface RatingScale {
  min: number;
  max: number;
  digits?: number;
}

export interface LineupProps extends BaseProps {
  label: string;
  first: LineupTeam;
  /** Left out: one team on half a field. */
  second?: LineupTeam;
  ratingScale?: RatingScale;
  selected?: string;
  onSelect?: (value: string) => void;
  layout?: PitchLayout;
  /** Bench, missing players and coaches below the field. */
  lists?: boolean;
  /** What is drawn next to a player. Left out: everything. The rest is in the text on hover. */
  marks?: PitchMark[];
  /** `used`: first who came on, and the others behind a button. */
  bench?: "all" | "used";
  /** Lists of one line for each player, without colour. */
  dense?: boolean;
}

export interface TeamSheetProps extends BaseProps {
  team: LineupTeam;
  side?: Side;
  /** When the starters are already on the field. */
  hideStarters?: boolean;
  /** `used`: first who came on, and the others behind a button. */
  bench?: "all" | "used";
  /** One line for each player, without colour. */
  dense?: boolean;
  ratingScale?: RatingScale;
  selected?: string;
  onSelect?: (value: string) => void;
}

export interface LineupEventsProps extends BaseProps {
  events: LineupEvent[];
}

/** A player on the field. The second side is turned around by the field itself. */
export interface PitchPlayer {
  id: string;
  name: string;
  number?: string;
  side: Side;
  x: number;
  y: number;
  /** Small at the top right, for example a rating. */
  badge?: string;
  /** Small at the top left: ⚽, a card. Say it in `description` as well. */
  marks?: PitchMark[];
  /** For screen readers, after the name. */
  description?: string;
}

export type PitchMark = "goal" | "yellow" | "red" | "off" | "captain";

/** An attempt on goal. `x` and `y` are seen from the side that shoots. */
export interface PitchShot {
  id: string;
  side: Side;
  x: number;
  y: number;
  /** From 0 to 1, for example the expected goals. The circle grows with it. */
  value: number;
  scored?: boolean;
  label: string;
}

export type PitchLayout = "auto" | "landscape" | "portrait";

export interface PitchProps extends BaseProps {
  label: string;
  players?: PitchPlayer[];
  shots?: PitchShot[];
  /** `auto` stands up when there is little room, and always for one half. */
  layout?: PitchLayout;
  /** Only one half, for one team: x from 0 to 100 then covers that half. */
  half?: boolean;
  selected?: string;
  onSelect?: (value: string) => void;
}

export interface SetScore {
  first: number;
  second: number;
  /** The points of the loser in the tie-break. */
  tiebreak?: number;
}

export interface SetScoresProps extends BaseProps {
  label: string;
  /** The names of the two parties. */
  names: [string, string];
  sets: SetScore[];
}

/** A place on the field, both from 0 to 100. `x` runs from the own goal to the other one, `y` from left to right as the team attacks. */
export interface FieldPlace {
  x: number;
  y: number;
}

/** A column. `row` is the type of your rows. */
export interface Column<Row> {
  key: string;
  /** Empty for a column that needs no name, for example of buttons. */
  label: string;
  render: (value: Row) => ReactNode;
  /** What to sort by. Left out: this column does not sort, unless `sortable`. */
  sortValue?: (value: Row) => string | number | null;
  /** Sorts elsewhere, for example on the server: follow `onSortChange`. */
  sortable?: boolean;
  /** Numbers go to the right. */
  align?: "left" | "right" | "center";
  /** Not when the table has the width it has on this screen, or less: "phone" is below 560 pixels, "tablet" below 780. */
  hideBelow?: Breakpoint;
  /** As in CSS, for example "30%". */
  width?: string;
  /** The width when the table itself is below 560 pixels wide. */
  narrowWidth?: string;
  /** The column that names the row. */
  isTitle?: boolean;
  /** Only these rows show something: for an exception. Without any the column is gone. */
  only?: (value: Row) => boolean;
  /** Other content in the head, for example a `Term`. */
  header?: ReactNode;
}

export interface Sort {
  key: string;
  descending: boolean;
}

export interface DataTableProps<Row> extends BaseProps {
  /** What the table shows, for screen readers. */
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (value1: Row, value2: number) => string;
  sort?: Sort | null;
  defaultSort?: Sort | null;
  /** `null` is the order of the rows themselves. */
  onSortChange?: (value: Sort | null) => void;
  /** A press on a row. */
  onSelect?: (value: Row) => void;
  /** Every row is a link. */
  rowHref?: (value: Row) => string;
  selectedKey?: string;
  /** The rows with a tick, for an action on several rows at once: show that in an `ActionBar`. Left out: no boxes. May hold keys of rows that are not here now. */
  checkedKeys?: string[];
  onCheck?: (value: string[]) => void;
  /** The name of a row for a screen reader, next to its box. */
  checkLabel?: (value: Row) => string;
  /** The row that is open, with `renderOpen` below it. Open and close it in `onSelect`; `null` is none. */
  openKey?: string | null;
  /** What an open row shows, over the full width: details, or a form. */
  renderOpen?: (value: Row) => ReactNode;
  /** Rows with the same answer stand together below a heading, for example those of one day. Sorting works inside a group. */
  groupBy?: (value: Row) => string;
  /** What the heading says. Left out: the answer of `groupBy`. */
  groupLabel?: (value1: string, value2: Row[]) => ReactNode;
  /** A larger heading above the groups that belong together, for example a day above its competitions. Needs `groupBy`, and rows that are already in this order. */
  sectionBy?: (value: Row) => string;
  /** What that heading says. Left out: the answer of `sectionBy`. */
  sectionLabel?: (value: string) => ReactNode;
  density?: Density;
  /** The head stays in view, as long as the table fits. */
  stickyHead?: boolean;
  /** The columns follow `width` only, whatever is in them. Long text can then end in dots. */
  fixed?: boolean;
  /** On a phone every row becomes this card instead. */
  renderCard?: (value: Row) => ReactNode;
  /** A button of its own next to that card, for example a `FavoriteButton`. In the table it goes in a column. */
  cardAction?: (value: Row) => ReactNode;
  /** There are more rows: they load when the end comes near. */
  hasMore?: boolean;
  onMore?: () => void;
  loadingMore?: boolean;
  /** Without rows, usually an `EmptyState`. */
  empty?: ReactNode;
}

export interface RowCardProps extends BaseProps {
  /** Small, above the title. */
  meta?: ReactNode;
  title: ReactNode;
  /** To the right: the number it is about. */
  aside?: ReactNode;
  children?: ReactNode;
}

export interface MatchItem {
  id: string;
  /** The opponent, or both teams. */
  title: ReactNode;
  /** Below it, for example "Away, matchday 17". */
  note?: ReactNode;
  /** The score, or the time of a match to come. */
  score: ReactNode;
  result?: Result;
  href?: string;
}

export interface MatchListProps extends BaseProps {
  label: string;
  matches: MatchItem[];
}

export interface StandingRow {
  id: string;
  name: string;
  rank: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  /** The newest one last. */
  form?: Result[];
}

export interface StandingsProps extends BaseProps {
  label: string;
  rows: StandingRow[];
  selectedId?: string;
  onSelect?: (value: string) => void;
  rowHref?: (value: string) => string;
  density?: Density;
  /** More columns, before the points, for example the strength of a team. */
  extra?: Column<StandingRow>[];
}

export interface StatusCell {
  text: string;
  /** For a narrow place, for example only the number. */
  short?: string;
  /** `positive`: done. `info`: on its way. `warning`: something is wrong. `neutral`: nothing to say. */
  intent?: Intent;
  /** From 0 to 1: how much there is already, as a small bar. */
  share?: number;
  /** The whole story, for the pointer and for a screen reader. */
  title?: string;
  href?: string;
}

export interface StatusColumn {
  key: string;
  label: string;
  short?: string;
  align?: "left" | "right";
}

export interface StatusRow {
  key: string;
  label: string;
  /** Quietly after the label. */
  note?: string;
  /** Where the name of the row leads, for example to the list of that day. */
  href?: string;
  /** The row it is about now, for example today. */
  current?: boolean;
  /** By the key of the column. A missing one stays empty. */
  cells: Record<string, StatusCell>;
}

export interface StatusGridProps extends BaseProps {
  /** For a screen reader. */
  label: string;
  /** Above the names of the rows. */
  corner: string;
  columns: StatusColumn[];
  rows: StatusRow[];
  /** Not higher than this, in pixels: the rest scrolls below a head that stays in view. */
  maxHeight?: number;
  /** There are more rows: they load when the end comes near. */
  hasMore?: boolean;
  onMore?: () => void;
  loadingMore?: boolean;
}

export declare const messagesEn: Messages;

export declare const messagesNl: Messages;

/** A number as text, with a real minus sign. A missing number becomes a dash. */
export declare const formatNumber: (value: number | null | undefined, locale: string, format?: NumberFormat) => string;

/** Goes around your app: theme, density, language and the link of your router. */
export declare const ReversProvider: (props: ReversProviderProps) => ReactElement;

/** Formats numbers in the language of the provider. */
export declare const useNumber: () => (value1?: number | null, value2?: NumberFormat) => string;

export declare const useRevers: () => ReversSettings;

/** The kind of screen, and it follows a resize. */
export declare const useBreakpoint: () => Breakpoint;

/** The time in milliseconds, again every so many: for a clock that runs along. */
export declare const useNow: (every: number) => number;

/** A line icon in the colour of the text around it. */
export declare const Icon: (props: IconProps) => ReactElement;

/** Puts things next to or below each other. */
export declare const Box: (props: BoxProps) => ReactElement;

/** Columns of equal height that fold up on a small screen. Use `GridItem` for parts that are wider than one column. */
export declare const Grid: (props: GridProps) => ReactElement;

/** A part of a `Grid` with a width of its own on every screen. Without `span` it has the whole width. */
export declare const GridItem: (props: GridItemProps) => ReactElement;

/** A column of a page, inside a `Grid`: planes below each other. The last one reaches down to the end of the row. */
export declare const PageColumn: (props: PageColumnProps) => ReactElement;

/** All type goes through here. */
export declare const Text: (props: TextProps) => ReactElement;

/** A colour plane. Planes touch each other; loose cards do not exist here. */
export declare const Surface: (props: SurfaceProps) => ReactElement;

/** A section that opens and closes. Closed, its content is not drawn. */
export declare const Collapse: (props: CollapseProps) => ReactElement;

/** Stays at the bottom of the screen while there is something to save, or while rows have a tick. */
export declare const ActionBar: (props: ActionBarProps) => ReactElement;

/** A screen: the header up to the edges, the content with space around it. The head of a table with `stickyHead` stays right under the header. */
export declare const Page: (props: PageProps) => ReactElement;

/** The top of a page: a list, a detail page or a form. */
export declare const PageHeader: (props: PageHeaderProps) => ReactElement;

/** Filters above a list, with the less used ones behind a button. */
export declare const FilterBar: (props: FilterBarProps) => ReactElement;

/** The frame of an app: the menu on the left, the page next to it. */
export declare const AppShell: (props: AppShellProps) => ReactElement;

/** Does something, or goes somewhere with `href`. */
export declare const Button: (props: ButtonProps) => ReactElement;

/** A heart that fills when pressed. Inside a row or card that can be pressed, only the heart answers. */
export declare const FavoriteButton: (props: FavoriteButtonProps) => ReactElement;

/** A button with only an icon. */
export declare const IconButton: (props: IconButtonProps) => ReactElement;

/** One choice out of two to five. */
export declare const SegmentedControl: (props: SegmentedControlProps) => ReactElement;

/** More than one choice. */
export declare const Checkbox: (props: CheckboxProps) => ReactElement;

/** None, some or all of a short list. */
export declare const CheckboxGroup: (props: CheckboxGroupProps) => ReactElement;

/** One choice out of a list. */
export declare const Radio: (props: RadioProps) => ReactElement;

/** On or off, at once. */
export declare const Switch: (props: SwitchProps) => ReactElement;

/** A label, help and an error around any control. */
export declare const Field: (props: FieldProps) => ReactElement;

/** More lines of text. */
export declare const TextArea: (props: TextAreaProps) => ReactElement;

/** One line of text, or a date. */
export declare const TextField: (props: TextFieldProps) => ReactElement;

/** Filters while you type. */
export declare const SearchField: (props: SearchFieldProps) => ReactElement;

/** One choice out of a long list, with the picker of the device. */
export declare const Select: (props: SelectProps) => ReactElement;

/** More than one choice out of a long list, with search. */
export declare const MultiSelect: (props: MultiSelectProps) => ReactElement;

/** A number with a button on each side. Takes a comma as well as a point. */
export declare const NumberField: (props: NumberFieldProps) => ReactElement;

/** Drag, or use the arrow keys. */
export declare const Slider: (props: SliderProps) => ReactElement;

/** How much something matters, on a scale with a few names. Each level has its own colour. */
export declare const LevelSlider: (props: LevelSliderProps) => ReactElement;

/** A level to read, in the same colours as the slider that sets it. */
export declare const LevelTag: (props: LevelTagProps) => ReactElement;

/** A long form or a large setting in parts: all of them on the left with how they stand, one open on the right. Where it is narrow, the parts become a row that slides. */
export declare const PartNav: (props: PartNavProps) => ReactElement;

/** The main menu. It stays dark in both themes, so that the content gets the colour. */
export declare const SideMenu: (props: SideMenuProps) => ReactElement;

/** Pages next to each other. When they do not fit, the bar slides. */
export declare const TabBar: (props: TabBarProps) => ReactElement;

/** Where you are, and the way back up. */
export declare const Breadcrumbs: (props: BreadcrumbsProps) => ReactElement;

/** Pages or matchdays, one by one. */
export declare const Pagination: (props: PaginationProps) => ReactElement;

/** Stays until it is solved. Says what happened and what you can do now. */
export declare const Alert: (props: AlertProps) => ReactElement;

/** What needs attention, one line each. For a single message that has to stand out, use `Alert`. */
export declare const NoticeList: (props: NoticeListProps) => ReactElement | null;

/** For a choice or a small form. Escape and a press outside close it. */
export declare const Dialog: (props: DialogProps) => ReactElement | null;

/** Asks first, for what you do not just turn back. */
export declare const ConfirmDialog: (props: ConfirmDialogProps) => ReactElement;

/** Actions behind one button. */
export declare const Menu: (props: MenuProps) => ReactElement;

/** A small plane next to a button, for more explanation or a few controls. */
export declare const Popover: (props: PopoverProps) => ReactElement;

/** Explains a word or a button, on hover and on focus. */
export declare const Tooltip: (props: TooltipProps) => ReactElement;

/** A difficult word with its explanation behind it. */
export declare const Term: (props: TermProps) => ReactElement;

/** An info button next to a field or a heading. */
export declare const InfoTip: (props: InfoTipProps) => ReactElement;

/** One message at the edge of the screen. Goes away after four seconds, but waits under the mouse. */
export declare const Toast: (props: ToastProps) => ReactElement;

/** Holds the messages. Put it inside `ReversProvider`, around the app. */
export declare const Toaster: (props: ToasterProps) => ReactElement;

/** `const toast = useToast(); toast({ text: "Saved", intent: "positive" })` */
export declare const useToast: () => (value: ToastMessage) => void;

/** Fills up by itself until something happens again. */
export declare const Countdown: (props: CountdownProps) => ReactElement;

/** How far it is. */
export declare const Progress: (props: ProgressProps) => ReactElement;

/** Busy, for something small. For a whole list, use `Skeleton`. */
export declare const Spinner: (props: SpinnerProps) => ReactElement;

/** Keeps the place while a list loads. */
export declare const Skeleton: (props: SkeletonProps) => ReactElement;

/** Nothing to show yet, but something to do. */
export declare const EmptyState: (props: EmptyStateProps) => ReactElement;

/** Loading, wrong, empty, or the content: every screen has these four. */
export declare const LoadState: (props: LoadStateProps) => ReactElement;

/** The output of a program. */
export declare const LogView: (props: LogViewProps) => ReactElement;

/** A small label. The colour is a dot next to the word, so ten of them in a table stay calm. */
export declare const Tag: (props: TagProps) => ReactElement;

/** The state of something, as a dot with a word. */
export declare const StatusDot: (props: StatusDotProps) => ReactElement;

/** A small coloured square with an icon, to recognise the same thing on every page. */
export declare const Mark: (props: MarkProps) => ReactElement;

/** The one number this screen is about. The rest explains it. */
export declare const BigNumber: (props: BigNumberProps) => ReactElement;

/** A row of facts. */
export declare const Stat: (props: StatProps) => ReactElement;

/** The dashboard of a boat: dials side by side in one plate, in the colour of a `Ship`. */
export declare const InstrumentPanel: (props: InstrumentPanelProps) => ReactElement;

/** A round dial with a needle, as on the dashboard of a boat, for what is measured all the time. Goes in an `InstrumentPanel`. For many values, or little room, use `Meter`. */
export declare const Gauge: (props: GaugeProps) => ReactElement;

/** What is measured all the time, one line each, on one quiet plane. Holds `Meter`s. */
export declare const MeterList: (props: MeterListProps) => ReactElement;

/** A value between its lowest and its highest, such as a temperature. For how far something is, use `Progress`. */
export declare const Meter: (props: MeterProps) => ReactElement;

/** Things that run, one line each, on one quiet plane. Holds `ActivityRow`s. */
export declare const ActivityList: (props: ActivityListProps) => ReactElement;

/** Something that runs, and what it is doing now. */
export declare const ActivityRow: (props: ActivityRowProps) => ReactElement;

/** What just happened, one line each. A new line slides in at the top; the list stands still while you point at it. */
export declare const Feed: (props: FeedProps) => ReactElement;

/** Ships: machines, what they carry, and what connects them. From above they point up on a small screen instead of to the right. */
export declare const Sea: (props: SeaProps) => ReactElement;

/** A machine as a ship, with what it runs on deck. Seen the way its `Sea` says. */
export declare const Ship: (props: ShipProps) => ReactElement;

/** One part of the load: a container on deck. */
export declare const ShipLoad: (props: ShipLoadProps) => ReactElement;

/** One part on the deck of a large `Ship`, with all there is to know about it. */
export declare const ShipPart: (props: ShipPartProps) => ReactElement;

/** A change, with a sign as well as a colour. */
export declare const ChangeBadge: (props: ChangeBadgeProps) => ReactElement;

/** The last results, the newest on the right. */
export declare const FormGuide: (props: FormGuideProps) => ReactElement;

/** From low to high in five steps, always with the number in it. */
export declare const RatingBadge: (props: RatingBadgeProps) => ReactElement;

/** A player, the same as on the field. */
export declare const PlayerMarker: (props: PlayerMarkerProps) => ReactElement;

/** The score, for every sport. */
export declare const Scoreboard: (props: ScoreboardProps) => ReactElement;

/** Lines over time or over a number, with a cursor for the mouse and the arrow keys. */
export declare const LineChart: (props: LineChartProps) => ReactElement;

/** Adds up the events: a flat line until something happens. */
export declare const runningTotal: (events: StepEvent[], from: number, until: number) => ChartPoint[];

/** A total over time. */
export declare const StepChart: (props: StepChartProps) => ReactElement;

/** Compares amounts. Every category can have the focus and be pressed. */
export declare const BarChart: (props: BarChartProps) => ReactElement;

/** How a whole is divided, as a ring. For a few parts; `ShareBar` compares better below each other. */
export declare const DonutChart: (props: DonutChartProps) => ReactElement;

/** A small line for in a table: only the shape, no axes. */
export declare const Sparkline: (props: SparklineProps) => ReactElement;

/** How busy it was, for example per hour: small bars, as wide as the place it is in. Without `caption`, `names` and `axis` they are only an impression. */
export declare const MiniBars: (props: MiniBarsProps) => ReactElement;

/** How many things are in which state, per hour or per day, with a line at now. The first part is at the bottom. */
export declare const StateBars: (props: StateBarsProps) => ReactElement;

/** How much there is of every day, as far back as you want: a square per day, a row per weekday, a block per year. The arrow keys move over the days, Enter opens one. */
export declare const DayCalendar: (props: DayCalendarProps) => ReactElement;

/** Which colour is what. */
export declare const Legend: (props: LegendProps) => ReactElement;

/** Two parties next to each other. The bar divides the total. */
export declare const Compare: (props: CompareProps) => ReactElement;

/** One bar for every match: up is won and green, down is lost and red. */
export declare const ResultBars: (props: ResultBarsProps) => ReactElement;

/** A rating for every match, with the best ones in yellow. */
export declare const RatingBars: (props: RatingBarsProps) => ReactElement;

/** The place in a group, with a pink mark for the comparison. */
export declare const RankedBar: (props: RankedBarProps) => ReactElement;

/** Where it is now between low and high. */
export declare const RangeBar: (props: RangeBarProps) => ReactElement;

/** Above and below zero. */
export declare const DivergingBar: (props: DivergingBarProps) => ReactElement;

/** A short top five. */
export declare const BarList: (props: BarListProps) => ReactElement;

/** How a whole is divided, for example the chances of win, draw and loss. */
export declare const ShareBar: (props: ShareBarProps) => ReactElement;

/** A number with its margin on a scale. When the band crosses the line, it may be chance. */
export declare const MarginBar: (props: MarginBarProps) => ReactElement;

/** The probability of every score: a row per winning margin, and a column per goal of the loser. */
export declare const ScoreMatrix: (props: ScoreMatrixProps) => ReactElement;

/** Two numbers of many things against each other, with the parties it is about in colour. */
export declare const ScatterChart: (props: ScatterChartProps) => ReactElement;

/** The profile of two parties on the same axes. An axis that is not known for a party has no point. */
export declare const RadarChart: (props: RadarChartProps) => ReactElement;

/** Two parties back to back: a bar to the left and one to the right, on the same scale. */
export declare const MirrorBars: (props: MirrorBarsProps) => ReactElement;

/** Rows against columns, where a stronger colour is a higher number. */
export declare const HeatGrid: (props: HeatGridProps) => ReactElement;

/** The course of a match. Drag the white handle, use the arrow keys, or press play. */
export declare const Timeline: (props: TimelineProps) => ReactElement;

/** Parts and how they hang together, in rows. */
export declare const NetworkDiagram: (props: NetworkDiagramProps) => ReactElement;

/** Reads "4-2-3-1" as `[4, 2, 3, 1]`. Something else gives an empty list. */
export declare const formationLines: (formation: string) => number[];

/** The places for a formation: first the goalkeeper, then line after line from the back to the front, each from left to right. A formation that does not fit the number of players is replaced by one that does, so nobody disappears. */
export declare const formationPlaces: (formation?: string, players?: number) => FieldPlace[];

/** A field with a line-up or with attempts. */
export declare const Pitch: (props: PitchProps) => ReactElement;

/** A line-up on the field, with the bench and the missing players below it. */
export declare const Lineup: (props: LineupProps) => ReactElement;

/** What happened to a player: goals, cards and substitutions. */
export declare const LineupEvents: (props: LineupEventsProps) => ReactElement | null;

/** A team as a list: starters, bench, missing players and the coach. */
export declare const TeamSheet: (props: TeamSheetProps) => ReactElement;

/** A tennis court with where points were won. */
export declare const Court: (props: CourtProps) => ReactElement;

/** The games of every set. A wide block is a break. */
export declare const SetOverview: (props: SetOverviewProps) => ReactElement;

/** The score of every set, as on a tennis scoreboard. Knows only the results; for the games themselves there is `SetOverview`. */
export declare const SetScores: (props: SetScoresProps) => ReactElement;

/** Clockwise, from the top. */
export declare const DART_SEGMENTS: number[];

/** The centre of a bed, for a source that only knows "T20". */
export declare const dartPlace: (segment: number, ring: DartRing) => { x: number; y: number };

/** Every dart in its place. */
export declare const Dartboard: (props: DartboardProps) => ReactElement;

/** Who won which leg. */
export declare const LegList: (props: LegListProps) => ReactElement;

/** Sorted by a column; rows without a value are always at the end. */
export declare const sortRows: <Row>(rows: Row[], columns: Column<Row>[], sort: Sort | null, locale: string) => Row[];

/** The rows of each group together, in the order in which the groups first appear. */
export declare const groupRows: <Row>(rows: Row[], groupBy?: (value: Row) => string) => [string, Row[]][];

/** First a press sorts up, then down, then not. */
export declare const nextSort: (sort: Sort | null, key: string) => Sort | null;

/** Ticks all of these, or none when they all have a tick. What is not here now stays as it was. */
export declare const checkAll: (checked: string[], keys: string[]) => string[];

/** Sorts, selects one row or ticks several, loads more, and becomes cards on a phone. */
export declare const DataTable: <Row>(props: DataTableProps<Row>) => ReactElement;

/** A row as a card, for `renderCard`. */
export declare const RowCard: (props: RowCardProps) => ReactElement;

/** A league table with form and a bar for the points. */
export declare const Standings: (props: StandingsProps) => ReactElement;

/** Whether everything is there, for example per day and per kind: a mark when it is, a number with a small bar when it is on its way, and a colour only when something is wrong. */
export declare const StatusGrid: (props: StatusGridProps) => ReactElement;

/** Results of a club, or matches to come. */
export declare const MatchList: (props: MatchListProps) => ReactElement;
