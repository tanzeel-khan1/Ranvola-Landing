
import LegalLayout from "../../components/LegalLayout";

export const metadata = {
  title: "Privacy Policy – Ranvola",
};

const html = `
<p>
  Ranvola is an independently operated software platform.
  For privacy-related questions, contact us at
  <a href="mailto:ranvola@tanzilbuilds.xyz">
    ranvola@tanzilbuilds.xyz
  </a>.
</p>

<p>
  When you use Ranvola to store information about your clients,
  properties, employees, or business operations, you are generally
  responsible for that information, and Ranvola processes it to
  provide the platform's services.
</p>

<h2 id="information-we-collect">2. Information We Collect</h2>
<ul>
  <li>
    <strong>Account information:</strong> Your name, email address,
    and password when you register for a Ranvola account.
  </li>
  <li>
    <strong>Business information:</strong> Business or company names
    and other workspace details you provide.
  </li>
  <li>
    <strong>Workspace information:</strong> Property listings, client
    records, invoices, expenses, contracts, notes, documents, and
    other information you add to Ranvola.
  </li>
  <li>
    <strong>Review information:</strong> Ratings and feedback submitted
    by your clients through review links.
  </li>
  <li>
    <strong>Contact information:</strong> Details you submit through
    our contact forms or email, such as your name, email address,
    phone number, and message.
  </li>
  <li>
    <strong>Technical information:</strong> Basic technical information
    such as IP address, browser type, device information, and server logs
    where collected.
  </li>
</ul>

<h2 id="how-we-use">3. How We Use Your Information</h2>
<p>We use information to:</p>
<ul>
  <li>Create, manage, and maintain your Ranvola account.</li>
  <li>Provide access to workspace features and services.</li>
  <li>Send verification codes, account notifications, and service-related emails.</li>
  <li>Store and manage properties, clients, and business information.</li>
  <li>Review and moderate client feedback before public display.</li>
  <li>Maintain platform security, prevent misuse, and troubleshoot issues.</li>
  <li>Respond to enquiries and provide customer support.</li>
  <li>Meet applicable  obligations.</li>
</ul>
<p>
  We do not sell your personal information to third parties.
</p>

<h2 id="passwords">4. Passwords and Account Security</h2>
<p>
  Your password is handled using secure password-storage practices
  and is not intended to be stored as plain text. You are responsible
  for keeping your login credentials confidential and notifying us
  if you believe your account has been accessed without permission.
</p>

<h2 id="reviews">5. Client Reviews and Public Profiles</h2>
<p>
  Ranvola allows real estate professionals to collect feedback from
  their clients through review links.
</p>
<p>
  Reviews may be checked and moderated before publication. Only
  reviews approved for publication and passing the applicable checks
  are displayed on a public agent profile.
</p>
<p>
  Please avoid including sensitive personal information in public
  reviews. Information displayed on a public profile may be visible
  to anyone who visits that page.
</p>

<h2 id="sharing">6. How We Share Information</h2>
<p>
  We may share information with trusted service providers when
  necessary to operate Ranvola, including:
</p>
<ul>
  <li>Hosting and server providers.</li>
  <li>Database and storage providers.</li>
  <li>Email delivery and verification providers.</li>
  <li>Other service providers necessary to operate the platform.</li>
</ul>
<p>
  These providers receive information only as needed to perform
  services for us. We may also disclose information when required
  by law or to protect our rights and platform security.
</p>

<h2 id="storage">7. Data Storage and International Transfers</h2>
<p>
  Your information may be stored or processed on servers located
  in different countries, depending on the service providers we use.
  Where required, we take appropriate steps to protect information
  during international transfers.
</p>

<h2 id="retention">8. Data Retention and Deletion</h2>
<p>
  We retain account and workspace information for as long as
  necessary to provide our services and fulfil applicable 
  obligations.
</p>
<p>
  If you close your account or request deletion, you can contact us
  at the email address below. We will review and handle the request
  in accordance with applicable laws and any necessary retention
  requirements.
</p>

<h2 id="cookies">9. Cookies and Technical Information</h2>
<p>
  Our website or platform may use cookies or similar technologies
  where necessary for functionality, security, and user experience.
  You can manage cookies through your browser settings.
</p>

<h2 id="security">10. Data Security</h2>
<p>
  We take reasonable measures designed to protect information
  against unauthorised access, alteration, disclosure, or destruction.
  However, no internet-based service or method of electronic storage
  can be guaranteed to be completely secure.
</p>

<h2 id="rights">11. Your Privacy Rights</h2>
<p>
  Depending on your location and applicable laws, you may have the
  right to:
</p>
<ul>
  <li>Request access to your personal information.</li>
  <li>Request correction of inaccurate information.</li>
  <li>Request deletion of your information.</li>
  <li>Request restriction of certain processing activities.</li>
  <li>Object to certain uses of your information.</li>
  <li>Request a copy of your information where applicable.</li>
</ul>
<p>
  To exercise these rights, contact us at
  <a href="mailto:ranvola@tanzilbuilds.xyz">ranvola@tanzilbuilds.xyz</a>.
</p>

<h2 id="children">12. Children's Privacy</h2>
<p>
  Ranvola is a business platform and is not intended for children.
  We do not knowingly collect personal information from children
  through our services.
</p>

<h2 id="changes">13. Changes to This Privacy Policy</h2>
<p>
  We may update this Privacy Policy from time to time. Any changes
  will be published on this page with an updated revision date.
  We encourage you to review this page periodically.
</p>

<h2 id="contact">14. Contact Us</h2>
<p>
  If you have questions, concerns, or requests regarding this
  Privacy Policy or your personal information, contact us:
</p>
<p>
  <strong>Email:</strong>
  <a href="mailto:ranvola@tanzilbuilds.xyz">ranvola@tanzilbuilds.xyz</a>
</p>


`;

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      current="privacy"
      toc={[
        ["information-we-collect", "Information we collect"],
        ["how-we-use", "How we use information"],
        ["passwords", "Passwords and security"],
        ["reviews", "Reviews and profiles"],
        ["sharing", "How we share information"],
        ["storage", "Storage and transfers"],
        ["retention", "Retention and deletion"],
        ["cookies", "Cookies"],
        ["security", "Data security"],
        ["rights", "Your privacy rights"],
        ["children", "Children’s privacy"],
        ["changes", "Changes"],
        ["contact", "Contact"],
      ]}
    >
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}
