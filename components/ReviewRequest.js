"use client";

import { useRef, useState } from "react";
import { LuCopy, LuCheck, LuLink } from "react-icons/lu";

export default function ReviewRequest() {
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("");
  const message = useRef(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.current.textContent);
      setStatus("copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(message.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus("selected");
    }
  }

  return (
    <div className="requestBox">
      <div>
        <div className="eyebrow">After the handover</div>
        <h3>“Loved working with you!”</h3>
        <p>That thank-you message stays in a private chat. Your next buyer never sees it.</p>
        <p>Reply with your Ranvola review link while the move is still fresh. Your client can leave a public review without creating an account.</p>
      </div>
      <div className="requestDraft">
        <label htmlFor="reviewLink"><LuLink aria-hidden="true" /> Your review link</label>
        <input id="reviewLink" type="url" placeholder="Paste your Ranvola link here" value={link}
          onChange={e => { setLink(e.target.value); setStatus(""); }} />
        <p ref={message}>Thank you! It was a pleasure helping you find your new home. Would you share your experience in a short review? No login needed. {link.trim() || "[Your review link]"}</p>
        <button className="btn s" type="button" onClick={copy}>
          {status === "copied" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
          <span aria-live="polite">{status === "copied" ? "Copied" : link.trim() ? "Copy message" : "Copy template"}</span>
        </button>
        {status === "selected" && <small role="status">Message selected. Use your device’s Copy command.</small>}
      </div>
    </div>
  );
}