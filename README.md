# GitHub Assignment - Full Stack Application

A modern full-stack web application with React frontend, Node.js/Express backend, MySQL database, and blockchain integration for secure message storage.

## 🚀 Features

### Frontend (React)
- **Modern UI/UX** - Beautiful animated login/signup forms
- **Responsive Design** - Works on all devices
- **Real-time Updates** - Live message management
- **Blockchain Integration** - View blockchain statistics and message hashes
- **JWT Authentication** - Secure user sessions

### Backend (Node.js/Express)
- **RESTful API** - Complete CRUD operations
- **JWT Authentication** - Secure token-based auth
- **MySQL Database** - Reliable data storage
- **Blockchain Integration** - SHA-256 hashing with proof-of-work
- **Input Validation** - Express-validator for data integrity
- **Security Features** - CORS, Helmet, bcrypt password hashing

### Database (MySQL)
- **User Management** - Secure user registration and profiles
- **Message Storage** - CRUD operations with blockchain hashes
- **Blockchain Records** - Complete audit trail of all operations

## 🗄️ Database Schema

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

## 🔌 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |
| GET | `/profile` | Get user profile | Yes |
| PUT | `/profile` | Update user profile | Yes |
| PUT | `/change-password` | Change password | Yes |
| GET | `/users` | Get all users | Yes |

### Messages (`/api/messages`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create new message | Yes |
| GET | `/` | Get all messages | Yes |
| GET | `/my` | Get user's messages | Yes |
| GET | `/user/:userId` | Get messages by user | Yes |
| GET | `/:id` | Get message by ID | Yes |
| PUT | `/:id` | Update message | Yes |
| DELETE | `/:id` | Delete message | Yes |

### Blockchain (`/api/messages/blockchain`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/verify` | Verify blockchain integrity | Yes |
| GET | `/stats` | Get blockchain statistics | Yes |

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. **Registration**: Users create accounts with name, email, and password
2. **Login**: Users authenticate with email and password
3. **Token Storage**: JWT tokens are stored in localStorage
4. **Protected Routes**: All message operations require valid JWT tokens

## ⛓️ Blockchain Features

### Proof of Work
- SHA-256 hashing algorithm
- Configurable difficulty (default: 4 leading zeros)
- Nonce calculation for block mining

### Message Immutability
- Each message is cryptographically linked
- Blockchain hash stored with every message
- Complete audit trail of all operations

### Integrity Verification
- Automatic blockchain integrity checks
- Hash validation for all blocks
- Previous hash verification

## 🎨 Frontend Features

### Login/Signup Form
- Animated toggle between login and signup
- Real-time form validation
- Error and success message display
- Loading states for better UX

### Dashboard
- User profile display
- Message creation and management
- Blockchain statistics visualization
- Real-time updates

### Responsive Design
- Mobile-first approach
- Modern glassmorphism design
- Smooth animations and transitions

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure authentication with expiration
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configurable cross-origin requests
- **SQL Injection Protection**: Parameterized queries
- **Security Headers**: Helmet middleware

## 📁 Project Structure

```
github-assignment/
├── backend/
│   ├── blockchain/
│   │   └── blockchain.js          # Blockchain implementation
│   ├── config/
│   │   └── db.js                  # Database configuration
│   ├── controllers/
│   │   ├── authControllers.js     # Authentication logic
│   │   └── messageController.js   # Message management
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT authentication
│   ├── models/
│   │   ├── user.js               # User model
│   │   └── Message.js            # Message model
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── messageRoutes.js      # Message endpoints
│   ├── server.js                 # Main server file
│   ├── package.json              # Backend dependencies
│   └── README.md                 # Backend documentation
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginPage.js      # Login/signup component
│   │   │   ├── Dashboard.js      # Dashboard component
│   │   │   ├── login.css         # Login styles
│   │   │   └── Dashboard.css     # Dashboard styles
│   │   ├── App.js                # Main app component
│   │   ├── index.js              # App entry point
│   │   └── index.css             # Global styles
│   └── package.json              # Frontend dependencies
├── package.json                  # Root package.json
└── README.md                     # This file
```

## 🚀 Running the Application

### Development Mode
1. Start MySQL server
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm start`
4. Open `http://localhost:3000` in your browser

### Production Mode
1. Build frontend: `cd frontend && npm run build`
2. Start backend: `cd backend && npm start`
3. Serve the built files from your web server

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Usage Examples

### Register a New User
```javascript
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
});
```

### Create a Message
```javascript
const response = await fetch('http://localhost:5000/api/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    content: 'Hello, this is my first message!'
  })
});
```

### Get Blockchain Statistics
```javascript
const response = await fetch('http://localhost:5000/api/messages/blockchain/stats', {
  headers: { 'Authorization': `Bearer ${token}` }
});
`
---

**Built with ❤️ using React, Node.js, Express, MySQL, and Blockchain technology**