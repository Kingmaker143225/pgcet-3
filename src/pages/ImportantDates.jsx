import './PageLayout.css';
import './ImportantDates.css';

const dates = [
  { event: 'Release of Official Notification', date: 'April 20, 2026', status: 'completed' },
  { event: 'Opening of Online Application Portal', date: 'April 15, 2026', status: 'completed' },
  { event: 'Last Date to Submit Application (without late fee)', date: 'May 31, 2026', status: 'upcoming' },
  { event: 'Last Date to Submit Application (with late fee ₹500)', date: 'June 10, 2026', status: 'upcoming' },
  { event: 'Correction Window for Application Form', date: 'June 12 – June 15, 2026', status: 'upcoming' },
  { event: 'Release of Admit Card / Hall Ticket', date: 'July 1, 2026', status: 'upcoming' },
  { event: 'PGCET 2026 Examination Date', date: 'July 20, 2026 (Sunday)', status: 'upcoming' },
  { event: 'Release of Provisional Answer Key', date: 'July 23, 2026', status: 'upcoming' },
  { event: 'Last Date to Challenge Answer Key', date: 'July 26, 2026', status: 'upcoming' },
  { event: 'Release of Final Answer Key', date: 'July 30, 2026', status: 'upcoming' },
  { event: 'Declaration of Results', date: 'August 5, 2026', status: 'upcoming' },
  { event: 'Rank Card Download', date: 'August 7, 2026', status: 'upcoming' },
  { event: 'Counselling / Seat Allotment Begins', date: 'August 20, 2026', status: 'upcoming' },
];

const statusMap = {
  completed: { label: 'Completed', cls: 'badge-green' },
  upcoming: { label: 'Upcoming', cls: 'badge-orange' },
  live: { label: 'Active Now', cls: 'badge-blue' },
};

export default function ImportantDates() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Important Dates</h1>
          <p>Key schedule and deadlines for PGCET 2026</p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-info">
          📅 All dates are subject to change. Candidates are advised to check the official notification and this page regularly for updates.
        </div>
        <h2 className="section-title">Complete Schedule</h2>
        <div className="timeline">
          {dates.map((d, i) => {
            const s = statusMap[d.status];
            return (
              <div key={i} className={"timeline-item " + d.status}>
                <div className="tl-dot" />
                <div className="tl-content">
                  <div className="tl-header">
                    <span className="tl-event">{d.event}</span>
                    <span className={"badge " + s.cls}>{s.label}</span>
                  </div>
                  <span className="tl-date">📅 {d.date}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="dates-summary">
          <div className="ds-item">
            <span className="badge badge-blue">Key Exam Date</span>
            <strong>July 20, 2026</strong>
            <span>PGCET 2026 Examination</span>
          </div>
          <div className="ds-item">
            <span className="badge badge-orange">Application Closes</span>
            <strong>May 31, 2026</strong>
            <span>Without Late Fee</span>
          </div>
          <div className="ds-item">
            <span className="badge badge-green">Results</span>
            <strong>August 5, 2026</strong>
            <span>Expected Result Date</span>
          </div>
        </div>
      </div>
    </main>
  );
}
