import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Building, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const RoleSelection: React.FC = () => {
  const roles = [
    {
      id: 'tester',
      title: 'I want to be a Beta Tester',
      description: 'Get early access to innovative products and help shape their development',
      icon: Users,
      benefits: [
        'Early access to new products',
        'Help shape product development',
        'Build your testing portfolio',
        'Connect with startup founders'
      ],
      loginLink: '/tester-login',
      registerLink: '/tester-register',
      color: 'from-blue-500/20 to-purple-500/20'
    },
    {
      id: 'company',
      title: 'I want to submit my Startup',
      description: 'Connect with quality beta testers and get valuable feedback for your product',
      icon: Building,
      benefits: [
        'Access to quality beta testers',
        'Get valuable user feedback',
        'Improve your product before launch',
        'Build relationships with early adopters'
      ],
      loginLink: '/company-login',
      registerLink: '/company-register',
      color: 'from-green-500/20 to-blue-500/20'
    }
  ];

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Welcome to StartupTester</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your role to get started. Are you looking to test products or submit your startup?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl shadow-lg overflow-hidden hover:border-primary/50 transition-colors"
            >
              <div className={`p-8 bg-gradient-to-br ${role.color}`}>
                <div className="flex items-center justify-center w-16 h-16 bg-secondary rounded-full mx-auto mb-6 border border-border">
                  <role.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h2 className="text-2xl font-bold text-foreground mb-3">{role.title}</h2>
                <p className="text-muted-foreground mb-6">{role.description}</p>
                
                <div className="space-y-2 mb-8">
                  {role.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {benefit}
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to={role.registerLink}
                      className="w-full flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </motion.div>
                  
                  <div className="text-center">
                    <span className="text-sm text-muted-foreground">Already have an account? </span>
                    <Link
                      to={role.loginLink}
                      className="text-sm text-primary/80 hover:text-primary font-medium"
                    >
                      Sign in
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Want to explore first?{' '}
            <Link to="/startups" className="text-primary/80 hover:text-primary font-medium">
              Browse startups
            </Link>
            {' '}or{' '}
            <Link to="/testers" className="text-primary/80 hover:text-primary font-medium">
              View testers
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection; 