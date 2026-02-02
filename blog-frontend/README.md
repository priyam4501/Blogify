# 📝 Blog Management System (Full Stack Project)

A **full-stack Blog Management System** built using **React (Frontend)** and **Spring Boot (Backend)** with **JWT-based authentication**.  
This project demonstrates real-world authentication, secure APIs, and clean frontend-backend integration.

---

## 🚀 Features

### 🔐 Authentication
- User registration
- User login
- Password encryption using BCrypt
- JWT-based stateless authentication

### 📝 Blog Management
- Create blogs
- View all blogs
- Edit own blogs
- Delete own blogs

### 🔒 Security
- Protected frontend routes
- Secured backend APIs
- JWT validation using filters
- Unauthorized access blocked (403)

### 🎨 User Experience
- Responsive UI with Tailwind CSS
- Form validation using React Hook Form
- Toast notifications for feedback
- Clean and modern dashboard UI

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router DOM
- React Hook Form
- Axios
- Tailwind CSS
- React Toastify

### Backend
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT (JSON Web Token)
- Hibernate
- MySQL

---

## 📂 Project Structure

### Frontend Structure
src/
├── api/
│   ├── axios.js
│   └── blogs.js
├── auth/
│   ├── AuthProvider.jsx
│   └── useAuth.js
├── components/
│   ├── Navbar.jsx
│   └── BlogCard.jsx
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── CreateBlog.jsx
│   └── EditBlog.jsx
├── routes/
│   └── ProtectedRoute.jsx
├── App.jsx
└── main.jsx


### Backend Structure
src/main/java/com/example/blog/
├── config/
│ ├── SecurityConfig.java
│ ├── JwtFilter.java
│ └── JwtUtil.java
├── controller/
│ ├── AuthController.java
│ └── BlogController.java
├── service/
│ ├── AuthService.java
│ └── BlogService.java
├── repository/
│ ├── UserRepository.java
│ └── BlogRepository.java
├── model/
│ ├── User.java
│ └── Blog.java
└── BlogBackendApplication.java

yaml
Copy code

---

## 🔐 JWT Authentication Flow

1. User logs in with email and password
2. Backend validates credentials
3. JWT token is generated
4. Token is returned to frontend
5. Token stored in `localStorage`
6. Axios interceptor attaches token to requests
7. `JwtFilter` validates token on every request
8. Protected APIs are accessed securely

---

## 🔒 Spring Security Overview

- Stateless authentication (no sessions)
- Public endpoints:
  - `/auth/register`
  - `/auth/login`
- Protected endpoints:
  - `/blogs/**`
- JWT validated using a custom filter
- Passwords encrypted using BCryptPasswordEncoder

---

## 🌐 REST API Endpoints

### Authentication APIs
| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |

### Blog APIs (JWT Required)
| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/blogs` | Get all blogs |
| POST | `/blogs` | Create blog |
| PUT | `/blogs/{id}` | Update blog |
| DELETE | `/blogs/{id}` | Delete blog |

---

## 🧪 Testing

### Backend Testing
- Tested using **Postman**
- JWT passed in header:
Authorization: Bearer <your_token_here>

markdown
Copy code

### Frontend Testing
- Tested via browser
- Protected routes validated
- Error handling with toast notifications

---

## ⚙️ Setup Instructions

### Backend Setup
1. Install **Java 17+**
2. Install **MySQL**
3. Create a database
4. Configure `application.properties`
5. Run:
mvn clean install
mvn spring-boot:run

nginx
Copy code
Backend runs on:
http://localhost:8081

yaml
Copy code

---

### Frontend Setup
1. Install **Node.js**
2. Navigate to frontend folder
3. Run:
npm install
npm run dev

nginx
Copy code
Frontend runs on:
http://localhost:5173

yaml
Copy code

---

## 🧠 Key Concepts Used

- RESTful API design
- JWT authentication & authorization
- Spring Security filters
- Context API in React
- Protected routing
- Axios interceptors
- Clean architecture & separation of concerns

---

## 🎯 Interview Highlights

- End-to-end authentication system
- Secure API communication
- Real-world project structure
- Industry best practices
- Full-stack integration

---

## 👨‍💻 Author

**Priyam Singh**  
Java Full Stack Developer  

---

## ⭐ Future Enhancements
- Pagination
- Blog categories
- User profile management
- Role-based access (Admin/User)
- Deployment using Docker / AWS

---

## 📌 License
This project is created for learning and demonstration purposes.