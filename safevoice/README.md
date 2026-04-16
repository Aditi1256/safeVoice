# SafeVoice 🛡️
### AstroTalk-style Expert Consultation Platform

A full-featured expert consultation app with AI-powered matching, live chat, wallet system, and admin panel.

---

## 📁 FOLDER STRUCTURE

```
safevoice/
├── index.html                  ← Landing page (root entry point)
├── css/
│   └── main.css                ← Design system, all styles
├── js/
│   └── firebase-config.js      ← Firebase config (reference only)
├── pages/
│   ├── auth.html               ← Login / Register (User + Expert + Admin)
│   ├── dashboard.html          ← User dashboard (main app)
│   ├── expert.html             ← Expert panel
│   └── admin.html              ← Admin control panel
├── firestore.rules             ← Firebase security rules
└── README.md                   ← This file
```

---

## 🚀 FEATURES

### 👤 User Features
- Register/Login (Email + Google OAuth)
- **AI Problem Analyzer** (Groq LLaMA 3.3) - describes problem → AI shows category % match
- Browse & filter experts by category
- Connect with expert → real-time chat
- **Pay-per-minute billing** - wallet deducted every 60 seconds
- **Dummy Wallet** - starts with ₹500, add ₹100/200/500/1000
- Session history with duration, cost, status
- User profile management

### 🎓 Expert Features
- Register with professional details, specialties, rate/min, bio
- **Online/Offline toggle** - go live to accept sessions
- View incoming session requests
- Live chat with users
- Dashboard stats: earnings, sessions, rating, talk time
- Earnings breakdown (monthly/total)
- Reviews & ratings display
- Profile editor

### ⚙️ Admin Features
- Overview stats: users, experts, sessions, revenue
- **Expert verification** - approve/reject pending experts
- User management - view all users, ban users
- Session logs
- Revenue analytics (total, platform 20% cut, expert payout 80%)

---

## 🔧 SETUP INSTRUCTIONS

### 1. Firebase Console Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Open project: **safevoice-a27f0**
3. Enable **Authentication**:
   - Email/Password ✅
   - Google ✅
4. Enable **Firestore Database**
5. Go to **Firestore → Rules** and paste contents of `firestore.rules`

### 2. Create Admin User
After registering, go to Firestore → users → find your UID → change `role` to `"admin"`

### 3. Run Locally
Just open `index.html` in a browser (use a local server for best results):
```bash
# Option 1: Python
python -m http.server 8080

# Option 2: VS Code Live Server
# Right-click index.html → Open with Live Server

# Option 3: npx serve
npx serve .
```

Then visit: `http://localhost:8080`

---

## 🔑 CREDENTIALS USED

| Service | Key |
|---------|-----|
| Firebase | Configured in all HTML files |
| Groq AI | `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` |

---

## 💰 WALLET SYSTEM

- Users get ₹500 on signup (dummy credits)
- Quick add: ₹100, ₹200, ₹500, ₹1000
- Deducted: ₹[rate]/min during active sessions
- Transaction history tracked in Firestore

---

## 🤖 AI ANALYSIS FLOW

1. User types problem description
2. Groq LLaMA 3.3 analyzes text
3. Returns % match for each category (relationship, legal, mental health, etc.)
4. Shows top matching experts automatically
5. Expert chat responses also powered by Groq

---

## 📱 PAGES FLOW

```
index.html (landing)
    ↓
pages/auth.html (login/register)
    ↓
pages/dashboard.html  ← Regular users
pages/expert.html     ← Experts  
pages/admin.html      ← Admins
```

---

## 🛡️ SECURITY RULES SUMMARY

- Users can only read/write their own data
- Sessions accessible only to participant user + expert + admin
- Expert verification only by admin
- Admins have full read access

---

Built with: HTML5 + CSS3 + Vanilla JS + Firebase + Groq AI
