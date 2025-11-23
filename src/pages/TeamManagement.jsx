import { useState, useEffect } from 'react';
import { Mail, Plus, Shield } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { getTeamMembers, inviteTeamMember, getCurrentUser, updateTeamMemberRole } from '../utils/storage';
import { rolePermissions } from '../utils/mockData';
import './TeamManagement.css';

const TeamManagement = () => {
    const [teamMembers, setTeamMembers] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [inviteEmail, setInviteEmail] = useState('');
    const [inviteRole, setInviteRole] = useState('member');
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setTeamMembers(getTeamMembers());
        setCurrentUser(getCurrentUser());
    };

    const handleInvite = (e) => {
        e.preventDefault();
        setError('');

        if (!inviteEmail) {
            setError('Please enter an email address');
            return;
        }

        try {
            inviteTeamMember(inviteEmail, inviteRole);
            setInviteEmail('');
            setInviteRole('member');
            setShowInviteModal(false);
            loadData();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleRoleChange = (memberId, newRole) => {
        updateTeamMemberRole(memberId, newRole);
        loadData();
    };

    const canManageTeam = currentUser && ['admin', 'manager'].includes(currentUser.role);
    const canManageRoles = currentUser && currentUser.role === 'admin';

    return (
        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Team Management</h1>
                <p className="page-subtitle">Manage your team members and roles</p>
            </div>

            {canManageTeam && (
                <button
                    className="btn btn-primary w-full mb-lg"
                    onClick={() => setShowInviteModal(true)}
                >
                    <Mail size={20} />
                    Invite Team Member
                </button>
            )}

            <div className="team-section">
                <h2 className="section-subtitle">Team Members ({teamMembers.length})</h2>

                <div className="team-members-list">
                    {teamMembers.map(member => (
                        <div key={member.id} className="team-member-item card-glass">
                            <div className="team-member-avatar-large">{member.avatar}</div>

                            <div className="team-member-details">
                                <h3 className="team-member-name-large">{member.name}</h3>
                                <p className="team-member-email">{member.email}</p>
                                <p className="team-member-joined text-secondary">
                                    Joined {new Date(member.joinedAt).toLocaleDateString()}
                                </p>
                            </div>

                            <div className="team-member-role-section">
                                {canManageRoles && member.id !== currentUser.id ? (
                                    <select
                                        className="role-select input"
                                        value={member.role}
                                        onChange={(e) => handleRoleChange(member.id, e.target.value)}
                                    >
                                        {Object.entries(rolePermissions).map(([key, value]) => (
                                            <option key={key} value={key}>
                                                {value.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <span className={`badge badge-${member.role === 'admin' ? 'primary' : 'secondary'}`}>
                                        {rolePermissions[member.role]?.label || member.role}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="roles-section">
                <h2 className="section-subtitle">Role Permissions</h2>

                <div className="roles-grid">
                    {Object.entries(rolePermissions).map(([key, role]) => (
                        <div key={key} className="role-card card-glass">
                            <div className="role-header">
                                <Shield size={20} className="role-icon" />
                                <h3 className="role-name">{role.label}</h3>
                            </div>
                            <p className="role-description text-secondary">{role.description}</p>
                            <div className="role-permissions">
                                {role.permissions.map(permission => (
                                    <span key={permission} className="permission-badge badge badge-primary">
                                        {permission}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showInviteModal && (
                <div className="modal-overlay" onClick={() => setShowInviteModal(false)}>
                    <div className="modal-content card-glass" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">Invite Team Member</h2>

                        <form onSubmit={handleInvite}>
                            {error && (
                                <div className="auth-error mb-md">
                                    {error}
                                </div>
                            )}

                            <div className="input-group">
                                <label htmlFor="inviteEmail" className="input-label">Email Address</label>
                                <input
                                    id="inviteEmail"
                                    type="email"
                                    className="input"
                                    placeholder="colleague@example.com"
                                    value={inviteEmail}
                                    onChange={(e) => setInviteEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="inviteRole" className="input-label">Role</label>
                                <select
                                    id="inviteRole"
                                    className="input"
                                    value={inviteRole}
                                    onChange={(e) => setInviteRole(e.target.value)}
                                >
                                    {Object.entries(rolePermissions).map(([key, value]) => (
                                        <option key={key} value={key}>
                                            {value.label} - {value.description}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowInviteModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    <Mail size={20} />
                                    Send Invite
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

export default TeamManagement;
