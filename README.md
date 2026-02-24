# WorkOrderHub - Assignment Project

A Lean, TPS-aligned digital work order management system with Express.js backend and Next.js frontend.

## Project Structure

```
WorkOrderHub/
├── backend/           # Express.js REST API
│   ├── src/
│   │   ├── app.js                 # Express app setup
│   │   ├── controllers/           # Request handlers
│   │   ├── services/              # Business logic
│   │   ├── data/                  # Data store
│   │   ├── routes/                # API routes
│   │   ├── middleware/            # Auth, error handling, validation
│   │   └── utils/                 # Constants, errors, responses
│   ├── server.js                  # Entry point
│   ├── package.json
│   └── .env.example               # Environment template
│
└── frontend/          # Next.js React application
    ├── pages/                     # Next.js pages
    │   ├── dashboard.tsx
    │   ├── _app.tsx
    │   └── workorders/
    │       ├── index.tsx          # List with pagination & filters
    │       ├── create.tsx         # Create form
    │       ├── [id].tsx           # Detail & edit
    │       └── bulk-upload.tsx    # CSV upload
    ├── components/                # Reusable UI components
    ├── services/                  # API client
    ├── types/                     # TypeScript definitions
    ├── styles/                    # Global CSS
    ├── package.json
    ├── tsconfig.json
    ├── next.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .env.local.example         # Environment template
```

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Create .env file from template
cp .env.example .env
# Update .env with your values:
#   PORT=4000
#   API_KEY=your-secret-key

# Install dependencies
npm install

# Run development server
npm run dev

# Server will run on http://localhost:4000
```

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Create .env.local from template
cp .env.local.example .env.local
# Update .env.local with your values:
#   NEXT_PUBLIC_API_BASE=http://localhost:4000
#   NEXT_PUBLIC_API_KEY=your-secret-key (must match backend API_KEY)

# Install dependencies
npm install

# Run development server
npm run dev

# Application will run on http://localhost:3000
```

## API Overview

### Authentication
All protected endpoints require:
- Header: `x-api-key: <your-api-key>`

### Endpoints

#### Public Routes
- `GET /health` - Health check

#### Work Orders (Protected)
- `GET /api/workorders?skip=0&limit=10&department=IT&status=NEW&priority=HIGH` - List with pagination & filters
- `POST /api/workorders` - Create work order
- `GET /api/workorders/:id` - Get work order details
- `PUT /api/workorders/:id` - Update work order fields
- `PATCH /api/workorders/:id/status` - Transition status
- `DELETE /api/workorders/:id` - Delete work order
- `POST /api/workorders/data-transfer` - Bulk upload CSV

## Data Model

### WorkOrder
```typescript
{
  id: string;               // UUID
  title: string;            // Required, min 5 chars
  description: string;      // Required, min 10 chars
  department: "FACILITIES" | "IT" | "SECURITY" | "HR";
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "NEW" | "IN_PROGRESS" | "BLOCKED" | "DONE";
  requesterName: string;    // Required, min 3 chars
  assignee: string | null;  // Optional
  createdAt: string;        // ISO timestamp
  updatedAt: string;        // ISO timestamp
}
```

### Status Transitions
```
NEW → IN_PROGRESS
IN_PROGRESS → BLOCKED or DONE
BLOCKED → IN_PROGRESS
DONE → (terminal, no transitions)
```

## Bulk Upload CSV Format

Required columns:
- `title` - Work order title (min 5 chars)
- `description` - Work order description (min 10 chars)
- `department` - One of: FACILITIES, IT, SECURITY, HR
- `priority` - One of: LOW, MEDIUM, HIGH
- `requesterName` - Requester name (min 3 chars)
- `assignee` (optional) - Assignee name

Example:
```csv
title,description,department,priority,requesterName,assignee
Fix broken AC,HVAC system malfunction in floor 3,FACILITIES,HIGH,John Smith,Jane Doe
Network outage,Internet down in east wing,IT,CRITICAL,Alice Johnson,Bob Wilson
```

## Error Codes

### HTTP Status Codes & Error Codes
- `400 VALIDATION_ERROR` - Invalid input data
- `401 UNAUTHORIZED` - Missing or invalid API key
- `404 NOT_FOUND` - Resource not found
- `409 CONFLICT` - Invalid workflow transition
- `415 UNSUPPORTED_MEDIA_TYPE` - Invalid file type (non-CSV)
- `500 INTERNAL_ERROR` - Server error

## Testing with Postman

### 1. Unauthorized Access Test
```
GET /api/workorders
Header: (no x-api-key)
Expected: 401 UNAUTHORIZED
```

### 2. Create Work Order (Valid)
```
POST /api/workorders
Header: x-api-key: your-api-key
Body: {
  "title": "Fix HVAC",
  "description": "Air conditioning malfunction in office area",
  "department": "FACILITIES",
  "priority": "HIGH",
  "requesterName": "John Smith"
}
Expected: 201 Created
```

### 3. Create Work Order (Invalid)
```
POST /api/workorders
Header: x-api-key: your-api-key
Body: {
  "title": "Fix",
  "description": "Broken",
  "department": "INVALID",
  "priority": "HIGH",
  "requesterName": "John"
}
Expected: 400 VALIDATION_ERROR with details
```

### 4. Status Transition (Valid)
```
PATCH /api/workorders/:id/status
Header: x-api-key: your-api-key
Body: { "status": "IN_PROGRESS" }
Expected: 200 OK (if work order status is NEW)
```

### 5. Status Transition (Invalid)
```
PATCH /api/workorders/:id/status
Header: x-api-key: your-api-key
Body: { "status": "NEW" }
Expected: 409 CONFLICT (if work order status is DONE - invalid transition)
```

### 6. List with Filters & Pagination
```
GET /api/workorders?department=IT&status=NEW&skip=0&limit=10
Header: x-api-key: your-api-key
Expected: 200 OK with pagination metadata
```

### 7. Bulk Upload (Valid CSV)
```
POST /api/workorders/data-transfer
Header: x-api-key: your-api-key
Body: multipart/form-data with file field
Expected: 200 OK with upload summary
```

### 8. Bulk Upload (Invalid Rows)
Same as above with CSV containing validation errors
Expected: 200 OK with errors array showing rejected rows

### 9. Bulk Upload (Wrong File Type)
```
POST /api/workorders/data-transfer
Header: x-api-key: your-api-key
Body: multipart/form-data with non-CSV file
Expected: 415 UNSUPPORTED_MEDIA_TYPE
```

## Frontend Features

### Dashboard
- Total work orders count
- Status distribution (NEW, IN_PROGRESS, BLOCKED, DONE)
- Department distribution (FACILITIES, IT, SECURITY, HR)

### Work Orders List
- Table view with columns: Title, Department, Priority, Status, Assignee, Created Date, Actions
- Pagination (10 items per page)
- Server-side filtering by: Department, Status, Priority
- Client-side keyword search in title and description
- "View" links to detail pages

### Create Work Order
- Form with validation
- Dropdown selectors for Department and Priority
- Text inputs for Title, Description, Requester Name, Assignee
- Error display for each field
- Success redirect to list page

### Work Order Detail
- Display all work order fields
- Edit mode to update fields (not status)
- Status transition buttons (context-aware - only shows valid transitions)
- Delete button with confirmation
- Error handling with request ID

### Bulk Upload
- CSV file selector with accept=".csv"
- Upload button
- Upload summary showing:
  - Total rows processed
  - Accepted count
  - Rejected count
  - Row-level error messages for rejected rows

### Help Page
- System overview
- Workflow lifecycle rules
- CSV upload instructions
- CSV template example
- Error handling explanation

## Response Format

### Success Response
```json
{
  "requestId": "uuid-string",
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "requestId": "uuid-string",
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": ["Additional context if applicable"]
  }
}
```

## Development Notes

- Backend runs on port 4000
- Frontend runs on port 3000
- In-memory data store (data resets on server restart)
- All validation happens on both client and server
- Request IDs tracked for troubleshooting
- Pagination defaults: skip=0, limit=10

## Next Steps for Production

1. Replace in-memory store with database (MongoDB, PostgreSQL, etc.)
2. Add proper authentication (JWT, OAuth)
3. Add request logging
4. Add rate limiting
5. Add input sanitization
6. Add API documentation (Swagger/OpenAPI)
7. Add unit and integration tests
8. Set up CI/CD pipeline
9. Deploy to cloud (AWS, Azure, GCP, etc.)
