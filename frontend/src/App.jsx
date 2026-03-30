import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import ConfigPage from './pages/ConfigPage';
import PipelinesPage from './pages/PipelinesPage';
import './App.css';

const TOAST_OPTS = {
  duration: 3000,
  style: {
    background: '#ffffff',
    color: '#000000',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
  },
  success: { iconTheme: { primary: '#2e7d32', secondary: '#ffffff' } },
  error: { iconTheme: { primary: '#dc2626', secondary: '#ffffff' } },
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-white text-black dark:bg-[#09090b] dark:text-white">
        <Toaster position="top-right" toastOptions={TOAST_OPTS} />
        <Sidebar />
        <div className="ml-56 flex min-h-screen flex-1 flex-col">
          <main className="flex-1 px-10 py-8">
            <div className="mx-auto max-w-4xl">
              <Routes>
                <Route path="/" element={<ConfigPage />} />
                <Route path="/pipelines" element={<PipelinesPage />} />
              </Routes>
            </div>
          </main>
          <footer className="border-t border-gray-200 py-5 text-center text-xs text-gray-400 dark:border-[#262626] dark:text-gray-600">
            © 2026 AZURA SQL Automation — Tous droits réservés
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}