import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RoleSelection from './pages/RoleSelection';
import TesterLogin from './pages/TesterLogin';
import CompanyLogin from './pages/CompanyLogin';
import CompanyRegister from './pages/CompanyRegister';
import TesterRegister from './pages/TesterRegister';
import BecomeTester from './pages/BecomeTester';
import TesterList from './pages/TesterList';
import SubmitStartup from './pages/SubmitStartup';
import StartupListings from './pages/StartupListings';
import { AnimatePresence, motion } from 'framer-motion';

const AnimatedPage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

const wrapWithAnimation = (Component: React.FC) => {
  return <AnimatedPage><Component /></AnimatedPage>;
};

const AppRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={wrapWithAnimation(Home)} />
        <Route path="/login" element={wrapWithAnimation(Login)} />
        <Route path="/register" element={wrapWithAnimation(Register)} />
        <Route path="/role-selection" element={wrapWithAnimation(RoleSelection)} />
        <Route path="/tester-login" element={wrapWithAnimation(TesterLogin)} />
        <Route path="/tester-register" element={wrapWithAnimation(TesterRegister)} />
        <Route path="/company-login" element={wrapWithAnimation(CompanyLogin)} />
        <Route path="/company-register" element={wrapWithAnimation(CompanyRegister)} />
        <Route path="/become-tester" element={wrapWithAnimation(BecomeTester)} />
        <Route path="/testers" element={wrapWithAnimation(TesterList)} />
        <Route path="/submit-startup" element={wrapWithAnimation(SubmitStartup)} />
        <Route path="/startups" element={wrapWithAnimation(StartupListings)} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-background font-sans">
          <Header />
          <main className="flex-1">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
