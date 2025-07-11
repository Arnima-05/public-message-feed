# GitHub Assignment Backend

A Node.js/Express backend with MySQL database and blockchain integration for secure message storage.

## Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 💬 **Message Management** - CRUD operations for messages
- ⛓️ **Blockchain Integration** - Messages stored with blockchain hashing
- 🗄️ **MySQL Database** - Reliable data storage
- 🔒 **Security** - Password hashing, input validation, CORS protection
- 📊 **API Documentation** - Comprehensive REST API

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Database Setup

1. **Create MySQL Database:**
```sql
CREATE DATABASE github_assignment_db;
```

2. **Database Configuration:**
Update the database connection in `config/db.js`:
```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'arnima@56',
  database: 'github_assignment_db'
};
```

## Installation

1. **Install Dependencies:**
```bash
cd backend
npm install
```

2. **Environment Variables:**
Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:3000
BLOCKCHAIN_DIFFICULTY=4
```

3. **Start the Server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |
| GET | `/profile` | Get user profile | Yes |
| PUT | `/profile` | Update user profile | Yes |
| PUT | `/change-password` | Change password | Yes |
| GET | `/users` | Get all users | Yes |

### Message Routes (`/api/messages`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create new message | Yes |
| GET | `/` | Get all messages | Yes |
| GET | `/my` | Get user's messages | Yes |
| GET | `/user/:userId` | Get messages by user | Yes |
| GET | `/:id` | Get message by ID | Yes |
| PUT | `/:id` | Update message | Yes |
| DELETE | `/:id` | Delete message | Yes |

### Blockchain Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/blockchain/verify` | Verify blockchain integrity | Yes |
| GET | `/blockchain/stats` | Get blockchain statistics | Yes |

## Request/Response Examples

### User Registration
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### User Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Message
```bash
POST /api/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Hello, this is my first message!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message created successfully",
  "data": {
    "message": {
      "id": 1,
      "content": "Hello, this is my first message!",
      "blockchain_hash": "a1b2c3d4e5f6...",
      "created_at": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Messages Table
```sql
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  blockchain_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Blockchain Table
```sql
CREATE TABLE blockchain (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message_id INT NOT NULL,
  hash VARCHAR(255) NOT NULL,
  previous_hash VARCHAR(255),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  nonce INT DEFAULT 0,
  FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE
);
```

## Blockchain Features

- **Proof of Work**: SHA-256 hashing with difficulty adjustment
- **Chain Integrity**: Automatic verification of blockchain integrity
- **Message Immutability**: Each message is cryptographically linked
- **Audit Trail**: Complete history of all message operations

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure authentication with expiration
- **Input Validation**: Express-validator for all inputs
- **CORS Protection**: Configurable cross-origin requests
- **Helmet**: Security headers
- **SQL Injection Protection**: Parameterized queries

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (to be implemented)

### File Structure
```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── authControllers.js # Authentication logic
│   └── messageController.js # Message management
├── middleware/
│   └── authMiddleware.js  # JWT authentication
├── models/
│   ├── user.js           # User model
│   └── Message.js        # Message model
├── routes/
│   ├── authRoutes.js     # Auth endpoints
│   └── messageRoutes.js  # Message endpoints
├── blockchain/
│   └── blockchain.js     # Blockchain implementation
├── server.js             # Main server file
├── package.json          # Dependencies
└── README.md            # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License. 