import Skyline from "../components/Skyline";
import ReviewRequest from "../components/ReviewRequest";
import { LuArrowDown, LuArrowUpRight, LuCircleCheck, LuDownload, LuStar } from "react-icons/lu";
import Nav from "../components/Nav";
import WorkspacePreview from "../components/WorkspacePreview";
import ReviewDemo from "../components/ReviewDemo";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import Scene from "../components/Scene";
import ContactForm from "../components/ContactForm";
import { SITE, CONTACT_HREF } from "../lib/config";

const features = [
  ["star", "Client reviews & reputation", "Send a feedback link after closing. Clients can leave a rating without signing up. Choose which approved reviews to show on your public agent profile."],
  ["home", "Property listings", "List homes, plots and commercial spaces for sale or rent. Add photos, prices, floor area and room details. Filter by availability to see what you can show today."],
  ["users", "Client pipeline", "Keep contact details, budgets and requirements together. Track each enquiry through viewings and negotiations, record the outcome and see who needs a follow-up."],
  ["invoice", "Invoices & expenses", "Email invoices and see which have been viewed, paid or are overdue. Record expenses, compare revenue with profit and download PDF statements."],
  ["layout", "Company workspaces", "Work independently or switch between companies. Each workspace keeps its records separate, with owner access controls and a bin for restoring deleted records."],
  ["contract", "Contracts, documents & notes", "Keep agreements and company documents alongside reusable records. Save viewing notes and turn ideas or requests into tickets you can track."],
];

const tiles = [
  ["agent", "Look the part", "A polished profile and client reviews to back you up in every meeting."],
  ["home", "Every listing, organised", "Photos, prices and availability for each property, all in one place."],
  ["car", "Always one step ahead", "Follow-ups and invoices tracked, so nothing slips while you’re out with clients."],
];

const side = [["layout", "Overview"], ["invoice", "Financials"], ["home", "Companies"], ["message", "Client feedback"], ["folder", "Documents"], ["users", "Profile"]];
const stats = [["Revenue", "€220.02"], ["Expenses", "€0.00"], ["Profit", "€220.02"], ["Margin", "100.0%"]];
const feedback = [
  ["Smith", 5, "Sebastian is a good realtor."],
  ["James", 3, "Good service from Sebastian Properties."],
];

const reviews = [
  ["star", "Effortless for clients", "Clients leave a rating and a few words through your link. You get a notification when feedback arrives."],
  ["shield", "Checked and trusted", "Reviews are checked by the Ranvola team, and agents can’t edit the originals."],
  ["share", "Share with pride", "Accept or dismiss checked reviews for your public page, then share published reviews on social media."],
];

const steps = [
  ["send", "Tell us about you", "Fill in the short form below. It takes less than a minute."],
  ["usercheck", "We set up your account", "We create your workspace so it’s ready when you log in."],
  ["layout", "Start your free trial", "Use every feature for 7 days. No payment details needed."],
];

const faqs = [
  ["Do clients need a login to leave a review?", "No. They open your link, select a star rating and write their feedback. Ranvola checks the submission before you choose whether to publish it."],
  ["How do I start the free trial?", "Just fill in the contact form below. We’ll set up your account and you can start straight away."],
  ["What happens after 7 days?", "We’ll get in touch before your trial ends. If you’d like to continue, we’ll arrange it with you directly. There’s no automatic charge."],
  ["Is my clients’ data safe?", "Each workspace keeps its data separate, and access is protected by secure login with email verification. We take data protection seriously. See our privacy policy for more detail."],
  ["Who is Ranvola for?", "Independent agents, realtors, brokers and growing real estate teams can use Ranvola to organise their work."],
  ["Can I use my own currency?", "Yes. You can choose the currency that suits you inside the app."],
];

export default function Home() {
  return (
    <>
      <div className="w"><Nav /></div>

      <div className="w">
        <div className="hero">
          <Skyline />
          <div className="intro">
            <span className="tag">Real estate workspace</span>
            <h1>Close the deal.<br /><em>Earn the review.</em></h1>
            <p className="sub">Manage listings, clients and invoices in Ranvola. After the handover, collect a review with one simple link.</p>
            <a className="loginBenefit" href="#reviews"><LuCircleCheck aria-hidden="true" /> No client login required <LuArrowDown aria-hidden="true" /></a>
            <div className="ctas">
              <a className="btn" href={CONTACT_HREF}>Start free trial <LuArrowUpRight aria-hidden="true" /></a>
              <ReviewDemo />
            </div>
            <p className="note">{SITE.trialDays} days free · No payment details required</p>
          </div>
        </div>
      </div>

      <section id="features">
        <div className="w">
          <div className="eyebrow">Features</div>
          <h2>One workspace for every deal.</h2>
          <p className="lead">Keep property details, client conversations and paperwork together.</p>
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
          <div className="workspaceTour">
            <div>
              <div className="eyebrow">Interactive preview</div>
              <h2>Your whole business,<br /><em>at a glance.</em></h2>
              <p className="lead">Switch between properties, clients and invoices to see what’s available, who’s viewing and which payments have arrived.</p>
            </div>
            <WorkspacePreview />
          </div>
          <div className="win overview">
            <div className="dash">
              <div className="side">
                <div><b>Sebastian</b><small>WORKSPACE</small>Sebastian Properties</div>
                <small>MENU</small>
                {side.map(([icon, label], index) => (
                  <div key={label} className={index === 0 ? "on" : undefined}>
                    <Icon name={icon} small />{label}
                  </div>
                ))}
              </div>
              <div className="main">
                <div className="reportTitle">
                  <div><small>PERSONAL WORKSPACE</small><h4>Financial overview</h4></div>
                  <span><LuDownload aria-hidden="true" /> Export PDF</span>
                </div>
                <div className="stats">
                  {stats.map(([label, value]) => (
                    <div className="st" key={label}>{label}<b>{value}</b></div>
                  ))}
                </div>
                <div className="reviewTitle">
                  <div><h4>Latest client reviews</h4>All companies · 4.0/5 average · 2 total</div>
                  <span>View all reviews →</span>
                </div>
                <div className="reviewPair">
                  {feedback.map(([name, rating, comment]) => (
                    <article key={name}>
                      <div className="reviewAuthor">
                        <div><b>{name}</b><small>Sebastian Properties</small></div>
                        <span><LuCircleCheck aria-hidden="true" /> Approved</span>
                      </div>
                      <span className="reviewStars" role="img" aria-label={rating + " out of 5 stars"}>{[1,2,3,4,5].map(n => <LuStar key={n} aria-hidden="true" fill={n <= rating ? "currentColor" : "none"} />)}</span><p>{comment}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="cap">Dashboard preview with sample figures and reviews.</p>
        </div>
      </section>

      <section className="a" id="reviews">
        <div className="w">
          <div className="eyebrow">Client reviews & reputation</div>
          <h2>One review link.<br /><em>No client login required.</em></h2>
          <p className="lead">Your client opens the link, taps a star rating and writes a review. You choose which checked reviews appear on your public profile.</p>
          <ReviewRequest />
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
            <div className="amt">{SITE.price}<small> per agent / month</small></div>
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
