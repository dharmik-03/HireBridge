
# HireBridge – Advanced Job Portal & Recruitment Management System

HireBridge is a full-stack job portal and recruitment management system built using the MERN Stack. It connects job seekers with recruiters and provides a centralized platform for managing jobs, applications, candidate profiles, and recruitment activities.

The application supports three user roles: Candidate, Recruiter, and Admin, with secure authentication and role-based access control.

## Live Demo

- Frontend: https://hirebridge-pi.vercel.app
- Backend: https://hirebridge-mm1g.onrender.com

## Features

### Candidate

- User registration and login
- Candidate dashboard
- Create and update candidate profile
- Upload PDF resume
- Browse available jobs
- Search and filter jobs
- View job details
- Apply for jobs with a cover letter
- Track application status
- View application statistics

### Recruiter

- Recruiter registration and login
- Recruiter dashboard
- Create and update company profile
- Create, update, and delete job postings
- Open and close job vacancies
- View received applications
- Access candidate resumes securely
- Update application status
- Manage recruitment activities

### Admin

- Admin dashboard
- View registered users
- Activate and block user accounts
- Manage job postings
- Open and close job listings
- Monitor platform statistics

## Technology Stack

### Frontend

- React.js
- Vite
- React Bootstrap
- Bootstrap
- Redux Toolkit
- Redux Thunk
- React Router DOM
- Axios
- React Toastify

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Joi
- Multer
- Cloudinary
- Helmet
- CORS
- Express Rate Limit

### Development and Deployment

- Git and GitHub
- Postman
- Visual Studio Code
- Vercel – Frontend deployment
- Render – Backend deployment
- MongoDB Atlas – Cloud database
- Cloudinary – Resume storage

## System Architecture

```mermaid
flowchart TD
    A[Candidate] --> D[React Frontend]
    B[Recruiter] --> D
    C[Admin] --> D
    D --> E[Axios REST API]
    E --> F[Node.js and Express]
    F --> G[Authentication and Authorization]
    G --> H[Controllers]
    H --> I[MongoDB Atlas]
    H --> J[Cloudinary]
```

## Project Structure

```text
HireBridge/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── candidate/
│   │   │   └── recruiter/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── UI/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Database Models

| Model | Description |
|-------|-------------|
| User | Stores user information, credentials, roles, and account status |
| Candidate | Stores candidate profiles, education, skills, experience, and resumes |
| Company | Stores recruiter company information |
| Job | Stores job postings, requirements, salary, and vacancies |
| Application | Stores job applications, cover letters, resumes, and application status |

## Database Relationships

- One user can have one candidate profile.
- One recruiter can have one company profile.
- One recruiter can create multiple jobs.
- One company can have multiple job postings.
- One candidate can apply for multiple jobs.
- One job can receive multiple applications.

## API Documentation

Base URL:

```text
https://hirebridge-mm1g.onrender.com/api
```

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register a new user |
| POST | /auth/login | Login user |
| GET | /auth/profile | Get authenticated user profile |

### Candidate APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /candidate/profile | Get candidate profile |
| PUT | /candidate/profile | Create or update profile |
| POST | /candidate/resume | Upload PDF resume |

### Company APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /company/profile | Get company profile |
| PUT | /company/profile | Create or update company profile |

### Job APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /jobs | Get available jobs |
| GET | /jobs/:id | Get job details |
| GET | /jobs/my-jobs | Get recruiter jobs |
| POST | /jobs/create | Create a new job |
| PUT | /jobs/:id | Update job |
| DELETE | /jobs/:id | Delete job |

### Application APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /applications/apply | Apply for a job |
| GET | /applications/my-applications | Get candidate applications |
| GET | /applications/recruiter-applications | Get received applications |
| PUT | /applications/status/:id | Update application status |
| GET | /applications/resume/:id | Access candidate resume |

### Admin APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /admin/dashboard | Get dashboard statistics |
| GET | /admin/users | Get all users |
| PUT | /admin/users/status/:id | Update user account status |
| GET | /admin/jobs | Get all jobs |
| PUT | /admin/jobs/status/:id | Update job status |
| GET | /admin/applications | Get all applications |

## Authentication and Authorization

HireBridge uses JWT-based authentication to secure protected API endpoints.

- Password hashing using bcryptjs
- JWT token generation and verification
- Authentication middleware
- Role-based authorization
- Protected frontend routes
- Account status verification
- Restricted admin access

Protected API requests require the following header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Security Features

- Secure password hashing
- JWT-based authentication
- Role-based access control
- Joi request validation
- Centralized error handling
- API rate limiting
- Helmet security headers
- CORS configuration
- Environment variables for sensitive credentials
- Authenticated resume storage
- Temporary resume access URLs
- PDF upload restrictions
- Duplicate application prevention

## Job Search and Filtering

Candidates can search and filter jobs using:

- Job title
- Location
- Job type
- Experience
- Skills
- Pagination

## Application Workflow

```mermaid
flowchart TD
    A[Candidate Registration] --> B[Complete Profile]
    B --> C[Upload Resume]
    C --> D[Browse Jobs]
    D --> E[Apply for Job]
    E --> F[Recruiter Reviews Application]
    F --> G[Update Application Status]
    G --> H[Candidate Tracks Status]
```

### Application Status

- Pending
- Reviewed
- Shortlisted
- Accepted
- Rejected

## Frontend Features

- Responsive user interface
- Reusable React components
- Role-based navigation
- Protected and public routes
- Redux Toolkit state management
- Axios API integration
- Axios request interceptor
- Lazy loading with React Suspense
- Loading indicators
- Toast notifications
- Form handling
- Search, filtering, and pagination
- Custom 403 and 404 pages

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Cloudinary account
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd HireBridge
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Deployment

### Frontend

- Platform: Vercel
- Framework: Vite
- Root directory: frontend
- Build command: npm run build
- Output directory: dist

### Backend

- Platform: Render
- Runtime: Node.js
- Root directory: Backend
- Build command: npm install
- Start command: npm start

### Production URLs

- Frontend: https://hirebridge-pi.vercel.app
- Backend: https://hirebridge-mm1g.onrender.com

## API Testing

Postman was used to test REST API endpoints, including:

- User registration and login
- JWT authentication
- Role-based authorization
- Candidate profile management
- Company profile management
- Job CRUD operations
- Resume upload
- Job applications
- Application status updates
- Admin operations

## Project Submission

| Resource | Link |
|----------|------|
| Live Frontend | [View Application](https://hirebridge-pi.vercel.app) |
| Live Backend | [View Backend](https://hirebridge-mm1g.onrender.com) |
| GitHub Repository | Add repository link |
| Postman Documentation | Add Postman documentation link |
| Development Recording | Add Google Drive recording link |

## Future Enhancements

- Email notifications
- Saved jobs
- Advanced candidate filtering
- Interview scheduling
- Password reset functionality
- Recruiter and candidate messaging
- Advanced recruitment analytics
- Job recommendation system

## Developer

**Dharmik Ragiya**

MERN Stack Developer

- GitHub: https://github.com/dharmik-03

## Conclusion

HireBridge demonstrates the implementation of a full-stack recruitment management system using the MERN Stack.

The project focuses on secure authentication, role-based authorization, RESTful API development, database management, responsive frontend development, cloud storage, and deployment.

It provides a centralized platform for candidates, recruiters, and administrators to manage the recruitment process efficiently.
