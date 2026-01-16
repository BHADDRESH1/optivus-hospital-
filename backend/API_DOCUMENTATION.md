# OPTIVUS Backend API Documentation

## Base URL
```
http://localhost:4000/api
```

## Authentication

Most endpoints require authentication via JWT Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### Register
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** `201 Created`
  ```json
  {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
  ```

### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** `200 OK`
  ```json
  {
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Admin"
    }
  }
  ```

### Logout
- **POST** `/auth/logout`
- **Body:**
  ```json
  {
    "refreshToken": "refresh_token"
  }
  ```
- **Response:** `200 OK`

### Refresh Token
- **POST** `/auth/refresh`
- **Body:**
  ```json
  {
    "refreshToken": "refresh_token"
  }
  ```
- **Response:** `200 OK`
  ```json
  {
    "accessToken": "new_jwt_token"
  }
  ```

---

## User Management Endpoints

### Get All Users
- **GET** `/users`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`
  ```json
  [
    {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Technician",
      "department": "Radiology",
      "whatsapp": "+1234567890",
      "status": "Active"
    }
  ]
  ```

### Get User by ID
- **GET** `/users/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Create User
- **POST** `/users`
- **Auth:** Required (Admin only)
- **Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "password123",
    "role": "Technician",
    "department": "ICU",
    "whatsapp": "+1234567890",
    "status": "Active"
  }
  ```
- **Response:** `201 Created`

### Update User
- **PUT** `/users/:id`
- **Auth:** Required (Admin or self)
- **Body:** (all fields optional)
  ```json
  {
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "role": "Supervisor",
    "department": "Radiology",
    "whatsapp": "+1234567890",
    "status": "Active"
  }
  ```
- **Response:** `200 OK`

### Delete User
- **DELETE** `/users/:id`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`

---

## Equipment Endpoints

### Get All Equipment
- **GET** `/equipment?search=&page=1&limit=50&department=&status=`
- **Auth:** Required
- **Query Parameters:**
  - `search`: Search by name, model, serial, or ID
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 50)
  - `department`: Filter by department
  - `status`: Filter by status
- **Response:** `200 OK`
  ```json
  {
    "equipment": [...],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 100,
      "pages": 2
    }
  }
  ```

### Get Equipment by ID
- **GET** `/equipment/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Create Equipment
- **POST** `/equipment`
- **Auth:** Required (Admin or Supervisor)
- **Body:**
  ```json
  {
    "name": "MRI Scanner GE-300",
    "department": "Radiology",
    "location": "Room 101",
    "vendor": "GE Healthcare",
    "nextServiceDate": "2024-06-15",
    "status": "Pending",
    "technician": "John Doe",
    "model": "Signa Explorer",
    "serial": "SN839219",
    "purchaseDate": "2019-03-10",
    "purchaseCost": "$1,200,000",
    "warrantyExpiry": "2024-03-10",
    "lifeExpectancy": "10 Years",
    "maintenanceFrequency": "Quarterly",
    "amcExpiry": "2025-03-10"
  }
  ```
- **Response:** `201 Created`

### Update Equipment
- **PUT** `/equipment/:id`
- **Auth:** Required (Admin or Supervisor)
- **Body:** (all fields optional)
- **Response:** `200 OK`

### Delete Equipment
- **DELETE** `/equipment/:id`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`

---

## Task Endpoints

### Get All Tasks
- **GET** `/tasks?search=&page=1&limit=50&status=&technician=&equipmentId=`
- **Auth:** Required
- **Note:** Technicians only see their own tasks
- **Response:** `200 OK`
  ```json
  {
    "tasks": [...],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 100,
      "pages": 2
    }
  }
  ```

### Get Task by ID
- **GET** `/tasks/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Create Task
- **POST** `/tasks`
- **Auth:** Required (Admin or Supervisor)
- **Body:**
  ```json
  {
    "equipmentName": "MRI Scanner GE-300",
    "equipmentId": "equipment_id",
    "technician": "John Doe",
    "technicianId": "user_id",
    "dueDate": "2024-06-15",
    "status": "Pending",
    "priority": "Medium",
    "description": "Routine maintenance"
  }
  ```
- **Response:** `201 Created`

### Update Task
- **PUT** `/tasks/:id`
- **Auth:** Required
- **Body:** (all fields optional)
  ```json
  {
    "status": "Completed",
    "whatsappStatus": "Read",
    "aiStatus": "Verified",
    "notes": "Task completed successfully"
  }
  ```
- **Response:** `200 OK`

### Delete Task
- **DELETE** `/tasks/:id`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`

---

## Alert Endpoints

### Get All Alerts
- **GET** `/alerts?status=&level=&priority=&equipmentId=`
- **Auth:** Required
- **Response:** `200 OK`
  ```json
  [
    {
      "id": "ALT-001",
      "equipment": "Ventilator Hamilton C1",
      "issue": "Preventive Maintenance Overdue",
      "daysOverdue": 5,
      "level": "Supervisor",
      "escalatedTo": "Dr. House",
      "status": "Active",
      "priority": "High"
    }
  ]
  ```

### Get Alert by ID
- **GET** `/alerts/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Create Alert
- **POST** `/alerts`
- **Auth:** Required (Admin or Supervisor)
- **Body:**
  ```json
  {
    "equipment": "Ventilator Hamilton C1",
    "equipmentId": "equipment_id",
    "issue": "Preventive Maintenance Overdue",
    "daysOverdue": 5,
    "level": "Supervisor",
    "escalatedTo": "Dr. House",
    "priority": "High"
  }
  ```
- **Response:** `201 Created`

### Update Alert
- **PUT** `/alerts/:id`
- **Auth:** Required
- **Body:** (all fields optional)
  ```json
  {
    "status": "Resolved",
    "resolutionNotes": "Issue resolved by technician"
  }
  ```
- **Response:** `200 OK`

### Delete Alert
- **DELETE** `/alerts/:id`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`

### Check Overdue Tasks
- **POST** `/alerts/check-overdue`
- **Auth:** Required (Admin or Supervisor)
- **Description:** Automatically creates alerts for overdue tasks
- **Response:** `200 OK`

---

## Maintenance Log Endpoints

### Get All Maintenance Logs
- **GET** `/maintenance-logs?equipmentId=&technicianId=&type=&page=1&limit=50`
- **Auth:** Required
- **Response:** `200 OK`

### Get Maintenance Log by ID
- **GET** `/maintenance-logs/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Create Maintenance Log
- **POST** `/maintenance-logs`
- **Auth:** Required
- **Body:**
  ```json
  {
    "equipmentId": "equipment_id",
    "type": "Routine Maintenance",
    "technician": "John Doe",
    "technicianId": "user_id",
    "status": "Completed",
    "notes": "Replaced filters and calibrated sensors",
    "cost": 500,
    "duration": 120,
    "partsReplaced": [
      {
        "name": "Filter Unit",
        "partNumber": "FLT-2024-X",
        "cost": 150
      }
    ],
    "scheduledDate": "2024-06-15",
    "completedDate": "2024-06-15",
    "nextServiceDate": "2024-09-15"
  }
  ```
- **Response:** `201 Created`

### Update Maintenance Log
- **PUT** `/maintenance-logs/:id`
- **Auth:** Required
- **Response:** `200 OK`

### Delete Maintenance Log
- **DELETE** `/maintenance-logs/:id`
- **Auth:** Required (Admin only)
- **Response:** `200 OK`

---

## Reports Endpoints

### Get Dashboard Statistics
- **GET** `/reports/dashboard`
- **Auth:** Required
- **Description:** Returns role-based dashboard statistics
- **Response:** `200 OK`
  ```json
  {
    "totalEquipment": 100,
    "totalTasks": 250,
    "activeAlerts": 5,
    "overdueTasks": 3,
    "completedThisMonth": 45,
    "activeTechnicians": 8,
    "complianceScore": 94.5,
    "equipmentByStatus": [...],
    "tasksByStatus": [...],
    "roleBasedStats": {...}
  }
  ```

### Get Compliance Report
- **GET** `/reports/compliance?startDate=&endDate=`
- **Auth:** Required
- **Response:** `200 OK`

### Get Equipment Report
- **GET** `/reports/equipment`
- **Auth:** Required
- **Response:** `200 OK`

### Get Task Report
- **GET** `/reports/tasks?startDate=&endDate=&technicianId=&status=`
- **Auth:** Required
- **Response:** `200 OK`

---

## Calendar Endpoints

### Get Calendar Events
- **GET** `/calendar/events?startDate=&endDate=&type=all`
- **Auth:** Required
- **Query Parameters:**
  - `startDate`: Start date (ISO format)
  - `endDate`: End date (ISO format)
  - `type`: `all`, `tasks`, `maintenance`, or `equipment`
- **Response:** `200 OK`
  ```json
  [
    {
      "id": "event_id",
      "type": "task",
      "title": "MRI Scanner GE-300",
      "date": "2024-06-15T00:00:00.000Z",
      "status": "Pending",
      "technician": "John Doe",
      "equipment": "MRI Scanner GE-300",
      "priority": "Medium"
    }
  ]
  ```

### Get Upcoming Events
- **GET** `/calendar/upcoming?days=7`
- **Auth:** Required
- **Response:** `200 OK`

---

## AI Verification Endpoints

### Get Pending Verifications
- **GET** `/ai-verification/pending`
- **Auth:** Required (Admin or Supervisor)
- **Response:** `200 OK`

### Verify Task
- **POST** `/ai-verification/verify/:taskId`
- **Auth:** Required (Admin or Supervisor)
- **Body:**
  ```json
  {
    "verificationResult": "match",
    "notes": "Bill matches the service performed"
  }
  ```
- **Response:** `200 OK`

---

## Error Responses

All endpoints may return the following error responses:

- **400 Bad Request:** Invalid request data
- **401 Unauthorized:** Missing or invalid authentication token
- **403 Forbidden:** Insufficient permissions
- **404 Not Found:** Resource not found
- **409 Conflict:** Resource already exists (e.g., duplicate email)
- **500 Internal Server Error:** Server error

Error response format:
```json
{
  "message": "Error description"
}
```

---

## Status Codes

- `Completed`: Task/equipment maintenance completed
- `Pending`: Awaiting action
- `Overdue`: Past due date
- `Scheduled`: Scheduled for future
- `In Progress`: Currently being worked on
- `Escalated`: Escalated to higher authority
- `Inactive`: Deactivated

## Priority Levels

- `Low`: Low priority
- `Medium`: Medium priority
- `High`: High priority
- `Critical`: Critical priority

## Roles

- `Admin`: Full system access
- `Hospital Head`: View-only access to most features
- `Supervisor`: Can manage tasks, equipment, and users
- `Technician`: Can view and update assigned tasks

---

## Health Check

### Health Check
- **GET** `/health`
- **Auth:** Not required
- **Response:** `200 OK`
  ```json
  {
    "ok": true,
    "time": "2024-06-15T10:30:00.000Z"
  }
  ```

