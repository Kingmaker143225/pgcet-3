import './PageLayout.css';
import './RegionalCenters.css';

const centers = [
  { city: 'Hyderabad', district: 'Hyderabad', address: 'JNTU Hyderabad Campus, Kukatpally, Hyderabad – 500085', coordinator: 'Prof. R. Suresh Kumar', phone: '+91 040 2315 6000', email: 'pgcet-hyd@authority.gov.in', slots: 2400 },
  { city: 'Visakhapatnam', district: 'Visakhapatnam', address: 'Andhra University Campus, Waltair, Visakhapatnam – 530003', coordinator: 'Dr. K. Narasimha Rao', phone: '+91 0891 284 4000', email: 'pgcet-vsk@authority.gov.in', slots: 1800 },
  { city: 'Vijayawada', district: 'Krishna', address: 'NIT Campus, Mangalagiri, Vijayawada – 521330', coordinator: 'Prof. S. Venkateswara Rao', phone: '+91 0866 247 6000', email: 'pgcet-vjw@authority.gov.in', slots: 1600 },
  { city: 'Tirupati', district: 'Chittoor', address: 'SVUCE Campus, Tirupati – 517502', coordinator: 'Dr. M. Ramachandra Reddy', phone: '+91 0877 228 5000', email: 'pgcet-tpt@authority.gov.in', slots: 1200 },
  { city: 'Warangal', district: 'Warangal', address: 'NIT Warangal, Warangal – 506004', coordinator: 'Prof. G. Hanumantha Rao', phone: '+91 0870 245 9000', email: 'pgcet-wgl@authority.gov.in', slots: 1400 },
  { city: 'Kurnool', district: 'Kurnool', address: 'JNTUA Anantapur, Kurnool Road, Kurnool – 518007', coordinator: 'Dr. B. Satyanarayana', phone: '+91 0854 223 7000', email: 'pgcet-knl@authority.gov.in', slots: 1000 },
];

export default function RegionalCenters() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Regional Centers</h1>
          <p>Examination centers for PGCET 2026 across the state</p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-info">
          📍 Candidates will be allotted a test center based on their preferred city during the application process. Center allotment will be confirmed in the hall ticket.
        </div>
        <h2 className="section-title">List of Examination Centers</h2>
        <table className="info-table">
          <thead>
            <tr>
              <th>City</th>
              <th>Venue / Address</th>
              <th>Center Coordinator</th>
              <th>Contact</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {centers.map((c, i) => (
              <tr key={i}>
                <td><strong>{c.city}</strong><br/><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.district} District</span></td>
                <td>{c.address}</td>
                <td>{c.coordinator}</td>
                <td>
                  <div style={{ fontSize: 13 }}>{c.phone}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.email}</div>
                </td>
                <td><span className="badge badge-blue">{c.slots.toLocaleString()}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="rc-note-grid">
          <div className="info-card">
            <h3>📋 Reporting Time</h3>
            <p>Candidates must report to the center at least 60 minutes before the exam start time. Entry will not be allowed after the gate closes.</p>
          </div>
          <div className="info-card">
            <h3>🪪 Documents Required</h3>
            <ul>
              <li>Printed Hall Ticket</li>
              <li>Valid Photo ID (Aadhaar / PAN / Passport)</li>
              <li>Passport-size photograph</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>🚫 Prohibited Items</h3>
            <ul>
              <li>Mobile phones / Electronic devices</li>
              <li>Books, notes, or printed materials</li>
              <li>Calculators</li>
              <li>Food and beverages</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
