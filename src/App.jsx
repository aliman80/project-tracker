import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProjectDetail from './pages/ProjectDetail';
import TeamManagement from './pages/TeamManagement';
import Profile from './pages/Profile';
import { getCurrentUser, initializeStorage } from './utils/storage';
import './index.css';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize storage with mock data
        initializeStorage();

        // Check if user is logged in
        const currentUser = getCurrentUser();
        setUser(currentUser);
        setLoading(false);
    }, []);

    const handleLogin = (userData) => {
        setUser(userData);
    };

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                fontSize: '1.5rem',
                color: 'var(--color-text-secondary)'
            }}>
                Loading...
            </div>
        );
    }

    return (
        <Router>
            <Routes>
                {/* Public routes */}
                <Route
                    path="/login"
                    element={user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />}
                />
                <Route
                    path="/register"
                    element={user ? <Navigate to="/dashboard" /> : <Register onLogin={handleLogin} />}
                />

                {/* Protected routes */}
                <Route
                    path="/dashboard"
                    element={user ? <Dashboard /> : <Navigate to="/login" />}
                />
                <Route
                    path="/projects"
                    element={user ? <Dashboard /> : <Navigate to="/login" />}
                />
                <Route
                    path="/project/:id"
                    element={user ? <ProjectDetail /> : <Navigate to="/login" />}
                />
                <Route
                    path="/team"
                    element={user ? <TeamManagement /> : <Navigate to="/login" />}
                />
                <Route
                    path="/profile"
                    element={user ? <Profile /> : <Navigate to="/login" />}
                />

                {/* Default route */}
                <Route
                    path="/"
                    element={<Navigate to={user ? "/dashboard" : "/login"} />}
                />

                {/* 404 route */}
                <Route
                    path="*"
                    element={<Navigate to={user ? "/dashboard" : "/login"} />}
                />
            </Routes>
        </Router>
    );
}

export default App;
