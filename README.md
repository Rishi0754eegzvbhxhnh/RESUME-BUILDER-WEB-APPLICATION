# Resume Builder Web Application

An AI-powered resume builder with multiple templates, real-time customization, and PDF export.

## Features

- 🎨 5 Professional Templates (Modern, Classic, Minimal, Executive, Creative)
- 🤖 AI-Powered Content Generation
- 📊 ATS Score Optimization
- 🎯 Real-time Preview
- 📄 PDF Export
- 🔗 Smart Link Extraction
- 🎨 Customizable Colors & Fonts

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API Key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Rishi0754eegzvbhxhnh/RESUME-BUILDER-WEB-APPLICATION.git
cd RESUME-BUILDER-WEB-APPLICATION
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Configure environment variables:
```bash
cd ../backend
cp .env.example .env
```

Edit `backend/.env` and add your OpenAI API key:
```env
PORT=5000
JWT_SECRET=your-jwt-secret-here
OPENAI_API_KEY=your-openai-api-key-here
```

### Getting an OpenAI API Key

1. Go to https://platform.openai.com/signup
2. Create an account or sign in
3. Navigate to API Keys section
4. Click "Create new secret key"
5. Copy the key and paste it in `backend/.env`
6. Add billing information at https://platform.openai.com/account/billing

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

2. Start the frontend (in a new terminal):
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5174
```

The backend API will be running on `http://localhost:5000`

## Project Structure

```
RESUME-BUILDER/
├── backend/
│   ├── routes/
│   │   ├── auth.js
│   │   └── resume.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeBuilder.jsx
│   │   │   └── templates/
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## AI Features

- **AI Summary Generator**: Generates professional summaries based on your role and skills
- **AI Link Extractor**: Extracts GitHub, LinkedIn, and website URLs from text
- **ATS Optimization**: Analyzes resume against job descriptions
- **AI Chat Feedback**: Provides real-time suggestions for improvements

## Technologies Used

### Frontend
- React 19
- Vite
- Tailwind CSS
- html2canvas & jsPDF
- Axios

### Backend
- Node.js
- Express
- OpenAI API
- Puppeteer
- JWT Authentication

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
