import { Routes, Route, Navigate, Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, Home, Compass, Users, Calendar, LayoutDashboard, FileText, TrendingUp, UserCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
// ... (rest of imports)
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { UserDashboard } from "./components/UserDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { CareerExplorer } from "./components/CareerExplorer";
import { CounselorDirectory } from "./components/CounselorDirectory";
import { SessionScheduler } from "./components/SessionScheduler";
import { ResourceManager } from "./components/ResourceManager";
import { EngagementAnalytics } from "./components/EngagementAnalytics";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { NotFound } from "./components/NotFound";

/**
 * Main App Component
 * Handles Global Layout and Routing
 */
function App() {
  const { user, logout, isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="card p-6 animate-pulse">Restoring Session...</div>
      </div>
    );
  }

  const role = user?.role === 'ROLE_ADMIN' ? 'admin' : 'user';

  const NavigationLinks = () => {
    if (role === 'admin') {
      return (
        <>
          <Link to="/admin" className="nav-link"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link to="/resources" className="nav-link"><FileText size={20} /> Resources</Link>
          <Link to="/analytics" className="nav-link"><TrendingUp size={20} /> Analytics</Link>
        </>
      );
    }
    return (
      <>
        <Link to="/dashboard" className="nav-link"><Home size={20} /> Dashboard</Link>
        <Link to="/careers" className="nav-link"><Compass size={20} /> Careers</Link>
        <Link to="/counselors" className="nav-link"><Users size={20} /> Counselors</Link>
        <Link to="/sessions" className="nav-link"><Calendar size={20} /> My Sessions</Link>
      </>
    );
  };

  return (
    <div className="layout-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {isLoggedIn() && (
        <nav className="navbar">
          <div className="container navbar-content">
            <Link to="/" className="card-title text-primary" style={{ textDecoration: 'none', fontSize: '1.5rem' }}>CareerPath</Link>
            
            <div className="flex gap-4 items-center">
              <div className="flex flex-col items-end hidden-mobile">
                <span className="font-bold small" style={{ color: 'hsl(var(--foreground))' }}>{user.name}</span>
                <span className="small" style={{ opacity: 0.7 }}>{role === 'admin' ? 'Administrator' : 'Student'}</span>
              </div>
              <button onClick={logout} className="btn btn-outline btn-sm">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="container" style={{ flex: 1 }}>
        <div className="main-layout">
          {isLoggedIn() && (
            <aside className="sidebar">
              <div className="flex flex-col gap-2">
                <NavigationLinks />
              </div>
            </aside>
          )}

          <section className="content-hub animate-fade-in">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={!isLoggedIn() ? <LoginPage /> : <Navigate to="/" />} />
              <Route path="/register" element={!isLoggedIn() ? <RegisterPage /> : <Navigate to="/" />} />

              {/* Protected Routes */}
              <Route path="/" element={
                <ProtectedRoute>
                  {role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/dashboard" />}
                </ProtectedRoute>
              } />

              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              } />

              {/* Student Only Routes */}
              <Route path="/careers" element={<ProtectedRoute><CareerExplorer /></ProtectedRoute>} />
              <Route path="/counselors" element={
                <ProtectedRoute>
                   <CounselorDirectory onSchedule={(c) => navigate(`/sessions?counselor=${c.id}`)} />
                </ProtectedRoute>
              } />
              <Route path="/sessions" element={<ProtectedRoute><SessionScheduler /></ProtectedRoute>} />

              {/* Admin Only Routes */}
              <Route path="/admin" element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/resources" element={
                <ProtectedRoute adminOnly>
                  <ResourceManager />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute adminOnly>
                  <EngagementAnalytics />
                </ProtectedRoute>
              } />
              
              {/* Catch-all Redirect */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </section>
        </div>
      </div>

      <footer className="container py-8 text-center" style={{ borderTop: '1px solid hsl(var(--border))', marginTop: 'auto' }}>
        <p className="small">© 2026 Career Guidance Platform. Built for Success.</p>
      </footer>
    </div>
  );
}

export default App;
