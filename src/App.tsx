/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { CreateProfile } from './pages/CreateProfile';
import { Explore } from './pages/Explore';
import { Recommendations } from './pages/Recommendations';
import { ProfileDetail } from './pages/ProfileDetail';
import { About } from './pages/About';
import { Settings } from './pages/Settings';
import { ForgotPassword } from './pages/ForgotPassword';
import { ConnectionsProvider } from './context/ConnectionsContext';

export default function App() {
  return (
    <ConnectionsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="auth" element={<Auth />} />
            <Route path="create-profile" element={<CreateProfile />} />
            <Route path="explore" element={<Explore />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="profile/:id" element={<ProfileDetail />} />
            <Route path="about" element={<About />} />
            <Route path="settings" element={<Settings />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
          </Route>
        </Routes>
      </Router>
    </ConnectionsProvider>
  );
}
