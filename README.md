# Project Tracker - Mobile App

A modern, mobile-first project tracking application for teams to manage projects, track activities, and collaborate effectively.

## ✨ Features

- 📊 **Project Management** - Create and track multiple projects with progress visualization
- ✅ **Activity Tracking** - Add activities with deadlines and progress sliders
- 👥 **Team Collaboration** - Invite team members and assign tasks
- 🔐 **Role-Based Access** - Four access levels (Admin, Manager, Member, Viewer)
- 📱 **Mobile-First Design** - Optimized for mobile with responsive layout
- 🎨 **Modern UI** - Dark mode with glassmorphism and smooth animations

## 🚀 Quick Start

### Prerequisites

Install [Node.js](https://nodejs.org/) (includes npm)

### Installation

```bash
# Navigate to project directory
cd project-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 📖 Usage

1. **Login** - Use any email/password (demo mode)
2. **Create Project** - Click "New Project" and fill in details
3. **Add Activities** - Open a project and add activities with deadlines
4. **Track Progress** - Use sliders to update activity progress
5. **Invite Team** - Go to Team tab and invite members via email

## 🏗️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Lucide React** - Icons
- **LocalStorage** - Data persistence

## 📱 Screenshots

The app includes:
- Login/Register pages with gradient backgrounds
- Dashboard with stats and project cards
- Project detail with activity management
- Team management with role assignment
- User profile with permissions display

## 🎨 Design System

- **Dark Theme** with vibrant gradients
- **Glassmorphism** effects
- **Custom Progress Bars** with animations
- **Mobile-Optimized** bottom navigation
- **Touch-Friendly** interface

## 🔐 Roles & Permissions

| Role | Permissions |
|------|-------------|
| Admin | Full access to all features |
| Manager | Manage projects and invite members |
| Member | Update activity progress |
| Viewer | Read-only access |

## 📦 Project Structure

```
src/
├── components/     # Reusable components
├── pages/         # Main application pages
├── utils/         # Utilities and data management
├── App.jsx        # Main app with routing
└── index.css      # Design system & styles
```

## 🔧 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Notes

- Currently uses localStorage for data persistence
- All data is stored locally in the browser
- Demo mode allows any credentials for login
- Includes sample projects and team members

## 🚀 Next Steps

To make this production-ready:
- Add backend API
- Implement real authentication
- Add database integration
- Enable real-time updates
- Deploy to hosting platform

## 📄 License

MIT

## 👥 Author

Built with ❤️ for team collaboration
