import { LogOut, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { getCurrentUser, logout } from '../utils/storage';
import { rolePermissions } from '../utils/mockData';
import './Profile.css';

const Profile = () => {
    const navigate = useNavigate();
    const user = getCurrentUser();

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            logout();
            navigate('/login');
        }
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    const userRole = rolePermissions[user.role];

    return (
        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Profile</h1>
                <p className="page-subtitle">Manage your account settings</p>
            </div>

            <div className="profile-card card-glass">
                <div className="profile-avatar-large">{user.avatar}</div>

                <div className="profile-info">
                    <h2 className="profile-name">{user.name}</h2>
                    <p className="profile-email">{user.email}</p>
                    <span className={`badge badge-${user.role === 'admin' ? 'primary' : 'secondary'}`}>
                        {userRole?.label || user.role}
                    </span>
                </div>
            </div>

            <div className="profile-section">
                <h3 className="section-subtitle">Your Role & Permissions</h3>
                <div className="role-info-card card-glass">
                    <h4 className="role-info-title">{userRole?.label}</h4>
                    <p className="role-info-description text-secondary">{userRole?.description}</p>
                    <div className="role-permissions">
                        <strong className="text-secondary">Permissions:</strong>
                        <div className="permissions-list">
                            {userRole?.permissions.map(permission => (
                                <span key={permission} className="permission-badge badge badge-primary">
                                    {permission}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="profile-section">
                <h3 className="section-subtitle">Account Actions</h3>
                <button
                    className="btn btn-danger w-full"
                    onClick={handleLogout}
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </div>

            <BottomNav />
        </div>
    );
};

export default Profile;
