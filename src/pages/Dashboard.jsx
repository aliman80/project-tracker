import { useState, useEffect } from 'react';
import { Plus, TrendingUp, Users, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import ProjectCard from '../components/ProjectCard';
import { getProjects, getTeamMembers, createProject } from '../utils/storage';
import './Dashboard.css';

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newProject, setNewProject] = useState({
        name: '',
        description: '',
        deadline: '',
    });
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setProjects(getProjects());
        setTeamMembers(getTeamMembers());
    };

    const handleCreateProject = (e) => {
        e.preventDefault();
        if (!newProject.name || !newProject.deadline) return;

        createProject(newProject);
        setNewProject({ name: '', description: '', deadline: '' });
        setShowCreateModal(false);
        loadData();
    };

    const activeProjects = projects.filter(p => p.progress < 100);
    const upcomingDeadlines = projects
        .filter(p => new Date(p.deadline) > new Date())
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .slice(0, 3);

    return (
        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Track your team's progress</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card card-glass">
                    <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{activeProjects.length}</div>
                        <div className="stat-label">Active Projects</div>
                    </div>
                </div>

                <div className="stat-card card-glass">
                    <div className="stat-icon" style={{ background: 'var(--gradient-success)' }}>
                        <Users size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{teamMembers.length}</div>
                        <div className="stat-label">Team Members</div>
                    </div>
                </div>

                <div className="stat-card card-glass">
                    <div className="stat-icon" style={{ background: 'var(--gradient-accent)' }}>
                        <Calendar size={24} />
                    </div>
                    <div className="stat-content">
                        <div className="stat-value">{upcomingDeadlines.length}</div>
                        <div className="stat-label">Upcoming</div>
                    </div>
                </div>
            </div>

            <div className="dashboard-section">
                <div className="section-header">
                    <h2 className="section-title">Projects</h2>
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={() => setShowCreateModal(true)}
                    >
                        <Plus size={16} />
                        New Project
                    </button>
                </div>

                {projects.length === 0 ? (
                    <div className="empty-state card-glass">
                        <TrendingUp size={48} className="empty-icon" />
                        <h3>No projects yet</h3>
                        <p className="text-secondary">Create your first project to get started</p>
                        <button
                            className="btn btn-primary mt-md"
                            onClick={() => setShowCreateModal(true)}
                        >
                            <Plus size={20} />
                            Create Project
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-2">
                        {projects.map(project => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                teamMembers={teamMembers}
                            />
                        ))}
                    </div>
                )}
            </div>

            {showCreateModal && (
                <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
                    <div className="modal-content card-glass" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">Create New Project</h2>

                        <form onSubmit={handleCreateProject}>
                            <div className="input-group">
                                <label htmlFor="projectName" className="input-label">Project Name</label>
                                <input
                                    id="projectName"
                                    type="text"
                                    className="input"
                                    placeholder="Mobile App Redesign"
                                    value={newProject.name}
                                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="projectDescription" className="input-label">Description</label>
                                <textarea
                                    id="projectDescription"
                                    className="input"
                                    placeholder="Brief description of the project..."
                                    value={newProject.description}
                                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                    rows={3}
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="projectDeadline" className="input-label">Deadline</label>
                                <input
                                    id="projectDeadline"
                                    type="date"
                                    className="input"
                                    value={newProject.deadline}
                                    onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowCreateModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    <Plus size={20} />
                                    Create Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <BottomNav />
        </div>
    );
};

export default Dashboard;
