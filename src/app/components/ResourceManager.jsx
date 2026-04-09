import { useState, useEffect } from "react";
import { BookOpen, Plus, Search, Trash2, Edit } from "lucide-react";
import { careerPathService, courseService } from "../../services/api";

/**
 * ResourceManager Component (Admin Only)
 * Manages Career Paths and Courses
 */
export function ResourceManager() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', field: '', description: '', duration: '', level: '' });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const resp = await careerPathService.getAll();
      if (resp.data.success) setItems(resp.data.data);
    } catch (e) {
      console.error("Fetch resources failed", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const resp = await careerPathService.create(newItem);
      if (resp.data.success) {
        setShowAddForm(false);
        setNewItem({ title: '', field: '', description: '', duration: '', level: '' });
        fetchItems();
      }
    } catch (e) {
      alert("Failed to add resource");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this career path?")) {
      try {
        await careerPathService.delete(id);
        fetchItems();
      } catch (e) {
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1>Resource Manager</h1>
          <p>Create and update career paths and courses.</p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-primary">
          <Plus size={18} /> {showAddForm ? 'Cancel' : 'Add New Path'}
        </button>
      </div>

      {showAddForm && (
        <div className="card">
          <div className="card-header"><h3 className="card-title">New Career Path</h3></div>
          <div className="card-content">
            <form onSubmit={handleAdd} className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="label">Title</label>
                <input className="input" value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="label">Field</label>
                <input className="input" placeholder="e.g. Technology" value={newItem.field} onChange={e => setNewItem({...newItem, field: e.target.value})} required />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="label">Description</label>
                <textarea className="input" rows="3" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Create Resource</button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Field</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td className="font-bold">{item.title}</td>
                  <td><span className="badge badge-secondary">{item.field}</span></td>
                  <td><span className="badge badge-outline">Published</span></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-ghost btn-sm"><Edit size={14} /></button>
                      <button onClick={() => handleDelete(item.id)} className="btn btn-ghost btn-sm text-destructive"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && !isLoading && (
                <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>No resources found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
