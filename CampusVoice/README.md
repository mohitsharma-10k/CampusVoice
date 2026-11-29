<div align="center">

# 🏛️ CampusVoice
### Institutional Grievance Redressal, Auto-Routing & Governance Platform

[![React](https://img.shields.io/badge/React-18.3-0d2040?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_4.21-15803d?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.8-065f46?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8_Realtime-b45309?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
[![Tests](https://img.shields.io/badge/Backend_Tests-13%2F13_Passing-15803d?style=for-the-badge)](#verification--testing)

**Eliminating lost complaints, manual triage bottlenecks, and retaliation fear in higher education.**  
*Built with cryptographic whistleblower masking, autonomous officer load-balancing, SLA enforcement, real-time WebSocket chat, and MongoDB aggregation analytics.*

[Quick Start](#-quick-start) • [Live Interface Tour](#-interface-showcase) • [Architecture](#%EF%B8%8F-system-architecture) • [Demo Accounts](#-demo-accounts) • [Visual Playbook](playbook.pdf)

</div>

---

## 💡 Why CampusVoice?

Traditional campus grievance channels (suggestion boxes, scattered emails, paper forms) break down in four ways:
1. **Zero Visibility:** Students file a complaint and never know who owns it or whether it's being worked on.
2. **Fear of Retaliation:** Reporting academic misconduct or staff issues without anonymity discourages honest reporting.
3. **Manual Triage Delays:** Tickets sit in a generic inbox instead of reaching the right department engineer immediately.
4. **No Executive Oversight:** University leadership has no empirical data on which departments are missing SLA deadlines.

**CampusVoice** replaces that friction with an auditable, role-based digital registry:
- **Students & Staff** file categorized petitions in seconds, optionally toggle **Whistleblower Shield**, and chat live with the assigned officer.
- **Department Officers** receive load-balanced queues sorted by SLA urgency, update lifecycle statuses, and log permanent audit remarks.
- **Administrators** track real-time resolution velocity via MongoDB aggregation pipelines and export board-ready audit CSVs.

---

## 📸 Interface Showcase

| Institutional Landing Page & Quick Tracker | Student Complainant Portal |
| :---: | :---: |
| ![Landing Page](playbook_assets/01_landing_page.png) | ![Complainant Dashboard](playbook_assets/03_complainant_dashboard.png) |

| Officer Action Queue & SLA Triage | MongoDB Aggregation Analytics |
| :---: | :---: |
| ![Officer Dashboard](playbook_assets/06_officer_dashboard.png) | ![Reports & Analytics](playbook_assets/08_reports_analytics.png) |

> 📖 **Want a pin-by-pin visual walkthrough of every button, modal, and workflow?** Open [**`playbook.pdf`**](playbook.pdf) included in this repository.

---

## 🎯 Core Capabilities

### 1. Security, Privacy & Smart Triage
- **Cryptographic Whistleblower Mode:** One-click confidential filing masks the complainant's name and email from department officers, public views, and CSV exports.
- **Smart Safety Triage Scanner:** Automatically scans incoming complaints for critical hazard keywords (`electric`, `shock`, `fire`, `hazard`, `harassment`, `emergency`) and elevates priority to **Urgent** with a safety alert badge.
- **Role-Based Access Control (RBAC):** Strict JWT + middleware guards separating `complainant`, `officer`, and `admin` privileges.

### 2. Autonomous Routing & Lifecycle
- **Load-Balanced Auto-Assignment:** Automatically assigns every new ticket to the active officer in the target department with the fewest open dockets.
- **Time-Bound SLA Timers:** `Urgent` (12h), `High` (24h), `Medium` (48h), `Low` (72h) with automatic escalation flags.
- **Immutable Audit Timeline:** Every status change (`Submitted` → `Assigned` → `Under Review` → `In Progress` → `Resolved` / `Rejected`) records who made the change, timestamp, and official remarks.
- **Evidence Attachments:** Supports JPEG, PNG, WEBP, and PDF uploads (up to 5 MB) via Multer.

### 3. Real-Time & Public Transparency
- **Live Two-Way Officer Chat:** Persistent Socket.IO rooms allow students and officers to clarify details in real time without sharing personal phone numbers.
- **Instant Push & Email Alerts:** Live in-app notification bell updates via Socket.IO plus zero-cost email alerts via Nodemailer.
- **Public Docket Tracker (`/track`):** Anyone with a 6-character docket code (e.g. `#BTV5FO`) can verify ticket progress without logging in — while keeping private identities masked.

### 4. Executive Governance & Analytics
- **MongoDB Aggregation Pipelines:** Computes average resolution time by department, lifecycle status counts, category bottlenecks, and SLA breach metrics.
- **Chart.js Dashboards & CSV Export:** Interactive visualizations and 1-click RFC 4180 CSV audit exports.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Frontend (React 18 + Vite)"]
        UI[Collegiate UI & Spring Animations]
        Router[React Router v6 + RBAC Guards]
        Charts[Chart.js Analytics]
        SocketClient[Socket.IO Client]
    end

    subgraph Server ["Backend (Node.js + Express 4)"]
        API[REST Controllers & Multer]
        Auth[JWT & RBAC Middleware]
        AutoAssign[Load-Balanced Auto-Assigner & Safety Triage]
        Agg[MongoDB Aggregation Engine]
        SocketServer[Socket.IO Room Dispatcher]
    end

    subgraph DB ["Database (MongoDB + Mongoose 8)"]
        Users[(Users)]
        Depts[(Departments)]
        Grievances[(Grievances)]
        Notifs[(Notifications)]
    end

    UI --> Router
    Router --> API
    UI --> Charts
    SocketClient <-->|Live Chat & Push Alerts| SocketServer
    API --> Auth --> AutoAssign --> Grievances
    API --> Agg --> Grievances
    AutoAssign -.->|Emit Notification| SocketServer
    Grievances --- Users
    Grievances --- Depts
    Grievances --- Notifs
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React `18.3.1`, Vite `6.0.1`, React Router `6.28.0` | Fast SPA routing, role-protected views, collegiate design system |
| **Charts & Icons** | Chart.js `4.6.2`, `react-chartjs-2`, Lucide React `1.16.0` | Executive aggregation visualizations & crisp iconography |
| **Backend** | Node.js, Express `4.21.2` (ES Modules) | REST API, MVC controllers, Multer file uploads |
| **Database** | MongoDB, Mongoose `8.8.4` | Strict schemas, indexing, multi-stage aggregation pipelines |
| **Real-Time** | Socket.IO `4.8.1` | Authenticated WebSocket rooms (`user:<id>`), live chat & bell alerts |
| **Auth & Security** | `jsonwebtoken 9.0.2`, `bcryptjs 2.4.3` | Stateless JWT sessions & salted password hashing |
| **Notifications** | Nodemailer `6.9.16` + In-App Ledger | Free SMTP / Ethereal email alerts + persistent notification feed |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `v18+` ([nodejs.org](https://nodejs.org/))
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` *(or a MongoDB Atlas URI in `backend/.env`)*

### Option A: Windows 1-Click Setup (`.bat` Scripts)
1. Double-click **`install-windows.bat`** *(installs backend & frontend dependencies)*
2. Double-click **`seed-windows.bat`** *(creates 4 departments, officers, students & sample tickets)*
3. Double-click **`start-windows.bat`** *(starts both servers and opens `http://localhost:5173/`)*

### Option B: Manual Setup (macOS / Linux / Windows Terminal)

```bash
# 1. Configure environment (optional — defaults work for local MongoDB)
cp backend/.env.example backend/.env

# 2. Install & seed backend
cd backend
npm install
npm run seed
npm start          # Starts API & Socket.IO on http://localhost:5001

# 3. Install & start frontend (in a new terminal)
cd ../frontend
npm install
npm run dev        # Starts Vite dev server on http://localhost:5173
```

---

## 🔑 Demo Accounts

All pre-seeded accounts use the password: **`password123`** *(also available via 1-click buttons on `/login`)*.

| Role | Name | Email | What to Test |
| :--- | :--- | :--- | :--- |
| **Student** | Aarav Patel | `aarav.student@campusvoice.edu` | Lodge grievances, toggle Whistleblower Shield, live chat |
| **Staff** | Prof. Marcus Vance | `marcus.staff@campusvoice.edu` | Staff-tier complaint filing & tracking |
| **IT Officer** | Eng. Alex Rivera | `alex.it@campusvoice.edu` | Priority queue triage, update status, add audit remarks |
| **Hostel Officer** | Mr. David Miller | `david.host@campusvoice.edu` | Hostel & sanitation docket resolution |
| **Acad Officer** | Dr. Sarah Jenkins | `sarah.acad@campusvoice.edu` | Academic & grading grievance handling |
| **Admin** | System Administrator | `admin@campusvoice.edu` | Department management, aggregation reports, CSV export |

---

## ✅ Verification & Testing

Run the automated backend verification suite anytime:

```bash
cd backend && npm test
```

- **Backend Suite:** `13 / 13` tests passing (`node --test`), covering JWT verification, bcrypt hashing, RBAC guards, auto-assignment load balancing, SLA breach calculations, safety keyword triage, whistleblower identity masking, chat schema validation, and CSV escaping.
- **Frontend Production Build:** Verified clean via `cd frontend && npm run build`.

---

## 📁 Project Structure

```text
CampusVoice/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection
│   │   ├── controllers/     # Auth, Grievance, Department, Report, Notification
│   │   ├── middleware/      # JWT auth, RBAC guards, Multer upload config
│   │   ├── models/          # User, Department, Grievance, Notification schemas
│   │   ├── routes/          # REST & public tracking endpoints
│   │   ├── scripts/seed.js  # Database seeder
│   │   ├── socket/          # Socket.IO room & event handlers
│   │   └── server.js        # Express + HTTP + Socket.IO entry point
│   └── tests/               # 13 automated unit & integration tests
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, CampusLogo, GrievanceCard, GrievanceChat, Timeline
│   │   ├── context/         # AuthContext, SocketContext
│   │   ├── pages/           # LandingPage, Dashboards, Detail, Reports, Admin, PublicTracker
│   │   ├── services/api.js  # API client
│   │   └── index.css        # Collegiate design system & spring animations
├── playbook.pdf             # 16-page annotated visual teammate & evaluator guide
├── WINDOWS_GUIDE.md         # Windows setup instructions
└── *.bat                    # 1-click Windows install, seed, start & test scripts
```
