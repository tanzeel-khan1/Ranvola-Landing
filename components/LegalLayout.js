import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import { SITE } from "../lib/config";

export default function LegalLayout({ title, current, toc = [], children }) {
  return (
    <>
      <div className="w"><Nav /></div>
      <main className="legal">
        <div className="w">
          <header className="legal-head">
            <p className="eyebrow legal-eye"></p>
            <h1 className="lh">Ranvola {title}</h1>
            <p className="upd">Last updated · {SITE.updated}</p>
            <div className="legal-tabs" role="navigation" aria-label="Legal documents">
              <Link href="/privacy" className={current === "privacy" ? "on" : undefined}>Privacy Policy</Link>
              <Link href="/terms" className={current === "terms" ? "on" : undefined}>Terms of Service</Link>
            </div>
          </header>
          <div className="legal-shell">
            <article className="legal-doc prose">{children}</article>
            {toc.length > 0 && (
              <aside className="legal-toc">
                <h4>On this page</h4>
                {toc.map(([id, label]) => (
                  <a key={id} href={`#${id}`}>{label}</a>
                ))}
              </aside>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
