# API Integration Guide

## Overview

MyPimes integrates with a RESTful API backend for all data operations. The API client handles authentication, token refresh, and error handling automatically.

## Base Configuration

Set your API base URL in environment variables:

\`\`\`env
NEXT_PUBLIC_API_BASE_URL=https://api.tu-dominio.com
\`\`\`

For local development:
\`\`\`env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
\`\`\`

## Authentication Flow

### 1. Registration
\`\`\`typescript
POST /auth/register
Content-Type: application/json

Request Body:
{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER" // or "CREATOR"
}

Response:
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "USER",
    "isKYCVerified": false
  },
  "accessToken": "jwt-token",
  "refreshToken": "refresh-token"
}
\`\`\`

### 2. Login
\`\`\`typescript
POST /auth/login
Content-Type: application/json

Request Body:
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response:
{
  "user": { ... },
  "accessToken": "jwt-token",
  "refreshToken": "refresh-token"
}
\`\`\`

### 3. Token Refresh
\`\`\`typescript
POST /auth/refresh
Content-Type: application/json

Request Body:
{
  "refreshToken": "refresh-token"
}

Response:
{
  "accessToken": "new-jwt-token",
  "refreshToken": "new-refresh-token"
}
\`\`\`

### 4. Get Current User
\`\`\`typescript
GET /auth/me
Authorization: Bearer {accessToken}

Response:
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER",
  "isKYCVerified": false
}
\`\`\`

### 5. Logout
\`\`\`typescript
POST /auth/logout
Authorization: Bearer {accessToken}

Response: 204 No Content
\`\`\`

## Projects API

### List Projects
\`\`\`typescript
GET /projects?page=1&limit=10&status=ACTIVE&location=Mexico
Authorization: Bearer {accessToken}

Query Parameters:
- page: number (default: 1)
- limit: number (default: 10)
- status: "ACTIVE" | "FUNDED" | "COMPLETED" | "CANCELLED"
- location: string (optional)
- minROI: number (optional)
- maxROI: number (optional)
- sortBy: "createdAt" | "raisedAmount" | "roi"
- sortOrder: "asc" | "desc"

Response:
{
  "projects": [...],
  "total": 100,
  "page": 1,
  "limit": 10
}
\`\`\`

### Get Project by ID
\`\`\`typescript
GET /projects/:id
Authorization: Bearer {accessToken}

Response:
{
  "id": "uuid",
  "title": "Coffee Shop Expansion",
  "description": "...",
  "goalAmount": 50000,
  "raisedAmount": 25000,
  "roi": 15,
  "status": "ACTIVE",
  "location": "Mexico City",
  "creatorId": "uuid",
  "videoUrl": "https://...",
  "images": ["https://..."],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
\`\`\`

### Create Project
\`\`\`typescript
POST /projects
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "title": "Coffee Shop Expansion",
  "description": "Expanding our successful coffee shop...",
  "goalAmount": 50000,
  "roi": 15,
  "location": "Mexico City",
  "category": "Food & Beverage",
  "duration": 12 // months
}

Response:
{
  "id": "uuid",
  "title": "Coffee Shop Expansion",
  ...
}
\`\`\`

### Update Project
\`\`\`typescript
PUT /projects/:id
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body: (partial update supported)
{
  "title": "Updated Title",
  "description": "Updated description"
}

Response:
{
  "id": "uuid",
  "title": "Updated Title",
  ...
}
\`\`\`

### Delete Project
\`\`\`typescript
DELETE /projects/:id
Authorization: Bearer {accessToken}

Response: 204 No Content
\`\`\`

### Search Projects
\`\`\`typescript
GET /projects/search?query=coffee
Authorization: Bearer {accessToken}

Response:
{
  "projects": [...],
  "total": 5
}
\`\`\`

## Investments API

### Create Investment
\`\`\`typescript
POST /investments
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "projectId": "project-uuid",
  "amount": 5000
}

Response:
{
  "id": "uuid",
  "userId": "user-uuid",
  "projectId": "project-uuid",
  "amount": 5000,
  "expectedReturn": 5750,
  "status": "ACTIVE",
  "createdAt": "2024-01-01T00:00:00Z"
}
\`\`\`

### Get My Investments
\`\`\`typescript
GET /investments
Authorization: Bearer {accessToken}

Response:
{
  "investments": [
    {
      "id": "uuid",
      "projectId": "uuid",
      "project": { ... },
      "amount": 5000,
      "expectedReturn": 5750,
      "status": "ACTIVE"
    }
  ]
}
\`\`\`

### Get Investment by ID
\`\`\`typescript
GET /investments/:id
Authorization: Bearer {accessToken}

Response:
{
  "id": "uuid",
  "project": { ... },
  "amount": 5000,
  "expectedReturn": 5750,
  "status": "ACTIVE",
  "createdAt": "2024-01-01T00:00:00Z"
}
\`\`\`

### Get Investments by Project
\`\`\`typescript
GET /projects/:projectId/investments
Authorization: Bearer {accessToken}

Response:
{
  "investments": [...],
  "total": 10,
  "totalAmount": 50000
}
\`\`\`

## File Upload API

### Upload Video
\`\`\`typescript
POST /uploads/projects/:projectId/videos
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data

Form Data:
- file: File (video file)

Response:
{
  "url": "https://cdn.example.com/videos/uuid.mp4",
  "filename": "uuid.mp4",
  "size": 15728640
}
\`\`\`

### Upload Image
\`\`\`typescript
POST /uploads/projects/:projectId/images
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data

Form Data:
- file: File (image file)

Response:
{
  "url": "https://cdn.example.com/images/uuid.jpg",
  "filename": "uuid.jpg",
  "size": 1024000
}
\`\`\`

## Investment Pools API

### Create Pool
\`\`\`typescript
POST /pools
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "name": "Tech Startups Pool",
  "description": "Invest in promising tech startups",
  "goalAmount": 100000,
  "minimumContribution": 1000,
  "projectId": "project-uuid" // optional
}

Response:
{
  "id": "uuid",
  "name": "Tech Startups Pool",
  ...
}
\`\`\`

### Get All Pools
\`\`\`typescript
GET /pools
Authorization: Bearer {accessToken}

Response:
{
  "pools": [...]
}
\`\`\`

### Get Pool by ID
\`\`\`typescript
GET /pools/:id
Authorization: Bearer {accessToken}

Response:
{
  "id": "uuid",
  "name": "Tech Startups Pool",
  "members": [...],
  "totalRaised": 50000,
  ...
}
\`\`\`

### Join Pool
\`\`\`typescript
POST /pools/:id/join
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "amount": 5000
}

Response:
{
  "poolId": "pool-uuid",
  "userId": "user-uuid",
  "amount": 5000,
  "joinedAt": "2024-01-01T00:00:00Z"
}
\`\`\`

## Admin API

### Get Platform Statistics
\`\`\`typescript
GET /admin/stats
Authorization: Bearer {accessToken}

Response:
{
  "totalUsers": 1000,
  "totalProjects": 50,
  "totalInvestments": 500,
  "totalVolume": 5000000
}
\`\`\`

### Get All Users (Admin Only)
\`\`\`typescript
GET /admin/users?page=1&limit=20
Authorization: Bearer {accessToken}

Response:
{
  "users": [...],
  "total": 1000,
  "page": 1,
  "limit": 20
}
\`\`\`

### Update User Role
\`\`\`typescript
PUT /admin/users/:id/role
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "role": "CREATOR" // or "USER", "ADMIN"
}

Response:
{
  "id": "uuid",
  "role": "CREATOR"
}
\`\`\`

### Update KYC Status
\`\`\`typescript
PUT /admin/users/:id/kyc
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "isKYCVerified": true
}

Response:
{
  "id": "uuid",
  "isKYCVerified": true
}
\`\`\`

### Update Project Status
\`\`\`typescript
PUT /admin/projects/:id/status
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "status": "APPROVED" // or "ACTIVE", "FUNDED", "COMPLETED", "CANCELLED"
}

Response:
{
  "id": "uuid",
  "status": "APPROVED"
}
\`\`\`

## Error Handling

All API endpoints return errors in the following format:

\`\`\`typescript
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // optional additional details
  }
}
\`\`\`

Common error codes:
- `UNAUTHORIZED`: Invalid or expired token
- `FORBIDDEN`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Invalid input data
- `SERVER_ERROR`: Internal server error

## Rate Limiting

The API implements rate limiting:
- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

Response headers include:
- `X-RateLimit-Limit`: Maximum requests allowed
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Timestamp when limit resets

## API Client Usage

The platform provides a pre-configured API client:

\`\`\`typescript
import { ApiClient } from "@/lib/api/client"

// Automatic token management and refresh
const projects = await ApiClient.request("/projects")

// File upload
const result = await ApiClient.uploadFile(
  "/uploads/projects/123/videos",
  videoFile
)
\`\`\`

All API functions are available through typed wrappers:

\`\`\`typescript
import { projectsApi } from "@/lib/api/projects"
import { investmentsApi } from "@/lib/api/investments"
import { authApi } from "@/lib/api/auth"

// Type-safe API calls
const projects = await projectsApi.getProjects({ status: "ACTIVE" })
const investment = await investmentsApi.createInvestment({
  projectId: "123",
  amount: 5000
})
