import { useState } from 'react';
import './PageLayout.css';
import './Helpdesk.css';

const faqs = [
  { q: 'Who is eligible to apply for PGCET 2026?', a: 'Candidates who have completed or are in the final year of their undergraduate degree (B.E / B.Tech / B.Pharm / B.Arch) from a recognized university with at least 50% marks (45% for SC/ST/OBC) are eligible to apply.' },
  { q: 'What is the application fee for PGCET 2026?', a: 'The application fee is ₹650 for General/OBC candidates and ₹500 for SC/ST candidates. Payment can be made online via Net Banking, Credit Card, or Debit Card.' },
  { q: 'Can I edit my application form after submission?', a: 'Yes. A correction window will be available from June 12 to June 15, 2026. Only certain fields (like photo, signature, and exam center preference) can be edited during this period.' },
  { q: 'Is there any negative marking in PGCET 2026?', a: 'No. There is no negative marking. Candidates are encouraged to attempt all questions. Each correct answer carries 1 mark.' },
  { q: 'How will I receive my hall ticket?', a: 'Hall tickets will be available for download from the official portal from July 1, 2026. Candidates must log in with their application number and date of birth to download the admit card.' },
  { q: 'What documents should I carry on exam day?', a: 'You must carry a printed copy of your hall ticket and a valid government-issued photo ID (Aadhaar card, PAN card, Passport, Voter ID, or Driving License). Photocopies are not accepted.' },
  { q: 'How is the rank calculated in PGCET?', a: 'Rank is calculated based on marks secured in the PGCET examination. In case of a tie, the candidate older in age is given a higher rank. Academic performance is not considered for ranking.' },
];

const guideSteps = [
  { step: '1', title: 'Register / Sign Up', desc: 'Create an account using your email and mobile number. Verify via OTP.' },
  { step: '2', title: 'Fill Application Form', desc: 'Enter personal, academic, and contact details. Upload photo and signature.' },
  { step: '3', title: 'Select Exam Center', desc: 'Choose your preferred city for the examination center.' },
  { step: '4', title: 'Pay Application Fee', desc: 'Pay ₹650 (General) or ₹500 (SC/ST) online via card or net banking.' },
  { step: '5', title: 'Submit & Download', desc: 'Submit the form and download the confirmation receipt for your records.' },
];

export default function Helpdesk() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Helpdesk</h1>
          <p>User guide, FAQs and support contact for PGCET 2026</p>
        </div>
      </div>
      <div className="page-body">
        <div className="help-contacts">
          <div className="hc-card">
            <span className="hc-icon">📞</span>
            <h3>Phone Support</h3>
            <p>+91 040 1234 5678</p>
            <span className="hc-hours">Mon – Sat, 10 AM – 5 PM</span>
          </div>
          <div className="hc-card">
            <span className="hc-icon">✉</span>
            <h3>Email Support</h3>
            <p>helpdesk-pgcet2026@authority.gov.in</p>
            <span className="hc-hours">Response within 2 business days</span>
          </div>
          <div className="hc-card">
            <span className="hc-icon">📍</span>
            <h3>Office Address</h3>
            <p>State Council of Higher Education,<br />Academic Block, City Center, 500001</p>
            <span className="hc-hours">Mon – Sat, 10 AM – 5 PM</span>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: 40 }}>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className={"faq-item " + (openFaq === i ? 'open' : '')}>
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span>{f.q}</span>
                <span className="faq-arrow">{openFaq === i ? '▲' : '▼'}</span>
              </button>
              {openFaq === i && <div className="faq-answer">{f.a}</div>}
            </div>
          ))}
        </div>

        <h2 className="section-title" style={{ marginTop: 40 }}>Submit a Query</h2>
        {submitted ? (
          <div className="success-msg">
            ✅ <strong>Your query has been submitted!</strong> Our team will respond to your email within 2 business days.
            <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="reset-btn">Submit another query</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <select required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                  <option value="">Select subject</option>
                  <option>Application Issue</option>
                  <option>Payment Problem</option>
                  <option>Hall Ticket</option>
                  <option>Exam Center</option>
                  <option>Results / Rank Card</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Describe your issue or query in detail..." />
            </div>
            <button type="submit" className="btn-download">Send Query →</button>
          </form>
        )}

        <h2 className="section-title" style={{ marginTop: 40 }}>User Guide – How to Apply</h2>
        <div className="guide-steps">
          {guideSteps.map(g => (
            <div key={g.step} className="guide-step">
              <div className="gs-number">{g.step}</div>
              <div>
                <h3>{g.title}</h3>
                <p>{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
