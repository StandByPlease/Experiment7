# 🚀 Quick Setup Guide - RESTful API Validation with Postman

## ✨ What You'll Get
- 🖥️ **Complete REST API** with CRUD operations
- 🧪 **15+ Postman Tests** for comprehensive validation
- 📊 **Automated Testing** via command line
- 🌍 **Environment Configs** for dev/prod
- 📱 **One-Click Setup** - ready in 30 seconds!

## 🎯 One-Click Setup

### For Windows:
```cmd
Double-click setup.bat
```

### For Mac/Linux:
```bash
chmod +x setup.sh
./setup.sh
```

### Manual Setup:
```bash
npm install
npm install -g newman
npm start
```

## 🧪 Instant Testing

Once the server starts (http://localhost:3000):

### Option 1: Command Line Testing
```bash
npm test                # Quick test run
npm run test-verbose    # Detailed results
```

### Option 2: Postman GUI
1. Import `postman-collection.json`
2. Import `postman-environment.json`
3. Select "Development Environment"
4. Run the collection

## 📋 What Gets Tested

### ✅ **API Endpoints:**
- GET `/` - API info
- GET `/api/health` - Health check
- GET `/api/users` - List users (with pagination)
- POST `/api/users` - Create user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user
- GET `/api/posts` - List posts
- POST `/api/posts` - Create post

### 🔍 **Validations:**
- ✅ Status codes (200, 201, 404, 400, etc.)
- ✅ Response structure and data types
- ✅ Error handling and messages
- ✅ Response time performance
- ✅ Data validation (email, age, etc.)
- ✅ Pagination and filtering
- ✅ CRUD operation integrity

## 🎉 Ready to Clone & Run!

This project is designed to work immediately after cloning:
1. Clone/download the project
2. Run setup script
3. Start testing!

No complex configuration needed! 🚀