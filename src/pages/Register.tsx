import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

const Register: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Please enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const success = await register(fullName.trim(), email, password);
      if (success) {
        navigate('/');
      } else {
        setErrors({ general: 'Registration failed. Please try again.' });
      }
    } catch (error) {
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground">Create your account</h2>
          <p className="mt-2 text-muted-foreground">
            Or{' '}
            <Link to="/login" className="text-primary/80 hover:text-primary font-medium">
              sign in to your existing account
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-lg sm:rounded-lg sm:px-10 border border-border">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {errors.general && (
              <div className="bg-red-900/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-md">
                {errors.general}
              </div>
            )}

            {/* Form Fields */}
            {[
              { id: 'fullName', label: 'Full Name', type: 'text', value: fullName, setter: setFullName, error: errors.fullName, icon: User, placeholder: 'John Doe' },
              { id: 'email', label: 'Email address', type: 'email', value: email, setter: setEmail, error: errors.email, icon: Mail, placeholder: 'you@example.com' },
              { id: 'password', label: 'Password', type: showPassword ? 'text' : 'password', value: password, setter: setPassword, error: errors.password, icon: Lock, placeholder: '••••••••', showToggle: true, showState: showPassword, toggle: () => setShowPassword(s => !s) },
              { id: 'confirmPassword', label: 'Confirm Password', type: showConfirmPassword ? 'text' : 'password', value: confirmPassword, setter: setConfirmPassword, error: errors.confirmPassword, icon: Lock, placeholder: '••••••••', showToggle: true, showState: showConfirmPassword, toggle: () => setShowConfirmPassword(s => !s) },
            ].map(field => (
              <div key={field.id}>
                <label htmlFor={field.id} className="block text-sm font-medium text-muted-foreground">
                  {field.label}
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <field.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border bg-input text-foreground rounded-md shadow-sm focus:outline-none focus:ring-ring focus:border-ring sm:text-sm ${field.showToggle ? 'pr-10' : ''} ${
                      field.error ? 'border-red-500/50' : 'border-border'
                    }`}
                    placeholder={field.placeholder}
                  />
                  {field.showToggle && (
                    <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={field.toggle}>
                      {field.showState ? <EyeOff className="h-5 w-5 text-muted-foreground hover:text-foreground" /> : <Eye className="h-5 w-5 text-muted-foreground hover:text-foreground" />}
                    </button>
                  )}
                </div>
                {field.error && <p className="mt-1 text-sm text-red-400">{field.error}</p>}
              </div>
            ))}

            <div>
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : 'Create account'}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
