# CampusVoice — Campus Grievance Management System

A full-stack institutional grievance management platform where students and staff submit complaints that are automatically routed to departmental officers, tracked through full audit lifecycles with remarks, updated in real time via WebSockets, and analyzed through MongoDB aggregation pipelines.

---

## 🎯 Features Checklist

### Core MERN Specification
- [x] **Role-Based Access Control (RBAC)**: Complainant (Student/Staff), Department Officer, and System Administrator.
- [x] **Smart Grievance Lodging**: Supports categories, priority tags (`Low`, `Medium`, `High`, `Urgent`), and automatic department routing.
- [x] **Auto-Assignment Engine**: Balances open ticket loads among active officers in the target department.
- [x] **Audit Trail & Remarks**: Complete chronological timeline of state transitions with officer interventions.
- [x] **Free Real-time Notifications**:
  - In-app live push updates via **Socket.IO**.
  - Built-in zero-cost email alerting with **Nodemailer** (Ethereal test accounts or free custom SMTP).
- [x] **MongoDB Aggregation Reports**:
  - Resolution-time analytics by Department and Priority level.
  - Real-time pending backlog counts and category bottlenecks.

### Advanced Capstone Features
- [x] **Anonymous / Whistleblower Protection Mode**: Complainants can lodge confidential complaints; identity is automatically masked from departmental officers and public views.
- [x] **Real-Time Two-Way Chat Thread**: Complainant and assigned officer can discuss clarification directly within the ticket with WebSocket live sync.
- [x] **Public Tracking Portal (`/track`)**: No-login lookup for any ticket using a unique 6-character tracking code (`#BTV5FO`, etc.).
- [x] **Smart Safety & Urgency Triage Scanner**: Automatically detects critical hazard/emergency keywords (fire, electric shock, harassment, injury) and bumps priority to `Urgent` with visual safety alerts.
- [x] **SLA Countdown & Auto-Escalation**: Dynamic SLA timers based on priority with automated escalation flags when overdue.
- [x] **File & Photo Attachments**: Multi-format evidence upload (PNG, JPEG, PDF) stored with secure access URLs.
- [x] **Star Rating & Feedback Collection**: 5-star resolution rating and qualitative feedback collected upon ticket closure.
- [x] **Executive Reports with Chart.js & CSV Export**: Interactive charts and 1-click CSV report downloads for academic audit compliance.
- [x] **Admin Department & Officer Control UI (`/admin/departments`)**: Full management dashboard for department creation, category configuration, and officer assignment.
- [x] **Full-Text Search & Live Status Filters**: Instant client-side search across ticket codes, titles, and categories.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** v18+ (tested on v22)
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or MongoDB Atlas URI)

### 2. Backend Setup
```bash
cd backend

# Install dependencies (already completed)
npm install

# Seed sample data (departments, demo users, sample grievances)
node src/scripts/seed.js

# Start backend server (runs on http://localhost:5001)
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies (already completed)
npm install

# Start development server (runs on http://localhost:5173)
npm run dev
```

---

## 🔑 Demo Login Accounts

All accounts are pre-seeded with password: `password123`

| Role | Email | Password | Responsibilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@campusvoice.edu` | `password123` | System oversight, department assignments, aggregations |
| **IT Officer** | `alex.it@campusvoice.edu` | `password123` | Wi-Fi, hardware, lab equipment grievances |
| **Acad Officer** | `sarah.acad@campusvoice.edu` | `password123` | Examination, grades, registration queries |
| **Hostel Officer**| `david.host@campusvoice.edu`| `password123` | Housing, sanitation, mess quality |
| **Student** | `aarav.student@campusvoice.edu` | `password123` | Submit complaints, live tracking, notification feed |
| **Staff Member** | `marcus.staff@campusvoice.edu` | `password123` | Staff-tier submissions and tracking |

*(Note: The login page also features one-click quick-fill buttons for instant demo access).*

---

## 🛠️ Tech Stack & Directory Structure

```
CampusVoice/
├── backend/
│   ├── src/
│   │   ├── config/db.js               # MongoDB connection handler
│   │   ├── models/                    # User, Department, Grievance, Notification
│   │   ├── controllers/               # Auth, Grievance, Department, Report, Notification
│   │   ├── middleware/auth.js         # JWT verification & RBAC authorization guards
│   │   ├── routes/                    # API endpoints
│   │   ├── services/                  # Free Socket.io & Nodemailer notifications
│   │   ├── socket/socketHandler.js    # WebSocket room isolation & event dispatcher
│   │   └── server.js                  # Express HTTP & Socket server
│   ├── scripts/seed.js                # Database seeder
│   └── tests/system.test.js           # Automated verification test suite
│
├── frontend/
│   ├── src/
│   │   ├── components/                # Navbar, GrievanceCard, StatusHistoryTimeline
│   │   ├── context/                   # AuthContext, SocketContext
│   │   ├── pages/                     # Login, Register, ComplainantDashboard, OfficerDashboard, GrievanceDetail, ReportsPage
│   │   ├── services/api.js            # Fetch API client wrapper
│   │   ├── App.jsx                    # Role-based protected router
│   │   └── main.jsx
│   ├── vite.config.js                 # Proxy config for API and WebSockets
│   └── index.html
```
# CampusVoice
