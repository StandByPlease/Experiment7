# 🧪 RESTful API Validation with Postman

A complete project for validating RESTful APIs using Postman with comprehensive CRUD operations, automated testing, and proper error handling. This project includes a Node.js/Express API server and extensive Postman collections for thorough API validation.

## 🎯 Project Overview

This project demonstrates best practices for:
- ✅ **RESTful API Design** - Proper HTTP methods, status codes, and response formats
- 🧪 **API Testing** - Comprehensive validation using Postman collections
- 🔄 **CRUD Operations** - Complete Create, Read, Update, Delete functionality
- 📊 **Data Validation** - Input validation and error handling
- 🌍 **Environment Management** - Different configurations for dev/prod
- 🚀 **Automated Testing** - Command-line test execution with Newman

## ✨ Features

### 🖥️ **API Server Features:**
- **Express.js REST API** with proper routing
- **CRUD operations** for Users and Posts
- **Input validation** with detailed error messages
- **Pagination** and filtering for GET requests
- **Error handling** with consistent response format
- **Security middleware** (Helmet, CORS, Rate Limiting)
- **Request logging** with Morgan
- **Health check endpoints**

### 🧪 **Postman Testing Features:**
- **Comprehensive test collection** with 15+ test scenarios
- **Automated validations** for status codes, response structure, and data integrity
- **Environment variables** for different deployment stages
- **Pre/Post request scripts** for dynamic testing
- **Error handling tests** for edge cases
- **Response time validation**
- **Data format validation** (email, timestamps, etc.)

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Postman** (Optional - for GUI testing) - [Download here](https://www.postman.com/)
- **Newman** (CLI runner) - Will be installed automatically

### Installation & Setup

#### Option 1: One-Click Setup (Windows)
```bash
# Double-click setup.bat in the project folder
```

#### Option 2: One-Click Setup (Mac/Linux)
```bash
# Make executable and run
chmod +x setup.sh
./setup.sh
```

#### Option 3: Manual Setup
```bash
# 1. Navigate to project directory
cd Postman

# 2. Install dependencies
npm install

# 3. Install Newman (Postman CLI runner) globally
npm install -g newman

# 4. Start the API server
npm start
```

## 📋 API Endpoints

### 🏥 **Health & Info**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information and available endpoints |
| GET | `/api/health` | Health check with uptime and status |

### 👥 **Users CRUD**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users (with pagination) |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user (full update) |
| PATCH | `/api/users/:id` | Partial update user |
| DELETE | `/api/users/:id` | Delete user |

### 📝 **Posts CRUD**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts (with author info) |
| GET | `/api/posts/:id` | Get post by ID |
| POST | `/api/posts` | Create new post |

### 🔍 **Query Parameters**
- **Users**: `?page=1&limit=10&role=admin&search=john`
- **Posts**: `?authorId=123&status=published`

## 🧪 Running Tests

### 1. Start the API Server
```bash
npm start
# Server will be available at http://localhost:3000
```

### 2. Run Postman Tests via CLI
```bash
# Basic test run
npm test

# Verbose test run with detailed output
npm run test-verbose

# Manual Newman command
newman run postman-collection.json -e postman-environment.json
```

### 3. Import into Postman GUI
1. Open Postman application
2. Click "Import" button
3. Import `postman-collection.json`
4. Import `postman-environment.json`
5. Select the "Development Environment"
6. Run the collection

## 🌍 Environment Configuration

### Development Environment
- **Base URL**: `http://localhost:3000`
- **Timeout**: 5 seconds
- **File**: `postman-environment.json`

### Production Environment
- **Base URL**: `https://your-api-domain.com`
- **Timeout**: 10 seconds
- **File**: `postman-environment-prod.json`

## 📁 Project Structure

```
Postman/
├── server.js                      # Express.js API server
├── package.json                   # Project dependencies
├── postman-collection.json        # Postman test collection
├── postman-environment.json       # Development environment
├── postman-environment-prod.json  # Production environment
├── setup.bat                      # Windows setup script
├── setup.sh                       # Unix/Mac setup script
├── test-results.json             # Test results (generated)
└── README.md                      # This file
```

## 🧪 Test Scenarios Covered

### ✅ **Positive Test Cases**
1. **Health Check** - Server status and info
2. **Get All Users** - Pagination and filtering
3. **Get User by ID** - Individual user retrieval
4. **Create User** - New user creation with validation
5. **Update User** - Full user update (PUT)
6. **Partial Update** - Selective field update (PATCH)
7. **Delete User** - User removal
8. **Create Post** - New post creation
9. **Get All Posts** - Posts with author information

### ❌ **Negative Test Cases**
1. **Invalid User ID** - 404 error handling
2. **Validation Errors** - Field validation (name, email, age)
3. **Duplicate Email** - Conflict handling
4. **Missing Required Fields** - Bad request handling
5. **Invalid Endpoints** - 404 for non-existent routes
6. **Malformed JSON** - Parse error handling

### 🔍 **Validation Checks**
- **Status Codes** - Proper HTTP response codes
- **Response Structure** - Consistent JSON format
- **Data Types** - Correct field types and formats
- **Response Time** - Performance validation
- **Error Messages** - Clear error descriptions
- **Timestamps** - Valid ISO 8601 formats
- **Email Validation** - Proper email format
- **Pagination** - Correct pagination metadata

## 🛠️ Customization

### Adding New API Endpoints

1. **Add route in server.js**:
```javascript
app.get('/api/new-endpoint', (req, res) => {
  res.json({ message: 'New endpoint' });
});
```

2. **Add test in Postman collection**:
```json
{
  \"name\": \"Test New Endpoint\",
  \"request\": {
    \"method\": \"GET\",
    \"url\": \"{{baseUrl}}/api/new-endpoint\"
  },
  \"event\": [{
    \"listen\": \"test\",
    \"script\": {
      \"exec\": [
        \"pm.test('Status code is 200', function () {\",
        \"  pm.response.to.have.status(200);\",
        \"});\"
      ]
    }
  }]
}
```

### Environment Variables

Add new environment variables in `postman-environment.json`:
```json
{
  \"key\": \"newVariable\",
  \"value\": \"newValue\",
  \"type\": \"default\",
  \"enabled\": true
}
```

## 📊 API Response Format

### Success Response
```json
{
  \"success\": true,
  \"data\": {
    \"id\": \"123\",
    \"name\": \"John Doe\",
    \"email\": \"john@example.com\"
  },
  \"message\": \"Operation successful\"
}
```

### Error Response
```json
{
  \"success\": false,
  \"error\": \"Validation failed\",
  \"code\": \"VALIDATION_ERROR\",
  \"details\": [\"Email is required\"]
}
```

### Pagination Response
```json
{
  \"success\": true,
  \"data\": [...],
  \"pagination\": {
    \"currentPage\": 1,
    \"totalPages\": 5,
    \"totalItems\": 50,
    \"itemsPerPage\": 10
  }
}
```

## 🔧 Development

### Adding Middleware
```javascript
// Custom middleware example
app.use('/api', (req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Database Integration
Replace the in-memory arrays with your preferred database:
```javascript
// Example with MongoDB/Mongoose
const User = require('./models/User');

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
```

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Change port in server.js or kill existing process
   netstat -ano | findstr :3000
   taskkill /PID <pid> /F
   ```

2. **Newman Not Found**
   ```bash
   npm install -g newman
   # Or use npx: npx newman run postman-collection.json
   ```

3. **Tests Failing**
   - Ensure server is running on correct port
   - Check environment variables are set correctly
   - Verify API endpoints are accessible

### Debug Mode

Run server with debug logging:
```bash
DEBUG=* npm start
```

Run tests with verbose output:
```bash
newman run postman-collection.json -e postman-environment.json --verbose
```

## 📈 Performance Testing

### Load Testing with Newman
```bash
# Run collection 10 times
newman run postman-collection.json -n 10

# With delay between requests
newman run postman-collection.json --delay-request 1000
```

### Monitoring Response Times
All tests include automatic response time validation (< 5000ms).

## 🔐 Security Considerations

The API includes several security measures:
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - 100 requests per 15 minutes per IP
- **Input Validation** - Sanitization and validation
- **Error Handling** - No sensitive information in error messages

## 📚 Additional Resources

- [Postman Documentation](https://learning.postman.com/)
- [Newman CLI Documentation](https://github.com/postmanlabs/newman)
- [Express.js Guide](https://expressjs.com/)
- [REST API Best Practices](https://restfulapi.net/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- **Express.js** - Fast, unopinionated web framework
- **Postman** - API development and testing platform
- **Newman** - Command-line collection runner

---

**🚀 Happy API Testing!**

*Built with ❤️ for learning RESTful API validation with Postman*