import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { User, Mail, Star, CheckCircle, Loader, X as XIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BecomeTester: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [experience, setExperience] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const testerData = {
      id: Date.now().toString(),
      fullName: user?.fullName || '',
      email: user?.email || '',
      skills,
      experience,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    const existingTesters = JSON.parse(localStorage.getItem('testers') || '[]');
    localStorage.setItem('testers', JSON.stringify([...existingTesters, testerData]));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center bg-card p-8 rounded-lg border border-border"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }}
            className="bg-green-500/10 text-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle className="w-8 h-8" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Welcome aboard!</h2>
          <p className="text-muted-foreground mb-6">
            Your tester profile is live. Startups can now find you.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSubmitted(false)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md font-medium"
          >
            Edit Profile
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Become a Beta Tester</h1>
          <p className="text-lg text-muted-foreground">
            Join our community and help shape the future of innovative products.
          </p>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-secondary/50 p-4 rounded-lg border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground">Full Name</label>
                  <p className="text-foreground font-medium flex items-center mt-1"><User className="w-4 h-4 mr-2" />{user?.fullName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground">Email</label>
                  <p className="text-foreground font-medium flex items-center mt-1"><Mail className="w-4 h-4 mr-2" />{user?.email}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Your Skills
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                <AnimatePresence>
                  {skills.map((skill) => (
                    <motion.span
                      layout
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      key={skill}
                      className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm flex items-center"
                    >
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="ml-2 text-muted-foreground hover:text-foreground">
                        <XIcon size={14} />
                      </button>
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="Add a skill and press Enter"
                  className="flex-1 bg-input border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                  onKeyPress={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); }}}
                />
                <motion.button type="button" onClick={addSkill} whileTap={{ scale: 0.95 }} className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium">
                  Add
                </motion.button>
              </div>
            </div>

            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-muted-foreground mb-2">
                Testing Experience
              </label>
              <select
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                required
                className="w-full bg-input border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
              >
                <option value="">Select your experience level</option>
                <option value="beginner">Beginner (0-1 years)</option>
                <option value="intermediate">Intermediate (1-3 years)</option>
                <option value="advanced">Advanced (3-5 years)</option>
                <option value="expert">Expert (5+ years)</option>
              </select>
            </div>

            <div className="flex items-center justify-center pt-6">
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <><Loader className="w-5 h-5 mr-2 animate-spin" /> Joining...</>
                ) : (
                  <><Star className="w-5 h-5 mr-2" /> Join Tester Community</>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BecomeTester;
