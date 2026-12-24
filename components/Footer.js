import Brand from "./Brand";
import Link from "next/link";
import Icon from "./Icon";
import { SITE, CONTACT_HREF } from "../lib/config";

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="fgrid">
          <div className="fcol fbrand">
            <div className="logo"><Brand /></div>
            <p>The premium all-in-one workspace for real estate professionals. Properties, clients, reviews and invoices in one place.</p>
            <a className="btn s" href={CONTACT_HREF}>Start free trial</a>
          </div>
          <div className="fcol">
            <h4>Product</h4>
            <a href="/#features">Features</a>
            <a href="/#reviews">Client reviews</a>
            <a href="/#pricing">Pricing</a>
            <a href="/#faq">FAQ</a>
          </div>
          <div className="fcol">
            <h4>Terms</h4>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            {/* <Link href="/cookies">Cookie policy</Link> */}
          </div>
          <div className="fcol">
            <h4>Contact</h4>
            <span className="fmut fem"><Icon name="mail" small /> {SITE.email}</span>
            {/* <a href={CONTACT_HREF}>Send us a message</a> */}
          </div>
        </div>
        <div className="fbar">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>
            Developed by{" "}
            <a href={SITE.devUrl} target="_blank" rel="noopener noreferrer" className="dev">{SITE.devName}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
