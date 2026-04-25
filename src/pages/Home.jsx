import { Link } from 'react-router-dom';
import './Home.css';

const quickInfoCards = [
  {
    icon: '📋',
    title: 'Exam Pattern',
    desc: 'Question format and marking scheme',
    to: '/exam-pattern',
  },
  {
    icon: '📝',
    title: 'How to Apply',
    desc: 'Instructions for online application',
    to: '/notification',
  },
  {
    icon: '📍',
    title: 'Test Centers',
    desc: 'List of test centers',
    to: '/regional-centers',
  },
];

const notifications = [
  { date: 'Apr 20, 2026', text: 'PGCET 2026 Official Notification Released. Candidates can download from the Notification page.' },
  { date: 'Apr 18, 2026', text: 'Mock Test link is now active. Candidates are encouraged to practice before the actual exam.' },
  { date: 'Apr 15, 2026', text: 'Online Application portal opened. Last date to apply is May 31, 2026.' },
  { date: 'Apr 10, 2026', text: 'Syllabus for PGCET 2026 published. Check the Syllabus page for course-wise details.' },
  { date: 'Apr 05, 2026', text: 'Hall tickets will be available for download from July 1, 2026 onwards.' },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>PGCET 2026</h1>
          <p>Post Graduate Common Entrance Test for Admission into M.E / M.Tech / M.Pharm / M.Arch / Graduate level Pharm.D (Post Baccalaureate) Courses</p>
          <div className="hero-btns">
            <a
              href="https://pgcet.karnataka.gov.in"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              🎓 Apply Online
            </a>
            <Link to="/exam-pattern" className="btn btn-outline">
              ▶ Mock Test
            </Link>
          </div>
        </div>
      </section>

      {/* Notification ticker */}
      <div className="ticker-bar">
        <span className="ticker-label">🔔 Latest</span>
        <div className="ticker-track">
          <span>Mock Test link is now active. &nbsp;|&nbsp; PGCET 2026 Application Portal is Open. Last date: May 31, 2026. &nbsp;|&nbsp; Hall tickets available from July 1, 2026.</span>
        </div>
      </div>

      {/* Quick Info */}
      <section className="section">
        <div className="container">
          <div className="quick-cards">
            {quickInfoCards.map(c => (
              <Link to={c.to} key={c.title} className="quick-card">
                <span className="qc-icon">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: notifications + contact */}
      <section className="section bg-light">
        <div className="container two-col">
          {/* Notifications */}
          <div>
            <h2 className="section-title">Latest Notifications</h2>
            <div className="notif-list">
              {notifications.map((n, i) => (
                <div key={i} className="notif-item">
                  <span className="notif-date">{n.date}</span>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
            <Link to="/notification" className="view-all-link">View all notifications →</Link>
          </div>

          {/* Contact sidebar */}
          <div>
            <h2 className="section-title">Contact</h2>
            <div className="contact-card">
              <div className="contact-item">
                <span className="ci-icon">📞</span>
                <div>
                  <strong>General Enquiry</strong>
                  <p>+91 040 1234 5678</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="ci-icon">✉</span>
                <div>
                  <strong>Email Support</strong>
                  <p>helpdesk-pgcet2026@authority.gov.in</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="ci-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>State Council of Higher Education, Academic Block, City Center, 500001</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="ci-icon">🕐</span>
                <div>
                  <strong>Office Hours</strong>
                  <p>10:00 AM – 5:00 PM (Mon – Sat)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">About PGCET 2026</h2>
          <div className="about-text">
            <p>
              The Post Graduate Common Entrance Test (PGCET) is a state-level entrance examination conducted
              for admission into various professional post-graduate courses offered by universities and
              affiliated colleges in the state.
            </p>
            <p>
              For the academic year 2026-27, the examination will be conducted in Computer Based Test (CBT)
              mode across multiple regional centers. Candidates are advised to read the user guide and
              notification thoroughly before filling out the application form.
            </p>
            <div className="about-highlights">
              <div className="highlight-box">
                <strong>Exam Mode</strong>
                <span>Computer Based Test (CBT)</span>
              </div>
              <div className="highlight-box">
                <strong>Academic Year</strong>
                <span>2026 – 2027</span>
              </div>
              <div className="highlight-box">
                <strong>Courses</strong>
                <span>M.E / M.Tech / M.Pharm / M.Arch</span>
              </div>
              <div className="highlight-box">
                <strong>Duration</strong>
                <span>2 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
