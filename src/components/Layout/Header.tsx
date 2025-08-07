import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { User, LogOut, Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NavItem = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
      }`
    }
  >
    {({ isActive }) => (
      <>
        {children}
        {isActive && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
            layoutId="underline"
            initial={false}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
      </>
    )}
  </NavLink>
);

const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = (): void => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = (): void => {
    setIsMobileMenuOpen(false);
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.05 } },
    exit: { opacity: 0, y: -20 },
  };

  const mobileMenuItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Rocket className="w-6 h-6" />
            StartupTester
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <NavItem to="/testers">Testers</NavItem>
            <NavItem to="/startups">Startups</NavItem>
            {isAuthenticated && <NavItem to="/become-tester">Become a Tester</NavItem>}
            {isAuthenticated && <NavItem to="/submit-startup">Submit Startup</NavItem>}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  {user?.fullName}
                </span>
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-secondary hover:bg-muted text-secondary-foreground px-3 py-2 rounded-md text-sm font-medium flex items-center"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <Link to="/role-selection" className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Login
                </Link>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/role-selection" className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium">
                    Register
                  </Link>
                </motion.div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="text-primary p-2">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isMobileMenuOpen ? 'x' : 'menu'}
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden pb-4"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-secondary rounded-lg mt-2">
                {[
                  { to: '/testers', label: 'Testers' },
                  { to: '/startups', label: 'Startups' },
                  ...(isAuthenticated ? [{ to: '/become-tester', label: 'Become a Tester' }, { to: '/submit-startup', label: 'Submit Startup' }] : []),
                ].map(item => (
                  <motion.div variants={mobileMenuItemVariants} key={item.to}>
                    <Link to={item.to} onClick={closeMobileMenu} className="text-muted-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                
                <div className="px-3 py-2 border-t border-border mt-2 pt-4">
                  {isAuthenticated ? (
                    <>
                      <motion.div variants={mobileMenuItemVariants} className="text-muted-foreground text-sm flex items-center mb-3">
                        <User className="w-4 h-4 mr-2" />
                        {user?.fullName}
                      </motion.div>
                      <motion.button variants={mobileMenuItemVariants} onClick={handleLogout} className="bg-muted hover:bg-border text-primary w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </motion.button>
                    </>
                  ) : (
                    <div className="space-y-2">
                       <motion.div variants={mobileMenuItemVariants}>
                        <Link to="/role-selection" onClick={closeMobileMenu} className="text-muted-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                          Login
                        </Link>
                      </motion.div>
                      <motion.div variants={mobileMenuItemVariants}>
                        <Link to="/role-selection" onClick={closeMobileMenu} className="bg-primary text-primary-foreground px-3 py-2 rounded-md text-base font-medium block text-center">
                          Register
                        </Link>
                      </motion.div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
