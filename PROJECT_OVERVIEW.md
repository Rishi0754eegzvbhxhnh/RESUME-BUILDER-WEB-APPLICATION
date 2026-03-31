# Resume Builder Project Overview

## 1. Project Description
Resume Builder is a full-stack, AI-powered web application that allows users to create, customize, preview, and download professional resumes. Users can choose among multiple layout templates (such as Classic, Modern, Executive, Minimal, Creative) and populate their personal info, experience, education, and skills. Built-in AI assistance helps users generate professional summaries and improve job descriptions. 

The project is split into a **Frontend** (React + Vite) and a **Backend** (Node.js + Express + MongoDB).

---

## 2. Technology Stack & Requirements

### Frontend Architecture
- **Framework:** React 19 (Hooks, Functional Components)
- **Build Tool:** Vite
- **Styling:** CSS Modules, Inline CSS, Tailwind CSS, Material-UI (@mui/material, @emotion/react, @emotion/styled)
- **Routing:** React Router v7
- **HTTP Client:** Axios
- **State Management:** React `useState`, `useRef`, `useEffect` (Local component state, no Redux)
- **PDF & Export Functionality:** html2canvas, jspdf, react-pdf
- **Drag and Drop:** react-beautiful-dnd

### Backend Architecture
- **Runtime:** Node.js
- **Framework:** Express.js 5
- **Database:** MongoDB
- **ODM:** Mongoose 9
- **Authentication:** jsonwebtoken (JWT), bcryptjs (Password Hashing)
- **File Uploads:** Multer
- **AI Integrations:** Anthropic API (via Frontend fetch directly to Claude), OpenAI API (npm package installed on Backend)
- **Environment Variables:** dotenv
- **Cross-Origin Resource Sharing:** cors

---

## 3. Core Features & Capabilities

1. **Live Split-Screen Editor:**
   - Left Panel: Form fields categorized by Personal Info, Experience, Education, Skills, and Custom Sections.
   - Right Panel: Real-time live visual preview of the chosen Resume template.
2. **Dynamic UI Templating System:**
   - Modular, interchangeable visual templates that read from a central data schema.
   - Templates dynamically adjust styling based on user selections (e.g., Accent Color, Font Style).
3. **AI Resume Assistance:**
   - One-click Professional Summary generation based on existing Name, Title, and experiences.
   - One-click Resume Job Description rewriting, optimizing for ATS systems and impact.
4. **Export & Download Options:**
   - PDF Download via browser print engine or html2pdf logic.
   - HTML format download (portable resume format).
   - Plain text extraction block download.
5. **Session & User Backend Data (In development):**
   - JWT-based login, user registration structure, middleware for securing profile routes. 

4. **Interactive & Visual Enhancements**
   - Dynamic Resume Templates: Creative, recruiter-friendly designs with modular sections.
   - Visual Analytics Dashboard: Tracks resume performance (views, ATS scores, recruiter feedback).
   - Industry-Specific Branding: Tailors design for corporate vs. creative fields.

5. **Smart Integrations**
   - LinkedIn Sync: Auto-imports and updates resume data from LinkedIn.
   - Job Board Integration: Directly matches resumes with postings on platforms like Indeed or Naukri.
   - AI Chat Assistant: Provides real-time feedback on phrasing, tone, and impact.

---

6. Key Directory Structure

```text
RESUME-BUILDER/
├── backend/
│   ├── middleware/        # JWT auth interceptors
│   ├── models/            # Mongoose schemas (User, Resumes, etc.)
│   ├── routes/            # Express router endpoints (auth.js, etc.)
│   ├── .env               # Secrets (DB connections, API keys)
│   ├── server.js          # Express app entry point
│   └── package.json       # Backend dependencies
│
└── frontend/
    ├── src/
    │   ├── assets/        # Images, fonts, static media
    │   ├── components/    # Reusable UI components (ResumeBuilder.jsx)
    │   │   └── templates/ # The actual visual template variants
    │   ├── pages/         # Top-level route components
    │   ├── utils/         # Helper functions (API handlers, formatters)
    │   ├── App.jsx        # Root component declaring Routes
    │   ├── main.jsx       # React DOM execution root
    │   └── index.css      # Global stylesheet (Tailwind directives)
    └── package.json       # Frontend dependencies (React, Vite)
```

7. Deployment / Scripts
- **Start Frontend Development Server:** `npm run dev` (Runs Vite on `localhost:5173`)
- **Build Frontend Production Package:** `npm run build`
- **Start Backend API Server:** `npm start` (Runs Node server on `localhost:5000`)
- **Start Backend Watch Mode:** `npm run dev` (Runs nodemon)
