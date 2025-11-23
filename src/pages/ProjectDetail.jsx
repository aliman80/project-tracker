import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, Users as UsersIcon, Trash2 } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import ActivityItem from '../components/ActivityItem';
import {
    getProject,
    getActivitiesByProject,
    getTeamMembers,
    getCurrentUser,
    createActivity,
    updateActivity,
    deleteActivity,
    deleteProject,
} from '../utils/storage';
import { formatDate } from '../utils/storage';
import './ProjectDetail.css';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [activities, setActivities] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [showAddActivity, setShowAddActivity] = useState(false);
    const [newActivity, setNewActivity] = useState({
        name: '',
        description: '',
        deadline: '',
        assignedTo: '',
    });

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = () => {
        const proj = getProject(id);
        if (!proj) {
            navigate('/dashboard');
            return;
        }
        setProject(proj);
        setActivities(getActivitiesByProject(id));
        setTeamMembers(getTeamMembers());
        setCurrentUser(getCurrentUser());
    };

    const handleAddActivity = (e) => {
        e.preventDefault();
        if (!newActivity.name || !newActivity.deadline) return;

        createActivity({
            ...newActivity,
            projectId: id,
        });

        setNewActivity({ name: '', description: '', deadline: '', assignedTo: '' });
        setShowAddActivity(false);
        loadData();
    };

    const handleUpdateActivity = (activityId, updates) => {
        updateActivity(activityId, updates);
        loadData();
    };

    const handleDeleteActivity = (activityId) => {
        if (confirm('Are you sure you want to delete this activity?')) {
            deleteActivity(activityId);
            loadData();
        }
    };

    const handleDeleteProject = () => {
        if (confirm('Are you sure you want to delete this project? This will also delete all activities.')) {
            deleteProject(id);
            navigate('/dashboard');
        }
    };

    if (!project) return null;

    const canEdit = currentUser && ['admin', 'manager'].includes(currentUser.role);
    const canUpdate = currentUser && ['admin', 'manager', 'member'].includes(currentUser.role);
    const projectTeam = teamMembers.filter(m => project.teamMembers.includes(m.id));
    const isOverdue = new Date(project.deadline) < new Date() && project.progress < 100;

    return (
        <div className="page">
            <div className="project-detail-header">
                <button
                    className="btn btn-icon btn-secondary"
                    onClick={() => navigate('/dashboard')}
                >
                    <ArrowLeft size={20} />
                </button>

                <div className="project-detail-title-section">
                    <h1 className="page-title">{project.name}</h1>
                    {isOverdue && <span className="badge badge-danger">Overdue</span>}
                </div>

                {canEdit && (
                    <button
                        className="btn btn-icon btn-danger"
                        onClick={handleDeleteProject}
                        title="Delete project"
                    >
                        <Trash2 size={20} />
                    </button>
                )}
            </div>

            {project.description && (
                <p className="project-detail-description">{project.description}</p>
            )}

            <div className="project-detail-meta">
                <div className="project-meta-card card-glass">
                    <Calendar size={20} className="meta-icon" />
                    <div>
                        <div className="meta-label">Deadline</div>
                        <div className="meta-value">{formatDate(project.deadline)}</div>
                    </div>
                </div>

                <div className="project-meta-card card-glass">
                    <UsersIcon size={20} className="meta-icon" />
                    <div>
                        <div className="meta-label">Team</div>
                        <div className="meta-value">{projectTeam.length} members</div>
                    </div>
                </div>
            </div>

            <div className="project-progress-section card-glass">
                <div className="project-progress-header">
                    <span className="text-secondary">Overall Progress</span>
                    <span className="project-progress-value">{project.progress}%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${project.progress}%`,
                            background: project.progress >= 80 ? 'var(--gradient-success)' :
                                project.progress >= 50 ? 'var(--gradient-primary)' :
                                    'var(--gradient-secondary)'
                        }}
                    />
                </div>
            </div>

            <div className="project-team-section">
                <h3 className="section-subtitle">Team Members</h3>
                <div className="team-avatars">
                    {projectTeam.map(member => (
                        <div key={member.id} className="team-member-card" title={`${member.name} (${member.role})`}>
                            <div className="team-avatar">{member.avatar}</div>
                            <div className="team-member-info">
                                <div className="team-member-name">{member.name}</div>
                                <div className="team-member-role">{member.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="activities-section">
                <div className="section-header">
                    <h3 className="section-subtitle">Activities</h3>
                    {canEdit && (
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => setShowAddActivity(true)}
                        >
                            <Plus size={16} />
                            Add Activity
                        </button>
                    )}
                </div>

                {activities.length === 0 ? (
                    <div className="empty-state card-glass">
                        <h4>No activities yet</h4>
                        <p className="text-secondary">Add activities to track progress</p>
                        {canEdit && (
                            <button
                                className="btn btn-primary mt-md"
                                onClick={() => setShowAddActivity(true)}
                            >
                                <Plus size={20} />
                                Add Activity
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="activities-list">
                        {activities.map(activity => (
                            <ActivityItem
                                key={activity.id}
                                activity={activity}
                                onUpdate={handleUpdateActivity}
                                onDelete={handleDeleteActivity}
                                canEdit={canUpdate}
                                teamMembers={teamMembers}
                            />
                        ))}
                    </div>
                )}
            </div>

            {showAddActivity && (
                <div className="modal-overlay" onClick={() => setShowAddActivity(false)}>
                    <div className="modal-content card-glass" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">Add New Activity</h2>

                        <form onSubmit={handleAddActivity}>
                            <div className="input-group">
                                <label htmlFor="activityName" className="input-label">Activity Name</label>
                                <input
                                    id="activityName"
                                    type="text"
                                    className="input"
                                    placeholder="Design mockups"
                                    value={newActivity.name}
                                    onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="activityDescription" className="input-label">Description</label>
                                <textarea
                                    id="activityDescription"
                                    className="input"
                                    placeholder="Brief description..."
                                    value={newActivity.description}
                                    onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
                                    rows={3}
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="activityDeadline" className="input-label">Deadline</label>
                                <input
                                    id="activityDeadline"
                                    type="date"
                                    className="input"
                                    value={newActivity.deadline}
                                    onChange={(e) => setNewActivity({ ...newActivity, deadline: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="activityAssignee" className="input-label">Assign To</label>
                                <select
                                    id="activityAssignee"
                                    className="input"
                                    value={newActivity.assignedTo}
                                    onChange={(e) => setNewActivity({ ...newActivity, assignedTo: e.target.value })}
                                >
                                    <option value="">Select team member</option>
                                    {projectTeam.map(member => (
                                        <option key={member.id} value={member.id}>
                                            {member.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowAddActivity(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    <Plus size={20} />
                                    Add Activity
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

export default ProjectDetail;
