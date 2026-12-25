import { Button, Toast, Toaster, useToast } from "../index.js";

export default { title: "Feedback/Toast", component: Toast, parameters: { span: 4, tone: "pitch", also: ["Toaster"] } };

const Buttons = () => {
  const toast = useToast();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button onClick={() => toast({ text: "Club saved", actionLabel: "Undo" })} variant="primary">Save club</Button>
      <Button onClick={() => toast({ text: "Saving failed", intent: "negative" })}>Fail</Button>
    </div>
  );
};
export const FourSeconds = { render: () => <Toaster><Buttons /></Toaster> };
