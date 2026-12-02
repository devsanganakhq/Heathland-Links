import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import { CONTACT_EMAIL } from "@/components/content";

export const metadata: Metadata = {
  title: "Privacy Policy — Heathland Links",
  description: "How Heathland Links collects, uses, shares and protects personal information.",
};

const toc = [
  ["who-we-are", "Who we are"],
  ["information", "Information we collect"],
  ["how-we-use", "How we use information"],
  ["social", "Social features"],
  ["sharing", "How we share information"],
  ["retention", "Retention"],
  ["rights", "Your rights and deletion"],
  ["contact", "Contact us"],
];

const purposes = [
  ["Provide your account, course discovery, mapping, golf passport, collections and social features", "Performance of our contract with you"],
  ["Operate the news feed, friend connections, communities, ratings and reviews", "Performance of our contract and our legitimate interests in providing an interactive golf community"],
  ["Secure the service, prevent fraud, enforce rules and moderate harmful or unlawful content", "Our legitimate interests and, where relevant, legal obligations"],
  ["Measure performance, diagnose faults and improve the service", "Our legitimate interests; consent where required for non-essential analytics"],
  ["Use precise location, photographs, camera access, optional notifications or non-essential cookies", "Your consent or device permission, where required"],
  ["Send marketing communications", "Your consent where required, or our legitimate interests where permitted by law"],
  ["Respond to enquiries and manage club-profile requests", "Steps requested before entering a contract, performance of a contract and our legitimate interests"],
  ["Meet legal, regulatory, tax and law-enforcement requirements", "Compliance with a legal obligation"],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Heathland Links home">
          <img src="/heathland-links-wordmark.webp" alt="Heathland Links" />
        </a>
        <a className="legal-home-link" href="/">Back to home <span>↗</span></a>
      </header>

      <section className="legal-hero">
        <p className="section-label">Trust, transparency and control</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: 27 August 2026</p>
        <p className="legal-lead">
          This policy explains how Heathland Links collects, uses, shares and protects your personal information when you use our website, mobile application and connected services.
        </p>
      </section>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="Privacy policy contents">
          <p>On this page</p>
          {toc.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </aside>

        <article className="legal-content">
          <section id="who-we-are">
            <h2>1. Who we are</h2>
            <p>Heathland Links is the controller responsible for the personal information described in this policy.</p>
            <dl className="legal-details">
              <div><dt>Service</dt><dd>Heathland Links website and application</dd></div>
              <div><dt>Address</dt><dd>13 Parkway, Sutton-in-Ashfield, Nottinghamshire, NG17 2HL, United Kingdom</dd></div>
              <div><dt>Privacy contact</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
            </dl>
            <p>In this policy, “Heathland Links”, “we”, “us” and “our” refer to the operator of the Heathland Links service. “You” means an individual who visits or uses the service.</p>
          </section>

          <section id="information">
            <h2>2. Information we collect</h2>
            <h3>Information you provide</h3>
            <ul>
              <li><strong>Account and profile information:</strong> such as your name, email address, username, profile photograph and account preferences.</li>
              <li><strong>Golf activity:</strong> courses you mark as played or save, collection progress, ratings, reviews, achievements and related activity.</li>
              <li><strong>Social content:</strong> posts, photographs, comments, reactions, friend connections, community memberships and other content you choose to share.</li>
              <li><strong>Communications:</strong> enquiries, support requests, feedback and other correspondence you send to us.</li>
              <li><strong>Club information:</strong> information submitted by authorised golf-club representatives when enquiring about or managing a club profile.</li>
            </ul>
            <h3>Information collected automatically</h3>
            <p>When you use the service, we may receive technical and usage information such as your IP address, device and browser type, operating system, app version, language, approximate region, pages or screens viewed, interaction times, crash information and security logs.</p>
            <h3>Device permissions</h3>
            <p>With your permission, the application may access:</p>
            <ul>
              <li><strong>Location information</strong> to show nearby courses, position the map and support location-based discovery.</li>
              <li><strong>Camera and photo library</strong> so you can upload a profile image or share photographs and social content.</li>
              <li><strong>Notifications</strong> so we can send service, account, friend, community or activity updates you choose to receive.</li>
            </ul>
            <p>You can manage these permissions through your device settings. Some features may not work without the relevant permission.</p>
          </section>

          <section id="how-we-use">
            <h2>3. How and why we use your information</h2>
            <div className="legal-table-wrap">
              <table>
                <thead>
                  <tr><th>Purpose</th><th>Typical lawful basis</th></tr>
                </thead>
                <tbody>
                  {purposes.map(([purpose, basis]) => (
                    <tr key={purpose}><td>{purpose}</td><td>{basis}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>Where we rely on legitimate interests, we consider the impact on your rights and use your information only where those interests are not overridden by your interests or fundamental rights. You may object to processing based on legitimate interests as explained below.</p>
          </section>

          <section id="social">
            <h2>4. News feed, friends and communities</h2>
            <p>Heathland Links includes interactive social areas. Depending on your choices and the feature you use, your profile name, image, played-course activity, collection progress, posts, photographs, ratings, reviews, comments, reactions, friend connections and community activity may be visible to friends, community members, other users or the public.</p>
            <div className="legal-callout">
              <strong>Share thoughtfully.</strong>
              <p>Information posted publicly or shared with other users can be copied, reshared or captured by others. Do not post personal information that you do not want the relevant audience to see.</p>
            </div>
            <p>We may use reports, automated signals and human review to detect spam, abuse, fraud, harmful content and breaches of our rules. We may restrict or remove content or accounts where reasonably necessary to protect users, the service or the public.</p>
          </section>

          <section id="cookies">
            <h2>5. Cookies and similar technologies</h2>
            <p>Our website and application may use cookies, local storage, software development kits and similar technologies to keep you signed in, remember preferences, maintain security, understand service performance and—where you have consented—measure usage.</p>
            <ul>
              <li><strong>Essential technologies</strong> support authentication, security, network management and requested functionality.</li>
              <li><strong>Preference technologies</strong> remember choices such as language and display settings.</li>
              <li><strong>Analytics technologies</strong> help us understand how the service is used and improve its performance.</li>
            </ul>
            <p>Where the law requires consent for non-essential technologies, we will ask before using them. You can change available cookie choices through our consent controls or your browser and device settings.</p>
          </section>

          <section id="sharing">
            <h2>6. How we share information</h2>
            <p>We do not sell your personal information. We may share it only as reasonably necessary:</p>
            <ul>
              <li><strong>With other users and the public</strong> according to the social feature, audience and settings you select.</li>
              <li><strong>With service providers</strong> supporting hosting, storage, authentication, mapping, analytics, notifications, email, customer support, security and content moderation. They may process information only for authorised purposes and under appropriate contractual obligations.</li>
              <li><strong>With professional advisers and authorities</strong> where needed for legal advice, compliance, the protection of rights and safety, or a valid legal request.</li>
              <li><strong>During a business transaction</strong> such as a merger, financing, reorganisation or sale, subject to appropriate confidentiality and notice where required.</li>
              <li><strong>With your direction or consent</strong> when you ask us to connect or share information with another service or party.</li>
            </ul>
            <p>Links to golf clubs and other third-party websites are governed by those parties’ own privacy policies.</p>
          </section>

          <section id="transfers">
            <h2>7. International transfers</h2>
            <p>Some service providers may process information outside the United Kingdom. Where required, we use a lawful transfer mechanism such as UK adequacy regulations, the UK International Data Transfer Agreement, the UK Addendum to approved standard contractual clauses, or another safeguard recognised by applicable law. You may contact us for more information about safeguards relevant to your information.</p>
          </section>

          <section id="retention">
            <h2>8. How long we keep information</h2>
            <p>We keep personal information only for as long as reasonably necessary for the purpose for which it was collected, including legal, security and dispute-resolution requirements. Our usual maximum periods are:</p>
            <ul>
              <li><strong>Account and profile information:</strong> while your account is active and for up to 24 months after closure where needed to resolve disputes, prevent abuse or meet legal obligations.</li>
              <li><strong>Social and golf activity:</strong> while your account or the relevant content remains active. Content may be deleted or anonymised following account deletion, subject to legal and safety exceptions.</li>
              <li><strong>Support correspondence:</strong> up to 24 months after the request is closed.</li>
              <li><strong>Usage, analytics and security logs:</strong> generally up to 24 months, unless a longer period is necessary to investigate security, fraud or legal issues.</li>
              <li><strong>Marketing preferences and consent records:</strong> while relevant and for as long as necessary to demonstrate and respect your choices.</li>
            </ul>
            <p>Residual copies may remain in protected backups until they are overwritten under our backup schedule. Anonymous information that can no longer identify you may be kept for statistical purposes.</p>
          </section>

          <section id="security">
            <h2>9. Security</h2>
            <p>We use reasonable technical and organisational safeguards designed to protect personal information against loss, misuse and unauthorised access, alteration or disclosure. No internet transmission or storage system can be guaranteed to be completely secure, so you should protect your account credentials and contact us promptly if you suspect unauthorised access.</p>
          </section>

          <section id="rights">
            <h2>10. Your privacy rights and account deletion</h2>
            <p>Depending on the circumstances, UK data-protection law may give you the right to:</p>
            <ul>
              <li>request access to your personal information;</li>
              <li>correct inaccurate or incomplete information;</li>
              <li>request deletion of your information;</li>
              <li>restrict certain processing;</li>
              <li>object to processing based on legitimate interests or direct marketing;</li>
              <li>receive certain information in a portable format; and</li>
              <li>withdraw consent at any time, without affecting earlier lawful processing.</li>
            </ul>
            <p><strong>Your right to object:</strong> you may object at any time to direct marketing. You may also object to processing based on our legitimate interests, and we will stop unless we have compelling legitimate grounds or the processing is needed for legal claims.</p>
            <p>You may update available profile information and privacy choices through your account settings. To request account and personal-data deletion, email <a href={`mailto:${CONTACT_EMAIL}?subject=Account%20and%20data%20deletion%20request`}>{CONTACT_EMAIL}</a> from the address associated with your account. We may ask you to verify your identity. Some information may be retained where required by law, for security and fraud prevention, or to establish, exercise or defend legal claims.</p>
            <p>We normally respond to valid rights requests within one month, subject to lawful extensions. You also have the right to complain to the UK Information Commissioner’s Office at <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">ico.org.uk/make-a-complaint</a>.</p>
          </section>

          <section id="children">
            <h2>11. Children</h2>
            <p>Heathland Links is not directed to children under 16, and we do not knowingly collect personal information from anyone under 16. If you believe a child has provided information to us, please contact us so we can investigate and remove it where appropriate.</p>
          </section>

          <section id="changes">
            <h2>12. Changes to this policy</h2>
            <p>We may update this policy when our service, practices or legal obligations change. We will post the updated version here and revise the date above. Where a change materially affects your rights or how we use your information, we will provide additional notice where required.</p>
          </section>

          <section id="contact">
            <h2>13. Contact us</h2>
            <p>Questions, privacy requests and complaints can be sent to:</p>
            <p><strong>Heathland Links</strong><br />13 Parkway<br />Sutton-in-Ashfield<br />Nottinghamshire, NG17 2HL<br />United Kingdom</p>
            <a className="button button-gold legal-contact" href={`mailto:${CONTACT_EMAIL}`}>Email our privacy contact</a>
          </section>

          <p className="legal-note">This policy is intended to describe the current Heathland Links service in clear language. It does not form part of any employment or other contract and does not limit rights provided by applicable law.</p>
        </article>
      </div>

      <SiteFooter page="privacy" />
    </main>
  );
}
