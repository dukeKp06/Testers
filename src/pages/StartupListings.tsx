import React, { useState, useEffect } from 'react';
import { Building, Globe, Mail, Calendar, Search, Filter, Users, Loader } from 'lucide-react';
import { Startup } from '../types';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';

const StartupListings: React.FC = () => {
  const [startups, setStartups] = useState<Startup[]>([]);
  const [filteredStartups, setFilteredStartups] = useState<Startup[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['SaaS', 'E-commerce', 'FinTech', 'HealthTech', 'AI/ML', 'Web3'];

  useEffect(() => {
    const loadStartups = () => {
      const savedStartups = JSON.parse(localStorage.getItem('startups') || '[]');
      console.log('Saved startups:', savedStartups);
      if (savedStartups.length === 0) {
        const fakeStartups: Startup[] = Array.from({ length: 15 }, () => ({
          id: faker.string.uuid(),
          name: faker.company.name(),
          website: faker.internet.url(),
          description: faker.lorem.paragraph(),
          contact: faker.internet.email().toLowerCase(),
          category: faker.helpers.arrayElement(categories),
          submittedDate: faker.date.recent({ days: 90 }).toISOString().split('T')[0]
        }));
        console.log('Generated fake startups:', fakeStartups);
        localStorage.setItem('startups', JSON.stringify(fakeStartups));
        setStartups(fakeStartups);
      } else {
        setStartups(savedStartups);
      }
      setIsLoading(false);
    };
    loadStartups();
  }, []);

  useEffect(() => {
    let filtered = startups.filter(startup =>
      startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      startup.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (filterCategory) {
      filtered = filtered.filter(startup => startup.category === filterCategory);
    }
    console.log('Filtered startups:', filtered);
    setFilteredStartups(filtered);
  }, [startups, searchTerm, filterCategory]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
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
          <h1 className="text-3xl font-bold text-foreground mb-4">Startup Listings</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover innovative startups looking for beta testers.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input type="text" placeholder="Search startups..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-border bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="w-full md:w-auto pl-10 pr-8 py-2 border border-border bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring appearance-none">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground">Showing {filteredStartups.length} of {startups.length} startups</p>
          <p className="text-xs text-muted-foreground mt-1">Debug: {startups.length} total startups loaded</p>
          <div className="mt-2 p-2 bg-red-500 text-white text-xs">
            TEST: If you can see this red box, the page is working. Data count: {startups.length}
          </div>
        </div>

        <AnimatePresence>
          {filteredStartups.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <Building className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No startups found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria.</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
              {filteredStartups.map((startup) => (
                <div key={startup.id} className="bg-card rounded-lg border border-border shadow-md hover:border-primary/50 transition-colors p-6" style={{ backgroundColor: '#0a0a0a', borderColor: '#262626', color: '#ffffff' }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="bg-secondary rounded-lg p-3 mr-4 border border-border"><Building className="w-6 h-6 text-primary" /></div>
                      <div>
                        <h3 className="font-bold text-xl text-foreground mb-1" style={{ color: '#ffffff' }}>{startup.name}</h3>
                        <a href={startup.website} target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary transition-colors text-sm"><Globe className="w-4 h-4 mr-1" />{startup.website.replace(/^https?:\/\//, '')}</a>
                      </div>
                    </div>
                    <span className="px-3 py-1 text-sm font-medium rounded-full border border-border text-muted-foreground">{startup.category}</span>
                  </div>
                  <p className="text-muted-foreground mb-4 overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', color: '#a3a3a3' }}>{startup.description}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4" style={{ color: '#a3a3a3' }}>
                    <div className="flex items-center"><Calendar className="w-4 h-4 mr-1" />Listed {new Date(startup.submittedDate).toLocaleDateString()}</div>
                    <div className="flex items-center"><Users className="w-4 h-4 mr-1" />Seeking Testers</div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-4 mt-auto" style={{ borderColor: '#262626' }}>
                    <div className="flex items-center text-muted-foreground text-sm"><Mail className="w-4 h-4 mr-1" />{startup.contact}</div>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90">Apply to Test</button>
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

export default StartupListings;
