import LegalLayout from "../../components/LegalLayout";

export const metadata = { title: "Cookie policy – Ranvola" };

const html = "<p>This landing page does <strong>not</strong> use advertising or analytics cookies. It stores one small preference in your browser’s local storage, called rv-theme, to remember whether you chose dark or light mode. It does not identify you.</p><h2>The Ranvola app</h2><p>When you sign in to the app we use essential storage, such as a secure login token, to keep you signed in.</p><h2>If this changes</h2><p>If we add analytics or marketing tools we will update this page and ask for consent where the law requires it.</p><h2>Your choices</h2><p>You can clear local storage and cookies in your browser settings. Questions? <a href=\"mailto:ranvola@tanzilbuilds.xyz\">ranvola@tanzilbuilds.xyz</a>.</p>";

export default function Cookies() {
  return (
    <LegalLayout title="Cookie policy">
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}
