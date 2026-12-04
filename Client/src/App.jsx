import { Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import NotesEditor from './pages/NotesEditor';
import UploadPage from './pages/UploadPage';
import CameraPage from './pages/CameraPage';
import CardsList from './pages/CardsList';
import ReviewPage from './pages/ReviewPage';
import QuizPage from './pages/QuizPage';
import DeckDetail from './pages/DeckDetail';
import Navbar from './components/Navbar';

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">{children}</div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
      <Route path="/deck/:id" element={<Layout><DeckDetail /></Layout>} />
      <Route path="/notes" element={<Layout><NotesEditor /></Layout>} />
      <Route path="/upload" element={<Layout><UploadPage /></Layout>} />
      <Route path="/camera" element={<Layout><CameraPage /></Layout>} />
      <Route path="/cards" element={<Layout><CardsList /></Layout>} />
      <Route path="/review" element={<Layout><ReviewPage /></Layout>} />
      <Route path="/quiz" element={<Layout><QuizPage /></Layout>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}