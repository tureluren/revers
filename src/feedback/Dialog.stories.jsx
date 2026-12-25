import { useState } from "react";
import { Button, ConfirmDialog, Dialog, TextField } from "../index.js";

export default { title: "Feedback/Dialog", component: Dialog, parameters: { span: 5, tone: "lists", also: ["ConfirmDialog"] } };

const Demo = () => {
  const [open, setOpen] = useState("none");
  const [name, setName] = useState("");
  const close = () => setOpen("none");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button onClick={() => setOpen("ask")} variant="danger">Delete list</Button>
      <Button onClick={() => setOpen("form")}>New list</Button>
      <ConfirmDialog cancelLabel="Keep it" confirmLabel="Delete list" danger onCancel={close} onConfirm={close} open={open === "ask"} title="Delete the list?">
        Favourites holds 12 clubs. You cannot undo this.
      </ConfirmDialog>
      <Dialog actions={<Button onClick={close} variant="primary">Save</Button>} onClose={close} open={open === "form"} title="New list">
        <TextField autoFocus label="Name" onChange={setName} value={name} />
      </Dialog>
    </div>
  );
};
export const Both = { render: () => <Demo /> };
