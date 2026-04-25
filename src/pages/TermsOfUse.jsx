import './PageLayout.css';

export default function TermsOfUse() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Terms of Use</h1>
          <p>Terms and conditions governing the use of the PGCET 2026 portal</p>
        </div>
      </div>
      <div className="page-body" style={{ maxWidth: 860 }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 28 }}>Last updated: April 20, 2026</p>

        <div className="alert-info" style={{ marginBottom: 28 }}>
          ⚠️ By accessing and using this portal, you agree to be bound by these Terms of Use. Please read them carefully before proceeding.
        </div>

        {[
          {
            title: '1. Acceptance of Terms',
            body: 'By using the PGCET 2026 official portal, you confirm that you have read, understood, and agree to these Terms of Use and our Privacy Policy. If you do not agree, please discontinue use of this portal immediately.'
          },
          {
            title: '2. Eligibility',
            body: 'Access to the application portal is restricted to candidates who meet the eligibility criteria as defined in the official PGCET 2026 notification. The State Council of Higher Education reserves the right to cancel any application found to be submitted by ineligible candidates.'
          },
          {
            title: '3. Accuracy of Information',
            body: 'Candidates are responsible for ensuring that all information submitted during the application process is accurate and truthful. Providing false, incomplete, or misleading information may result in disqualification and legal action under applicable laws.'
          },
          {
            title: '4. Prohibited Activities',
            body: 'Users must not: attempt to gain unauthorized access to any part of the portal; use automated scripts or bots to interact with the portal; engage in any activity that disrupts the service; impersonate another candidate; or attempt to manipulate examination results or processes.'
          },
          {
            title: '5. Examination Conduct',
            body: 'Candidates must adhere to all examination rules and instructions provided in the hall ticket and official guidelines. Any form of malpractice, use of unfair means, or violation of examination rules will result in immediate disqualification and may lead to legal consequences.'
          },
          {
            title: '6. Limitation of Liability',
            body: 'The State Council of Higher Education shall not be liable for any technical failures, downtime, or data loss during the application process. Candidates are advised to keep copies of all submitted documents and confirmation receipts.'
          },
          {
            title: '7. Governing Law',
            body: 'These Terms of Use are governed by the laws of the State and any disputes shall be subject to the exclusive jurisdiction of courts in the state capital.'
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
