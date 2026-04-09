import { useState, useEffect } from "react";
import { Compass, BookOpen, Clock, ArrowRight } from "lucide-react";
import { careerPathService } from "../../services/api";

/**
 * CareerExplorer Component
 * Browses career paths from the backend
 */
export function CareerExplorer() {
  const [careers, setCareers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const response = await careerPathService.getAll();
        if (response.data.success) {
          setCareers(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch careers", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCareers();
  }, []);

  if (isLoading) return <div className="text-center py-12">Loading careers...</div>;

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="mb-2">Explore Career Paths</h1>
        <p>Discover opportunities and learning paths tailored for you.</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {careers.map((career) => (
          <div key={career.id} className="card">
            <div className="card-header">
              <div className="flex justify-between items-start">
                <h3 className="card-title">{career.title}</h3>
                <span className="badge badge-primary">{career.field}</span>
              </div>
              <p className="card-description mt-2">{career.description}</p>
            </div>
            <div className="card-content">
              <div className="flex gap-4 items-center mb-4">
                <div className="flex items-center gap-1 small">
                  <Clock size={16} /> {career.duration || '6 months'}
                </div>
                <div className="flex items-center gap-1 small">
                  <BookOpen size={16} /> {career.level || 'Intermediate'}
                </div>
              </div>
              <button className="btn btn-primary w-full">
                View Path Details <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}

        {careers.length === 0 && (
          <div className="card w-full" style={{ gridColumn: 'span 2' }}>
            <div className="card-content text-center py-12">
              <Compass size={48} className="text-muted-foreground mb-4 mx-auto" />
              <p>No career paths found. Check back later!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
