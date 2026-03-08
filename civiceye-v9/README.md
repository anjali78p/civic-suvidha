# 🏛️ CivicEye v8 — Unified Civic Services KIOSK

> C-DAC SUVIDHA Hackathon Entry | Built for 1.4 Billion Citizens

![CivicEye Banner](https://img.shields.io/badge/CivicEye-v8.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)
![Node](https://img.shields.io/badge/Node-18+-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge)

## 🎯 Problem Statement
Unified Civic Services KIOSK for Indian citizens to file complaints,
pay utility bills, track service requests, and receive real-time
civic advisories — covering Electricity, Gas, Water, Sanitation,
and Municipal services.

## ✨ Features
- 🔐 JWT + Auth0 Authentication with OTP Login
- 🤖 AI Complaint Classification (10 departments, priority 0–99)
- 🔁 Duplicate Detection (Jaccard + GPS 200m dedup)
- 🎤 Voice Complaint Pipeline (Hindi/Hinglish)
- ⏱ SLA Watchdog (auto-escalation T=0, force T+24h)
- 💳 Bills & Payments (UPI/Card/NetBanking/Cash)
- 📡 WebSocket Live Feed (real-time events)
- ⛓ Blockchain Audit Log (tamper-proof)
- 🗺 GIS Heat Map (ward-level complaint density)
- 📵 Offline Kiosk Mode (PWA with sync queue)
- 🌐 Multilingual UI (Hindi, Marathi, Tamil, English)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+

### 1. Clone
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/civiceye-v8.git
cd civiceye-v8
\`\`\`

### 2. Setup Backend
\`\`\`bash
cd backend
cp .env.example .env
# Fill in your credentials
npm install
npm run db:setup
npm run dev
\`\`\`

### 3. Setup Frontend
\`\`\`bash
cd frontend
cp .env.example .env
npm install
npm start
\`\`\`

### 4. Or use Docker
\`\`\`bash
docker-compose up --build
\`\`\`

## 🔑 Demo Accounts
| Role     | Mobile     | Password    |
|----------|------------|-------------|
| Citizen  | 7777777777 | demo@123    |
| Officer  | 9999999999 | officer@123 |
| Admin    | 8888888888 | admin@123   |

## 🏗 Tech Stack
| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18, Tailwind CSS            |
| Backend    | Node.js, Express, Socket.io       |
| Database   | PostgreSQL, Redis                  |
| Auth       | JWT, Auth0, OTP (MSG91)           |
| Payments   | Razorpay / PayU                   |
| AI         | Custom NLP classifier             |
| Blockchain | SHA-256 hash chain                |
| DevOps     | Docker, GitHub Actions            |

## 📡 API Endpoints
54 endpoints across 10 resource groups.
See `/backend/routes/` for full documentation.

## 📄 License
MIT © 2024 CivicEye Team