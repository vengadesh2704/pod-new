/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Legal from './pages/Legal';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy-policy" element={<Legal type="privacy" />} />
        <Route path="/terms-and-conditions" element={<Legal type="terms" />} />
        <Route path="/disclaimer" element={<Legal type="disclaimer" />} />
        <Route path="/contact-us" element={<Legal type="contact" />} />
        <Route path="/about-us" element={<Legal type="about" />} />
      </Routes>
    </Router>
  );
}
