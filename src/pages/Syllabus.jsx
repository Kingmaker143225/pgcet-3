import { useState } from 'react';
import './PageLayout.css';
import './Syllabus.css';

const streams = [
  {
    id: 'engineering',
    label: 'Engineering (M.E / M.Tech)',
    subjects: [
      { name: 'Engineering Mathematics', topics: 'Linear Algebra, Calculus, Differential Equations, Complex Variables, Probability & Statistics, Numerical Methods' },
      { name: 'General Aptitude', topics: 'Verbal Ability, Numerical Ability, Spatial Reasoning, Logical Reasoning' },
      { name: 'Core Subject (Branch-specific)', topics: "Based on the candidate's undergraduate discipline (CS, ECE, Civil, Mechanical, etc.)" },
    ],
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy (M.Pharm)',
    subjects: [
      { name: 'Pharmaceutics', topics: 'Dosage form design, Drug delivery systems, Biopharmaceutics & Pharmacokinetics' },
      { name: 'Pharmacology', topics: 'Mechanisms of drug action, Adverse effects, Drug interactions, Toxicology' },
      { name: 'Pharmaceutical Chemistry', topics: 'Medicinal chemistry, Stereochemistry, QSAR, Drug synthesis' },
      { name: 'Pharmacognosy', topics: 'Plant-derived drugs, Herbal medicine, Natural product chemistry' },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture (M.Arch)',
    subjects: [
      { name: 'History & Theory of Architecture', topics: 'Architectural history from ancient to contemporary, Theoretical frameworks' },
      { name: 'Building Technology', topics: 'Construction materials, Structural systems, Environmental control systems' },
      { name: 'Design & Planning', topics: 'Urban design, Site planning, Housing and settlement design' },
      { name: 'Architecture Aptitude', topics: 'Visual perception, Spatial ability, Architectural drawing' },
    ],
  },
];

export default function Syllabus() {
  const [activeStream, setActiveStream] = useState('engineering');
  const stream = streams.find(s => s.id === activeStream);

  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Syllabus</h1>
          <p>Detailed syllabus for PGCET 2026 – all streams</p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-info">
          📘 The syllabus is based on the standard undergraduate curriculum. Candidates should refer to their respective stream tabs below.
        </div>
        <div className="stream-tabs">
          {streams.map(s => (
            <button
              key={s.id}
              className={"stream-tab " + (activeStream === s.id ? 'active' : '')}
              onClick={() => setActiveStream(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="syllabus-content">
          <h2 className="section-title">{stream.label} – Syllabus</h2>
          <div className="subject-list">
            {stream.subjects.map((sub, i) => (
              <div key={i} className="subject-item">
                <div className="subject-number">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{sub.name}</h3>
                  <p>{sub.topics}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="syllabus-note">
            <strong>Note:</strong> The above topics are indicative. Candidates are advised to refer to the official notification PDF for the complete and final syllabus. The question paper will have 100 MCQs of 1 mark each.
          </div>
          <a href="#" className="btn-download">⬇ Download Full Syllabus PDF</a>
        </div>
      </div>
    </main>
  );
}
