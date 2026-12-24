"use client";
import Brand from "./Brand";
import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { SITE, CONTACT_HREF } from "../lib/config";

const links = [["Features", "/#features"], ["Reviews", "/#reviews"], ["Pricing", "/#pricing"], ["FAQ", "/#faq"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className={open ? "open" : undefined}>
      <Link href="/" className="logo" onClick={close}><Brand /></Link>
      <div className="right">
        <div className="links">
          {links.map(([t, h]) => <a className="nl" href={h} key={t}>{t}</a>)}
        </div>
        <ThemeToggle />
        <a className="btn s cta-s" href={CONTACT_HREF}>Get free trial</a>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <div className="mpanel">
        {links.map(([t, h]) => <a href={h} key={t} onClick={close}>{t}</a>)}
        <a className="btn" href={CONTACT_HREF} onClick={close}>Start your free trial</a>
      </div>
    </nav>
  );
}
