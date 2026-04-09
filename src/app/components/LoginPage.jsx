import { useState } from "react";
import { GraduationCap, Shield, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

/**
 * LoginPage Component
 * Handles Portal Selection and Authentication
 */
export function LoginPage() {
  const { login } = useAuth();
  const [selectedPortal, setSelectedPortal] = useState(null); // 'student' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

     if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      // AuthContext handles state and redirection is handled by App.jsx Routes
    } catch (err) {
      setError(err?.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!selectedPortal) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] animate-fade-in">
        <div className="text-center w-full max-w-4xl">
          <h1 className="mb-4 gradient-text">CareerPath</h1>
          <p className="mb-12">Your Journey to Success Starts Here</p>

          <div className="grid grid-cols-2 gap-6">
            {/* Student Portal selection */}
            <div className="card pointer" onClick={() => setSelectedPortal('student')}>
              <div className="card-header items-center">
                <div className="btn btn-secondary" style={{ padding: '1rem', borderRadius: '50%' }}>
                  <GraduationCap size={40} />
                </div>
                <h3 className="mt-4">Student Portal</h3>
              </div>
              <div className="card-content">
                <p className="small">Explore careers, connect with counselors, and schedule sessions.</p>
                <button className="btn btn-primary w-full mt-6">Continue as Student <ArrowRight size={16} /></button>
              </div>
            </div>

            {/* Admin Portal selection */}
            <div className="card pointer" onClick={() => setSelectedPortal('admin')}>
              <div className="card-header items-center">
                <div className="btn btn-secondary" style={{ padding: '1rem', borderRadius: '50%' }}>
                  <Shield size={40} />
                </div>
                <h3 className="mt-4">Admin Portal</h3>
              </div>
              <div className="card-content">
                <p className="small">Manage platform resources, counselors, and track user engagement.</p>
                <button className="btn btn-secondary w-full mt-6">Continue as Admin <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="card w-full max-w-md">
        <div className="card-header text-center">
          <button onClick={() => setSelectedPortal(null)} className="btn btn-ghost btn-sm mb-4" style={{ alignSelf: 'flex-start' }}>← Back</button>
          <div className="flex justify-center mb-4">
            {selectedPortal === 'student' ? <GraduationCap size={48} className="text-primary" /> : <Shield size={48} className="text-primary" />}
          </div>
          <h2 className="card-title">
            {selectedPortal === 'student' ? 'Student Login' : 'Admin Login'}
          </h2>
          <p className="card-description">Enter your credentials to access your account</p>
        </div>

        <div className="card-content">
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="form-group">
              <label className="label">Email Address</label>
              <input
                type="email"
                className="input"
                placeholder="email@career.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="alert alert-destructive">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="card-footer mt-6 text-center">
            <div className="flex flex-col gap-2">
              <p className="small">Demo Credentials:</p>
              <button 
                type="button" 
                className="btn btn-ghost btn-sm text-primary"
                onClick={() => {
                  setEmail(`${selectedPortal}@career.com`);
                  setPassword(`${selectedPortal}123`);
                }}
              >
                Auto-fill {selectedPortal === 'student' ? 'Student' : 'Admin'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
