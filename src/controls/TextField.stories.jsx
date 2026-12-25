import { useState } from "react";
import { Grid, TextArea, TextField } from "../index.js";

export default { title: "Controls/TextField", component: TextField, parameters: { span: 8, also: ["TextArea", "Field"] } };

const Demo = () => {
  const [name, setName] = useState("Favourites");
  const [mail, setMail] = useState("tom@noordhaven");
  return (
    <Grid gap={5} minWidth={200}>
      <TextField help={`${name.length} of 30 characters`} label="Name of your list" maxLength={30} onChange={setName} value={name} />
      <TextField error={mail.includes(".") ? undefined : "The part after the dot is missing"} label="Email" onChange={setMail} type="email" value={mail} />
      <TextField disabled help="Fixed" label="Season" onChange={() => undefined} value="2026–2027" />
    </Grid>
  );
};
export const Fields = { render: () => <Demo /> };

const Long = () => {
  const [text, setText] = useState("");
  return <TextArea help="One name per line" label="Squad" onChange={setText} placeholder="Noah Verhoeven" rows={5} value={text} />;
};
export const MoreLines = { render: () => <Long /> };
