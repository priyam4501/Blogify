BLOG MANAGEMENT SYSTEM – PROJECT NOTES
=====================================

Project Overview
----------------
This project is a full-stack Blog Management System where users can:
- Register and login securely
- Create, read, update, and delete blogs
- Access blogs only when authenticated

The project follows a clean separation of concerns:
- Frontend → User Interface & User Experience
- Backend → Business logic, security, APIs
- Database → Persistent storage
- JWT → Authentication & authorization

This project uses modern industry practices such as stateless authentication,
protected routes, REST APIs, and role-based access control.

--------------------------------------------------
FRONTEND CONCEPTS (React)
--------------------------------------------------

1. React (Why React?)
--------------------
React is used to build a component-based user interface.
Instead of loading new pages from the server, React updates only the required
parts of the UI, making the application fast and responsive.

Benefits:
- Reusable components
- Better performance using virtual DOM
- Clean separation of UI and logic

--------------------------------------------------

2. Component-Based Architecture
-------------------------------
Each UI part is broken into reusable components such as:
- Navbar
- BlogCard
- Login
- Register
- Dashboard
- CreateBlog
- EditBlog

Why this approach?
- Improves code readability
- Easy maintenance
- Easy testing
- Reusability across pages

--------------------------------------------------

3. React Router (Routing)
------------------------
React Router is used for client-side routing.

Examples:
- /login
- /register
- /
- /create
- /edit/:id

Why React Router?
- No page reloads
- Smooth navigation
- Enables protected routes
- Supports dynamic routing

--------------------------------------------------

4. ProtectedRoute
-----------------
ProtectedRoute is a custom wrapper component that checks
whether the user is authenticated.

How it works:
- If user is logged in → allow access
- If not logged in → redirect to /login

Why it is needed?
- Prevents unauthorized users from accessing private pages
- Adds frontend-level security
- Improves user experience

--------------------------------------------------

5. Context API (AuthProvider)
-----------------------------
Context API is used to manage authentication globally.

What it stores:
- Logged-in user information
- JWT token
- login() and logout() functions

Why Context API?
- Avoids prop drilling
- Centralized authentication logic
- Any component can access auth state

--------------------------------------------------

6. useAuth (Custom Hook)
-----------------------
useAuth is a custom hook that wraps useContext(AuthContext).

Why use it?
- Cleaner code
- Safer access to auth data
- Ensures hook is used inside AuthProvider only

--------------------------------------------------

7. Axios (API Communication)
---------------------------
Axios is used to communicate with backend APIs.

Why Axios?
- Cleaner syntax than fetch
- Interceptors support
- Automatic JSON parsing
- Centralized error handling

--------------------------------------------------

8. Axios Interceptor (JWT Handling)
----------------------------------
JWT token is automatically added to every request header.

Header format:
Authorization: Bearer <token>

Why this is important?
- Backend can authenticate the user
- No need to manually pass token every time
- Secure communication

--------------------------------------------------

9. React Hook Form
-----------------
Used to manage forms such as login, register, create blog, edit blog.

Why React Hook Form?
- Better performance
- Minimal re-renders
- Built-in validation
- Cleaner code than controlled components

--------------------------------------------------

10. Toast Notifications
----------------------
react-toastify is used for showing feedback.

Examples:
- Login success
- Login failure
- Blog created
- Blog deleted

Why toasts?
- Better UX
- Non-blocking feedback
- Clear user communication

--------------------------------------------------
BACKEND CONCEPTS (Spring Boot)
--------------------------------------------------

1. Spring Boot
--------------
Spring Boot is used to build REST APIs quickly.

Why Spring Boot?
- Auto-configuration
- Embedded Tomcat
- Production-ready
- Easy dependency management

--------------------------------------------------

2. REST API Architecture
------------------------
The backend follows REST principles.

HTTP Methods:
- POST → Create
- GET → Read
- PUT → Update
- DELETE → Delete

Why REST?
- Standardized
- Scalable
- Easy frontend-backend integration

--------------------------------------------------

3. Controller Layer
-------------------
Controllers handle HTTP requests and responses.

Responsibilities:
- Accept request data
- Call service methods
- Return responses

Why controllers?
- Keeps API layer clean
- Separates request handling from business logic

--------------------------------------------------

4. Service Layer
----------------
Contains core business logic.

Examples:
- User authentication
- Blog creation logic
- Blog ownership validation

Why service layer?
- Reusable logic
- Clean architecture
- Easy testing

--------------------------------------------------

5. Repository Layer (JPA)
-------------------------
Repositories interact with the database using JPA.

Why JPA?
- No SQL boilerplate
- Object-relational mapping
- Faster development

--------------------------------------------------

6. Entity Classes
-----------------
Entities represent database tables.

User Entity:
- id
- name
- email
- password

Blog Entity:
- id
- title
- content
- user (Many-to-One)

Why entities?
- Maps Java objects to database tables
- Simplifies persistence

--------------------------------------------------

7. Database (MySQL)
------------------
MySQL is used as a relational database.

Why MySQL?
- Reliable
- Widely used
- ACID compliant
- Good performance

--------------------------------------------------
AUTHENTICATION & SECURITY
--------------------------------------------------

1. Password Encryption
---------------------
Passwords are encrypted using PasswordEncoder (BCrypt).

Why encryption?
- Plain-text passwords are unsafe
- Protects user credentials
- Industry best practice

--------------------------------------------------

2. JWT (JSON Web Token)
----------------------
JWT is used for stateless authentication.

Token contains:
- User identity
- Issued time
- Expiration time

Why JWT?
- Stateless (no session storage)
- Scalable
- Faster authentication
- Suitable for REST APIs

--------------------------------------------------

3. JwtUtil
----------
Responsible for:
- Generating JWT token
- Validating token
- Extracting username

Why JwtUtil?
- Centralized JWT logic
- Clean code
- Reusability

--------------------------------------------------

4. JwtFilter
------------
A custom Spring Security filter.

What it does:
- Intercepts every request
- Reads Authorization header
- Validates JWT
- Sets authentication context

Why JwtFilter?
- Ensures only authenticated users access protected APIs
- Works before controller execution
- Core security component

--------------------------------------------------

5. SecurityConfig
-----------------
Configures Spring Security behavior.

Key configurations:
- Disable CSRF
- Allow public routes (/auth/**)
- Protect private routes (/blogs/**)
- Register JwtFilter
- Stateless session management

Why SecurityConfig?
- Controls application security rules
- Prevents unauthorized access
- Enables JWT-based authentication

--------------------------------------------------
REQUEST FLOW (END TO END)
--------------------------------------------------

1. User logs in
2. Backend validates credentials
3. JWT token is generated
4. Token sent to frontend
5. Token stored in localStorage
6. Token attached to every request
7. JwtFilter validates token
8. Access granted

--------------------------------------------------
WHY THIS PROJECT IS INTERVIEW READY
--------------------------------------------------

- Uses real-world authentication
- Follows clean architecture
- Demonstrates frontend-backend integration
- Shows understanding of security
- Implements industry standards

--------------------------------------------------
END OF NOTES
--------------------------------------------------
