import './PageLayout.css';
import './ExamPattern.css';

const patternRows = [
  { aspect: 'Exam Mode', value: 'Computer Based Test (CBT)' },
  { aspect: 'Duration', value: '2 Hours (120 Minutes)' },
  { aspect: 'Total Questions', value: '100 Multiple Choice Questions (MCQs)' },
  { aspect: 'Total Marks', value: '100 Marks' },
  { aspect: 'Marks per Question', value: '1 Mark' },
  { aspect: 'Negative Marking', value: 'No Negative Marking' },
  { aspect: 'Language', value: 'English' },
  { aspect: 'Question Type', value: 'Single Correct Answer (4 options)' },
];

const sections = [
  { name: 'Section A – Core Subject', questions: 70, marks: 70, desc: "Branch-specific questions from the candidate's undergraduate discipline." },
  { name: 'Section B – Engineering Mathematics / Aptitude', questions: 20, marks: 20, desc: 'For Engineering stream: Mathematics. For others: General Aptitude.' },
  { name: 'Section C – General Knowledge & Current Affairs', questions: 10, marks: 10, desc: 'Science & Technology, Research & Innovation, and General Current Affairs.' },
];

export default function ExamPattern() {
  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          <h1>Exam Pattern</h1>
          <p>Detailed question format and marking scheme for PGCET 2026</p>
        </div>
      </div>
      <div className="page-body">
        <div className="alert-info">
          ✅ No negative marking. All questions are MCQ type with a single correct answer. Candidates are advised to attempt all questions.
        </div>
        <h2 className="section-title">Exam Overview</h2>
        <table className="info-table" style={{ marginBottom: 36 }}>
          <tbody>
            {patternRows.map(r => (
              <tr key={r.aspect}>
                <td style={{ fontWeight: 600, width: '40%', color: 'var(--navy-dark)' }}>{r.aspect}</td>
                <td>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 className="section-title">Section-wise Breakdown</h2>
        <div className="sections-grid">
          {sections.map((s, i) => (
            <div key={i} className="section-card">
              <div className="sc-number">{String.fromCharCode(65 + i)}</div>
              <div>
                <h3>{s.name}</h3>
                <div className="sc-meta">
                  <span><strong>{s.questions}</strong> Questions</span>
                  <span><strong>{s.marks}</strong> Marks</span>
                </div>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <h2 className="section-title">Marking Scheme</h2>
        <div className="marking-visual">
          <div className="mv-item correct">
            <span className="mv-icon">✓</span>
            <div><strong>Correct Answer</strong><span>+1 Mark</span></div>
          </div>
          <div className="mv-item wrong">
            <span className="mv-icon">✗</span>
            <div><strong>Wrong Answer</strong><span>0 Marks (No Penalty)</span></div>
          </div>
          <div className="mv-item unattempted">
            <span className="mv-icon">—</span>
            <div><strong>Unattempted</strong><span>0 Marks</span></div>
          </div>
        </div>
        <div className="syllabus-note" style={{ marginTop: 28 }}>
          <strong>Tip:</strong> Since there is no negative marking, candidates should attempt all questions. Use the CBT mock test to practice navigating between sections before the exam day.
        </div>
      </div>
    </main>
  );
}
