import './PageLayout.css';
import './Notification.css';

const notifications = [
  { id: 1, date: 'Apr 20, 2026', category: 'Official', title: 'PGCET 2026 Official Notification Released', desc: 'The official notification for PGCET 2026 has been released. Candidates seeking admission into M.E / M.Tech / M.Pharm / M.Arch / Pharm.D (PB) courses for the academic year 2026-27 are invited to apply online.', badge: 'badge-blue' },
  { id: 2, date: 'Apr 18, 2026', category: 'Mock Test', title: 'Mock Test Link is Now Active', desc: 'Candidates can access the Mock Test to familiarize themselves with the CBT interface. It is strongly recommended to attempt the mock test before the actual exam date.', badge: 'badge-green' },
  { id: 3, date: 'Apr 15, 2026', category: 'Application', title: 'Online Application Portal Opened', desc: 'The online application portal for PGCET 2026 is now open. Last date to submit the application is May 31, 2026. Application fee: ₹650 (General) / ₹500 (SC/ST/OBC).', badge: 'badge-orange' },
  { id: 4, date: 'Apr 10, 2026', category: 'Syllabus', title: 'PGCET 2026 Syllabus Published', desc: 'Detailed syllabus for all streams (Engineering, Pharmacy, Architecture) has been published. Candidates can download the syllabus PDF from the Syllabus page.', badge: 'badge-blue' },
  { id: 5, date: 'Apr 05, 2026', category: 'Hall Ticket', title: 'Hall Ticket Download Schedule Announced', desc: 'Hall tickets will be available for download from July 1, 2026 onwards. Candidates must carry their hall ticket along with a valid photo ID to the examination center.', badge: 'badge-orange' },
  { id: 6, date: 'Mar 28, 2026', category: 'Schedule', title: 'Exam Date Announced – July 20, 2026', desc: 'PGCET 2026 is scheduled to be held on July 20, 2026 (Sunday) across multiple regional centers. Results are expected within 3 weeks of the examination.', badge: 'badge-green' },
];

export default function Notification() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Notification</h1>
          <p>Official announcements and updates for PGCET 2026</p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-info">
          📢 Candidates are advised to check this page regularly for latest updates. All official notifications are published here first.
        </div>
        <h2 className="section-title">All Notifications</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {notifications.map(n => (
            <div key={n.id} className="notif-card">
              <div className="notif-card-header">
                <span className={"badge " + n.badge}>{n.category}</span>
                <span className="notif-card-date">{n.date}</span>
              </div>
              <h3 className="notif-card-title">{n.title}</h3>
              <p className="notif-card-desc">{n.desc}</p>
              <a href="#" className="notif-card-link">Read more / Download →</a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
