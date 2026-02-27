# 🎬 Netflix Clone App with Authentication

A full-stack, production-ready Netflix clone application built with React, Node.js, Express, and PostgreSQL. It features robust user authentication, responsive design, and dynamic movie data fetching, structured following industry-standard practices.

## 🚀 Features

### Frontend (Client)
- **Modern UI/UX:** Responsive and visually appealing design inspired by Netflix, styled with TailwindCSS.
- **Dynamic Content:** Fetches and displays multiple categories of movies (e.g., Upcoming, Horror, Trending) via the **TMDB API**.
- **Interactive Components:** Interactive movie rows with click-to-play functionality, updating the Hero section with the selected title.
- **Client-Side Routing:** Seamless navigation using React Router DOM.
- **Protected Routes:** Ensure that only authenticated users can access the main dashboard and movie content.

### Backend (Server)
- **Stateless Authentication Architecture:** Secure JWT-based authentication flow.
- **Password Security:** Hashes user passwords using `bcryptjs` before storing them in the database.
- **PostgreSQL Integration:** Reliable data persistence connected via the `pg` package to a PostgreSQL database hosted on **Aiven**. Database management and scripting are handled using **DBeaver**.
- **RESTful API:** Clean and modular Express routes handling authentication and user-related operations.
- **CORS & Environment Variables:** Configured for cross-origin resource sharing and secure handling of sensitive keys using `dotenv`.

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- Tailwind CSS
- React Router DOM
- Axios for API requests
- React Icons
- **TMDB API** (Movie Data Source)

**Backend:**
- Node.js & Express.js
- PostgreSQL cloud database on **Aiven**
- **DBeaver** (Database Management)
-**TMDB API** for dynamic movie data fetching
- JSON Web Tokens (jsonwebtoken)
- bcryptjs
- CORS & dotenv

## 📂 Project Structure

```text
Netflix Movie app with Authentication/
├── backend/               # Node.js/Express Server
│   ├── config/            # Database and environment configurations
│   ├── controllers/       # API route logic and handlers
│   ├── middleware/        # Custom middlewares (e.g., Auth verification)
│   ├── models/            # Database queries and schema definitions
│   ├── routes/            # Express route definitions (e.g., authRoutes.js)
│   ├── .env               # Backend environment variables
│   └── server.js          # Main backend entry point
├── frontend/              # React/Vite Client
│   ├── public/            # Static assets
│   ├── src/               # React components, pages, and context
│   │   ├── ...
│   │   └── App.jsx        # Root React component
│   ├── .env               # Client-side environment variables
│   ├── tailwind.config.js # Tailwind CSS configuration
│   └── package.json       # Frontend dependencies
├── database_schema.sql    # SQL scripts to initialize the PostgreSQL schema
└── README.md              # Project documentation
```

## ⚙️ Local Setup Instructions

Follow these steps to get the application running locally.

### 1. Go to the project directory
```bash
cd "Netflix Movie app with Authentication"
```

### 2. Database Configuration
1. Ensure you have a PostgreSQL instance running.
2. Use the provided `database_schema.sql` file in the root directory to create the necessary database tables (e.g., `Users`).

### 3. Backend Setup
```bash
cd backend
npm install
```
- Verify the `.env` file in the `backend` directory contains your database details and JWT secret:
```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret_key
```
- Start the backend server:
```bash
npm run dev
```

### 4. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```
- Ensure the API configuration matches your backend URL. Start the React development server:
```bash
npm run dev
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is open-source and available under the ISC License.
