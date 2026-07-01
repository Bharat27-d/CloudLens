# ☁️ CloudWise

**Intelligent Cloud Infrastructure Management Platform**

A full-stack web application for monitoring, managing, and optimizing cloud infrastructure resources with real-time insights and cost intelligence.

---

## 🏗️ Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | React 19 + Vite 8                   |
| Styling    | Tailwind CSS v4                     |
| Backend    | Node.js + Express 5                 |
| Database   | PostgreSQL                          |
| Auth       | JWT (jsonwebtoken + bcryptjs)       |
| HTTP       | Axios (frontend) + CORS (backend)  |
| Security   | Helmet + express-rate-limit         |
| Logging    | Morgan (HTTP) + Custom Logger       |

---

## 📁 Project Structure

```
CloudWise/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # PostgreSQL connection pool
│   │   │   └── initDb.js          # Database initialization script
│   │   ├── controllers/           # Route controllers (business logic)
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT authentication & authorization
│   │   │   └── errorHandler.js    # Global error handling
│   │   ├── models/                # Database models
│   │   ├── routes/
│   │   │   ├── index.js           # Route aggregator
│   │   │   └── health.js          # Health check endpoint
│   │   ├── services/              # Business logic services
│   │   ├── utils/
│   │   │   ├── AppError.js        # Custom error class
│   │   │   └── logger.js          # Color-coded console logger
│   │   ├── app.js                 # Express app configuration
│   │   └── server.js              # Server entry point
│   ├── .env                       # Environment variables (git-ignored)
│   ├── .env.example               # Env template for developers
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js          # Axios API client with interceptors
│   │   ├── components/
│   │   │   └── Layout.jsx         # Main layout with sidebar
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx      # Dashboard page
│   │   │   └── Placeholder.jsx    # Coming Soon pages
│   │   ├── App.jsx                # App root with routing
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles + Tailwind
│   ├── .env                       # Frontend env variables
│   ├── index.html                 # HTML template
│   ├── vite.config.js             # Vite + Tailwind + API proxy
│   └── package.json
│
└── README.md                      # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- **PostgreSQL** ≥ 14.x

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CloudWise
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Initialize database tables
npm run db:init

# Start development server (with hot reload)
npm run dev
```

The backend API will be available at **http://localhost:5000**

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at **http://localhost:5173**

---

## 🗄️ Database Setup

### Create the PostgreSQL database:

```sql
CREATE DATABASE cloudwise;
```

### Update your `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cloudwise
DB_USER=postgres
DB_PASSWORD=your_password
```

### Run the initialization script:

```bash
cd backend
npm run db:init
```

This creates the following tables:
- **users** — User accounts with roles and timestamps
- **audit_logs** — Action audit trail with JSONB details

---

## 📡 API Endpoints

| Method | Endpoint       | Description          | Auth |
| ------ | -------------- | -------------------- | ---- |
| GET    | `/`            | API status message   | ❌   |
| GET    | `/api/health`  | Health check + uptime| ❌   |

> More endpoints will be added as features are implemented.

---

## 🔧 Available Scripts

### Backend

| Script           | Description                          |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Start with nodemon (auto-restart)    |
| `npm start`      | Start production server              |
| `npm run db:init`| Initialize database tables           |

### Frontend

| Script           | Description                          |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Start Vite dev server                |
| `npm run build`  | Build for production                 |
| `npm run preview`| Preview production build             |
| `npm run lint`   | Run ESLint                           |

---

## 🔒 Security Features

- **Helmet** — Sets secure HTTP headers
- **CORS** — Configured for frontend origin only
- **Rate Limiting** — 100 requests per 15 minutes per IP
- **JWT Auth** — Token-based authentication middleware
- **Role-Based Access** — Authorization middleware factory
- **Bcrypt** — Password hashing with bcryptjs
- **Input Validation** — Request body size limits

---

## 🛠️ Environment Variables

### Backend (`.env`)

| Variable        | Description                | Default               |
| --------------- | -------------------------- | --------------------- |
| `NODE_ENV`      | Environment mode           | `development`         |
| `PORT`          | Server port                | `5000`                |
| `DB_HOST`       | PostgreSQL host            | `localhost`           |
| `DB_PORT`       | PostgreSQL port            | `5432`                |
| `DB_NAME`       | Database name              | `cloudwise`           |
| `DB_USER`       | Database user              | `postgres`            |
| `DB_PASSWORD`   | Database password          | —                     |
| `JWT_SECRET`    | JWT signing secret         | —                     |
| `JWT_EXPIRES_IN`| Token expiration           | `24h`                 |
| `CORS_ORIGIN`   | Allowed frontend origin    | `http://localhost:5173`|
| `LOG_LEVEL`     | Morgan log format          | `dev`                 |

### Frontend (`.env`)

| Variable         | Description            | Default                       |
| ---------------- | ---------------------- | ----------------------------- |
| `VITE_API_URL`   | Backend API base URL   | `http://localhost:5000/api`   |
| `VITE_APP_NAME`  | Application name       | `CloudWise`                   |

---

## 📋 Roadmap

- [ ] User authentication (register/login/logout)
- [ ] Cloud resource inventory management
- [ ] Real-time monitoring dashboards
- [ ] Cost analytics and optimization
- [ ] Alert management system
- [ ] Multi-cloud provider support (AWS, Azure, GCP)
- [ ] Role-based access control (RBAC)
- [ ] Audit logging dashboard

---

## 📝 License

ISC
