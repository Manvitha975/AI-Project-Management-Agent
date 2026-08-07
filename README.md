# 🤖 AI Project Management Agent

An AI-powered Project Management platform built using **React**, **FastAPI**, and **SQLAlchemy** that helps teams manage projects, meetings, risks, reports, and action items through a centralized dashboard.

The application provides project insights, meeting intelligence, RAID tracking, AI-assisted recommendations, and executive reporting in a modern web interface.

---

## 🚀 Features

### 🔐 Authentication
- JWT-based user authentication
- Secure protected API endpoints
- Login & Signup

---

### 📊 Dashboard
- Project overview
- KPI cards
- Project analytics
- AI Insights
- Morning Sprint
- Today's Meetings
- Notification Center
- AI Recommendations
- Activity Feed
- End of Day Summary

---

### 📁 Project Management
- Create Projects
- View Projects
- Search Projects
- Filter by Status
- Filter by Priority

---

### 📝 Meeting Intelligence
- Meeting note summarization
- AI-generated meeting summary
- Action item extraction
- Discussion tracking

---

### ⚠️ RAID Tracker
Manage

- Risks
- Assumptions
- Issues
- Dependencies

---

### ✅ Action Tracker
- Track project action items
- Status monitoring
- Owner assignment

---

### 📈 Reports
Generate

- Weekly Client Status Report
- Executive Summary
- Completed Tasks
- Risks Overview
- AI Recommendations
- PDF Export

---

### 🤖 AI Copilot
AI assistant capable of providing

- Project health insights
- Meeting summaries
- RAID information
- Weekly report information
- Dashboard recommendations

---

## 🏗️ Architecture

```
                React Frontend
                      │
                REST API Calls
                      │
                FastAPI Backend
                      │
     ┌────────────────┼────────────────┐
     │                │                │
 Projects        Meetings          RAID
     │                │                │
 Reports     Action Tracker    Dashboard
     └────────────────┼────────────────┘
                      │
                 SQLAlchemy ORM
                      │
                  Database
```

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- React Query
- Axios
- Lucide Icons

### Backend

- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Uvicorn

### Database

- SQLAlchemy ORM

---

## 📂 Project Structure

```
AI-Project-Management-Agent

frontend
│
├── components
├── pages
├── layouts
├── hooks
├── services
└── App.jsx

backend
│
├── api
├── auth
├── database
├── models
├── repositories
├── schemas
├── core
└── main.py
```

---

## 🔄 Application Workflow

```
User Login
      │
      ▼
React Frontend
      │
      ▼
FastAPI API Endpoints
      │
      ▼
Authentication (JWT)
      │
      ▼
Business Logic
      │
      ▼
Database
      │
      ▼
Dashboard / Reports / AI Insights
```

---

## 📸 Modules

- Dashboard
- Projects
- Meeting Intelligence
- RAID Tracker
- Action Tracker
- Reports
- AI Copilot
- Settings

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/AI-Project-Management-Agent.git
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

Swagger

```
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## Authentication

The application uses JWT authentication.

After login, a JWT token is stored in Local Storage and automatically attached to all protected API requests.

---

## Future Enhancements

- Microsoft Copilot Integration
- Microsoft Teams Integration
- Jira Integration
- Power Automate Workflows
- SharePoint Integration
- Azure OpenAI Integration
- Predictive Project Analytics
- Role Based Access Control (RBAC)
- Docker Deployment
- Cloud Deployment

---

## Screenshots

> Add screenshots of:

- Login
- Dashboard
- Projects
- Meeting Intelligence
- RAID
- AI Copilot
- Reports

---

## Author

**Manvitha Ankam**

Dual Degree Student  
Department of Aerospace Engineering  
Indian Institute of Technology Madras

---

## License

This project is developed for educational and internship demonstration purposes.
