# 🚛 Travant — Smart Logistics Platform

**Node.js + React + Tailwind CSS**

---

## 📁 Project Structure

```
travant/
├── server/                   ← Node.js + Express backend
│   ├── index.js              ← Main server entry
│   ├── models/
│   │   ├── User.js           ← User schema (MongoDB)
│   │   ├── Ride.js           ← Ride schema
│   │   └── Message.js        ← Chat message schema
│   ├── routes/
│   │   ├── auth.js           ← Register, Login, OTP
│   │   ├── rides.js          ← Publish, Search, Book rides
│   │   ├── user.js           ← Profile management
│   │   └── chat.js           ← Chat messages
│   └── middleware/
│       └── auth.js           ← JWT authentication
│
├── client/                   ← React frontend
│   ├── src/
│   │   ├── App.jsx           ← Page router (slide navigation)
│   │   ├── index.js          ← React entry point
│   │   ├── index.css         ← Tailwind + custom animations
│   │   ├── context/
│   │   │   └── AuthContext.jsx ← Global auth state
│   │   └── components/
│   │       ├── Splash/       ← Animated splash screen
│   │       ├── Auth/         ← Login + Signup + OTP
│   │       ├── Dashboard/    ← Main dashboard
│   │       ├── Rides/        ← Publish, Search, Results, Detail, MyRides
│   │       ├── Profile/      ← User profile
│   │       └── Chat/         ← Real-time chat
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── .env.example              ← Environment variables template
├── package.json              ← Root scripts
└── README.md
```

---

## 🗄️ WHERE DATA IS STORED

| Data | Storage | Location |
|------|---------|----------|
| Users (name, email, phone, DOB, location) | **MongoDB** | `users` collection |
| Rides (routes, space, bookings) | **MongoDB** | `rides` collection |
| Chat messages | **MongoDB** | `messages` collection |
| Auth token | **localStorage** | Browser (key: `travant_token`) |
| GPS location | Browser API | Stored in MongoDB `User.location` |

> **MongoDB** stores everything persistently. Install MongoDB locally or use **MongoDB Atlas** (free cloud).

---

## 🚀 HOW TO RUN

### Step 1 — Prerequisites
- Node.js v18+ → https://nodejs.org
- MongoDB → https://www.mongodb.com/try/download/community (local install)
  OR sign up free at https://cloud.mongodb.com (Atlas)

### Step 2 — Install dependencies
```bash
# In the travant/ root folder:
npm run install-all
```

### Step 3 — Environment variables
```bash
cp .env.example .env
# Edit .env with your values:
# - MONGODB_URI (your MongoDB connection string)
# - JWT_SECRET (any long random string)
# - EMAIL_USER / EMAIL_PASS (for booking confirmation emails)
# - TWILIO_* (for real SMS OTP — optional in dev)
```

### Step 4 — Add your logo
```
Place your logo image at:  client/public/logo.png
```

### Step 5 — Start the app
```bash
npm run dev
```

This starts:
- **Backend** → http://localhost:5000
- **Frontend** → http://localhost:3000

Open http://localhost:3000 in your browser.

---

## 🎨 COLOR SYSTEM

| Color | Hex | Usage |
|-------|-----|-------|
| Jungle Green | `#33B668` | Primary buttons, accents |
| Pine Green | `#12452B` | Dark backgrounds, headers |
| Deep Navy | `#0F2D4A` | Text, secondary actions |
| White / Light Gray | `#F5F6FA` | Page backgrounds |
| Safety Yellow | `#FFD600` | Warnings, alerts |

---

## 📱 APP FLOW

```
Splash (3.5s animated truck)
    ↓
Login / Sign Up
  ├─ Email + Password
  ├─ Phone + Password
  └─ Phone + OTP (SMS via Twilio)
    ↓
Profile Setup (Name, DOB, Location)
    ↓
Dashboard
  ├─ Publish a Ride (Truck Owners)
  │   └─ From, To, Date, Space (kg), Vehicle type
  ├─ Ship Goods (Consumers)
  │   └─ From, To, Date, Goods weight (kg)
  │       └─ Search Results (with map)
  │           └─ Ride Detail → Book → Chat
  ├─ My Rides
  │   ├─ Published rides + Approve/Reject bookings
  │   └─ Booked rides + Status
  └─ Profile (View + Edit)
```

---

## 🔌 API ENDPOINTS

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/auth/register` | Register with email/phone + password |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/send-otp` | Send OTP to phone |
| POST | `/api/auth/verify-otp` | Verify OTP |
| GET  | `/api/user/me` | Get current user |
| PUT  | `/api/user/profile` | Update profile |
| POST | `/api/rides` | Publish a ride |
| GET  | `/api/rides/search?from=&to=` | Search rides |
| GET  | `/api/rides/my` | My published + booked rides |
| GET  | `/api/rides/:id` | Ride details |
| POST | `/api/rides/:id/book` | Book a ride |
| PUT  | `/api/rides/:id/booking/:bid` | Approve/Reject booking |
| GET  | `/api/chat/:room` | Get messages |
| POST | `/api/chat/:room` | Send message |

---

## 💡 OPTIONAL UPGRADES

- **Google Maps**: Replace the SVG map in `SearchResults.jsx` with `@react-google-maps/api`. Add key to `.env` as `REACT_APP_GOOGLE_MAPS_KEY`
- **Twilio SMS**: Fill in Twilio credentials in `.env` and uncomment in `server/routes/auth.js`
- **Email**: Works with Gmail App Password — set `EMAIL_USER` and `EMAIL_PASS`
- **MongoDB Atlas**: Replace `MONGODB_URI` with your Atlas connection string

---

Built with ❤️ for Travant
