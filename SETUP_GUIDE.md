# Complete Setup Guide - Marketplace Platform

This guide will help you get the Marketplace Platform up and running on your local machine.

## Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** 18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** 8.0.0 or higher (comes with Node.js) or **yarn**/**pnpm**
- **PostgreSQL** 12 or higher ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/))

### Verify Installations

```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show 8.0.0 or higher
psql --version    # Should show 12.0 or higher
git --version     # Should show version 2.0.0 or higher
```

---

## Step 1: Database Setup

### 1.1 Start PostgreSQL Server

**On macOS (with Homebrew):**
```bash
brew services start postgresql
```

**On Windows:**
- PostgreSQL should start automatically after installation
- Check Services to ensure it's running

**On Linux:**
```bash
sudo systemctl start postgresql
```

### 1.2 Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create the marketplace database
CREATE DATABASE marketplace_db;

# Exit psql
\q
```

### 1.3 Verify Database Creation

```bash
psql -U postgres -d marketplace_db
# Should connect successfully
\q
```

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```bash
cd backend
```

### 2.2 Install Dependencies

```bash
npm install
```

This will install:
- Express.js (web framework)
- TypeScript (type safety)
- PostgreSQL (pg driver)
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- cors for cross-origin requests
- And other essential packages

### 2.3 Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Environment
NODE_ENV=development

# Server Configuration
PORT=5000

# Database Configuration
# Format: postgresql://username:password@host:port/database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/marketplace_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**Important:** Change `JWT_SECRET` to a unique, secure value for production.

### 2.4 Verify Backend Setup

```bash
# Check if TypeScript compiles without errors
npm run build

# Should create a dist/ folder
ls dist/
```

### 2.5 Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev
```

Expected output:
```
✓ Database connected successfully
✓ Database migrations completed successfully
✓ Server running on http://localhost:5000
✓ Environment: development
```

### 2.6 Test Backend API

In a new terminal, test the health check:

```bash
curl http://localhost:5000/api/health
# Should return: {"status":"OK","timestamp":"..."}
```

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal and Navigate to Frontend

```bash
# From project root
cd frontend
```

### 3.2 Install Dependencies

```bash
npm install
```

This will install:
- Next.js (React framework)
- React & React DOM
- TypeScript
- Tailwind CSS (styling)
- Axios (HTTP client)
- And other dependencies

### 3.3 Configure Environment Variables

Create a `.env.local` file in the `frontend` directory:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3.4 Start Frontend Server

```bash
npm run dev
```

Expected output:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

---

## Step 4: Verify Everything is Working

### 4.1 Open Browser

Navigate to:
```
http://localhost:3000
```

You should see the Marketplace homepage.

### 4.2 Test User Registration

1. Click "Register" in the navigation
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Register"
4. You should be logged in and redirected to home

### 4.3 Test Product Creation

1. Click "Sell" in the navigation
2. Fill in product form:
   - Title: Test Product
   - Description: This is a test product
   - Price: 99.99
   - Category: Electronics
   - Location: New York, NY
3. Click "Create Product"
4. You should see your product on the homepage

### 4.4 Test Admin Panel (Optional)

To access the admin panel, you need an admin account:

1. Manually create an admin user via database:

```bash
# Connect to database
psql -U postgres -d marketplace_db

# Insert admin user (replace with desired values)
INSERT INTO users (name, email, password, role)
VALUES (
  'Admin User',
  'admin@example.com',
  '$2a$10$... (hashed password for 'admin123')',
  'admin'
);

\q
```

Or directly via SQL script. Once created, you can:

1. Login with admin credentials
2. Click "Admin" in navigation
3. View dashboard, manage users and products

---

## Troubleshooting

### Database Connection Error

**Error:** `connect ECONNREFUSED 127.0.0.1:5432`

**Solution:**
```bash
# Start PostgreSQL
brew services start postgresql  # macOS
# or
sudo systemctl start postgresql  # Linux
# or check Windows Services
```

### Port Already in Use

**Error:** `Error: listen EADDRINUSE :::5000`

**Solution 1 - Change Port:**
Edit `backend/.env`:
```env
PORT=5001
```

**Solution 2 - Kill Process:**
```bash
# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Module Not Found Errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
Ensure `backend/.env` has:
```env
CORS_ORIGIN=http://localhost:3000
```

### Cannot Find Module 'dotenv'

**Solution:**
```bash
cd backend
npm install dotenv
```

---

## Development Tips

### 1. Using npm Scripts

**Backend:**
```bash
npm run dev      # Start with auto-reload
npm run build    # Build TypeScript to JavaScript
npm start        # Run built application
```

**Frontend:**
```bash
npm run dev      # Start development server
npm run build    # Create production build
npm start        # Run production build locally
```

### 2. Database Management

Connect to database:
```bash
psql -U postgres -d marketplace_db
```

Useful commands:
```sql
\dt                        -- List all tables
SELECT * FROM users;       -- View users
SELECT * FROM products;    -- View products
\d users                   -- Describe users table
DELETE FROM products;      -- Clear products
```

### 3. Testing API with cURL

```bash
# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123","confirmPassword":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'

# Get products
curl http://localhost:5000/api/products
```

### 4. Browser DevTools

Use browser DevTools (F12) to:
- Inspect network requests
- Check stored tokens in localStorage
- Debug React components
- Monitor console for errors

---

## Environment Configuration Reference

### Backend (.env)

| Variable | Purpose | Example |
|----------|---------|---------|
| NODE_ENV | Execution environment | development, production |
| PORT | Server port | 5000 |
| DATABASE_URL | PostgreSQL connection | postgresql://user:pass@localhost:5432/db |
| JWT_SECRET | Token signing secret | your-super-secret-key |
| JWT_EXPIRE | Token expiration | 7d, 24h |
| CORS_ORIGIN | Allowed frontend URL | http://localhost:3000 |

### Frontend (.env.local)

| Variable | Purpose | Example |
|----------|---------|---------|
| NEXT_PUBLIC_API_URL | Backend API URL | http://localhost:5000/api |

---

## Project Structure

```
marketplace/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.ts
│   ├── uploads/
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env (create from .env.example)
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (products)/
│   │   ├── (admin)/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── utils/
│   ├── styles/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── .env.local (create from .env.example)
│   └── .env.example
│
├── README.md
├── API_DOCUMENTATION.md
└── SETUP_GUIDE.md (this file)
```

---

## Next Steps

1. **Read Documentation:**
   - [README.md](./README.md) - Project overview
   - [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API reference

2. **Explore Code:**
   - Backend controllers in `backend/src/controllers/`
   - Frontend components in `frontend/components/`

3. **Customize:**
   - Update brand colors in `frontend/tailwind.config.ts`
   - Add new features
   - Extend API endpoints

4. **Deploy:**
   - Backend: Heroku, Railway, or custom VPS
   - Frontend: Vercel, Netlify, or GitHub Pages

---

## Getting Help

### Common Issues

Check these files first:
1. `README.md` - General information
2. `API_DOCUMENTATION.md` - API details
3. Backend `.env.example` - Configuration template
4. Frontend `.env.example` - Configuration template

### Logs and Debugging

**Backend logs:**
```bash
# Check terminal running 'npm run dev'
# Look for [Error] prefixed messages
```

**Frontend logs:**
```bash
# Check browser console (F12)
# Network tab for API requests
# Application tab for localStorage
```

---

## Performance Tips

1. **Database Indexes:** Already configured for common queries
2. **Frontend:** Uses Next.js for optimization
3. **API Pagination:** Limit results to reduce data transfer

---

## Security Notes

1. **Never commit .env files** with real credentials
2. **Change JWT_SECRET** for production
3. **Use HTTPS** in production
4. **Add rate limiting** for production
5. **Validate all inputs** on backend

---

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Happy coding! 🚀**

For issues, check the API logs and browser console for error messages.
