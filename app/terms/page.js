
import LegalLayout from "../../components/LegalLayout";

export const metadata = {
  title: "Terms of Service – Ranvola",
};

const html = `
<p>
  These Terms of Service govern your use of Ranvola, an online
  workspace platform for real estate professionals. By creating
  an account or using our services, you agree to these terms.
  For questions, contact us at
  <a href="mailto:ranvola@tanzilbuilds.xyz">ranvola@tanzilbuilds.xyz</a>.
</p>

<h2 id="service">1. The Service</h2>
<p>
  Ranvola provides an online workspace for real estate professionals
  to manage properties, clients, reviews, invoices, expenses,
  notes, contracts, documents, and other business operations.
  We may update, improve, or modify features from time to time.
</p>

<h2 id="trial">2. Free Trial</h2>
<p>
  Eligible new users receive a 7-day free trial automatically
  after successfully creating a Ranvola account.
</p>
<p>
  During the trial, users can access the features available
  under their account. No payment details are required to
  activate the free trial, and no automatic payment is charged
  when the trial ends.
</p>
<p>
  After the trial expires, continued access may be subject
  to the subscription plans and conditions offered by Ranvola.
</p>

<h2 id="pricing">3. Pricing and Payment</h2>
<p>
  Any applicable subscription prices, payment methods, and
  billing conditions will be communicated to users before
  a paid subscription is introduced or activated.
</p>
<p>
  We will provide reasonable notice of any changes to
  subscription pricing or payment conditions.
</p>

<h2 id="cancellation">4. Cancellation and Account Closure</h2>
<p>
  You may request account closure or cancellation by contacting
  us at
  <a href="mailto:ranvola@tanzilbuilds.xyz">ranvola@tanzilbuilds.xyz</a>.
</p>
<p>
  We may suspend or terminate access where necessary due to
  violations of these terms, security concerns, misuse of the
  platform, or other legitimate reasons.
</p>

<h2 id="account">5. Your Account and Data</h2>
<p>
  You must provide accurate information when creating your
  account and keep your login credentials secure.
</p>
<p>
  You retain responsibility for the information and content
  you upload or enter into Ranvola, including property details,
  client records, invoices, contracts, and documents.
</p>
<p>
  You must have the necessary rights and permissions to collect,
  store, and use any information you add to the platform.
</p>
<p>
  Our handling of personal information is explained in our
  <a href="/privacy">Privacy Policy</a>.
</p>

<h2 id="reviews">6. Client Reviews and Moderation</h2>
<p>
  Ranvola allows real estate professionals to collect reviews
  and feedback from their clients. All submitted reviews are
  subject to moderation before publication.
</p>
<p>
  Only appropriate, relevant, and policy-compliant reviews
  will be considered for approval and display on public
  agent profiles.
</p>
<p>
  Reviews containing fake or misleading information, abusive
  language, harassment, spam, offensive content, irrelevant
  material, or other inappropriate content may be rejected
  or removed.
</p>
<p>
  Ranvola reserves the right to approve, reject, or remove
  reviews that do not meet its review guidelines.
</p>
<p>
  Users must not submit fake reviews, manipulate feedback,
  or misrepresent a client's experience. Approval does not
  guarantee that every statement in a review has been
  independently verified by Ranvola.
</p>

<h2 id="use">7. Acceptable Use</h2>
<p>You agree not to:</p>
<ul>
  <li>Use Ranvola for unlawful or fraudulent activities.</li>
  <li>Upload harmful, abusive, misleading, or prohibited content.</li>
  <li>Submit fake reviews or manipulate client feedback.</li>
  <li>Attempt to access another user's account or private data.</li>
  <li>Interfere with the security, operation, or availability of Ranvola.</li>
  <li>Use the platform in a way that violates another person's rights.</li>
</ul>

<h2 id="property">8. Property and Business Information</h2>
<p>
  Users are responsible for ensuring that property listings,
  prices, availability, client information, and other business
  details entered into Ranvola are accurate and that they have
  permission to use and share that information.
</p>
<p>
  Ranvola is a management platform and does not independently
  guarantee the accuracy, ownership, availability, or 
  status of properties listed by users.
</p>

<h2 id="ip">9. Intellectual Property</h2>
<p>
  Ranvola's name, branding, software, design, and platform
  materials are owned by or licensed to Ranvola and may not
  be copied, redistributed, or used without permission.
</p>
<p>
  You retain your rights to the content and information
  you upload to the platform.
</p>

<h2 id="availability">10. Service Availability</h2>
<p>
  We aim to keep Ranvola available and working reliably.
  However, uninterrupted access is not guaranteed.
  Maintenance, updates, technical issues, or circumstances
  beyond our control may temporarily affect the service.
</p>

<h2 id="results">11. No Guarantee of Business Results</h2>
<p>
  Ranvola provides tools to help manage real estate business
  activities and collect client reviews. We do not guarantee
  leads, sales, clients, revenue, business growth, or any
  particular commercial outcome.
</p>

<h2 id="liability">12. Limitation of Liability</h2>
<p>
  Nothing in these terms excludes or limits liability that
  cannot  be excluded or limited under applicable law.
</p>
<p>
  To the extent permitted by law, Ranvola will not be liable
  for indirect or consequential losses arising from the use
  of, or inability to use, the platform.
</p>

<h2 id="changes">13. Changes to These Terms</h2>
<p>
  We may update these Terms of Service from time to time.
  Updated terms will be published on this page. Continued
  use of Ranvola after changes take effect means you accept
  the updated terms, where permitted by applicable law.
</p>

<h2 id="law">14. Governing Law</h2>
<p>
  These terms are subject to the applicable laws of the
  jurisdiction in which Ranvola operates, subject to any
  mandatory consumer protection laws that apply to you.
</p>

<h2 id="contact">15. Contact Us</h2>
<p>
  If you have any questions about these Terms of Service,
  contact us at:
</p>
<p>
  <strong>Email:</strong>
  <a href="mailto:ranvola@tanzilbuilds.xyz">ranvola@tanzilbuilds.xyz</a>
</p>

`;

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of Service"
      current="terms"
      toc={[
        ["service", "The service"],
        ["trial", "Free trial"],
        ["pricing", "Pricing and payment"],
        ["cancellation", "Cancellation"],
        ["account", "Your account and data"],
        ["reviews", "Reviews and moderation"],
        ["use", "Acceptable use"],
        ["property", "Property information"],
        ["ip", "Intellectual property"],
        ["availability", "Service availability"],
        ["results", "No guarantee of results"],
        ["liability", "Limitation of liability"],
        ["changes", "Changes"],
        ["law", "Governing law"],
        ["contact", "Contact"],
      ]}
    >
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}
