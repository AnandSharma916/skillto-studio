"use client";

import { useState, type FormEvent } from "react";
import { EMAIL } from "@/data/site";

export function ContactForm() {
  const [status, setStatus] = useState("Opens your email app with the message ready to send.");

  // There is no server behind the form: it writes an email the visitor sends themselves.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("msg")}\n\nName: ${f.get("name")}\nContact: ${f.get("reach")}\nNeeds: ${f.get("need")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`New project: ${f.get("need")}`)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should be open. If not, write to ${EMAIL}.`);
  };

  return (
    <form id="form" onSubmit={onSubmit}>
      <fieldset><legend>What do you need?</legend>
        {["Technology", "Marketing", "Branding", "A mix"].map((x, i) => <label key={x} className="pill"><input type="radio" name="need" value={x} defaultChecked={!i} /><span>{x}</span></label>)}
      </fieldset>
      <label htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" required />
      <label htmlFor="f-mail">Email or phone</label><input id="f-mail" name="reach" required />
      <label htmlFor="f-msg">About the project</label><textarea id="f-msg" name="msg" rows={5} required />
      <button className="btn dark">Write the email</button>
      <p id="sent" role="status">{status}</p>
    </form>
  );
}
