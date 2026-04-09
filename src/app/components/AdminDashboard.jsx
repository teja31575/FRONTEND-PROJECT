import { useState, useEffect } from "react";
import { Users, BookOpen, Calendar, UserPlus, TrendingUp, FileText } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { appointmentService, feedbackService, careerPathService } from "../../services/api";

/**
 * AdminDashboard Component
 */
export function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    sessions: 0,
    feedbacks: 0,
    careers: 0,
    students: 247
  });
  const [recentFeedbacks, setRecentFeedbacks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appts, paths, feedbacks] = await Promise.all([
          appointmentService.getAll(),
          careerPathService.getAll(),
          feedbackService.getAll()
        ]);
        
        setStats({
          sessions: appts.data.success ? appts.data.data.length : 0,
          careers: paths.data.success ? paths.data.data.length : 0,
          feedbacks: feedbacks.data.success ? feedbacks.data.data.length : 0,
          students: 247 // Placeholder or fetch user count
        });

        if (feedbacks.data.success) {
          setRecentFeedbacks(feedbacks.data.data.slice(0, 5));
        }
      } catch (e) {
        console.error("Admin data fetch failed", e);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="mb-2">Admin Dashboard</h1>
        <p>Manage your career counseling platform metrics and users.</p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Total Students</p>
              <h2 className="card-title">{stats.students}</h2>
            </div>
            <Users size={24} className="text-primary" />
          </div>
          <div className="card-footer small">+12 from last month</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Active Sessions</p>
              <h2 className="card-title">{stats.sessions}</h2>
            </div>
            <Calendar size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Currently ongoing or scheduled</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Career Paths</p>
              <h2 className="card-title">{stats.careers}</h2>
            </div>
            <BookOpen size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Managed resources</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">New Feedbacks</p>
              <h2 className="card-title">{stats.feedbacks}</h2>
            </div>
            <TrendingUp size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Review pending</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="card-content flex flex-col gap-3">
            <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
              <FileText size={18} /> Manage Career Resources
            </button>
            <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
              <UserPlus size={18} /> Add New Counselor
            </button>
            <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>
              <Users size={18} /> View Student Directory
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Feedback</h3>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Topic</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {recentFeedbacks.map(f => (
                  <tr key={f.id}>
                    <td>{f.userName || 'Anonymous'}</td>
                    <td>{f.content}</td>
                    <td><span className="badge badge-secondary">{f.rating}/5</span></td>
                  </tr>
                ))}
                {recentFeedbacks.length === 0 && (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>No feedback yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
