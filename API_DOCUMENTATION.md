# Marketplace API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

## Response Format

All responses are JSON format with the following structure:

### Success Response
```json
{
  "message": "Action completed successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "error": "Description of what went wrong"
}
```

## Endpoints

### 1. Authentication Endpoints

#### 1.1 Register User

**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error (400 Bad Request):**
```json
{
  "error": "Email already registered"
}
```

**Validation Rules:**
- name: Required, non-empty string
- email: Required, valid email format
- password: Minimum 6 characters
- confirmPassword: Must match password

---

#### 1.2 Login User

**POST** `/auth/login`

Authenticate and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error (401 Unauthorized):**
```json
{
  "error": "Invalid credentials"
}
```

---

#### 1.3 Get Current User Profile

**GET** `/auth/me`

Get the current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": null,
  "role": "user",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Error (401 Unauthorized):**
```json
{
  "error": "No token provided"
}
```

---

#### 1.4 Logout User

**POST** `/auth/logout`

Logout user (token-based, client removes token).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "message": "Logout successful"
}
```

---

### 2. Product Endpoints

#### 2.1 Get All Products

**GET** `/products`

Get all products with pagination and filtering.

**Query Parameters:**
- `limit` (integer, default: 10, max: 100) - Number of products per page
- `offset` (integer, default: 0) - Number of products to skip
- `search` (string, optional) - Search in title and description
- `category` (string, optional) - Filter by category
- `minPrice` (number, optional) - Minimum price filter
- `maxPrice` (number, optional) - Maximum price filter

**Example Request:**
```
GET /products?limit=10&offset=0&category=Electronics&minPrice=100&maxPrice=500&search=laptop
```

**Response (200 OK):**
```json
{
  "products": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "title": "iPhone 14 Pro",
      "description": "Excellent condition, no scratches",
      "price": 999.99,
      "category": "Electronics",
      "images": ["/uploads/products/image1.jpg"],
      "location": "New York, NY",
      "created_by": "550e8400-e29b-41d4-a716-446655440000",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 42
}
```

---

#### 2.2 Get Single Product

**GET** `/products/:id`

Get details of a single product.

**Path Parameters:**
- `id` (UUID) - Product ID

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "title": "iPhone 14 Pro",
  "description": "Excellent condition, no scratches",
  "price": 999.99,
  "category": "Electronics",
  "images": ["/uploads/products/image1.jpg"],
  "location": "New York, NY",
  "created_by": "550e8400-e29b-41d4-a716-446655440000",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Error (404 Not Found):**
```json
{
  "error": "Product not found"
}
```

---

#### 2.3 Create Product

**POST** `/products`

Create a new product listing.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "iPhone 14 Pro",
  "description": "Excellent condition, no scratches. 128GB storage.",
  "price": 999.99,
  "category": "Electronics",
  "location": "New York, NY"
}
```

**Response (201 Created):**
```json
{
  "message": "Product created successfully",
  "product": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "title": "iPhone 14 Pro",
    "description": "Excellent condition, no scratches. 128GB storage.",
    "price": 999.99,
    "category": "Electronics",
    "images": [],
    "location": "New York, NY",
    "created_by": "550e8400-e29b-41d4-a716-446655440000",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

**Error (400 Bad Request):**
```json
{
  "errors": [
    "Title is required and must be a non-empty string",
    "Price is required and must be a valid positive number"
  ]
}
```

**Validation Rules:**
- title: Required, non-empty string
- description: Required, non-empty string
- price: Required, positive number
- category: Required, valid category
- location: Required, non-empty string

---

#### 2.4 Update Product

**PUT** `/products/:id`

Update an existing product.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Path Parameters:**
- `id` (UUID) - Product ID

**Request Body:**
```json
{
  "title": "iPhone 14 Pro Max",
  "description": "Updated description",
  "price": 1099.99,
  "category": "Electronics",
  "location": "Los Angeles, CA"
}
```

**Response (200 OK):**
```json
{
  "message": "Product updated successfully",
  "product": { ... }
}
```

**Error (403 Forbidden):**
```json
{
  "error": "Only creator or admin can update this product"
}
```

**Note:** Only the product creator or admin can update a product.

---

#### 2.5 Delete Product

**DELETE** `/products/:id`

Delete a product listing.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**
- `id` (UUID) - Product ID

**Response (200 OK):**
```json
{
  "message": "Product deleted successfully"
}
```

**Error (403 Forbidden):**
```json
{
  "error": "Only creator or admin can delete this product"
}
```

---

#### 2.6 Get User's Products

**GET** `/products/user/my-products`

Get all products created by the current user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `limit` (integer, default: 10, max: 100)
- `offset` (integer, default: 0)

**Response (200 OK):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "title": "iPhone 14 Pro",
    ...
  }
]
```

---

### 3. Admin Endpoints

**Note:** All admin endpoints require user to have `role: "admin"`.

#### 3.1 Get All Users

**GET** `/admin/users`

Get list of all users (admin only).

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Query Parameters:**
- `limit` (integer, default: 10, max: 100)
- `offset` (integer, default: 0)

**Response (200 OK):**
```json
{
  "users": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": null,
      "role": "user",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 15
}
```

**Error (403 Forbidden):**
```json
{
  "error": "Admin access required"
}
```

---

#### 3.2 Delete User

**DELETE** `/admin/users/:id`

Delete a user account (admin only).

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Path Parameters:**
- `id` (UUID) - User ID

**Response (200 OK):**
```json
{
  "message": "User deleted successfully"
}
```

---

#### 3.3 Get Dashboard Statistics

**GET** `/admin/dashboard`

Get dashboard statistics and recent activity (admin only).

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Response (200 OK):**
```json
{
  "totalUsers": 15,
  "totalProducts": 42,
  "totalRevenue": 25000.50,
  "recentUsers": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "recentProducts": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "title": "iPhone 14 Pro",
      "price": 999.99,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or validation error |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

## Rate Limiting

Currently no rate limiting is implemented. It's recommended to add rate limiting in production.

## CORS

The API allows requests from `http://localhost:3000` by default. Update `CORS_ORIGIN` environment variable for different domains.

## Error Handling

### Common Error Scenarios

**No Token Provided:**
```json
{
  "error": "No token provided"
}
```

**Invalid Token:**
```json
{
  "error": "Invalid or expired token"
}
```

**Validation Error:**
```json
{
  "errors": [
    "Field name: Error message",
    "Another field: Another error message"
  ]
}
```

---

## Example Workflows

### Complete User Registration & Product Creation Flow

1. **Register User**
   ```
   POST /auth/register
   { name, email, password, confirmPassword }
   → Returns token
   ```

2. **Create Product**
   ```
   POST /products
   Headers: { Authorization: Bearer <token> }
   { title, description, price, category, location }
   → Returns product
   ```

3. **Get All Products**
   ```
   GET /products?limit=10
   → Returns products list
   ```

4. **Get Product Details**
   ```
   GET /products/:id
   → Returns product details
   ```

5. **Update Product**
   ```
   PUT /products/:id
   Headers: { Authorization: Bearer <token> }
   { title, description, price, category, location }
   → Returns updated product
   ```

6. **Delete Product**
   ```
   DELETE /products/:id
   Headers: { Authorization: Bearer <token> }
   → Returns success message
   ```

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123","confirmPassword":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Products
```bash
curl -X GET http://localhost:5000/api/products?limit=10&offset=0
```

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"iPhone","description":"Great condition","price":999,"category":"Electronics","location":"NY"}'
```

---

## Support

For API issues, check:
1. Request format and headers
2. Token validity and expiration
3. Server logs
4. Database connectivity

---

**API Version:** 1.0.0  
**Last Updated:** 2024-01-15
