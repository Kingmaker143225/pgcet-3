import { Link } from 'react-router-dom';
import './Footer.css';

const quickLinks = [
  { label: 'Official Notification', to: '/notification' },
  { label: 'Exam Schedule', to: '/important-dates' },
  { label: 'Course Syllabus', to: '/syllabus' },
  { label: 'Test Centers', to: '/regional-centers' },
];

const supportLinks = [
  { label: 'User Guide', to: '/helpdesk' },
  { label: 'Technical Helpdesk', to: '/helpdesk' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms-of-use' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>PGCET 2026</h3>
          <p>Official portal for Post Graduate Common Entrance Test 2026 conducted by the State Council of Higher Education.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map(l => (
              <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            {supportLinks.map(l => (
              <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 State Council of Higher Education. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
