# CampusVoice — Capstone Project Report & Documentation
**Project Title:** CampusVoice – Enterprise Campus Grievance Management System  
**Category:** Full-Stack MERN Architecture with Real-Time WebSockets  
**Repository Path:** `~/Downloads/CampusVoice`  
**Node Version:** v22.23.1 | **Database:** MongoDB 7.0+  

---

## 1. Executive Summary

CampusVoice is an institutional grievance redressal and audit platform designed for universities and academic colleges. Built on the MERN stack with native WebSocket bidirectional synchronization, the system eliminates administrative delays and communication blindspots by automating complaint intake, departmental routing, load-balanced officer assignment, SLA compliance monitoring, and resolution analytics.

### Key Highlights
- **100% Free Notification Architecture**: Uses in-app Socket.IO push and Nodemailer with Ethereal/SMTP email routing—requiring zero paid 3rd-party SaaS accounts.
- **Privacy & Safety Shield**: Whistleblower anonymous lodging with identity masking and regex-driven smart urgency triage scanning.
- **Real-Time Collaboration**: In-ticket chat communication allowing instant back-and-forth between student and officer.
- **Transparency & Governance**: Public tracking code portal (`/track`), immutable audit trail, and MongoDB aggregation analytics with CSV export.

---

## 2. System Architecture & Diagrams

### 2.1 Architecture Overview

```
                                  +------------------------------------+
                                  |         CampusVoice Frontend       |
                                  |  (React 18 + Vite + Context API)   |
                                  +------------------------------------+
                                            |               ^
                               HTTP REST    |               |  Socket.IO
                            (JWT Bearer)    v               |  Events
                                  +------------------------------------+
                                  |        Express & Node Server       |
                                  |   (Port 5001 / Dynamic Increment)  |
                                  +------------------------------------+
                                       |          |          |
                      +----------------+          |          +----------------+
                      v                           v                           v
          +-----------------------+   +-----------------------+   +-----------------------+
          |      MongoDB 7.0+     |   |      Socket.IO        |   |    Nodemailer (SMTP)  |
          |  (Mongoose Schemas &  |   |    (Rooms Isolated    |   |  (Zero-Cost Ethereal/ |
          |  Aggregation Engine)  |   |    by User & Ticket)  |   |   Institutional Mail) |
          +-----------------------+   +-----------------------+   +-----------------------+
```

---

### 2.2 Database Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USER ||--o{ GRIEVANCE : "submits (complainant)"
    USER ||--o{ GRIEVANCE : "assignedTo (officer)"
    DEPARTMENT ||--o{ USER : "employs (officers)"
    DEPARTMENT ||--o{ GRIEVANCE : "handles"
    GRIEVANCE ||--o{ NOTIFICATION : "triggers"
    GRIEVANCE ||--o{ STATUS_HISTORY : "contains"
    GRIEVANCE ||--o{ CHAT_MESSAGE : "contains"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password "hashed (bcrypt)"
        string role "complainant | officer | admin"
        ObjectId department FK "optional for officers"
        date createdAt
    }

    DEPARTMENT {
        ObjectId _id PK
        string name
        string code UK
        string description
        string[] categories
        boolean isActive
    }

    GRIEVANCE {
        ObjectId _id PK
        string trackingCode UK
        string title
        string description
        ObjectId department FK
        string category
        string priority "Low | Medium | High | Urgent"
        string status "SUBMITTED | ASSIGNED | IN_PROGRESS | UNDER_REVIEW | RESOLVED | REJECTED"
        ObjectId complainant FK
        ObjectId assignedOfficer FK
        boolean isAnonymous
        boolean safetyAlert
        string safetyAlertReason
        date slaDeadline
        boolean isSlaBreached
        object attachment "filename, path, mimetype, size"
        object feedback "rating (1-5), comment, submittedAt"
        date createdAt
        date resolvedAt
    }

    STATUS_HISTORY {
        string status
        ObjectId changedBy FK
        string remarks
        date timestamp
    }

    CHAT_MESSAGE {
        ObjectId sender FK
        string senderName
        string senderRole
        string message
        date timestamp
    }

    NOTIFICATION {
        ObjectId _id PK
        ObjectId recipient FK
        ObjectId grievance FK
        string type
        string message
        boolean isRead
        date createdAt
    }
```

---

## 3. Core Features & Implementation Details

| Feature | Technical Implementation |
| :--- | :--- |
| **Authentication & RBAC** | JWT tokens with HMAC-SHA256, bcrypt password hashing (10 salt rounds), middleware guards (`verifyToken`, `authorizeRoles`). |
| **Auto-Assignment Engine** | Aggregates all active officers in the target department and selects the officer with the minimum active ticket backlog (`$match`, `$group`, `$sort`). |
| **Smart Urgency & Triage** | Regex keyword scanner (`fire`, `gas`, `shock`, `hazard`, `assault`, `harassment`, `leak`, `medical`) triggers immediate escalation to `Urgent` and marks `safetyAlert: true`. |
| **Whistleblower Protection** | `isAnonymous: true` strips `complainant` name and email from serialized JSON responses for officers and public endpoints. |
| **Audit Log & Remarks** | Every state update pushes an immutable entry to `statusHistory` array recording previous state, new state, user ID, and mandatory remarks. |
| **Live Chat Thread** | Socket.IO room `grievance:<id>` allows student and officer to communicate; messages persist in `grievance.messages` and emit real-time sound/toast alerts. |
| **SLA Tracking & Breach Auto-Escalation** | Deadlines computed on submission (`Urgent: 12h`, `High: 24h`, `Medium: 48h`, `Low: 72h`). Overdue tickets automatically flagged on retrieval. |
| **Public Ticket Tracking** | Standalone public route `/track` queries by 6-character alphanumeric tracking code (`trackingCode`) with no authentication required. |
| **Data Analytics & Reports** | MongoDB Aggregation Pipelines calculating average resolution time in hours, SLA compliance percentages, priority distribution, and department bottleneck metrics. |
| **Audit Export** | 1-click RFC 4180 compliant CSV export generator with sanitized string escaping for academic compliance audits. |

---

## 4. Verification & Testing Evidence

The platform includes an automated Node.js verification test suite (`backend/tests/system.test.js`) verifying all core business logic and security invariants:

```bash
$ npm test

▶ CampusVoice Backend Verification Suite
  ✔ JWT Token generation and verification (1.36ms)
  ✔ Password hashing security (152.63ms)
  ✔ RBAC Middleware authorization guards (0.16ms)
  ✔ Auto-assignment load balancing calculation (0.05ms)
  ✔ Resolution duration calculation (0.06ms)
  ✔ Attachment payload structure verification (0.08ms)
  ✔ Feedback rating bounds checking (0.04ms)
  ✔ SLA deadline calculation & breach detection (0.09ms)
  ✔ Smart Safety & Urgency Triage scanner detects critical keywords (0.14ms)
  ✔ Anonymous complainant identity masking logic (0.21ms)
  ✔ Tracking code format validation (0.06ms)
  ✔ Chat message schema validation (0.03ms)
  ✔ CSV Escaping and row formatting (0.03ms)
✔ CampusVoice Backend Verification Suite (155.42ms)
ℹ tests 13 | suites 1 | pass 13 | fail 0
```

---

## 5. Defense & Viva Presentation Guide

### Anticipated Examiner Questions & Answers

**Q1: How does your auto-assignment prevent giving all tickets to one officer?**
> *Answer:* When a grievance is submitted, the system performs a MongoDB query finding all officers assigned to that department, then calculates their current count of active (`ASSIGNED`, `IN_PROGRESS`, `UNDER_REVIEW`) tickets. The officer with the minimum active count is selected, ensuring balanced workload distribution.

**Q2: How do you handle privacy in the anonymous whistleblower mode?**
> *Answer:* The complainant's ID is stored in the database for authorized administrative audits, but the controller middleware inspects the user role. If the requester is an officer or an unauthenticated public user, the complainant field is dynamically replaced with `{ name: 'Anonymous Student/Staff', email: 'hidden@privacy.campusvoice.edu' }`.

**Q3: Why did you choose WebSockets (Socket.IO) over polling?**
> *Answer:* Polling creates excessive HTTP request overhead and server load. Socket.IO provides event-driven, bidirectional communication over a single TCP connection. We use isolated rooms (`user:<id>`, `department:<id>`, `grievance:<id>`), so notifications and chat messages are delivered only to relevant parties within milliseconds with zero network waste.

**Q4: How are notifications handled without paid third-party APIs?**
> *Answer:* We designed a zero-cost dual-channel pipeline:
> 1. In-App: Real-time Socket.IO events pop instant toasts and increment badge counters without external services.
> 2. Email: Nodemailer is configured to use free Ethereal virtual SMTP accounts for local development and testing, and can switch to any institutional standard SMTP (e.g. college mail server) by simply providing host credentials in `.env` without recurring API fees.
