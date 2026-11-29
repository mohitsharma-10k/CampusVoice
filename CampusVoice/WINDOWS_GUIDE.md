# CampusVoice — Windows Teammate Quick-Start Guide

Welcome to **CampusVoice**! This package contains everything you need to run, test, and evaluate the full-stack Grievance Management & Redressal Platform on Windows 10/11.

---

## 🚀 1-Click Fast Start (Recommended)

1. **Extract this zip file** to any folder on your machine (e.g. `C:\Users\<YourUser>\CampusVoice`).
2. **Double-click `install-windows.bat`**  
   *Installs all required backend and frontend npm packages.*
3. **Double-click `seed-windows.bat`**  
   *Initializes departments, officers, student accounts, and sample grievances.*
4. **Double-click `start-windows.bat`**  
   *Launches backend & frontend in dedicated windows and opens `http://localhost:5173/` in your default browser.*

---

## 📋 Prerequisites

- **Node.js LTS (v18.0.0 or higher)**  
  Download: [https://nodejs.org/](https://nodejs.org/) (or run `winget install OpenJS.NodeJS.LTS`)
- **MongoDB Community Server (v6.0 or higher)**  
  Download: [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)  
  *(Make sure the "Install MongoDB as a Service" option is checked during setup)*  
  *Alternative: You can use a free cloud MongoDB Atlas cluster by editing `backend\.env`.*

---

## 🔑 Pre-Seeded Demo Accounts

All accounts use the password: `password123`

| Role | Name | Email | Jurisdiction / Scope |
|---|---|---|---|
| **Student (Complainant)** | Aarav Patel | `aarav.student@campusvoice.edu` | Student Grievance Filing, Whistleblower Mode |
| **Department Officer** | Eng. Alex Rivera | `alex.it@campusvoice.edu` | Campus Infrastructure & IT Action Queue |
| **Department Officer** | Mr. David Miller | `david.host@campusvoice.edu` | Hostel & Housing Grievance Queue |
| **System Administrator** | System Admin | `admin@campusvoice.edu` | Institution-wide Governance & Aggregation Reports |

---

## 🛠️ Manual Terminal Commands (Alternative to .bat scripts)

If you prefer using PowerShell or Windows Command Prompt:

### Terminal 1: Backend Server
```powershell
cd backend
npm install
npm run seed       # Seed initial data (run once)
npm test           # Verify 13/13 passing tests
npm start          # Runs Express + Socket.io on http://localhost:5001
```

### Terminal 2: Frontend Client
```powershell
cd frontend
npm install
npm run dev        # Runs Vite Dev Server on http://localhost:5173
```

---

## 📖 Complete Documentation & UI Interface Guide

For an in-depth visual guide covering every button, modal, chart, and feature with marked numbered pins:
👉 Open **`playbook.pdf`** in the root of this folder!
