"use client";

import { useState } from "react";
import Icon from "./Icon";

const views = [
  {
    label: "Properties", icon: "home", metric: "Active listings", value: "24",
    trend: "M0 66 L48 52 90 57 136 32 182 40 224 23 270 30 320 7",
    rows: [["18 Willow Lane", "£425,000", "For sale"], ["Park View Flat", "£1,650/mo", "To let"]],
  },
  {
    label: "Clients", icon: "users", metric: "Active clients", value: "38",
    trend: "M0 62 L40 58 80 38 125 48 176 23 220 30 270 12 320 6",
    rows: [["Amelia Khan", "Buyer", "Viewing"], ["James Lee", "Tenant", "Enquiry"]],
  },
  {
    label: "Invoices", icon: "invoice", metric: "Monthly revenue", value: "£4,850",
    trend: "M0 70 L48 67 90 44 136 44 182 36 224 36 270 14 320 9",
    rows: [["INV-0042", "£1,200", "Paid"], ["INV-0043", "£850", "Viewed"]],
  },
];

export default function WorkspacePreview() {
  const [view, select] = useState(views[0]);
  return (
    <aside className="preview" aria-label="Interactive workspace sample">
      <div className="previewHead">Workspace preview <small>Sample data</small></div>
      <div className="switcher">
        {views.map(item => (
          <button key={item.label} type="button" aria-pressed={view === item} onClick={() => select(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="metric" key={view.label}>
          {view.metric}<strong>{view.value}</strong>
          <svg viewBox="0 0 320 80" aria-hidden="true" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wash" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".32" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={view.trend + " V80 H0 Z"} fill="url(#wash)" />
            <path d={view.trend} fill="none" stroke="currentColor" strokeWidth="2" pathLength="1" />
          </svg>
        </div>
        {view.rows.map(([title, detail, status]) => (
          <div className="record" key={title}>
            <Icon name={view.icon} /><div>{title}<small>{detail}</small></div>
            <span>{status}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
