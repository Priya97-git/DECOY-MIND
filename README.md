# 🛡️ DECOY-MIND
### AI-Powered Adaptive Cyber Deception & Intrusion Detection System

## 📌 Project Overview

**DECOY-MIND** is an AI-powered Cyber Deception Platform designed to identify simulated intrusion behaviour and dynamically activate appropriate decoy resources.

The system uses a Machine Learning-based Random Forest Classifier to analyse behavioural patterns, predict potential intrusion intent, and select suitable deception resources.

Unlike traditional fixed-decoy strategies, DECOY-MIND implements an adaptive decoy selection mechanism to provide a more intelligent cyber deception approach.

## 🎯 Project Objectives

- Identify different simulated intrusion behaviours.
- Analyse behavioural patterns using Machine Learning.
- Predict potential attacker intent.
- Dynamically select appropriate decoy resources.
- Compare static and adaptive deception strategies.
- Generate digital forensic investigation reports.
- Monitor system activity through an interactive dashboard.

## ✨ Key Features

1. **AI-Based Intrusion Analysis** – Uses a Random Forest Classifier to analyse behavioural features.
2. **Intent Prediction** – Identifies reconnaissance, credential discovery, database targeting, and file discovery.
3. **Adaptive Decoy Activation** – Selects decoy resources based on predicted intent.
4. **Confidence Score** – Displays the prediction confidence percentage.
5. **Real-Time Simulation Dashboard** – Displays simulated intrusion events and system statistics.
6. **3D Cyber Infrastructure** – Interactive 3D network visualisation.
7. **Static vs Adaptive Comparison** – Evaluates both deception strategies using simulation scenarios.
8. **Event Monitoring** – Maintains simulated intrusion event history during runtime.
9. **Digital Forensic Report** – Generates investigation reports in JSON format.

## 🧠 Machine Learning Algorithm

**Random Forest Classifier**

The model analyses six behavioural features:

- Ports Probed
- Authentication Failures
- Database Queries
- Files Enumerated
- Bytes Requested
- Session Duration

### Intrusion Intent Categories

| Intent | Description |
|---|---|
| Reconnaissance | Network scanning behaviour |
| Credential Discovery | Attempts to discover credentials |
| Database Targeting | Database access activity |
| File Discovery | File enumeration behaviour |

## 🏗️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| UI Development | HTML, CSS, JavaScript |
| 3D Visualisation | Three.js, React Three Fiber |
| Backend | Python, FastAPI |
| Machine Learning | Scikit-learn |
| ML Algorithm | Random Forest |
| API Communication | REST API |
| Build Tool | Vite |

## 📂 Project Structure

```text
DECOY-MIND/
│
├── backend/
│   ├── main.py
│   └── requirements.txt.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation and Execution

### 1. Clone the Repository

```bash
git clone https://github.com/Priya97-git/DECOY-MIND.git
cd DECOY-MIND
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate virtual environment:

**Windows:**

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt.txt
```

Start the backend server:

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal:

```bash
cd DECOY-MIND/frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API home and system information |
| GET | `/api/status` | System status and model information |
| POST | `/api/simulate` | Run intrusion simulation |
| GET | `/api/events` | Retrieve simulation event history |
| GET | `/api/comparison` | Compare static and adaptive strategies |
| GET | `/api/report` | Generate forensic investigation report |

## 📊 Evaluation

The system uses synthetically generated behavioural scenarios for training and testing the Random Forest model.

The static and adaptive deception strategies are compared using controlled simulation results.

**Note:** The reported evaluation metrics are based on synthetic simulation data and should not be interpreted as verified real-world cybersecurity performance.

## 🔐 Security and Research Scope

DECOY-MIND is developed as an AI-based cybersecurity research and educational project. It demonstrates adaptive cyber deception concepts using controlled intrusion simulations.

It is not a production-grade intrusion prevention or network security system.

## 👩‍💻 Author

**Priya K**

Project Name: DECOY-MIND

Project Domain: Artificial Intelligence & Cybersecurity

GitHub: [Priya97-git](https://github.com/Priya97-git)

Project Repository: [DECOY-MIND](https://github.com/Priya97-git/DECOY-MIND)

---

⭐ If you find this project interesting, consider giving it a star!

**© 2026 Priya K. All Rights Reserved.**
