/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import MyNumbers from './pages/MyNumbers';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import About from './pages/About';
import Guide from './pages/Guide';
import TaxCalculator from './pages/TaxCalculator';
import Statistics from './pages/Statistics';
import ResponsibleGaming from './pages/ResponsibleGaming';
import Columns from './pages/Columns';
import Faq from './pages/Faq';
import Toast from './components/Toast';
import MobileBottomNav from './components/MobileBottomNav';

import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200 font-sans w-full max-w-full overflow-x-hidden pb-16 lg:pb-0">
        <Toast />
        <Header />
        <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tax-calculator" element={<TaxCalculator />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/columns" element={<Columns />} />
            <Route path="/columns/:slug" element={<Columns />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/responsible-gaming" element={<ResponsibleGaming />} />
            <Route path="/about" element={<About />} />
            <Route path="/my-numbers" element={<MyNumbers />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomNav />
      </div>
    </Router>
    </ErrorBoundary>
  );
}
