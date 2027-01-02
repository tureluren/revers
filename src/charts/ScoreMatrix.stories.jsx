import { ScoreMatrix, Text } from "../index.js";

export default { title: "Charts/ScoreMatrix", component: ScoreMatrix, parameters: { span: 6 } };

// chanceOf :: (Number, Number) -> Number
const chanceOf = (mean, goals) => Array.from({ length: goals }, (_, i) => mean / (i + 1)).reduce((a, b) => a * b, Math.exp(-mean));
const cells = Array.from({ length: 64 }, (_, i) => ({ home: Math.floor(i / 8), away: i % 8, p: chanceOf(1.8, Math.floor(i / 8)) * chanceOf(1, i % 8) }));

export const Scores = {
  render: () => <ScoreMatrix captions={[<Text bold key="a">FC Noordhaven 55%</Text>, <Text bold key="b">Draw 23%</Text>, <Text bold key="c">SK Valmere 22%</Text>]} cells={cells} label="Probability per score" marginLabel="Margin" resultsLabel="Exact score" />
};
export const Played = { render: () => <ScoreMatrix actual={{ home: 2, away: 1 }} cells={cells} label="Probability per score" smallest={0.01} /> };
