import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Hero from './components/Hero';
import FeedbackForm from './components/FeedbackForm';
import SuccessMessage from './components/SuccessMessage';
import Footer from './components/Footer';
import AdminPage from './pages/AdminPage';

function HomePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleSuccess = (data) => {
    setSubmittedData(data);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedData(null);
  };

  return (
    <div className="blob-bg min-h-screen flex flex-col">
      <Hero />

      <main className="flex-1 flex items-start justify-center px-4 pb-16">
        <div className="w-full max-w-xl animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          {submitted ? (
            <SuccessMessage data={submittedData} onReset={handleReset} />
          ) : (
            <FeedbackForm onSuccess={handleSuccess} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;
