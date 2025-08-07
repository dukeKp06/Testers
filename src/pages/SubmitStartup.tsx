import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Building, Globe, FileText, Mail, CheckCircle, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

const SubmitStartup: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ name: '', website: '', description: '', contact: '', category: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;

  const categories = ['SaaS', 'E-commerce', 'FinTech', 'HealthTech', 'AI/ML', 'Web3'];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Startup name is required';
    if (!formData.website.trim()) newErrors.website = 'Website URL is required';
    else if (!/^https?:\/\/.+/.test(formData.website)) newErrors.website = 'Please enter a valid URL';
    if (formData.description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters';
    if (!/\S+@\S+\.\S+/.test(formData.contact)) newErrors.contact = 'Please enter a valid email';
    if (!formData.category) newErrors.category = 'Please select a category';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const startupData = { id: Date.now().toString(), ...formData, submittedDate: new Date().toISOString().split('T')[0] };
    const existingStartups = JSON.parse(localStorage.getItem('startups') || '[]');
    localStorage.setItem('startups', JSON.stringify([...existingStartups, startupData]));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center bg-card p-8 rounded-lg border border-border">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: 'spring' } }} className="bg-green-500/10 text-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Startup Submitted!</h2>
          <p className="text-muted-foreground mb-6">Your startup is now listed. Testers can discover and connect with you.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setIsSubmitted(false)} className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md font-medium">
            Submit Another
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Submit Your Startup</h1>
          <p className="text-lg text-muted-foreground">Get your startup in front of experienced beta testers.</p>
        </div>

        <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            {[
              { id: 'name', label: 'Startup Name', icon: Building, placeholder: 'Your Company' },
              { id: 'website', label: 'Website URL', icon: Globe, placeholder: 'https://example.com', type: 'url' },
              { id: 'contact', label: 'Contact Email', icon: Mail, placeholder: 'you@example.com', type: 'email' },
            ].map(f => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-sm font-medium text-muted-foreground mb-2 flex items-center"><f.icon className="w-4 h-4 mr-2" />{f.label}</label>
                <input type={f.type || 'text'} id={f.id} name={f.id} value={(formData as any)[f.id]} onChange={handleInputChange} className={`w-full bg-input border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring ${errors[f.id] ? 'border-red-500/50' : 'border-border'}`} placeholder={f.placeholder} />
                {errors[f.id] && <p className="mt-1 text-sm text-red-400">{errors[f.id]}</p>}
              </div>
            ))}
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-muted-foreground mb-2 flex items-center"><FileText className="w-4 h-4 mr-2" />Description</label>
              <textarea id="description" name="description" rows={4} value={formData.description} onChange={handleInputChange} className={`w-full bg-input border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring ${errors.description ? 'border-red-500/50' : 'border-border'}`} placeholder="Describe your startup..."/>
              {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-muted-foreground mb-2">Category</label>
              <select id="category" name="category" value={formData.category} onChange={handleInputChange} className={`w-full bg-input border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring appearance-none ${errors.category ? 'border-red-500/50' : 'border-border'}`}>
                <option value="">Select a category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
            </div>

            <div className="flex items-center justify-center pt-6">
              <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold flex items-center disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? <><Loader className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> : 'Submit Startup'}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitStartup;
