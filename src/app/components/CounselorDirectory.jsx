import { useState, useEffect } from "react";
import { Users, Mail, MapPin, Calendar, Star } from "lucide-react";
import { userService } from "../../services/api";

/**
 * CounselorDirectory Component
 * Displays available counselors
 */
export function CounselorDirectory({ onSchedule }) {
  const [counselors, setCounselors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCounselors = async () => {
      try {
        const response = await userService.getCounselors();
        if (response.data.success) {
          setCounselors(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch counselors", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCounselors();
  }, []);

  if (isLoading) return <div className="text-center py-12">Loading counselors...</div>;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="mb-2">Find a Counselor</h1>
        <p>Connect with experts to guide your career journey.</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {counselors.map((counselor) => (
          <div key={counselor.id} className="card">
            <div className="card-content flex gap-6">
              <div className="avatar" style={{ width: '80px', height: '80px', backgroundColor: 'hsl(var(--primary)/0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                <Users size={40} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="card-title">{counselor.name}</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star size={16} fill="currentColor" /> <span>4.9</span>
                  </div>
                </div>
                <p className="badge badge-secondary mb-2">{counselor.specialization || 'Career Expert'}</p>
                
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex items-center gap-2 small">
                    <Mail size={14} /> {counselor.email}
                  </div>
                  <div className="flex items-center gap-2 small">
                    <MapPin size={14} /> Remote / Office
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                      <button 
                        onClick={() => {
                          onSchedule(counselor);
                          alert(`Directing you to schedule session with ${counselor.name}`);
                        }} 
                        className="btn btn-primary w-full"
                      >
                        Book Session
                      </button>
                  <button className="btn btn-outline btn-sm">Profile</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {counselors.length === 0 && (
          <div className="card w-full" style={{ gridColumn: 'span 2' }}>
            <div className="card-content text-center py-12">
              <Users size={48} className="text-muted-foreground mb-4 mx-auto" />
              <p>No counselors currently available.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
