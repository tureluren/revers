// Pictures of the website, and an accessibility check on every page.
//   node scripts/shots.mjs <url> <folder> [--axe] [--pages=,start,lineup]
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const [url, folder, ...flags] = process.argv.slice(2);
const browser = await chromium.launch();
const problems = [];

const open = async (theme, width, route) => {
  const context = await browser.newContext({ colorScheme: theme, viewport: { width, height: 900 } });
  const page = await context.newPage();
  page.on("pageerror", e => problems.push(`${theme} ${width} ${route}: ${e.message}`));
  page.on("console", m => (m.type() === "error" ? problems.push(`${theme} ${width} ${route}: ${m.text().slice(0, 300)}`) : undefined));
  await page.goto(`${url}#/${route}`);
  await page.waitForSelector("main h1, main h2");
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
};

const pages = (flags.find(f => f.startsWith("--pages=")) ?? "--pages=").slice(8).split(",");
const visit = async ([theme, width, route]) => {
  const { context, page } = await open(theme, width, route);
  await page.screenshot({ path: `${folder}/${route || "home"}-${theme}-${width}.png`, fullPage: true });
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (wide > 0) problems.push(`${theme} ${width} ${route}: ${wide}px wider than the screen`);
  if (flags.includes("--axe")) {
    const { violations } = await new AxeBuilder({ page })
      // The page of AppShell shows a whole app inside the website, so it has two of everything.
      .disableRules(route === "appshell" ? ["landmark-main-is-top-level", "landmark-no-duplicate-main", "landmark-unique"] : []).analyze();
    for (const v of violations) problems.push(`${theme} ${width} ${route} ${v.id}: ${v.nodes.length}x, for example ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? v.nodes[0].failureSummary}`);
  }
  await context.close();
};

const jobs = pages.flatMap(route => [["light", 1440, route], ["dark", 1440, route], ["light", 390, route], ["dark", 820, route]]);
// Eight at a time.
const LANES = 8;
await Promise.all(Array.from({ length: LANES }, (_, i) => i).map(async lane => {
  for (const job of jobs.filter((_, i) => i % LANES === lane)) await visit(job);
}));

// A dialog is only modal in a real browser: the focus goes in, Escape closes, and the focus comes back.
if (pages.includes("dialog")) {
  const { context, page } = await open("light", 1440, "dialog");
  const opener = page.locator("main .rv-button", { hasNotText: "Code" }).first();
  await opener.focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector("dialog:modal");
  if (!(await page.evaluate(() => document.querySelector("dialog").contains(document.activeElement)))) problems.push("dialog: the focus stays outside");
  await page.keyboard.press("Escape");
  await page.waitForSelector("dialog", { state: "detached" });
  if (!(await opener.evaluate(e => e === document.activeElement))) problems.push("dialog: the focus does not come back");
  await context.close();
}
await browser.close();
console.log(problems.length === 0 ? "no problems" : problems.join("\n"));
process.exitCode = problems.length === 0 ? 0 : 1;
