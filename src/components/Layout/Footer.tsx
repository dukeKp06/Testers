import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
             <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary mb-4">
              <Rocket className="w-7 h-7" />
              StartupTester
            </Link>
            <p className="text-muted-foreground mb-4 max-w-sm">
              Connecting innovative startups with enthusiastic beta testers for product validation and feedback.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">For Startups</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/submit-startup" className="text-muted-foreground hover:text-primary transition-colors">
                  Submit Your Startup
                </Link>
              </li>
              <li>
                <Link to="/testers" className="text-muted-foreground hover:text-primary transition-colors">
                  Find Testers
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">For Testers</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/become-tester" className="text-muted-foreground hover:text-primary transition-colors">
                  Become a Tester
                </Link>
              </li>
              <li>
                <Link to="/startups" className="text-muted-foreground hover:text-primary transition-colors">
                  Browse Startups
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground text-sm">
           <p>© 2025 StartupTester. All rights reserved. A Dualite Alpha Creation.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
