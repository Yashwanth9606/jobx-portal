# Online Job Portal System - Microservices Architecture

## 1. Complete Folder Structure

```text
job-portal-microservices/
│
├── api-gateway/            # Central entry point and request router
│   ├── package.json
│   ├── server.js           # API Proxy routing
│   └── Dockerfile
│
├── user-service/           # Handles Auth & User Management
│   ├── package.json
│   ├── server.js
│   ├── Dockerfile
│   ├── models/User.js
│   ├── controllers/userController.js
│   └── routes/userRoutes.js
│
├── job-service/            # Manages Job Postings
│   ├── package.json
│   ├── server.js
│   ├── Dockerfile
│   ├── models/Job.js
│   ├── controllers/jobController.js
│   └── routes/jobRoutes.js
│
├── application-service/    # Manages Job Applications
│   ├── package.json
│   ├── server.js
│   ├── Dockerfile
│   ├── models/Application.js
│   ├── controllers/applicationController.js
│   └── routes/applicationRoutes.js
│
├── notification-service/   # Handles Email Notifications
│   ├── package.json
│   ├── server.js
│   ├── Dockerfile
│   ├── models/Notification.js
│   ├── controllers/notificationController.js
│   └── routes/notificationRoutes.js
│
├── frontend/               # React + Vite Frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   ├── src/
│   │   ├── api.js          # Unified API caller to Gateway
│   │   ├── App.jsx         # Routing
│   │   └── pages/          # React Pages (Home, Login, Register, JobBoard)
│
└── docker-compose.yml      # Orchestrates all 5 microservices + Frontend + MongoDB
```

## 2. Brief Explanation of Each Microservice

- **API Gateway (Port 5000)**: Serves as the single entry point. It receives all requests from the React frontend and routes them using `http-proxy-middleware` to the correct backend service. It prevents the frontend from needing to know the independent addresses of all microservices.
- **User Service (Port 5001)**: Handles user identity. It provides registration, login, and profile fetching logic. Uses `bcryptjs` for password hashing and issues `JSON Web Tokens (JWT)` for stateless authentication.
- **Job Service (Port 5002)**: Responsible for the core domain. Recruiters can create and delete job listings, while job seekers can view the open vacancies. Stores details like required skills, title, company, and salary.
- **Application Service (Port 5003)**: Tracks the relationship between users and jobs. Job seekers hit this service to submit an application alongside their resume link. Recruiters access it to view applicants and update their status (e.g., Reviewed, Accepted, Rejected).
- **Notification Service (Port 5004)**: An asynchronous-style service that is triggered by other internal services. For example, when an application status changes, the Application Service sends an HTTP request to the Notification Service, which then simulates sending an email/alert.

## 3. Sample API Endpoints (Via Gateway)

**User Service (Mapped at `/api/users`)**
- `POST /api/users/register`: Create a Job Seeker or Recruiter.
- `POST /api/users/login`: Login to receive JWT token.

**Job Service (Mapped at `/api/jobs`)**
- `GET /api/jobs`: Get all available jobs.
- `POST /api/jobs`: Post a new job (Headers: Authorization `Bearer <token>`).

**Application Service (Mapped at `/api/applications`)**
- `POST /api/applications`: Submit a job application.
- `PUT /api/applications/:id`: Update application status (Recruiter only).

**NotificationService (Mapped at `/api/notifications`)**
- `GET /api/notifications/user/:userId`: Get all notifications for a specific user.

## 4. Data Flow Explanation

`Frontend (React)` ➡ `API Gateway` ➡ `Microservice` ➡ `Database`

1. **User interaction**: A candidate clicks "Apply Now" on the frontend.
2. **Frontend Request**: The React app's `api.js` makes a request to `http://localhost:5000/api/applications` (API Gateway) with the JWT attached in the Headers.
3. **Gateway Routing**: The Gateway recognizes the `/api/applications` prefix and transparently forwards the request to the `Application Service` running on port `5003`.
4. **Service Processing**: The `Application Service` intercepts the request, validates the JWT, saves the application to the DB, and makes a direct internal call to the `Notification Service` (on port `5004`) to trigger an alert.
5. **Response Return**: The Application service sends a `201 Created` status back through the Gateway to the Frontend, which then alerts the user.

## 5. Short Project Abstract (For University Submission)

**Project Title**: Microservices-based Online Job Portal System

**Abstract**:
The Online Job Portal is a scalable, distributed web application designed to bridge the gap between job seekers and recruiters. To address the limitations of traditional monolithic architectures (such as rigid scaling and coupled deployments), this project implements a Microservices Architecture using Node.js, Express, React, and MongoDB. The system is decoupled into four independent backend services: User, Job, Application, and Notification, orchestrated through a centralized API Gateway. This segregation ensures that high-traffic domains (like job searching) can scale independently of lower-traffic domains (like user registration). Containerized via Docker Compose, the platform guarantees a consistent execution environment across development and production. The system successfully demonstrates modern enterprise patterns, including JWT-based stateless authentication, inter-service communication, and unified API routing.

## 6. Viva-Ready Explanation of Microservices Usage

**Q: Why did you choose Microservices over a Monolith for this project?**
**A:** "A monolithic job portal bundles user management, job postings, and notifications into one server. If the job search feature experiences heavy traffic, the entire server must be scaled. By separating these into microservices, I can scale only the `Job Service`. Furthermore, if the `Notification Service` crashes, the rest of the application (like applying for jobs) remains fully operational, providing better fault tolerance."

**Q: How do the services communicate with each other?**
**A:** "The React frontend never talks to the microservices directly; it only speaks to the API Gateway. The Gateway uses HTTP Proxying to forward requests. For internal communication (service-to-service), I used synchronous REST calls via `axios`. For instance, when a user applies for a job, the `Application Service` sends a fast HTTP POST to the `Notification Service` to trigger an email."

**Q: How is security and authentication handled across multiple independent services?**
**A:** "I implemented a stateless authentication pattern using JSON Web Tokens (JWT). When a user logs in via the `User Service`, they receive a signed JWT. The frontend attaches this token to all subsequent requests. Because the JWT contains the user's ID and Role, any microservice (like the Job Service) can independently verify the token using a shared secret key, without needing to query the User database again."

**Q: Are they using the same database?**
**A:** "No. Following the Database-per-Service pattern, each microservice connects to its own logical database (e.g., `user_service_db`, `job_service_db`). This prevents tight coupling and ensures that if one database gets corrupted or locked, the others are unaffected."
