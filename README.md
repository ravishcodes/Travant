# 🚛 Travant — Smart Logistics Platform

**Connecting truck owners and customers through intelligent logistics and shared transportation capacity.**

Travant is a full-stack logistics platform designed to optimize unused truck space and make goods transportation more accessible and affordable. It connects truck owners who have available vehicle capacity with customers looking to transport goods along compatible routes.

Built using **React, Node.js, Express, MongoDB, and Tailwind CSS**, Travant provides a platform for publishing rides, searching available transportation, managing bookings, and communicating with other users.


<p align="center">
  <strong>Full-Stack Web Application</strong><br>
  React • Node.js • Express • MongoDB • Tailwind CSS
</p>

---

## 📌 Project Overview

Traditional goods transportation can involve unused truck capacity, inefficient vehicle utilization, and high delivery costs.

Travant explores a shared-capacity logistics model where truck owners can publish available transportation space and customers can find suitable rides for their goods.

The platform provides two primary user workflows:

- **Truck Owners:** Publish available rides, specify routes and vehicle capacity, and manage customer booking requests.
- **Customers:** Search for transportation, compare available rides, book space, and communicate with truck owners.

The goal is to improve vehicle utilization while providing a convenient transportation marketplace.

## ✨ Key Features

### 1. User Authentication

- User registration and login.
- Email and phone-based authentication options.
- Password-based authentication.
- OTP verification workflow.
- JWT-based authentication.
- Protected routes and authenticated user sessions.

### 2. User Profile Management

- Profile creation and management.
- Personal information management.
- Location information.
- Profile updates.

### 3. Ride Publishing

- Publish available truck rides.
- Specify pickup and destination locations.
- Select travel date.
- Specify available vehicle capacity.
- Provide vehicle information.

### 4. Ride Search and Discovery

- Search available transportation options.
- Filter rides using source and destination.
- View matching ride information.
- View ride details and available capacity.
- Map-oriented search interface.

### 5. Booking Management

- Book available transportation space.
- Manage booking requests.
- Approve or reject booking requests as a truck owner.
- Track published and booked rides.
- View booking status.

### 6. Real-Time Communication

- Chat functionality between users.
- Room-based messaging using Socket.IO.
- Message storage using MongoDB.
- Real-time message delivery.
- Ride approval status notifications through socket events.

### 7. Interactive User Interface

- Animated truck splash screen.
- React-based component architecture.
- Tailwind CSS styling.
- Responsive interface design.
- Slide-based application navigation.

## 🏗️ System Architecture

```text
                  USER
                   |
                   v
             React Frontend
             (Tailwind CSS)
                   |
          ---------------------
          |         |         |
          v         v         v
      Auth API   Rides API   Chat API
          |         |         |
          ---------------------
                   |
                   v
             Express Server
                Node.js
                   |
          ---------------------
          |         |         |
          v         v         v
       MongoDB   JWT Auth   Socket.IO
          |
          v
    Persistent Storage
          |
    -------------------
    |        |        |
   Users    Rides   Messages
```

The application uses REST APIs for its main operations and Socket.IO for real-time communication.

## 🛠️ Technology Stack

| Category                | Technology              |
| ----------------------- | ----------------------- |
| Frontend                | React.js                |
| Styling                 | Tailwind CSS            |
| Backend                 | Node.js                 |
| Backend Framework       | Express.js              |
| Database                | MongoDB                 |
| ODM                     | Mongoose                |
| Authentication          | JWT                     |
| Password Security       | bcryptjs                |
| Real-Time Communication | Socket.IO               |
| API Communication       | Axios                   |
| Maps Integration        | Google Maps API package |
| Email                   | Nodemailer              |
| SMS / OTP               | Twilio                  |
| Version Control         | Git and GitHub          |

## 📱 Application Workflow

```text
             Animated Splash Screen
                       |
                       v
                Login / Signup
                       |
                       v
                 User Profile
                       |
                       v
                   Dashboard
                       |
          ---------------------------
          |                         |
          v                         v
      Truck Owner                Customer
          |                         |
          v                         v
     Publish Ride               Search Rides
          |                         |
          v                         v
    Set Route & Space          View Available Rides
          |                         |
          |                         v
          |                    Select Ride
          |                         |
          |                         v
          |                    Book Space
          |                         |
          v                         v
     Manage Bookings <------ Booking Request
          |
          v
    Approve / Reject
          |
          v
      User Chat
          |
          v
    Booking Updates
```

## 🗄️ Database Design

Travant uses MongoDB for persistent application data.

| Collection | Stored Information                                                         |
| ---------- | -------------------------------------------------------------------------- |
| Users      | Name, email, phone, date of birth, location and authentication information |
| Rides      | Routes, travel dates, vehicle capacity and booking information             |
| Messages   | Chat messages, rooms and sender information                                |

**Browser storage:** JWT authentication tokens are stored in browser localStorage using the key `travant_token`.

**Location:** Browser geolocation can be used to obtain user location, subject to user permission.

## 📂 Project Structure

```text
Travant/
│
├── travant/
│   │
│   ├── server/
│   │   ├── index.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Ride.js
│   │   │   └── Message.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── rides.js
│   │   │   ├── user.js
│   │   │   └── chat.js
│   │   │
│   │   └── middleware/
│   │       └── auth.js
│   │
│   ├── client/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── App.jsx
│   │   │   ├── index.js
│   │   │   ├── index.css
│   │   │   ├── context/
│   │   │   │   └── AuthContext.jsx
│   │   │   └── components/
│   │   │       ├── Splash/
│   │   │       ├── Auth/
│   │   │       ├── Dashboard/
│   │   │       ├── Rides/
│   │   │       ├── Profile/
│   │   │       └── Chat/
│   │   │
│   │   ├── tailwind.config.js
│   │   └── postcss.config.js
│   │
│   ├── .env.example
│   └── package.json
│
├── assets/
│   └── travant-dashboard.png
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── .gitignore
├── LICENSE
├── SECURITY.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 18 or later.
- npm.
- MongoDB local installation or MongoDB Atlas account.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/ravishcodes/Travant.git

cd Travant/travant
```

### 2. Install Dependencies

```bash
npm run install-all
```

This installs the root backend dependencies and the frontend dependencies.

### 3. Configure Environment Variables

Create a `.env` file inside the `travant/` directory.

Use `.env.example` as the configuration reference.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password

TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

Only configure the credentials for integrations you actually use. Never commit `.env` or real credentials.

### 4. Start the Application

```bash
npm run dev
```

The development scripts start:

| Component       | Local URL                                      |
| --------------- | ---------------------------------------------- |
| React Frontend  | [http://localhost:3000](http://localhost:3000) |
| Express Backend | [http://localhost:5000](http://localhost:5000) |

Open the frontend URL in your browser.

### 5. Add Application Logo

Place the application logo at:

```text
client/public/logo.png
```

## 🔌 API Endpoints

The Express backend exposes the following REST API routes.

### Authentication

| Method | Endpoint               | Description         |
| ------ | ---------------------- | ------------------- |
| POST   | `/api/auth/register`   | Register a new user |
| POST   | `/api/auth/login`      | Authenticate a user |
| POST   | `/api/auth/send-otp`   | Send phone OTP      |
| POST   | `/api/auth/verify-otp` | Verify phone OTP    |

### User Management

| Method | Endpoint            | Description           |
| ------ | ------------------- | --------------------- |
| GET    | `/api/user/me`      | Retrieve current user |
| PUT    | `/api/user/profile` | Update user profile   |

### Ride Management

| Method | Endpoint                      | Description                         |
| ------ | ----------------------------- | ----------------------------------- |
| POST   | `/api/rides`                  | Publish a ride                      |
| GET    | `/api/rides/search?from=&to=` | Search available rides              |
| GET    | `/api/rides/my`               | Retrieve published and booked rides |
| GET    | `/api/rides/:id`              | Retrieve ride details               |
| POST   | `/api/rides/:id/book`         | Book a ride                         |
| PUT    | `/api/rides/:id/booking/:bid` | Approve or reject a booking         |

### Chat

| Method | Endpoint          | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | `/api/chat/:room` | Retrieve room messages |
| POST   | `/api/chat/:room` | Send a chat message    |

### Real-Time Socket Events

| Event                | Description                       |
| -------------------- | --------------------------------- |
| `join_room`          | Join a chat room                  |
| `send_message`       | Send a message to a room          |
| `receive_message`    | Receive a new message             |
| `ride_approved`      | Notify a user about ride approval |
| `ride_status_update` | Receive a booking status update   |

## 🌐 Deployment

The project is currently configured for local development. The recommended cloud deployment architecture is:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The deployment requires production API URLs, CORS configuration, environment variables and Socket.IO origin configuration.

Deployment instructions and configuration will be added after the production deployment is completed.

## 🔐 Security Considerations

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected backend routes.
- Environment-based secret management.
- MongoDB-backed persistent data.
- Authenticated access to user-specific operations.

Security recommendations:

- Use HTTPS in production.
- Never expose database credentials or JWT secrets.
- Validate and sanitize user inputs.
- Configure secure CORS origins.
- Apply authorization checks to booking and ride operations.
- Use rate limiting for authentication and OTP endpoints.
- Avoid storing unnecessary sensitive user information.
- Review authentication and chat authorization before production use.

## 🎨 Color System

| Color         | Hex Code  | Usage                        |
| ------------- | --------- | ---------------------------- |
| Jungle Green  | `#33B668` | Primary buttons and accents  |
| Pine Green    | `#12452B` | Headers and dark backgrounds |
| Deep Navy     | `#0F2D4A` | Text and secondary elements  |
| Light Gray    | `#F5F6FA` | Backgrounds                  |
| Safety Yellow | `#FFD600` | Warnings and alerts          |

## 🚀 Future Improvements

- Production deployment and custom domain.
- Improved route matching and vehicle capacity optimization.
- Advanced ride search and filtering.
- Integrated live Google Maps tracking.
- Enhanced notifications and booking updates.
- Improved user verification.
- Payment gateway integration.
- Administrative dashboard.
- Analytics for truck utilization and transportation efficiency.
- Automated testing and CI/CD workflows.

## ⚠️ Project Status

Travant is currently maintained as a full-stack development project. The application has been run locally; public production deployment is not yet available.

External integrations such as production SMS OTP, email delivery, maps and cloud hosting require their respective credentials and configuration.

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<p align="center">
&#x20; <strong>Travant — Making Every Truck Journey More Efficient.</strong><br>
&#x20; Designed and developed by Ravish Aggarwal.
</p>
