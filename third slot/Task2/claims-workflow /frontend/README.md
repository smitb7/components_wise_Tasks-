# Claims Workflow and Performance Scaling System

A full-stack Insurance Claims Management System built using React, Node.js, Express, MongoDB, and Redis.

This project demonstrates claim workflow automation, customer claim history management, aggregation pipelines, Redis caching, monitoring/logging, and performance scaling concepts.

---

# Project Overview

The system allows administrators to:

- Create and manage customers
- Submit insurance claims
- Review submitted claims
- Approve or reject claims
- Monitor claim activity logs
- Analyze claim metrics
- View customer claim history
- Improve performance using Redis caching

---

# Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Icons

## Backend

- Node.js
- Express.js

## Database

- MongoDB

## Performance Layer

- Redis Cache

---

# Features

## 1. Claim Workflow Management

Claims move through a workflow:

Submitted
↓
Under Review
↓
Approved / Rejected

Administrators can manage the workflow directly from the UI.

---

## 2. Customer Management

Features include:

- Create Customers
- View Customers
- Customer Claim History

---

## 3. Aggregation Metrics

MongoDB Aggregation Pipeline is used to calculate:

- Total Claims
- Total Claim Amount
- Average Claim Amount
- Status-wise Claim Statistics

Example:

```js
[
  {
    "_id": "approved",
    "totalClaims": 5,
    "totalAmount": 150000,
    "averageAmount": 30000
  }
]
```

---

## 4. Redis Caching

Frequently requested claim metrics are cached.

Cache Flow:

Client Request
↓
Redis Check
↓
CACHE HIT → Return Cached Data

OR

CACHE MISS → MongoDB Query → Store In Redis

---

## 5. Monitoring & Logging

Every claim activity generates logs:

- CLAIM_SUBMITTED
- CLAIM_REVIEWED
- CLAIM_APPROVED
- CLAIM_REJECTED

Logs are displayed in the Monitoring Dashboard.

---

## 6. Customer Claim History

Customers can view:

- Previous Claims
- Claim Amount
- Claim Status
- Approval History

---

## 7. Performance Scaling

Performance improvements implemented:

- Redis Caching
- MongoDB Aggregation
- Database Clustering Concepts
- Optimized API Calls

---

# System Architecture

```text
+-------------------+
| React Frontend    |
+---------+---------+
          |
          v
+-------------------+
| Express APIs      |
+---------+---------+
          |
   +------+------+
   |             |
   v             v
MongoDB       Redis
(Database)   (Cache)
```

---

# API Endpoints

## Customers

### Create Customer

POST

```http
/api/customers
```

### Get Customers

GET

```http
/api/customers
```

### Customer Claim History

GET

```http
/api/customers/:customerId/claims
```

---

## Claims

### Create Claim

POST

```http
/api/claims
```

### Get Claims

GET

```http
/api/claims
```

### Review Claim

PUT

```http
/api/claims/review/:id
```

### Approve Claim

PUT

```http
/api/claims/approve/:id
```

### Reject Claim

PUT

```http
/api/claims/reject/:id
```

---

## Metrics

GET

```http
/api/claims/metrics
```

---

## Logs

GET

```http
/api/logs
```

---

# Folder Structure

```text
project
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── layouts
│   │   └── services
│
├── backend
│   ├── src
│   │   ├── models
│   │   ├── controllers
│   │   ├── routes
│   │   ├── config
│   │   └── app.js
│
└── README.md
```

---

# Screenshots

## Dashboard

(Add Screenshot Here)

![Dashboard](screenshots/dashboard.png)

---

## Claims Workflow

(Add Screenshot Here)

![Claims](screenshots/claims.png)

---

## Customer Management

(Add Screenshot Here)

![Customers](screenshots/customers.png)

---

## Customer Claim History

(Add Screenshot Here)

![Claim History](screenshots/history.png)

---

## Monitoring Logs

(Add Screenshot Here)

![Logs](screenshots/logs.png)

---

## Performance Dashboard

(Add Screenshot Here)

![Performance](screenshots/performance.png)

---

# Environment Variables

Backend `.env`

```env
PORT=8000

MONGO_URI=mongodb://localhost:27017/insurance_db

REDIS_URL=redis://localhost:6379
```

---

# Installation

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Learning Outcomes

This project demonstrates:

- Full Stack Development
- REST API Design
- MongoDB Aggregation Pipelines
- Redis Caching
- Logging & Monitoring
- Claim Workflow Automation
- Performance Optimization
- React Dashboard Development

---

# Author

- Smit Bhavsar
Full Stack Engineer  