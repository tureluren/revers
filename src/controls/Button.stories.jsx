import { useState } from "react";
import { Button, FavoriteButton, IconButton } from "../index.js";

export default { title: "Controls/Button", component: Button, parameters: { span: 8, also: ["FavoriteButton", "IconButton"] } };

export const Variants = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Button variant="primary">View match</Button>
      <Button variant="strong">Compare</Button>
      <Button>Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button download="matches.csv" href="data:text/csv,Match" icon="download" size="large" variant="primary">Export</Button>
      <Button size="small" variant="strong">Small</Button>
      <Button disabled>Not available</Button>
      <Button disabledReason="Choose a player first">Transfer</Button>
      <Button loading variant="primary">Saving</Button>
      <IconButton icon="search" label="Search" />
      <IconButton icon="plus" label="Add" />
    </div>
  )
};

// Favorites :: () -> ReactElement
const Favorites = () => {
  const [chosen, setChosen] = useState(["Ghent"]);
  // toggle :: (String, Boolean) -> ()
  const toggle = (team, on) => setChosen(on ? chosen.concat([team]) : chosen.filter(t => t !== team));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      {["Ghent", "Bruges"].map(team => <span key={team}>{team} <FavoriteButton checked={chosen.includes(team)} label={"Favorite: " + team} onChange={on => toggle(team, on)} /></span>)}
      <FavoriteButton checked disabled icon="star" label="Favorite: Genk" />
    </div>
  );
};

// Marks what someone likes. In a table that selects rows, only the heart answers the press.
export const Favorite = { render: () => <Favorites /> };

export const Playground = { args: { children: "View match", variant: "primary", size: "medium", disabled: false, loading: false } };
