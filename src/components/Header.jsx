import { NavLink } from 'react-router-dom';
import './Header.css';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/notification', label: 'Notification' },
  { to: '/syllabus', label: 'Syllabus' },
  { to: '/exam-pattern', label: 'Exam Pattern' },
  { to: '/regional-centers', label: 'Regional Centers' },
  { to: '/important-dates', label: 'Important Dates' },
  { to: '/helpdesk', label: 'Helpdesk' },
];

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-area">
          <div className="logo-img">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <rect width="56" height="56" rx="4" fill="#1a3a6b"/>
              <rect x="8" y="32" width="40" height="16" rx="2" fill="#e05a1e"/>
              <rect x="12" y="20" width="32" height="14" rx="1" fill="#2a5298"/>
              <rect x="16" y="16" width="24" height="6" rx="1" fill="#fff"/>
              <rect x="20" y="8" width="16" height="10" rx="1" fill="#c0cedf"/>
              <rect x="22" y="34" width="4" height="12" fill="#fff"/>
              <rect x="30" y="34" width="4" height="12" fill="#fff"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="org-name">STATE COUNCIL OF HIGHER EDUCATION</span>
            <span className="exam-name">
              PGCET 2026 <span className="exam-sub">Post Graduate Common Entrance Test</span>
            </span>
          </div>
        </div>
      </div>
      <nav className="navbar">
        <div className="navbar-inner">
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
