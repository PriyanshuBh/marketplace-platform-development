# Marketplace Platform

A modern, full-stack marketplace application built with Next.js, Express.js, and PostgreSQL. Users can browse, create, and manage product listings with integrated admin functionality.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Product Management**: Create, read, update, and delete products
- **Search & Filter**: Advanced product filtering by category, price range, and search keywords
- **User Dashboard**: Manage your own product listings
- **Admin Panel**: Comprehensive admin dashboard to manage users and products
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Instant feedback on user actions
- **Product Details**: Detailed product pages with descriptions, pricing, and location

## Tech Stack

### Frontend
- **Framework**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **State Management**: React Context API

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs
- **File Upload**: Multer (for future image uploads)

## Project Structure

```
marketplace/
├── frontend/                 # Next.js frontend application
│   ├── app/                  # Next.js App Router
│   │   ├── (auth)/          # Authentication pages
│   │   ├── (products)/      # Product pages
│   │   ├── (admin)/         # Admin panel pages
│   │   └── page.tsx         # Homepage
│   ├── components/           # React components
│   │   ├── common/          # Navbar, Footer
│   │   ├── products/        # Product-related components
│   │   └── admin/           # Admin components
│   ├── context/             # React Context (Auth)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utilities and constants
│   ├── utils/               # Helper functions
│   ├── styles/              # Global CSS
│   └── package.json
│
└── backend/                 # Express.js backend API
    ├── src/
    │   ├── config/          # Database and environment config
    │   ├── controllers/      # Route handlers
    │   ├── middleware/       # Express middleware
    │   ├── models/           # Data models
    │   ├── routes/           # API routes
    │   ├── utils/            # Helper functions
    │   └── server.ts         # Main server file
    ├── uploads/              # Product image uploads
    ├── package.json
    └── tsconfig.json
```

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL 12+
- Git

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd marketplace
```

### 2. Backend Setup

```bash
cd backend

# Copy environment file and update values
cp .env.example .env

# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server (auto-compiles TypeScript)
npm run dev
```

**Backend .env Configuration:**
```
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/marketplace_db
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd frontend

# Copy environment file
cp .env.example .env.local

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend .env.local Configuration:**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Database Setup

The backend automatically creates tables on first run. Make sure PostgreSQL is running and the `DATABASE_URL` in `.env` is correct.

To manually create the database:

```bash
# Using psql
psql -U postgres
CREATE DATABASE marketplace_db;
\q
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api

### Production Build

**Backend:**
```bash
npm run build
npm start
```

**Frontend:**
```bash
npm run build
npm start
```

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "confirmPassword": "securepassword"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Get Current User Profile
```
GET /api/auth/me
Authorization: Bearer jwt_token_here

Response: 200 OK
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Product Endpoints

#### Get All Products
```
GET /api/products?limit=10&offset=0&category=Electronics&minPrice=100&maxPrice=500&search=laptop

Response: 200 OK
{
  "products": [ ... ],
  "total": 42
}
```

#### Get Single Product
```
GET /api/products/:id

Response: 200 OK
{
  "id": "uuid",
  "title": "iPhone 14",
  "description": "...",
  "price": 999,
  "category": "Electronics",
  "images": [],
  "location": "New York, NY",
  "created_by": "user_uuid",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### Create Product
```
POST /api/products
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "iPhone 14",
  "description": "Excellent condition",
  "price": 999,
  "category": "Electronics",
  "location": "New York, NY"
}

Response: 201 Created
{ product object }
```

#### Update Product
```
PUT /api/products/:id
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "iPhone 14 Pro",
  "description": "Updated description",
  "price": 1099,
  "category": "Electronics",
  "location": "New York, NY"
}

Response: 200 OK
{ updated product object }
```

#### Delete Product
```
DELETE /api/products/:id
Authorization: Bearer jwt_token_here

Response: 200 OK
{ "message": "Product deleted successfully" }
```

### Admin Endpoints

#### Get All Users
```
GET /api/admin/users?limit=10&offset=0
Authorization: Bearer admin_jwt_token

Response: 200 OK
{
  "users": [ ... ],
  "total": 15
}
```

#### Delete User
```
DELETE /api/admin/users/:id
Authorization: Bearer admin_jwt_token

Response: 200 OK
{ "message": "User deleted successfully" }
```

#### Get Dashboard Stats
```
GET /api/admin/dashboard
Authorization: Bearer admin_jwt_token

Response: 200 OK
{
  "totalUsers": 15,
  "totalProducts": 42,
  "totalRevenue": 25000,
  "recentUsers": [ ... ],
  "recentProducts": [ ... ]
}
```

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Frontend stores token in localStorage
4. Axios interceptor adds token to all requests
5. Backend validates token and processes request
6. On token expiry, user is redirected to login

## User Roles

- **User**: Can create, edit, and delete their own products
- **Admin**: Can manage all users and products, view dashboard stats

## Error Handling

The application includes comprehensive error handling:

- Validation errors with field-specific messages
- HTTP status codes for different error scenarios
- User-friendly error messages in the UI
- Server-side input validation
- Proper CORS configuration

## Security Features

- Password hashing with bcryptjs
- JWT-based stateless authentication
- CORS protection
- SQL injection prevention with parameterized queries
- Environment variable protection
- Role-based access control

## Database Schema

### Users Table
```sql
- id (UUID, PK)
- name (VARCHAR)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, hashed)
- avatar (VARCHAR, nullable)
- role (VARCHAR: 'user' | 'admin')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Products Table
```sql
- id (UUID, PK)
- title (VARCHAR)
- description (TEXT)
- price (DECIMAL)
- category (VARCHAR)
- images (JSON array)
- location (VARCHAR)
- created_by (UUID, FK -> users.id)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Deployment

### Heroku / Vercel

1. **Backend Deployment (Heroku)**:
   - Create Heroku app
   - Add PostgreSQL addon
   - Set environment variables
   - Deploy from Git

2. **Frontend Deployment (Vercel)**:
   - Import project from GitHub
   - Set `NEXT_PUBLIC_API_URL` environment variable
   - Deploy

### Docker

Dockerfiles can be created for both frontend and backend for containerized deployment.

## Development Guidelines

- Follow existing code patterns and structure
- Use TypeScript for type safety
- Add comments for complex logic
- Test API endpoints with provided examples
- Maintain consistent naming conventions
- Keep components focused and reusable

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify user permissions

### Port Already in Use
- Change `PORT` in backend `.env`
- Change port in `npm run dev` for frontend

### CORS Errors
- Check `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL matches

### Token Expiration
- User will be redirected to login
- Token is automatically removed from localStorage

## Contributing

1. Create a new branch for features
2. Follow the existing code style
3. Write clear commit messages
4. Create pull request with description

## License

ISC

## Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ for a better marketplace experience**
