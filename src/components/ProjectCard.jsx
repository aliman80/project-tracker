import { Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/storage';
import './ProjectCard.css';

const ProjectCard = ({ project, teamMembers }) => {
    const projectTeam = teamMembers.filter(member =>
        project.teamMembers.includes(member.id)
    );

    const isOverdue = new Date(project.deadline) < new Date() && project.progress < 100;

    return (
        <Link to={`/project/${project.id}`} className="project-card card card-hover">
            <div className="project-card-header">
                <h3 className="project-card-title">{project.name}</h3>
                {isOverdue && <span className="badge badge-danger">Overdue</span>}
            </div>

            <p className="project-card-description">{project.description}</p>

            <div className="project-card-meta">
                <div className="project-card-meta-item">
                    <Calendar size={16} />
                    <span>{formatDate(project.deadline)}</span>
                </div>
                <div className="project-card-meta-item">
                    <Users size={16} />
                    <span>{projectTeam.length} members</span>
                </div>
            </div>

            <div className="project-card-progress">
                <div className="project-card-progress-header">
                    <span className="text-secondary">Progress</span>
                    <span className="project-card-progress-value">{project.progress}%</span>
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

            <div className="project-card-team">
                {projectTeam.slice(0, 3).map((member) => (
                    <div key={member.id} className="project-card-avatar" title={member.name}>
                        {member.avatar}
                    </div>
                ))}
                {projectTeam.length > 3 && (
                    <div className="project-card-avatar project-card-avatar-more">
                        +{projectTeam.length - 3}
                    </div>
                )}
            </div>
        </Link>
    );
};

export default ProjectCard;
