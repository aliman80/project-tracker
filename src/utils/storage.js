import { mockProjects, mockActivities, mockTeamMembers } from './mockData';

// Storage keys
const STORAGE_KEYS = {
    USER: 'pt_user',
    PROJECTS: 'pt_projects',
    ACTIVITIES: 'pt_activities',
    TEAM_MEMBERS: 'pt_team_members',
};

// Initialize storage with mock data if empty
export const initializeStorage = () => {
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(mockProjects));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
        localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(mockActivities));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS)) {
        localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(mockTeamMembers));
    }
};

// User authentication
export const login = (email, password) => {
    // Mock login - in real app, this would call an API
    const user = {
        id: 'user1',
        name: 'Alex Johnson',
        email: email,
        role: 'admin',
        avatar: 'AJ',
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
};

export const register = (name, email, password, teamName) => {
    // Mock registration
    const user = {
        id: 'user_' + Date.now(),
        name: name,
        email: email,
        role: 'admin',
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
};

export const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
};

export const getCurrentUser = () => {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    return userStr ? JSON.parse(userStr) : null;
};

// Projects
export const getProjects = () => {
    const projectsStr = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return projectsStr ? JSON.parse(projectsStr) : [];
};

export const getProject = (id) => {
    const projects = getProjects();
    return projects.find(p => p.id === id);
};

export const createProject = (projectData) => {
    const projects = getProjects();
    const newProject = {
        id: 'proj_' + Date.now(),
        ...projectData,
        progress: 0,
        teamMembers: [getCurrentUser().id],
        createdAt: new Date().toISOString(),
    };
    projects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
};

export const updateProject = (id, updates) => {
    const projects = getProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) {
        projects[index] = { ...projects[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
        return projects[index];
    }
    return null;
};

export const deleteProject = (id) => {
    const projects = getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));

    // Also delete associated activities
    const activities = getActivities();
    const filteredActivities = activities.filter(a => a.projectId !== id);
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(filteredActivities));
};

// Activities
export const getActivities = () => {
    const activitiesStr = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    return activitiesStr ? JSON.parse(activitiesStr) : [];
};

export const getActivitiesByProject = (projectId) => {
    const activities = getActivities();
    return activities.filter(a => a.projectId === projectId);
};

export const createActivity = (activityData) => {
    const activities = getActivities();
    const newActivity = {
        id: 'act_' + Date.now(),
        ...activityData,
        progress: 0,
        status: 'in-progress',
    };
    activities.push(newActivity);
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));

    // Update project progress
    updateProjectProgress(activityData.projectId);

    return newActivity;
};

export const updateActivity = (id, updates) => {
    const activities = getActivities();
    const index = activities.findIndex(a => a.id === id);
    if (index !== -1) {
        activities[index] = { ...activities[index], ...updates };

        // Update status based on progress
        if (updates.progress === 100) {
            activities[index].status = 'completed';
        } else if (updates.progress > 0) {
            activities[index].status = 'in-progress';
        }

        localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));

        // Update project progress
        updateProjectProgress(activities[index].projectId);

        return activities[index];
    }
    return null;
};

export const deleteActivity = (id) => {
    const activities = getActivities();
    const activity = activities.find(a => a.id === id);
    const filtered = activities.filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(filtered));

    // Update project progress
    if (activity) {
        updateProjectProgress(activity.projectId);
    }
};

// Helper function to update project progress based on activities
const updateProjectProgress = (projectId) => {
    const activities = getActivitiesByProject(projectId);
    if (activities.length === 0) {
        updateProject(projectId, { progress: 0 });
        return;
    }

    const totalProgress = activities.reduce((sum, activity) => sum + activity.progress, 0);
    const avgProgress = Math.round(totalProgress / activities.length);
    updateProject(projectId, { progress: avgProgress });
};

// Team members
export const getTeamMembers = () => {
    const membersStr = localStorage.getItem(STORAGE_KEYS.TEAM_MEMBERS);
    return membersStr ? JSON.parse(membersStr) : [];
};

export const getTeamMember = (id) => {
    const members = getTeamMembers();
    return members.find(m => m.id === id);
};

export const inviteTeamMember = (email, role = 'member') => {
    const members = getTeamMembers();

    // Check if already exists
    if (members.some(m => m.email === email)) {
        throw new Error('User already exists');
    }

    const newMember = {
        id: 'user_' + Date.now(),
        name: email.split('@')[0], // Use email prefix as name
        email: email,
        role: role,
        avatar: email.substring(0, 2).toUpperCase(),
        joinedAt: new Date().toISOString(),
    };

    members.push(newMember);
    localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(members));
    return newMember;
};

export const updateTeamMemberRole = (id, role) => {
    const members = getTeamMembers();
    const index = members.findIndex(m => m.id === id);
    if (index !== -1) {
        members[index].role = role;
        localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(members));
        return members[index];
    }
    return null;
};

export const removeTeamMember = (id) => {
    const members = getTeamMembers();
    const filtered = members.filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.TEAM_MEMBERS, JSON.stringify(filtered));
};

// Utility functions
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return `${Math.abs(diffDays)} days overdue`;
    } else if (diffDays === 0) {
        return 'Due today';
    } else if (diffDays === 1) {
        return 'Due tomorrow';
    } else if (diffDays <= 7) {
        return `Due in ${diffDays} days`;
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
};

export const getProgressColor = (progress) => {
    if (progress >= 80) return 'var(--gradient-success)';
    if (progress >= 50) return 'var(--gradient-primary)';
    if (progress >= 25) return 'var(--gradient-accent)';
    return 'var(--gradient-secondary)';
};
