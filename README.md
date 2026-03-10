# 🚀 NeuralPrep — Smart Exam Preparation Scheduler

A **Full Stack ML Web Application** that predicts student exam scores and generates personalized, time-optimized study roadmaps.

---

## 📁 Project Structure

```
smart-exam-scheduler/
├── frontend/
│   ├── index.html          # Landing page (particles, animations, typewriter)
│   ├── login.html          # Auth page (optional login + guest mode)
│   ├── planner.html        # Input form (branch, subjects, marks)
│   └── results.html        # Results (chart, roadmap, PDF download)
├── backend/
│   ├── server.js           # Express server
│   ├── routes/
│   │   ├── predict.js      # ML prediction API
│   │   ├── topics.js       # Gemini AI topics API
│   │   └── auth.js         # Login/Signup (session-based)
│   └── ml/
│       └── model.py        # Python LinearRegression model
├── dataset/
│   └── study_planner_dataset.csv
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| ML Model | Python + scikit-learn (LinearRegression) |
| Charts | Chart.js |
| AI Topics | Google Gemini API |
| PDF Export | jsPDF |
| Animations | AOS, CSS Keyframes, Canvas Particles |
| Fonts | Syne + DM Sans (Google Fonts) |

---

## ⚡ Setup & Run

### 1. Install Node.js dependencies
```bash
npm install
```

### 2. Add your dataset
Copy your CSV file to:
```
dataset/study_planner_dataset.csv
```

### 3. (Optional) Set Gemini API Key
```bash
# Windows
set GEMINI_API_KEY=your_api_key_here

# Mac/Linux
export GEMINI_API_KEY=your_api_key_here
```
Get a free API key at: https://aistudio.google.com/

### 4. Install Python dependencies (for ML model)
```bash
pip install pandas scikit-learn numpy
```

### 5. Start the server
```bash
npm start
# OR for development with auto-reload:
npm run dev
```

### 6. Open in browser
```
http://localhost:3000
```

---

## 🌟 Features

### Frontend
- ✨ Animated particle background with connected nodes
- 🌓 Dark/Light theme toggle (persists in localStorage)
- 🖱️ Custom glowing cursor
- ⌨️ Typewriter hero text animation
- 📊 Animated counter stats
- 🃏 3D tilt hover cards
- 📱 Fully responsive design

### Planner
- 🏫 Branch presets: CSE/IT, ECE/EEE, Mechanical, Civil, MBA/MCA, Custom
- ✏️ Fully editable subjects (add, remove, rename)
- 🎚️ Interactive sliders for marks input
- 🤖 AI-powered topic suggestions (Gemini API)
- ➕ Manual topic add/remove with tags

### Results
- 🚨 Alert banner for critical subjects (with shake animation)
- 📊 Animated Chart.js bar chart
- ⏰ Adjustable study time window
- 📅 Smart roadmap with neon glow for critical subjects
- 📄 One-click PDF download

---

## 🧠 ML Model

The prediction model uses **Linear Regression** trained on the study planner dataset:

- **Features**: `Mid_Scaled` (mid exam performance %), `Daily_Scaled` (daily work %)
- **Target**: `Semester_100` (final score out of 100)
- **Difficulty multipliers**: Easy (0.75×), Normal (1.0×), Brutal (1.15×)
- **Fallback**: JavaScript-based prediction if Python is unavailable

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/predict` | Run ML prediction |
| POST | `/api/topics` | Get AI topic suggestions |
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login |

---

## 🎓 For College Submission

This project demonstrates:
1. **Full Stack Development** — Node.js backend + HTML/CSS/JS frontend
2. **Machine Learning Integration** — Python sklearn model served via REST API
3. **API Design** — RESTful endpoints with error handling and fallbacks
4. **AI Integration** — Google Gemini API for intelligent topic suggestions
5. **UX/UI Design** — Professional animations, dark/light themes, responsive layout

---

*Built with ❤️ for smarter exam prep*
