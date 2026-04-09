import { useState } from "react";
import { GraduationCap, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * RegisterPage Component
 */
export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in all fields');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(formData.email)) {
        setError('Please enter a valid email address');
        return;
      }

      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }

      await register(formData.name, formData.email, formData.password, formData.role);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="card w-full max-w-md">
        <div className="card-header text-center">
          <GraduationCap size={48} className="text-primary mx-auto mb-4" />
          <h2 className="card-title">Create Account</h2>
          <p className="card-description">Join CareerPath to start your journey</p>
        </div>

        <div className="card-content">
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <div className="form-group">
              <label className="label">Full Name</label>
              <input 
                type="text" 
                className="input" 
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label className="label">Email Address</label>
              <input 
                type="email" 
                className="input" 
                placeholder="john@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label className="label">Password</label>
              <input 
                type="password" 
                className="input" 
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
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
              {isLoading ? 'Creating Account...' : 'Register Now'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="small">
              Already have an account? <Link to="/login" className="text-primary" style={{ fontWeight: '600' }}>Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
