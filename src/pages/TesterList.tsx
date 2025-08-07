import React, { useState, useEffect } from 'react';
import { User, Mail, Star, Clock, Search, Filter, Loader } from 'lucide-react';
import { Tester } from '../types';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';

const TesterList: React.FC = () => {
  const [testers, setTesters] = useState<Tester[]>([]);
  const [filteredTesters, setFilteredTesters] = useState<Tester[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterExperience, setFilterExperience] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTesters = () => {
      const savedTesters = JSON.parse(localStorage.getItem('testers') || '[]');
      console.log('Saved testers:', savedTesters);
      if (savedTesters.length === 0) {
        const fakeTesters: Tester[] = Array.from({ length: 12 }, (_, i) => ({
          id: (i + 1).toString(),
          fullName: faker.person.fullName(),
          email: faker.internet.email().toLowerCase(),
          skills: faker.helpers.arrayElements(['React', 'UX/UI', 'API Testing', 'Automation', 'Mobile (iOS)', 'Web Apps', 'Security'], { min: 2, max: 4 }),
          experience: faker.helpers.arrayElement(['beginner', 'intermediate', 'advanced', 'expert']),
          joinedDate: faker.date.recent({ days: 365 }).toISOString().split('T')[0]
        }));
        console.log('Generated fake testers:', fakeTesters);
        localStorage.setItem('testers', JSON.stringify(fakeTesters));
        setTesters(fakeTesters);
      } else {
        setTesters(savedTesters);
      }
      setIsLoading(false);
    };
    loadTesters();
  }, []);

  useEffect(() => {
    let filtered = testers.filter(tester =>
      tester.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tester.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    if (filterExperience) {
      filtered = filtered.filter(tester => tester.experience === filterExperience);
    }
    console.log('Filtered testers:', filtered);
    setFilteredTesters(filtered);
  }, [testers, searchTerm, filterExperience]);

  const getExperienceStyle = (experience: string) => {
    const styles: Record<string, string> = {
      beginner: 'border-green-500/50 text-green-400',
      intermediate: 'border-blue-500/50 text-blue-400',
      advanced: 'border-purple-500/50 text-purple-400',
      expert: 'border-red-500/50 text-red-400',
    };
    return styles[experience] || 'border-border text-muted-foreground';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <Loader className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Beta Testers Community</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with experienced testers to validate and improve your product.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <select
                value={filterExperience}
                onChange={(e) => setFilterExperience(e.target.value)}
                className="w-full md:w-auto pl-10 pr-8 py-2 border border-border bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
              >
                <option value="">All Experience</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground">Showing {filteredTesters.length} of {testers.length} testers</p>
          <p className="text-xs text-muted-foreground mt-1">Debug: {testers.length} total testers loaded</p>
          <div className="mt-2 p-2 bg-red-500 text-white text-xs">
            TEST: If you can see this red box, the page is working. Data count: {testers.length}
          </div>
        </div>

        <AnimatePresence>
          {filteredTesters.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <User className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No testers found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria.</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
              {filteredTesters.map((tester) => (
                <div
                  key={tester.id}
                  className="bg-card rounded-lg border border-border shadow-md hover:border-primary/50 transition-colors p-6 flex flex-col"
                  style={{ backgroundColor: '#0a0a0a', borderColor: '#262626', color: '#ffffff' }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="bg-secondary rounded-full p-3 mr-3 border border-border">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground" style={{ color: '#ffffff' }}>{tester.fullName}</h3>
                        <div className="flex items-center text-muted-foreground text-sm" style={{ color: '#a3a3a3' }}><Mail className="w-4 h-4 mr-1" />{tester.email}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getExperienceStyle(tester.experience)}`}>{tester.experience}</span>
                  </div>
                  <div className="mb-4 flex-grow">
                    <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center" style={{ color: '#a3a3a3' }}><Star className="w-4 h-4 mr-1" />Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {tester.skills.map((skill, index) => (<span key={index} className="bg-secondary text-secondary-foreground px-2 py-1 text-xs rounded">{skill}</span>))}
                    </div>
                  </div>
                                      <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-4 mt-4" style={{ color: '#a3a3a3', borderColor: '#262626' }}>
                    <div className="flex items-center"><Clock className="w-4 h-4 mr-1" />Joined {new Date(tester.joinedDate).toLocaleDateString()}</div>
                    <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm font-medium hover:bg-primary/90">Contact</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TesterList;
