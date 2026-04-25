import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Topbar from './components/Topbar';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Notification from './pages/Notification';
import Syllabus from './pages/Syllabus';
import ExamPattern from './pages/ExamPattern';
import RegionalCenters from './pages/RegionalCenters';
import ImportantDates from './pages/ImportantDates';
import Helpdesk from './pages/Helpdesk';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import './App.css';

function Layout({ children }) {
  return (
    <div className="app-shell">
      <Topbar />
      <Header />
      <div className="page-content">{children}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/exam-pattern" element={<ExamPattern />} />
          <Route path="/regional-centers" element={<RegionalCenters />} />
          <Route path="/important-dates" element={<ImportantDates />} />
          <Route path="/helpdesk" element={<Helpdesk />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
