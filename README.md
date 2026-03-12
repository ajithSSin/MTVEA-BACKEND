# MTVEA National Conference 

#Backend

Backend API for the **MTVEA National Conference Website** built using **Node.js, Express.js, and MongoDB**.
This backend handles **admin authentication and conference registration management**.

---

# 📌 Project Overview

This backend service provides:

* 🔐 **Admin authentication using JWT**
* 🗄 **MongoDB database integration**
* 🧾 **Conference registration management**
* ⚡ **REST API for frontend communication**
* 🛡 **Secure password hashing using bcrypt**

The backend is designed using **MVC architecture** for maintainability and scalability.

---

# 🛠 Tech Stack

| Technology | Purpose                       |
| ---------- | ----------------------------- |
| Node.js    | Runtime environment           |
| Express.js | Backend framework             |
| MongoDB    | Database                      |
| Mongoose   | MongoDB object modeling       |
| JWT        | Authentication                |
| bcrypt     | Password hashing              |
| dotenv     | Environment configuration     |
| CORS       | Cross-origin resource sharing |

---

# 📂 Project Structure

```
backend
│
├── config
│   └── db.js
│
├── controllers
│   └── authController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   └── Admin.js
│
├── routes
│   └── authRoutes.js
│
├── utils
│   └── createAdmin.js
│
├── .env
├── index.js
└── package.json
```

---

# 📁 Folder Explanation

| Folder          | Description                            |
| --------------- | -------------------------------------- |
| **config**      | Database connection setup              |
| **controllers** | Business logic for APIs                |
| **middleware**  | Authentication middleware              |
| **models**      | MongoDB schemas                        |
| **routes**      | API route definitions                  |
| **utils**       | Utility scripts (admin initialization) |

---

# ⚙️ Environment Variables

Create a `.env` file in the root directory.

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/adminDB
JWT_SECRET=your_secret_key

ADMIN_ID=admin@email.com
ADMIN_PASSWORD=Password@1
```

---

# 🚀 Installation

Clone the repository

```
git clone https://github.com/yourusername/mtvea-backend.git
```

Navigate into the project

```
cd mtvea-backend
```

Install dependencies

```
npm install
```

Start the server

```
npm start
```

---

# 🔑 Admin Initialization

When the server starts:

1. The backend checks if the **admin already exists in the database**
2. If not found, it **automatically creates the default admin**

This removes the need to run a manual seed script.

---

# 🔐 Authentication Flow

```
Client Login
     │
     ▼
POST /api/auth/login
     │
     ▼
Server validates credentials
     │
     ▼
JWT Token generated
     │
     ▼
Token returned to client
```

The token is used for accessing **protected routes**.

---

# 📡 API Endpoints

## Admin Login

```
POST /api/auth/login
```

### Request Body

```json
{
  "email": "admin@email.com",
  "password": "Password@1"
}
```

### Response

```json
{
  "message": "Login Successful",
  "token": "JWT_TOKEN"
}
```

---

# 🛡 Security Features

* Passwords hashed using **bcrypt**
* Authentication using **JWT tokens**
* Environment variables using **dotenv**
* Protected routes via middleware

---

# 🔮 Future Improvements

* Conference registration APIs
* Admin dashboard APIs
* File upload for documents
* Email confirmation system
* Payment gateway integration

---

# 👨‍💻 Author

**Ajith S S**

GitHub:
https://github.com/ajithSSin

---

