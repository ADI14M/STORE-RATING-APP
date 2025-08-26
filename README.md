# Role-based Store Ratings App

A full-stack web application for managing store ratings with role-based access control. The system supports three types of users: **System Administrator**, **Normal User**, and **Store Owner**. Built using **Nest.js (backend)**, **PostgreSQL (database)**, and **React.js (frontend)**.

---

## 🚀 Features

### 🔹 System Administrator
- Add new stores, normal users, and admin users.
- Dashboard displaying total users, stores, and ratings.
- View lists of stores and users with details:
  - Name, Email, Address, Role, and Store Ratings.
- Apply filters on listings (Name, Email, Address, Role).
- Sorting support for Name and Email.
- Logout functionality.

### 🔹 Normal User
- Signup and login.
- Update password.
- View all registered stores with details:
  - Store Name, Address, Overall Rating, User's Rating.
- Search stores by Name and Address.
- Submit and modify ratings (1–5).
- Logout functionality.

### 🔹 Store Owner
- Login.
- Update password.
- Dashboard with:
  - List of users who rated their store.
  - Store’s average rating.
- Logout functionality.

---

## 🛠️ Tech Stack

### Backend
- **Nest.js** (Express-compatible)
- **PostgreSQL** with **TypeORM**
- JWT-based authentication
- Role-based access control (RBAC)

### Frontend
- **React.js**
- **React Router** for routing
- **Axios** for API communication
- **Tailwind CSS** for styling

### Database
- **PostgreSQL**

---

## 📂 Project Structure

```bash
root/
│── backend/               # Nest.js backend API
│   ├── src/
│   │   ├── auth/          # Authentication & Authorization
│   │   ├── users/         # User management
│   │   ├── stores/        # Store management
│   │   ├── ratings/       # Rating management
│   │   └── main.ts        # App entry point
│   └── ...
│
│── frontend/              # React.js frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page-level components
│   │   ├── services/      # API services
│   │   └── App.js         # Main app component
│   └── ...
│
│── docker-compose.yml     # Docker setup (optional)
│── README.md              # Project documentation
```

---

## ✅ Form Validations
- **Name**: 20–60 characters.
- **Address**: Max 400 characters.
- **Password**: 8–16 characters, must include at least one uppercase letter and one special character.
- **Email**: Standard email format validation.

---

## ⚡ Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/ADI14M/store-ratings-app.git
cd store-ratings-app
```

### 2. Setup Backend
```bash
cd backend
npm install
npm run start:dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start
```

### 4. Database Setup
- Install PostgreSQL
- Create a database `store_ratings`
- Update `.env` file in `backend/` with database credentials:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=yourpassword
DB_NAME=store_ratings
JWT_SECRET=your_secret
```

### 5. Run Migrations
```bash
cd backend
npm run typeorm migration:run
```

---

## 📊 Dashboards
- **Admin**: User/Store statistics, filtering, sorting.
- **Normal User**: Store listing, rating submission.
- **Store Owner**: Store’s average rating and user ratings list.

---

## 🏗️ Best Practices Followed
- Separation of concerns (modular Nest.js + structured React).
- Secure authentication with JWT.
- Centralized error handling.
- Validation with class-validator.
- RESTful API design.

---

## 👨‍💻 Contributors
- Aditya M

---

## 📜 License
This project is licensed under the **MIT License**.
