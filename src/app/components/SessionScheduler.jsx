import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Calendar, Clock, CheckCircle, AlertCircle, Trash2 } from "lucide-react";
// ...
export function SessionScheduler() {
  const { user } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const counselorFromUrl = queryParams.get('counselor');

  const [appointments, setAppointments] = useState([]);
  const [counselors, setCounselors] = useState([]);
  const [newAppointment, setNewAppointment] = useState({
    counselorId: counselorFromUrl || '',
    topic: '',
    date: '',
    time: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchAppointments();
    fetchCounselors();
  }, [user.id]);

  const fetchAppointments = async () => {
    try {
      const resp = await appointmentService.getForUser(user.id, user.role);
      if (resp.data.success) setAppointments(resp.data.data);
    } catch (e) {
      console.error("Fetch appointments failed", e);
    }
  };

  const fetchCounselors = async () => {
    try {
      const resp = await userService.getCounselors();
      if (resp.data.success) setCounselors(resp.data.data);
    } catch (e) {
      console.error("Fetch counselors failed", e);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg({ text: '', type: '' });

    try {
      const payload = {
        studentId: user.id,
        counselorId: parseInt(newAppointment.counselorId),
        appointmentTime: `${newAppointment.date}T${newAppointment.time}:00`,
        notes: newAppointment.topic,
        status: 'SCHEDULED'
      };

      const resp = await appointmentService.book(payload);
      if (resp.data.success) {
        setMsg({ text: 'Session booked successfully!', type: 'success' });
        setNewAppointment({ counselorId: '', topic: '', date: '', time: '' });
        fetchAppointments();
      }
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Booking failed', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div>
        <h1>My Counseling Sessions</h1>
        <p>Manage your appointments and connect with mentors.</p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Booking Form */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Book a New Session</h3>
          </div>
          <div className="card-content">
            <form onSubmit={handleBook} className="flex flex-col gap-4">
              <div className="form-group">
                <label className="label">Select Counselor</label>
                <select 
                  className="input" 
                  value={newAppointment.counselorId}
                  onChange={(e) => setNewAppointment({ ...newAppointment, counselorId: e.target.value })}
                  required
                >
                  <option value="">Choose a mentor...</option>
                  {counselors.map(c => <option key={c.id} value={c.id}>{c.name} ({c.specialization})</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="label">Discussion Topic</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="e.g. Resume Review" 
                  value={newAppointment.topic}
                  onChange={(e) => setNewAppointment({ ...newAppointment, topic: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="label">Date</label>
                  <input 
                    type="date" 
                    className="input" 
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label">Time</label>
                  <input 
                    type="time" 
                    className="input" 
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                    required
                  />
                </div>
              </div>

              {msg.text && (
                <div className={`alert ${msg.type === 'success' ? 'alert-success' : 'alert-destructive'}`}>
                  {msg.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{msg.text}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? 'Booking...' : 'Confirm Book Session'}
              </button>
            </form>
          </div>
        </div>

        {/* Appointments List */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Upcoming & Past Sessions</h3>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Mentor</th>
                  <th>Topic</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(appt => (
                  <tr key={appt.id}>
                    <td className="font-bold">{appt.counselorName}</td>
                    <td>{appt.notes}</td>
                    <td className="small">{new Date(appt.appointmentTime).toLocaleString()}</td>
                    <td><span className={`badge ${appt.status === 'COMPLETED' ? 'badge-secondary' : 'badge-primary'}`}>{appt.status}</span></td>
                  </tr>
                ))}
                {appointments.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-muted-foreground">No sessions found.</td>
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
