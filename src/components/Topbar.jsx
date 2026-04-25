import './Topbar.css';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span className="topbar-item">
            <span className="icon">✉</span> helpdesk-pgcet2026@authority.gov.in
          </span>
          <span className="topbar-item">
            <span className="icon">📞</span> +91 040 1234 5678
          </span>
        </div>
        <div className="topbar-right">
          <span className="topbar-item">
            <span className="icon">🕐</span> 10:00 AM to 5:00 PM (Mon - Sat)
          </span>
        </div>
      </div>
    </div>
  );
}
