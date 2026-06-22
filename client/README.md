# ⚡ BLUE EAGLE — Esports Tournament & Athlete Management Platform

A full-stack esports player registration and tournament management platform with a premium cyberpunk / FUT-inspired HUD UI.

## ✨ Features

- 🔐 **Auth System** — Register, Login, OTP Verification, Forgot/Reset Password
- 🎮 **Tournament Matchmaking** — Browse active battlegrounds, join match lobbies via Razorpay buy-ins, view podium leaderboards
- 📋 **Player Dashboard** — Track registered tournaments, certificates, and player profile
- 🏆 **Hall of Fame** — Trophy cabinet with verified champion medals & accolade chronicles
- 🛡️ **Admin War Room** — Full CRUD for Tournaments, Players, Coaches, and Payment Ledger
- 💳 **Razorpay Integration** — Secure payment gateway for match lobby entry fees
- 📧 **Email Notifications** — Automated emails on payment/registration success
- 📜 **Certificate System** — Generate & verify esports achievement certificates

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TailwindCSS v4 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcrypt |
| Payments | Razorpay |
| Email | Nodemailer |
| Icons | Lucide React |

## 📁 Project Structure

```
blue-eagle/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── admin/       # Admin war room dashboard
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── DashboardHome.jsx
│   │   │   ├── ManageCompetitions.jsx
│   │   │   ├── ManageAthletes.jsx
│   │   │   ├── ManageCoaches.jsx
│   │   │   └── ManagePayments.jsx
│   │   ├── components/  # Shared UI components
│   │   ├── pages/
│   │   │   ├── auth/    # Public pages (Home, About, Competitions, Achievements...)
│   │   │   └── ...      # Protected player pages (Dashboard, My Competitions...)
│   │   └── App.jsx      # Route definitions
│   └── backend/         # Express.js API server
│       ├── controllers/ # Business logic
│       ├── models/      # Mongoose schemas
│       ├── routes/      # API route definitions
│       └── middleware/  # JWT auth middleware
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account
- Razorpay account (test keys work fine)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/blue-eagle-esports.git
cd blue-eagle-esports
```

### 2. Setup Backend
```bash
cd client/backend
cp .env.example .env
# Fill in your credentials in .env
npm install
node server.js
```

### 3. Setup Frontend
```bash
cd client
cp .env.example .env
# Fill in your Razorpay test key
npm install
npm run dev
```

### 4. Environment Variables

**Backend** (`client/backend/.env`):
```env
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/blueeagle
JWT_SECRET=your_super_secret_key
PORT=5000
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_key_secret
```

**Frontend** (`client/.env`):
```env
VITE_RAZORPAY_KEY_ID=rzp_test_...
```

## 🔒 Security Notes

- Never commit `.env` files — they are gitignored by default
- Use Gmail **App Passwords** (not your real Gmail password) for email
- Always use Razorpay **test** keys during development

## 🎮 UI Highlights

- Cyberpunk / FUT-inspired dark HUD with neon cyan & volt accents
- Cyber-grid backgrounds, CRT scanline overlays, slanted HUD clip-paths
- Animated podium with 1st / 2nd / 3rd place trophy showcase
- Razorpay payment modal with match lobby join flow
- Admin war room with financial telemetry ledger & export CSV
- Smooth glassmorphism cards with hover micro-animations

## 🗺️ Page Routes

| Route | Description |
|-------|-------------|
| `/` | Home — Hero landing |
| `/competitions` | Battlegrounds — Active & completed tournaments |
| `/achievements` | Hall of Fame — Trophy cabinet |
| `/athletes` | Player roster |
| `/coaches` | Coach roster |
| `/dashboard` | Player dashboard (protected) |
| `/my-competitions` | My match lobbies (protected) |
| `/my-certificates` | My certificates (protected) |
| `/admin` | Admin war room (admin only) |

## 📄 License

MIT License — feel free to fork and build your own esports platform on top of this.
