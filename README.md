# 📝 Blogify - Blog Management System

A **full-stack Blog Management System** built using **React (Frontend)** and **Spring Boot (Backend)** with **JWT-based authentication**.  
This project demonstrates real-world authentication, secure APIs, and clean frontend-backend integration.

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-brightgreen)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19.2.0-blue)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/JWT-0.11.5-red)](https://jwt.io/)

---

## 🚀 Features

### 🔐 Authentication
- User registration and login
- Password encryption using BCrypt
- JWT-based stateless authentication
- Secure token management

### 📝 Blog Management
- Create, read, update, and delete blogs
- User-specific blog ownership
- View all blogs or individual blog details
- Edit and delete own blogs only

### 🔒 Security
- Protected frontend routes with authentication guards
- Secured backend APIs with JWT validation
- Spring Security integration
- Unauthorized access prevention (403 Forbidden)

### 🎨 User Experience
- Responsive UI with Tailwind CSS
- Form validation using React Hook Form
- Toast notifications for user feedback
- Clean and modern dashboard interface
- Intuitive navigation with React Router

---

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.5** - Framework for building the REST API
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Data access layer
- **JWT (JSON Web Token)** - Stateless authentication
- **MySQL** - Database
- **Lombok** - Reducing boilerplate code
- **Maven** - Dependency management

### Frontend
- **React 19.2.0** - UI library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hook Form** - Form handling and validation
- **Tailwind CSS** - Utility-first CSS framework
- **React Toastify** - Notification system
- **ESLint** - Code linting

---

## 📂 Project Structure

```
BLOGIFY/
├── blog-backend/                 # Spring Boot Backend
│   ├── src/main/java/com/example/blog/
│   │   ├── config/               # Security and JWT configuration
│   │   │   ├── CustomUserDetailsService.java
│   │   │   ├── JwtFilter.java
│   │   │   ├── JwtUtil.java
│   │   │   └── SecurityConfig.java
│   │   ├── controller/           # REST controllers
│   │   │   ├── AuthController.java
│   │   │   └── BlogController.java
│   │   ├── dto/                  # Data Transfer Objects
│   │   │   ├── AuthResponse.java
│   │   │   ├── LoginRequest.java
│   │   │   └── RegisterRequest.java
│   │   ├── entity/               # JPA entities
│   │   │   ├── Blog.java
│   │   │   └── User.java
│   │   ├── exception/            # Custom exceptions
│   │   │   ├── GlobalExceptionHandler.java
│   │   │   ├── ResourceNotFoundException.java
│   │   │   └── UnauthorizedException.java
│   │   ├── repository/           # Data repositories
│   │   │   ├── BlogRepository.java
│   │   │   └── UserRepository.java
│   │   ├── service/              # Business logic services
│   │   │   ├── AuthService.java
│   │   │   └── BlogService.java
│   │   └── BlogBackendApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── application.yaml
│   └── pom.xml                   # Maven configuration
│
├── blog-frontend/                # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                  # API service functions
│   │   │   ├── auth.js
│   │   │   ├── axios.js
│   │   │   ├── blogs.js
│   │   │   └── blogService.js
│   │   ├── auth/                 # Authentication components
│   │   │   ├── AuthProvider.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── useAuth.js
│   │   ├── components/           # Reusable UI components
│   │   │   ├── BlogCard.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/                # Page components
│   │   │   ├── BlogDetails.jsx
│   │   │   ├── CreateBlog.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditBlog.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── routes/               # Routing components
│   │   │   └── ProtectedRoute.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── README.md                     # Project documentation
```

---

## 🔐 Authentication Flow

1. **User Registration/Login**: User provides credentials via frontend
2. **Backend Validation**: Credentials validated against database
3. **JWT Generation**: Upon successful authentication, JWT token is created
4. **Token Storage**: Token stored in browser's localStorage
5. **API Requests**: Axios interceptor attaches token to subsequent requests
6. **Token Validation**: JwtFilter validates token on protected endpoints
7. **Access Granted**: User can access protected resources

---

## 🌐 API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/auth/register` | Register a new user | `{ "name": "string", "email": "string", "password": "string" }` |
| POST | `/auth/login` | Authenticate user | `{ "email": "string", "password": "string" }` |

### Blog Endpoints (JWT Required)
| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/blogs` | Get all blogs | - |
| GET | `/blogs/{id}` | Get blog by ID | - |
| POST | `/blogs` | Create a new blog | `{ "title": "string", "content": "string" }` |
| PUT | `/blogs/{id}` | Update existing blog | `{ "title": "string", "content": "string" }` |
| DELETE | `/blogs/{id}` | Delete blog | - |

**Note**: All blog endpoints require `Authorization: Bearer <jwt_token>` header.

---

## ⚙️ Setup Instructions

### Prerequisites
- **Java 17** or higher
- **Node.js 18** or higher
- **MySQL 8.0** or higher
- **Maven 3.6** or higher

### Backend Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd BLOGIFY/blog-backend
   ```

2. **Configure Database**:
   - Create a MySQL database named `blogify`
   - Update `src/main/resources/application.properties`:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/blogify
     spring.datasource.username=your_username
     spring.datasource.password=your_password
     spring.jpa.hibernate.ddl-auto=update
     ```

3. **Build and Run**:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   Backend will be available at: `http://localhost:8081`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd ../blog-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure API Base URL** (if needed):
   - Update `src/api/axios.js` to match your backend URL

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   Frontend will be available at: `http://localhost:5173`

### Running the Full Application

1. Start the backend first
2. Start the frontend
3. Access the application at `http://localhost:5173`

---

## 🧪 Testing

### Backend Testing
- Use **Postman** or similar tool to test API endpoints
- Include JWT token in Authorization header for protected routes
- Example login request:
  ```json
  POST http://localhost:8081/auth/login
  {
    "email": "user@example.com",
    "password": "password"
  }
  ```

### Frontend Testing
- Test user registration and login flows
- Verify protected routes redirect to login when unauthenticated
- Check blog CRUD operations
- Ensure responsive design on different screen sizes

---

## 🔧 Configuration

### Backend Configuration
- **JWT Secret**: Configure in `application.properties`
- **Database Settings**: Update connection details
- **Security Settings**: Modify `SecurityConfig.java` for custom requirements

### Frontend Configuration
- **API Base URL**: Update in `src/api/axios.js`
- **Styling**: Customize Tailwind CSS in `tailwind.config.js`
- **Routing**: Modify routes in `App.jsx`

---

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file: `mvn clean package`
2. Deploy to your preferred server (e.g., AWS, Heroku, or local Tomcat)
3. Ensure database connectivity in production environment

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy `dist` folder to a static hosting service (e.g., Vercel, Netlify, or AWS S3)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

### Development Guidelines
- Follow Java naming conventions for backend code
- Use functional components and hooks in React
- Write clear, concise commit messages
- Test your changes thoroughly before submitting

---

## 📋 Future Enhancements

- [ ] User profile management
- [ ] Blog categories and tags
- [ ] Comment system for blogs
- [ ] Pagination for blog listings
- [ ] Search functionality
- [ ] Social media sharing
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] File upload for blog images
- [ ] Role-based access control (Admin/User)
- [ ] Blog analytics
- [ ] Dark mode toggle

---

## 🐛 Troubleshooting

### Common Issues
- **Database Connection Error**: Verify MySQL credentials in `application.properties`
- **CORS Issues**: Ensure proper CORS configuration in `SecurityConfig.java`
- **JWT Token Expiration**: Implement token refresh mechanism
- **Build Failures**: Clear Maven cache with `mvn clean`

### Support
- Check the [Issues](https://github.com/your-repo/issues) page for known problems
- Create a new issue for bugs or feature requests

---



*Built with ❤️ for learning and demonstration purposes*
