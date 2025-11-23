import { Calendar, CheckCircle2, Circle, Edit2, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/storage';
import './ActivityItem.css';

const ActivityItem = ({ activity, onUpdate, onDelete, canEdit, teamMembers }) => {
    const assignedMember = teamMembers.find(m => m.id === activity.assignedTo);
    const isCompleted = activity.progress === 100;
    const isOverdue = new Date(activity.deadline) < new Date() && !isCompleted;

    const handleProgressChange = (e) => {
        const newProgress = parseInt(e.target.value);
        onUpdate(activity.id, { progress: newProgress });
    };

    return (
        <div className={`activity-item card ${isCompleted ? 'activity-completed' : ''}`}>
            <div className="activity-header">
                <div className="activity-title-row">
                    {isCompleted ? (
                        <CheckCircle2 size={20} className="activity-icon activity-icon-completed" />
                    ) : (
                        <Circle size={20} className="activity-icon" />
                    )}
                    <h4 className="activity-title">{activity.name}</h4>
                </div>

                {canEdit && (
                    <div className="activity-actions">
                        <button
                            className="btn btn-icon btn-secondary"
                            onClick={() => onDelete(activity.id)}
                            title="Delete activity"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                )}
            </div>

            {activity.description && (
                <p className="activity-description">{activity.description}</p>
            )}

            <div className="activity-meta">
                <div className="activity-meta-item">
                    <Calendar size={14} />
                    <span className={isOverdue ? 'text-danger' : ''}>
                        {formatDate(activity.deadline)}
                    </span>
                </div>

                {assignedMember && (
                    <div className="activity-meta-item">
                        <div className="activity-avatar">{assignedMember.avatar}</div>
                        <span>{assignedMember.name}</span>
                    </div>
                )}
            </div>

            <div className="activity-progress">
                <div className="activity-progress-header">
                    <span className="text-secondary">Progress</span>
                    <span className="activity-progress-value">{activity.progress}%</span>
                </div>

                {canEdit ? (
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={activity.progress}
                        onChange={handleProgressChange}
                        className="activity-slider"
                    />
                ) : (
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${activity.progress}%`,
                                background: activity.progress >= 80 ? 'var(--gradient-success)' :
                                    activity.progress >= 50 ? 'var(--gradient-primary)' :
                                        'var(--gradient-secondary)'
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ActivityItem;
