import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import Scene from "../components/Scene";
import ContactForm from "../components/ContactForm";
import { SITE, CONTACT_HREF } from "../lib/config";

const features = [
  ["home", "Property management", "Sales and rental listings with prices, photos, details and availability status."],
  ["users", "Client management", "Store client details and requirements, and track every client from first contact to closing."],
  ["star", "Client reviews", "Collect reviews with a simple link and show approved ones on your public agent profile."],
  ["invoice", "Invoices", "Create and send professional invoices, and track whether they’re sent, viewed or paid."],
  ["pen", "Notes", "Capture business notes and ideas in one place so nothing gets forgotten."],
  ["contract", "Contracts", "Manage contracts and documents together, ready whenever you need them."],
  ["bulb", "Ideas & Tickets", "Log ideas, requests and tasks as tickets and keep track of what’s next."],
];

const tiles = [
  ["agent", "Look the part", "A polished profile and client reviews to back you up in every meeting."],
  ["home", "Every listing, organised", "Photos, prices and availability for each property, all in one place."],
  ["car", "Always one step ahead", "Follow-ups and invoices tracked, so nothing slips while you’re out with clients."],
];

const side = [["layout", "Dashboard"], ["users", "Clients"], ["home", "Properties"], ["invoice", "Invoices"], ["bulb", "Ideas & Tickets"], ["pen", "Notepad"], ["contract", "Contracts"], ["folder", "Documents"]];

const stats = [["Monthly revenue", "£4,850", "72%"], ["Net profit", "£3,120", "58%"], ["Invoices paid", "12", "84%"]];

const reviews = [
  ["star", "Effortless for clients", "One link. A rating and a few words in under a minute."],
  ["shield", "Checked and trusted", "Reviews are checked by the Ranvola team, and agents can’t edit the originals."],
  ["share", "Share with pride", "Approved reviews live on your public page and can be shared on social media."],
];

const steps = [
  ["send", "Tell us about you", "Fill in the short form below. It takes less than a minute."],
  ["usercheck", "We set up your account", "We create your workspace so it’s ready when you log in."],
  ["layout", "Start your free trial", "Use every feature for 7 days. No payment details needed."],
];

const faqs = [
  ["How do I start the free trial?", "Just fill in the contact form below. We’ll set up your account and you can start straight away."],
  ["What happens after 7 days?", "We’ll get in touch before your trial ends. If you’d like to continue, we’ll arrange it with you directly. There’s no automatic charge."],
  ["Is my clients’ data safe?", "Each workspace keeps its data separate, and access is protected by secure login with email verification. We take data protection seriously. See our privacy policy for more detail."],
  ["Who is Ranvola for?", "Independent real estate agents, brokers and realtors who want everything organised in one place."],
  ["Can I use my own currency?", "Yes. You can choose the currency that suits you inside the app."],
];

export default function Home() {
  return (
    <>
      <div className="w"><Nav /></div>

      <div className="w">
        <div className="hero">
          <div className="beam" />
          <span className="tag">For independent real estate professionals</span>
          <h1>Run your real estate business<br /><em>Organized</em></h1>
          <p className="sub">Manage properties, clients, reviews, invoices, notes, and contracts — all in one elegant workspace.</p>
          <div className="ctas">
            <a className="btn" href={CONTACT_HREF}>Start your free trial</a>
            <a className="btn g" href="#features">Explore Ranvola</a>
          </div>
          <p className="note">{SITE.trialDays} DAYS FREE · NO PAYMENT DETAILS REQUIRED</p>
        </div>
      </div>

      <section id="features">
        <div className="w">
          <div className="eyebrow">Features</div>
          <h2>Everything you need.<br />Nothing you don’t.</h2>
          <p className="lead">Say goodbye to spreadsheets, scattered chats and five different apps.</p>
          <div className="flist">
            {features.map(([ic, t, d]) => (
              <div className="fi" key={t}>
                <Icon name={ic} />
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="a">
        <div className="w">
          <div className="eyebrow">Built for you</div>
          <h2>Made for the people<br />who move property.</h2>
          <p className="lead">Whether you’re showing a home, meeting a buyer or chasing an invoice, Ranvola keeps you sharp.</p>
          <div className="tiles">
            {tiles.map(([k, t, d]) => (
              <div className="tile" key={k}>
                <Scene type={k} alt={t} />
                <div className="cap2"><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="eyebrow">Preview</div>
          <h2>Your whole business,<br />at a glance.</h2>
          <p className="lead">A clean dashboard that shows how your business is doing the moment you log in.</p>
          <div className="win">
            <div className="bar"><i /><i /><i /></div>
            <div className="dash">
              <div className="side">
                {side.map(([ic, s], i) => (
                  <div key={s} className={i === 0 ? "on" : undefined}><Icon name={ic} small />{s}</div>
                ))}
              </div>
              <div className="main">
                <h4>Your Dashboard</h4>
                <div className="stats">
                  {stats.map(([l, v, w]) => (
                    <div className="st" key={l}>
                      <small>{l}</small><b>{v}</b>
                      <span><i style={{ width: w }} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="cap">Illustrative preview with sample figures.</p>
        </div>
      </section>

      <section className="a" id="reviews">
        <div className="w">
          <div className="eyebrow">Reputation</div>
          <h2>Let your clients build<br />your reputation.</h2>
          <p className="lead">After every deal, send one simple review link. No account needed. You choose which approved reviews appear on your public agent profile.</p>
          <div className="grid">
            {reviews.map(([ic, t, d]) => (
              <div className="card" key={t}><Icon name={ic} /><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="eyebrow">How it works</div>
          <h2>Up and running<br />in three steps.</h2>
          <div style={{ height: 40 }} />
          <div className="grid">
            {steps.map(([ic, t, d], i) => (
              <div className="card step" key={t}>
                <div className="stp"><Icon name={ic} /><span className="sn">0{i + 1}</span></div>
                <h3>{t}</h3><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="price a" id="pricing">
        <div className="w">
          <div className="eyebrow">Pricing</div>
          <h2>One simple price.</h2>
          <p className="lead">Try everything free for {SITE.trialDays} days. Then one price per agent.</p>
          <div className="pc">
            <div className="amt">{SITE.price}<small> /Per month</small></div>
            <ul><li>All features included</li><li>{SITE.trialDays}-day free trial</li><li>Cancel any time</li></ul>
            <a className="btn" href={CONTACT_HREF}>Start your free trial</a>
            <p className="note" style={{ position: "relative" }}>Taxes may apply depending on your location.</p>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="w">
          <div className="eyebrow">FAQ</div>
          <h2>Good to know</h2>
          <div style={{ height: 34 }} />
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="a" id="contact">
        <div className="w">
          <div className="eyebrow">Contact</div>
          <h2>Start your 7-day<br />free trial.</h2>
          <p className="lead">Tell us a little about you and we’ll set up your account. No payment details needed.</p>
          <div className="contact">
            <div className="cc">
              <div className="ci"><Icon name="mail" /><div><b>Email us</b><span>{SITE.email}</span></div></div>
              <div className="ci"><Icon name="clock" /><div><b>Quick setup</b><span>We’ll get your account ready and be in touch shortly.</span></div></div>
              <div className="ci"><Icon name="lock" /><div><b>Your details stay private</b><span>We only use them to contact you about Ranvola.</span></div></div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
