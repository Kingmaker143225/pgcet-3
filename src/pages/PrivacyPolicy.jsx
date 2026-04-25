import './PageLayout.css';

export default function PrivacyPolicy() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Privacy Policy</h1>
          <p>How we collect, use and protect your personal information</p>
        </div>
      </div>
      <div className="page-body" style={{ maxWidth: 860 }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 28 }}>Last updated: April 20, 2026</p>

        {[
          {
            title: '1. Information We Collect',
            body: 'When you register and apply for PGCET 2026, we collect personal information including your full name, date of birth, gender, contact details (email and phone number), address, photograph, signature, and academic qualifications. We also collect payment information which is processed securely through third-party payment gateways.'
          },
          {
            title: '2. How We Use Your Information',
            body: 'The information collected is used solely for the purpose of administering the PGCET 2026 examination — including processing your application, generating your hall ticket, publishing results, and facilitating the counselling process. We do not sell, rent, or share your personal information with any third party for commercial purposes.'
          },
          {
            title: '3. Data Security',
            body: 'We implement industry-standard security measures including SSL encryption, secure server infrastructure, and regular security audits to protect your personal data. Access to candidate data is restricted to authorized personnel only.'
          },
          {
            title: '4. Cookies',
            body: 'Our website uses cookies to enhance your browsing experience and maintain your session. You may disable cookies through your browser settings, but doing so may affect some functionality of the portal.'
          },
          {
            title: '5. Data Retention',
            body: 'Candidate data will be retained for a period of 5 years after the completion of the PGCET 2026 admissions process for audit and record-keeping purposes, as required by government regulations.'
          },
          {
            title: '6. Your Rights',
            body: 'You have the right to access, correct, or request deletion of your personal data (subject to legal and regulatory obligations). To exercise these rights, contact our helpdesk at helpdesk-pgcet2026@authority.gov.in.'
          },
          {
            title: '7. Changes to This Policy',
            body: 'We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date. Continued use of the portal after changes constitutes your acceptance of the updated policy.'
          },
        ].map((s, i) => (
          <div key={i} style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 17, color: 'var(--navy-dark)', marginBottom: 10, borderLeft: '4px solid var(--orange)', paddingLeft: 12 }}>{s.title}</h2>
            <p style={{ fontSize: 14.5, color: 'var(--text-muted)', lineHeight: 1.8 }}>{s.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
