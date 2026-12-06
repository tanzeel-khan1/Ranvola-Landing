import { SITE } from "../lib/config";

const art = {
  agent: (
    <svg viewBox="0 0 400 300" role="img" aria-label="Real estate agent illustration">
      <circle className="sm" cx="200" cy="150" r="124" opacity=".45" />
      <circle className="sk" cx="200" cy="105" r="42" />
      <path className="sk" d="M105 288C105 215 148 178 200 178s95 37 95 110" />
      <path className="sk" d="M172 182l28 40 28-40" />
      <path className="sf" d="M193 224h14l5 38-12 12-12-12z" />
      <circle className="sb" cx="268" cy="206" r="24" />
      <path className="sk" d="M256 210l12-11 12 11M259 208v11h18v-11" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 400 300" role="img" aria-label="Modern house illustration">
      <path className="sk" d="M30 252h340" />
      <path className="sk" d="M90 252V140h220v112" />
      <path className="sk" d="M68 144 200 52l132 92" />
      <path className="sk" d="M272 100V68h24v50" />
      <circle className="sk" cx="200" cy="108" r="14" />
      <rect className="sk" x="180" y="190" width="40" height="62" rx="3" />
      <rect className="sk" x="112" y="162" width="46" height="46" rx="3" />
      <rect className="sk" x="242" y="162" width="46" height="46" rx="3" />
      <path className="sm" d="M135 162v46M112 185h46M265 162v46M242 185h46" />
      <path className="sm" d="M350 252v-36" />
      <circle className="sm" cx="350" cy="198" r="24" />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 400 300" role="img" aria-label="Car illustration">
      <path className="sk" d="M24 262h352" />
      <path className="sk" d="M42 220c0-16 14-22 30-25l40-35q10-8 26-8h118q16 0 28 10l38 33c24 4 38 11 38 25v18H42z" />
      <path className="sk" d="M118 195l24-30h63v30zM217 195v-30h38l33 30z" />
      <circle className="sb" cx="108" cy="234" r="27" />
      <circle className="sk" cx="108" cy="234" r="11" />
      <circle className="sb" cx="294" cy="234" r="27" />
      <circle className="sk" cx="294" cy="234" r="11" />
      <path className="sk" d="M342 212h16" />
    </svg>
  ),
};

export default function Scene({ type, alt }) {
  const photo = SITE.photos[type];
  return (
    <div className="art">
      {photo ? <img src={photo} alt={alt} loading="lazy" /> : art[type]}
    </div>
  );
}
