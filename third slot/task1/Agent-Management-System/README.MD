# Agent Management System

## Project Overview

The Agent Management System is a MERN Stack application developed to manage insurance agents, admin permissions, claim payout calculations, and system performance monitoring.

The project demonstrates Agent Status Management, Horizontal Scaling concepts using MongoDB Sharding, Redis Caching, and Claim Processing APIs.

---

## Features

### Agent Management

* Create Agents
* View Agents
* Update Agent Status (Active / Inactive)
* Delete Agents

### Admin Permission Management

* Create Admins
* Assign Roles
* Assign Permissions
* View Admin Permissions
* Delete Admins

### Claim Payout Calculation

* Calculate Claim Payouts
* Deductible Handling
* Claim History Tracking

### Redis Caching

* Integrated Redis Cache
* Cached Agent Data API
* Reduced Database Queries

### MongoDB Horizontal Scaling

* MongoDB Sharding Strategy
* Hashed Shard Key (_id)
* Horizontal Data Distribution

### Dashboard Analytics

* Total Agents
* Active Agents
* Inactive Agents
* Total Admins
* System Status Monitoring

---

## Technology Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Redis

---

## Project Structure

frontend/

* components/
* layouts/
* pages/
* services/

backend/

* controllers/
* models/
* routes/
* config/

---

## API Endpoints

### Agents

GET /api/agents

POST /api/agents

PUT /api/agents/status/:id

DELETE /api/agents/:id

### Admins

GET /api/admins

POST /api/admins

DELETE /api/admins/:id

### Claims

GET /api/claims

POST /api/claims/calculate

---

## Horizontal Scaling Strategy

MongoDB Sharding is implemented using a hashed shard key:

Shard Key:

_id (Hashed)

Benefits:

* Horizontal Scaling
* Balanced Data Distribution
* Improved Query Performance
* High Availability

---

## Redis Caching Strategy

Cached Endpoint:

/api/agents

Benefits:

* Reduced Database Load
* Faster API Responses
* Improved System Performance

---

## Installation

### Backend

npm install

npm run dev

### Frontend

npm install

npm run dev

---

## Developed For

Task 1 – Agent Status and Horizontal Scaling

Requirements Implemented:

* Agent Status APIs
* MongoDB Sharding Strategy
* Admin Permission APIs
* Claim Payout APIs
* Redis Caching Integration
* React Dashboard Interface
