# 🎓 Cloud Student Management System

A full-stack, cloud-native web application built for the **AWS Cloud & DevOps Internship Final Project**.
Administrators can manage student records, while students can register, log in, update
their profiles, and upload resumes/certificates — all backed by AWS cloud services.

---

## 📌 Problem Statement
Educational institutions need a centralized system to manage student information,
document uploads (resumes/certificates), and administrative reporting — accessible,
scalable, and reliably deployed on the cloud.

## ✅ Proposed Solution
A React + Node.js + MySQL 3-tier web application, containerized with Docker,
orchestrated with Kubernetes, deployed on AWS (EC2 / ALB / Auto Scaling / RDS / S3 /
CloudWatch / SNS), and automated end-to-end with a GitHub Actions CI/CD pipeline.

---

## 🏗️ Tech Stack

| Layer          | Technology                          |
|----------------|--------------------------------------|
| Frontend       | React.js, React Router, Bootstrap, Axios |
| Backend        | Node.js, Express.js, JWT Auth        |
| Database       | MySQL (Amazon RDS)                   |
| File Storage   | Amazon S3                            |
| Notifications  | Amazon SNS                           |
| Monitoring     | Amazon CloudWatch                    |
| Compute        | Amazon EC2, Application Load Balancer, Auto Scaling Group |
| Containers     | Docker, Docker Compose               |
| Orchestration  | Kubernetes (EKS-ready manifests)     |
| CI/CD          | GitHub Actions → Amazon ECR → EKS    |

## ☁️ AWS Services Used (5+)
EC2 · RDS (MySQL) · S3 · Application Load Balancer · Auto Scaling Group · CloudWatch · SNS · IAM

---

## 🏛️ AWS Architecture

```
                     Users
                       │
          Application Load Balancer (ALB)
                       │
              Auto Scaling Group (EC2)
              ┌────────┴────────┐
        EC2 (Backend API)   EC2 (Frontend/Nginx)
              │
      ┌───────┴────────┐
  Amazon RDS       Amazon S3
 (Student Data)  (Resume/Certificate Storage)
              │
      Amazon CloudWatch ──► Amazon SNS (Alerts)
```

In this repo, the same containers can additionally be deployed on **Kubernetes (EKS)**
using the manifests in `/kubernetes`, with the Ingress (ALB Ingress Controller) replacing
the standalone ALB, and a Horizontal Pod Autoscaler replacing the EC2 Auto Scaling Group.

---

## 🗄️ Database Design

**students**
| Column | Type |
|---|---|
| id | INT (PK) |
| name | VARCHAR |
| email | VARCHAR (unique) |
| password | VARCHAR (bcrypt hash) |
| phone | VARCHAR |
| department | VARCHAR |
| year | INT |
| role | ENUM('student','admin') |

**resumes**
| Column | Type |
|---|---|
| id | INT (PK) |
| student_id | INT (FK → students.id) |
| file_name | VARCHAR |
| file_type | ENUM('resume','certificate') |
| s3_url | VARCHAR |
| uploaded_at | DATETIME |

Full schema: [`database/schema.sql`](database/schema.sql)

---

## 🔌 API Documentation

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new student |
| POST | `/api/auth/login` | Login (student or admin) |

### Students
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | List/search all students (admin) |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Create a student (admin) |
| PUT | `/api/students/:id` | Update student profile |
| DELETE | `/api/students/:id` | Delete a student (admin) |
| GET | `/api/students/reports/summary` | Report: totals by department (admin) |

### Resume / Certificates
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/resume/upload` | Upload resume/certificate to S3 |
| GET | `/api/resume/:studentId` | List a student's files |
| DELETE | `/api/resume/:id` | Delete a file |

### Health
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Used by ALB / Kubernetes probes |

All protected routes require header: `Authorization: Bearer <JWT_TOKEN>`

---

## 📁 Folder Structure
```
student-management-system/
├── backend/            # Node.js + Express REST API
├── frontend/            # React + Vite SPA
├── database/            # MySQL schema.sql
├── docker/               # Dockerfiles + docker-compose.yml
├── kubernetes/           # K8s manifests (Deployments, Services, Ingress, HPA)
├── .github/workflows/    # GitHub Actions CI/CD pipeline
└── documentation/        # Project documentation & presentation
```

---

## 🚀 Running Locally (Docker Compose)
```bash
cd docker
docker compose up --build
```
- Frontend → http://localhost
- Backend API → http://localhost:5000
- MySQL → localhost:3306

## ☸️ Deploying to Kubernetes
```bash
kubectl apply -f kubernetes/00-namespace.yaml
kubectl apply -f kubernetes/01-configmap.yaml
kubectl apply -f kubernetes/02-secret.yaml
kubectl apply -f kubernetes/03-mysql.yaml
kubectl apply -f kubernetes/04-backend.yaml
kubectl apply -f kubernetes/05-frontend.yaml
kubectl apply -f kubernetes/06-ingress.yaml
kubectl apply -f kubernetes/07-hpa.yaml
```

## 🔁 CI/CD Pipeline
On every push to `main`, GitHub Actions:
1. Installs deps & runs backend/frontend tests and build
2. Builds Docker images for backend & frontend
3. Pushes images to Amazon ECR
4. Deploys to Amazon EKS via `kubectl`

See [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml)

---

## 🧪 Testing Checklist
- [x] Student Registration & Login
- [x] JWT Authentication & Role-based Access
- [x] CRUD Operations (Students)
- [x] Resume/Certificate Upload to S3
- [x] Admin Search & Reports
- [x] Dockerized Frontend + Backend
- [x] Kubernetes Deployment (Deployment/Service/Ingress/HPA)
- [x] CI/CD Pipeline (GitHub Actions)
- [x] Health Check endpoint (ALB/K8s probes)

## 🔮 Future Enhancements
- Forgot Password / OTP Login / Email Verification
- AWS Lambda + API Gateway serverless notification module
- Analytics dashboard with placement recommendations
- Mobile application

## 🔒 Security Notes
- Passwords hashed with bcrypt; never stored in plain text
- JWT-based stateless authentication with role-based access control
- Secrets managed via Kubernetes Secrets / GitHub Actions Secrets (never hardcoded)
- Helmet.js for HTTP security headers; CORS configured explicitly

## 📌 Conclusion
The Cloud Student Management System demonstrates a complete cloud-native development
lifecycle — from full-stack application development to containerization, orchestration,
and automated CI/CD deployment on AWS — fulfilling all mandatory requirements of the
AWS Cloud & DevOps Internship Final Project.

---
*Built for: AWS Cloud & DevOps Internship — Final Capstone Project*


## 🚀 Live Demo
- Frontend: https://student-management-system-navy-three.vercel.app
- Backend API: https://student-management-system-5r6c.onrender.com
