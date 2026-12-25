import { Collapse, Tag } from "../index.js";

export default { title: "Layout/Collapse", component: Collapse, parameters: { span: 4, tone: "lists" } };

export const Sections = {
  render: () => (
    <div>
      <Collapse aside={<Tag>3</Tag>} defaultOpen title="Attack">Goals, shots and touches in the box.</Collapse>
      <Collapse description="Passes and dribbles" title="Build-up">Progressive passes and key passes.</Collapse>
    </div>
  )
};
