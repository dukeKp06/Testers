import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, Rocket, Star, TrendingUp } from 'lucide-react';
import { motion, useMotionValue, useMotionTemplate, animate } from 'framer-motion';

const FeatureCard = ({ icon, title, children, index }: { icon: React.ReactNode, title: string, children: React.ReactNode, index: number }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    }}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-card border border-border p-6 rounded-xl shadow-lg"
  >
    <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-border">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-card-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground">{children}</p>
  </motion.div>
);

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`
    radial-gradient(
      350px circle at ${mouseX}px ${mouseY}px,
      hsl(0 0% 100% / 0.05),
      transparent 80%
    )
  `;

  const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <motion.div
        onMouseMove={handleMouseMove}
        className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden"
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-50"
          style={{ background }}
        />
        <div className="text-center z-10 px-4">
          <motion.h1
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-7xl font-bold text-foreground mb-6"
          >
            Connect Startups with <span className="text-primary/80">Beta Testers</span>
          </motion.h1>
          <motion.p
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto"
          >
            Bridge the gap between innovative startups and enthusiastic testers. Get valuable feedback and help shape the future of technology.
          </motion.p>
          
          <motion.div
            custom={2}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {isAuthenticated ? (
              <>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/submit-startup" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-lg font-semibold shadow-lg">
                    Submit Your Startup
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/become-tester" className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg text-lg font-semibold shadow-lg">
                    Become a Tester
                  </Link>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/role-selection" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-lg font-semibold shadow-lg">
                    Get Started
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/startups" className="border border-border bg-secondary text-secondary-foreground px-8 py-3 rounded-lg text-lg font-semibold">
                    Browse Startups
                  </Link>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose StartupTester?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We make it easy for startups to find quality testers and for testers to discover exciting new products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard index={0} title="Quality Testers" icon={<Users className="w-6 h-6 text-primary" />}>
            Connect with experienced testers who provide valuable feedback and insights.
          </FeatureCard>
          <FeatureCard index={1} title="Easy Submission" icon={<Rocket className="w-6 h-6 text-primary" />}>
            Simple and streamlined process to submit your startup and find testers.
          </FeatureCard>
          <FeatureCard index={2} title="Early Access" icon={<Star className="w-6 h-6 text-primary" />}>
            Get early access to innovative products and be part of the development process.
          </FeatureCard>
          <FeatureCard index={3} title="Growth Focused" icon={<TrendingUp className="w-6 h-6 text-primary" />}>
            Help startups grow and improve their products with your valuable feedback.
          </FeatureCard>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-muted-foreground">
              Join our community of innovators and testers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/testers" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-lg font-semibold">
                  View Testers
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/startups" className="border border-border bg-muted text-muted-foreground hover:bg-border px-8 py-3 rounded-lg text-lg font-semibold">
                  Browse Startups
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
