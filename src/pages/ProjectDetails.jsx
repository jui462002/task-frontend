import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { projectService } from '../services/api';
import '../styles/ProjectDetails.css';

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await projectService.getById(id);
      setProject(response.data);
    } catch (err) {
      setError('Failed to load project');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'TODO': '#999',
      'IN_PROGRESS': '#0099ff',
      'DONE': '#00cc00',
      'OVERDUE': '#ff3333',
    };
    return colors[status] || '#999';
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!project) return <div className="error-message">Project not found</div>;

  return (
    <div className="project-details-container">
      <header className="navbar">
        <Link to="/projects" className="back-link">← Back</Link>
        <h1>{project.name}</h1>
        <div className="navbar-right">
          <span>{user?.name}</span>
        </div>
      </header>

      <main className="project-details-content">
        {project.description && (
          <p className="project-description">{project.description}</p>
        )}

        <div className="tasks-section">
          <div className="tasks-header">
            <h2>Tasks ({project.tasks?.length || 0})</h2>
            {user?.role === 'admin' && (
              <Link
                to={`/projects/${project.id}/tasks/new`}
                className="btn-create"
              >
                + New Task
              </Link>
            )}
          </div>

          {!project.tasks || project.tasks.length === 0 ? (
            <p>No tasks yet</p>
          ) : (
            <div className="tasks-list">
              {project.tasks.map((task) => (
                <div key={task.id} className="task-item">
                  <div className="task-main">
                    <h4>{task.title}</h4>
                    <p>{task.description || 'No description'}</p>
                  </div>
                  <div className="task-meta">
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(task.status) }}
                    >
                      {task.status}
                    </span>
                    <span className="priority-badge">{task.priority}</span>
                    <span className="due-date">
                      {new Date(task.due_date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
