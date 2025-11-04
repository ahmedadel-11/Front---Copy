# BillingSystem API - CRUD Operations

This document describes the CRUD (Create, Read, Update, Delete) operations available for the BillingSystem API models.

## Authentication

All endpoints require JWT authentication. Include the bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Billing Limit Priority System

The system implements a **3-tier priority system** for determining effective billing limits:

1. **?? HIGHEST PRIORITY: Worker Class Limit** - If a worker is assigned to a class with a billing limit
2. **?? MEDIUM PRIORITY: Worker Individual Limit** - If no class assigned or class has no limit
3. **?? LOWEST PRIORITY: Company Limit** - Fallback limit from the worker's company

### How It Works:
- If a worker is in a class with a limit ? **Class limit applies**
- If worker is in a class with NO limit OR not in any class ? **Worker's individual limit applies**
- If worker has no individual limit ? **Company limit applies**

---

## Companies API

### Base URL: `/api/companies`

#### Get All Companies
- **GET** `/api/companies`
- **Response**: Array of `CompanyDto` objects
```json
[
  {
    "id": 1,
    "name": "US Legalization LLC",
    "billingLimit": 1000.00,
    "workerCount": 2
  }
]
```

#### Get Company by ID
- **GET** `/api/companies/{id}`
- **Response**: `CompanyDto` object
- **Status**: 404 if not found

#### Create Company
- **POST** `/api/companies`
- **Body**: `CreateCompanyDto`
```json
{
  "name": "New Company",
  "billingLimit": 500.00
}
```
- **Response**: Created `CompanyDto` with generated ID
- **Status**: 201 Created

#### Update Company
- **PUT** `/api/companies/{id}`
- **Body**: `UpdateCompanyDto`
```json
{
  "name": "Updated Company Name",
  "billingLimit": 750.00
}
```
- **Status**: 204 No Content on success, 404 if not found

#### Delete Company
- **DELETE** `/api/companies/{id}`
- **Status**: 204 No Content on success, 404 if not found
- **Note**: Cannot delete company with workers (returns 400 Bad Request)

---

## Workers API

### Base URL: `/api/workers`

#### Get All Workers
- **GET** `/api/workers`
- **Response**: Array of `WorkerDto` objects
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@uslegalization.com",
    "billingLimit": 500.00,
    "companyId": 1,
    "companyName": "US Legalization LLC",
    "workerClassId": 1,
    "workerClassName": "Verification Team"
  }
]
```

#### Get Worker by ID
- **GET** `/api/workers/{id}`
- **Response**: `WorkerDto` object
- **Status**: 404 if not found

#### Get Workers by Company
- **GET** `/api/workers/by-company/{companyId}`
- **Response**: Array of `WorkerDto` objects for the specified company

#### Get Worker by Email
- **GET** `/api/workers/by-email/{email}`
- **Response**: `WorkerDto` object
- **Status**: 404 if not found

#### Create Worker
- **POST** `/api/workers`
- **Body**: `CreateWorkerDto`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "billingLimit": 300.00,
  "companyId": 1,
  "workerClassId": 1
}
```
- **Response**: Created `WorkerDto` with generated ID
- **Status**: 201 Created
- **Validation**: 
  - Company must exist
  - Worker class must exist (if provided)
  - Email must be unique

#### Update Worker
- **PUT** `/api/workers/{id}`
- **Body**: `UpdateWorkerDto`
```json
{
  "name": "John Smith",
  "email": "johnsmith@example.com",
  "billingLimit": 400.00,
  "companyId": 1,
  "workerClassId": 2
}
```
- **Status**: 204 No Content on success, 404 if not found
- **Validation**: Same as create, plus email must be unique (excluding current worker)

#### Delete Worker
- **DELETE** `/api/workers/{id}`
- **Status**: 204 No Content on success, 404 if not found

---

## Worker Classes API

### Base URL: `/api/workerclasses`

#### Get All Worker Classes
- **GET** `/api/workerclasses`
- **Response**: Array of `WorkerClassDto` objects
```json
[
  {
    "id": 1,
    "name": "Verification Team",
    "billingLimit": 200.00,
    "workerCount": 1
  }
]
```

#### Get Worker Class by ID
- **GET** `/api/workerclasses/{id}`
- **Response**: `WorkerClassDto` object
- **Status**: 404 if not found

#### Get Workers in Class
- **GET** `/api/workerclasses/{id}/workers`
- **Response**: Array of `WorkerDto` objects assigned to the specified class
- **Status**: 404 if worker class not found

#### ?? Get Workers with Effective Limits
- **GET** `/api/workerclasses/{id}/workers/effective-limits`
- **Response**: Array showing each worker's individual, class, company limits and which is effective
- **Status**: 404 if worker class not found

**Example Response:**
```json
[
  {
    "workerId": 1,
    "workerName": "Alice Johnson",
    "workerEmail": "alice@example.com",
    "workerIndividualLimit": 500.00,
    "workerClassLimit": 200.00,
    "companyLimit": 1000.00,
    "effectiveLimit": 200.00,
    "effectiveLimitScope": "Class",
    "effectiveLimitSource": "Verification Team"
  },
  {
    "workerId": 2,
    "workerName": "Bob Smith",
    "workerEmail": "bob@example.com",
    "workerIndividualLimit": 300.00,
    "workerClassLimit": null,
    "companyLimit": 1000.00,
    "effectiveLimit": 300.00,
    "effectiveLimitScope": "Worker",
    "effectiveLimitSource": "bob@example.com"
  }
]
```

#### Create Worker Class
- **POST** `/api/workerclasses`
- **Body**: `CreateWorkerClassDto`
```json
{
  "name": "Management Team",
  "billingLimit": 1000.00
}
```
- **Response**: Created `WorkerClassDto` with generated ID
- **Status**: 201 Created
- **Validation**: Name must be unique

#### Update Worker Class
- **PUT** `/api/workerclasses/{id}`
- **Body**: `UpdateWorkerClassDto`
```json
{
  "name": "Senior Management Team",
  "billingLimit": 1500.00
}
```
- **Status**: 204 No Content on success, 404 if not found
- **Validation**: Name must be unique (excluding current worker class)

#### Delete Worker Class
- **DELETE** `/api/workerclasses/{id}`
- **Status**: 204 No Content on success, 404 if not found
- **Note**: Cannot delete worker class with assigned workers (returns 400 Bad Request)

---

## Limit Resolution API

### Base URL: `/api/limit`

These endpoints use the **priority system** described above to determine effective limits.

#### Get Limit by Company ID
- **GET** `/api/limit/company/id/{id}`
- **Response**: `LimitResult` with company limit

#### Get Limit by Company Name
- **GET** `/api/limit/company/name/{name}`
- **Response**: `LimitResult` with company limit

#### Get Effective Limit by Worker ID
- **GET** `/api/limit/worker/id/{id}`
- **Response**: `LimitResult` with the worker's effective limit (following priority system)

#### Get Effective Limit by Worker Email
- **GET** `/api/limit/worker/email/{email}`
- **Response**: `LimitResult` with the worker's effective limit (following priority system)

**Example Response:**
```json
{
  "scope": "Class",
  "billingLimit": 200.00,
  "identifier": "Verification Team"
}
```

**Possible Scope Values:**
- `"Class"` - Limit comes from worker's class (highest priority)
- `"Worker"` - Limit comes from worker's individual limit
- `"Company"` - Limit comes from worker's company (fallback)

---

## Data Transfer Objects (DTOs)

### CompanyDto
```json
{
  "id": 1,
  "name": "string",
  "billingLimit": 1000.00,
  "workerCount": 5
}
```

### CreateCompanyDto / UpdateCompanyDto
```json
{
  "name": "string",
  "billingLimit": 1000.00
}
```

### WorkerDto
```json
{
  "id": 1,
  "name": "string",
  "email": "string",
  "billingLimit": 500.00,
  "companyId": 1,
  "companyName": "string",
  "workerClassId": 1,
  "workerClassName": "string"
}
```

### CreateWorkerDto / UpdateWorkerDto
```json
{
  "name": "string",
  "email": "string",
  "billingLimit": 500.00,
  "companyId": 1,
  "workerClassId": 1
}
```

### WorkerClassDto
```json
{
  "id": 1,
  "name": "string",
  "billingLimit": 200.00,
  "workerCount": 3
}
```

### CreateWorkerClassDto / UpdateWorkerClassDto
```json
{
  "name": "string",
  "billingLimit": 200.00
}
```

### LimitResult
```json
{
  "scope": "Class|Worker|Company",
  "billingLimit": 200.00,
  "identifier": "source name or email"
}
```

## Error Responses

All endpoints may return these common error responses:

- **400 Bad Request**: Validation errors, duplicate data, or business rule violations
- **401 Unauthorized**: Missing or invalid JWT token
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

Example error response:
```json
{
  "title": "Bad Request",
  "status": 400,
  "detail": "A worker with this email already exists."
}
```

## Business Rules

1. **Companies**: Cannot be deleted if they have workers assigned
2. **Workers**: 
   - Email addresses must be unique across all workers
   - Must be assigned to an existing company
   - Worker class assignment is optional
3. **Worker Classes**: 
   - Names must be unique
   - Cannot be deleted if they have workers assigned
4. **Billing Limits**: Follow the 3-tier priority system (Class > Worker > Company)

## Testing the API

You can test these endpoints using:
- Swagger UI (available at `/swagger` in development)
- Postman
- curl
- Any HTTP client

Make sure to:
1. Authenticate first using the `/api/auth` endpoints
2. Include the JWT token in all requests
3. Use appropriate Content-Type headers for POST/PUT requests (`application/json`)

## Priority System Examples

### Example 1: Worker with Class Limit (Class Takes Priority)
- Worker Individual Limit: $500
- Worker Class Limit: $200 ? **This applies**
- Company Limit: $1000
- **Effective Limit: $200 (Class)**

### Example 2: Worker with No Class or Class with No Limit
- Worker Individual Limit: $300 ? **This applies**
- Worker Class Limit: null (no class assigned)
- Company Limit: $1000
- **Effective Limit: $300 (Worker)**

### Example 3: Worker with No Individual Limit
- Worker Individual Limit: null
- Worker Class Limit: null
- Company Limit: $1000 ? **This applies**
- **Effective Limit: $1000 (Company)**