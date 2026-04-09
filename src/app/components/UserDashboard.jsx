import { useState, useEffect } from "react";
import { Calendar, BookOpen, Users, TrendingUp } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { appointmentService, careerPathService } from "../../services/api";

/**
 * UserDashboard Component
 * Displays student metrics and quick actions
 */
export function UserDashboard() {
  const { user } = useAuth();
  const [sessionCount, setSessionCount] = useState(0);
  const [careerPathCount, setCareerPathCount] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user?.id) {
          const [apptRes, pathRes] = await Promise.all([
            appointmentService.getForUser(user.id, 'ROLE_STUDENT'),
            careerPathService.getAll()
          ]);
          if (apptRes.data.success) setSessionCount(apptRes.data.data.length);
          if (pathRes.data.success) setCareerPathCount(pathRes.data.data.length);
        }
      } catch (e) {
        console.error("Failed to fetch dashboard stats", e);
      }
    };
    fetchStats();
  }, [user?.id]);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="mb-2">Welcome back, {user?.name || 'Student'}!</h1>
        <p>Continue your journey to finding the perfect career path.</p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Career Paths</p>
              <h2 className="card-title">{careerPathCount}</h2>
            </div>
            <TrendingUp size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Explore your options</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">My Sessions</p>
              <h2 className="card-title">{sessionCount}</h2>
            </div>
            <Calendar size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Total booked</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Resources</p>
              <h2 className="card-title">24</h2>
            </div>
            <BookOpen size={24} className="text-primary" />
          </div>
          <div className="card-footer small">8 articles, 16 guides</div>
        </div>

        <div className="card">
          <div className="card-content flex justify-between items-center">
            <div>
              <p className="small uppercase font-bold">Counselors</p>
              <h2 className="card-title">5</h2>
            </div>
            <Users size={24} className="text-primary" />
          </div>
          <div className="card-footer small">Across 3 specializations</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Upcoming Sessions</h3>
          </div>
          <div className="card-content text-center py-8">
            <p className="mb-4">You have {sessionCount} scheduled sessions.</p>
            <button className="btn btn-primary">View Calendar</button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recommended for You</h3>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Software Engineering</td>
                  <td><span className="badge badge-secondary">Career</span></td>
                  <td><button className="btn btn-ghost btn-sm">Explore</button></td>
                </tr>
                <tr>
                  <td>Data Science 101</td>
                  <td><span className="badge badge-primary">Course</span></td>
                  <td><button className="btn btn-ghost btn-sm">View</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
