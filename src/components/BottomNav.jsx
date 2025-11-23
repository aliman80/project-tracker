import { Home, FolderKanban, Users, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './BottomNav.css';

const BottomNav = () => {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: Home, label: 'Home' },
        { path: '/projects', icon: FolderKanban, label: 'Projects' },
        { path: '/team', icon: Users, label: 'Team' },
        { path: '/profile', icon: User, label: 'Profile' },
    ];

    return (
        <nav className="bottom-nav">
            <div className="bottom-nav-container">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path ||
                        (item.path === '/projects' && location.pathname.startsWith('/project/'));

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={24} />
                            <span className="bottom-nav-label">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
