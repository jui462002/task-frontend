import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { projectService } from '../services/api';
import '../styles/Projects.css';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectService.getAll();
      setProjects(response.data);
    } catch (err) {
      setError('Failed to load projects');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="projects-container">
      <header className="navbar">
        <h1>Task Manager</h1>
        <div className="navbar-right">
          <span>{user?.name} ({user?.role})</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="projects-content">
        <h2>Projects</h2>
        
        {error && <div className="error-message">{error}</div>}

        {user?.role === 'admin' && (
          <Link to="/projects/new" className="btn-create">
            + New Project
          </Link>
        )}

        {projects.length === 0 ? (
          <p>No projects found</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="project-card"
              >
                <h3>{project.name}</h3>
                <p>{project.description || 'No description'}</p>
                <span className="task-count">
                  {project.tasks?.length || 0} tasks
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
