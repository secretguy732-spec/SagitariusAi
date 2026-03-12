# ✦ SagitariusAI

> A full-stack AI chatbot platform with ChatGPT-style UI, Claude-style responses, and your own AI backend.

![SagitariusAI](https://img.shields.io/badge/SagitariusAI-v1.0.0-6c63ff)
![React](https://img.shields.io/badge/React-18-61dafb)
![Firebase](https://img.shields.io/badge/Firebase-10-orange)
![Node.js](https://img.shields.io/badge/Node.js-20-green)

---

## 📁 Struktur Project

```
sagitarius-ai/
├── frontend/              # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/    # UI components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── TypingIndicator.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   └── WelcomeScreen.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   └── ChatPage.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ChatContext.jsx
│   │   └── utils/
│   │       ├── firebase.js
│   │       ├── firestore.js
│   │       └── api.js
│   ├── .env.example
│   └── package.json
│
└── backend/               # Node.js + Express
    ├── server.js
    ├── routes/
    │   ├── chat.js
    │   └── status.js
    ├── controllers/
    │   └── chatController.js
    ├── services/
    │   └── aiService.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Cara Install & Jalankan

### 1. Clone / Download Project

```bash
# Jika pakai git
git clone <repo-url>
cd sagitarius-ai

# Atau ekstrak ZIP yang sudah didownload
```

---

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy .env
cp .env.example .env
```

Edit file `.env`:
```env
AI_API_URL=https://your-ai-api.com/api/ai   # ← Ganti dengan URL API AI kamu
PORT=3000
FRONTEND_URL=http://localhost:5173
```

Jalankan backend:
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Backend berjalan di: `http://localhost:3000`

---

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Copy .env
cp .env.example .env
```

Edit file `.env` (sudah diisi dengan Firebase config kamu):
```env
VITE_API_URL=http://localhost:3000
VITE_FIREBASE_API_KEY=AIzaSyDAObpfVGA9TN4W4xo-MeQvTFwykwRy6sY
VITE_FIREBASE_AUTH_DOMAIN=bionapp-db8f6.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=bionapp-db8f6
# ... (lihat .env.example)
```

Jalankan frontend:
```bash
# Development
npm run dev

# Build untuk production
npm run build
```

Frontend berjalan di: `http://localhost:5173`

---

## 🔧 Setup Firebase

### 1. Enable Authentication
1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih project `bionapp-db8f6`
3. Authentication → Sign-in method → Google → Enable

### 2. Setup Firestore
1. Firestore Database → Create database → Start in test mode
2. Buat rules berikut di **Rules** tab:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /chats/{chatId} {
      allow read, write: if request.auth != null && 
        (resource == null || resource.data.user_id == request.auth.uid);
      allow create: if request.auth != null;
    }
  }
}
```

### 3. Tambahkan Authorized Domains
1. Authentication → Settings → Authorized domains
2. Tambahkan domain production kamu (misal: `sagitarius-ai.vercel.app`)

---

## 🤖 Setup AI API Kamu

Backend memanggil API AI kamu dengan format:

**Request:**
```json
POST https://your-ai-api.com/api/ai
{
  "message": "Hello, how are you?",
  "history": [
    { "role": "user", "content": "Previous message" },
    { "role": "assistant", "content": "Previous reply" }
  ]
}
```

**Response yang diharapkan:**
```json
{
  "reply": "I'm doing great! How can I help you today?"
}
```

> 💡 Format lain yang juga diterima: `{ "response": "..." }`, `{ "message": "..." }`, `{ "text": "..." }`

---

## 🌐 Cara Deploy

### Frontend → Vercel

1. Push frontend ke GitHub
2. Import ke [Vercel](https://vercel.com)
3. Set environment variables di Vercel Dashboard
4. Deploy!

```bash
# Atau pakai Vercel CLI
cd frontend
npm install -g vercel
vercel --prod
```

### Backend → Railway

1. Push backend ke GitHub
2. Buka [Railway](https://railway.app) → New Project → Deploy from GitHub
3. Tambahkan environment variables
4. Deploy!

Atau pakai **Render**:
1. Buka [Render](https://render.com) → New Web Service
2. Connect GitHub repo
3. Set Build Command: `npm install`
4. Set Start Command: `npm start`
5. Tambahkan environment variables

---

## 📡 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/status` | Cek server aktif |
| POST | `/api/chat` | Kirim pesan (regular) |
| POST | `/api/chat/stream` | Kirim pesan (streaming SSE) |

### POST /api/chat
```json
// Request
{ "message": "Hello", "history": [] }

// Response
{ "reply": "Hello! How can I help?", "timestamp": "..." }
```

### POST /api/chat/stream (SSE)
```
event: start
data: {"status":"streaming"}

event: chunk
data: {"text":"Hello"}

event: chunk
data: {" text":"! How"}

event: done
data: {"fullReply":"Hello! How can I help?", "timestamp":"..."}
```

---

## ✨ Fitur

- 🔐 **Google Login** via Firebase Auth
- 💬 **Chat History** tersimpan di Firestore
- ⚡ **Streaming Response** (SSE) — teks muncul smooth
- 🔄 **Regenerate Response**
- 📋 **Copy Response**
- 🗑️ **Delete Chat**
- 🧹 **Clear Active Chat**
- 🌙 **Dark Mode** only
- 📱 **Responsive** (mobile + desktop)
- 🎨 **Framer Motion** animations
- 📝 **Markdown** support dengan syntax highlighting

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, Framer Motion |
| Backend | Node.js, Express.js |
| Auth | Firebase Authentication (Google) |
| Database | Firebase Firestore |
| Styling | TailwindCSS + Custom CSS |
| Markdown | react-markdown + remark-gfm |
| Icons | Lucide React |

---

## ❓ Troubleshooting

**Login Google tidak berfungsi:**
- Pastikan domain sudah ditambahkan di Firebase → Authentication → Settings → Authorized domains

**AI tidak merespons:**
- Cek `AI_API_URL` di backend `.env`
- Pastikan format response API kamu benar (`{ reply: "..." }`)
- Cek console backend untuk error

**CORS error:**
- Set `FRONTEND_URL` di backend `.env` ke URL frontend kamu

**Firestore permission denied:**
- Pastikan Firestore rules sudah diupdate (lihat bagian Setup Firebase)

---

Made with ❤️ — SagitariusAI v1.0.0
