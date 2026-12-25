import { InfoTip, Term } from "../index.js";

export default { title: "Feedback/Term", component: Term, parameters: { span: 4, also: ["InfoTip"] } };

export const ExpectedGoals = {
  render: () => (
    <p>
      Noordhaven had 1.84 <Term long="Every shot gets a chance between 0 and 1, from the place, the angle and the pass before it. Added up, that is what the chances were worth." short="How many goals these chances yield on average." term="Expected goals">expected goals</Term>.
      <InfoTip title="Source">Counted from the shots on this page.</InfoTip>
    </p>
  )
};
