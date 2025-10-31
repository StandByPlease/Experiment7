const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('combined')); // Logging

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED'
  }
});
app.use('/api/', limiter);

// In-memory database for demonstration
let users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    role: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    age: 25,
    role: 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let posts = [
  {
    id: '1',
    title: 'First Post',
    content: 'This is the content of the first post',
    authorId: '1',
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Helper functions
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validateUser = (user) => {
  const errors = [];
  
  if (!user.name || user.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }
  
  if (!user.email || !validateEmail(user.email)) {
    errors.push('Valid email is required');
  }
  
  if (!user.age || user.age < 1 || user.age > 150) {
    errors.push('Age must be between 1 and 150');
  }
  
  if (user.role && !['admin', 'user', 'moderator'].includes(user.role)) {
    errors.push('Role must be admin, user, or moderator');
  }
  
  return errors;
};

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'RESTful API Server for Postman Validation',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      posts: '/api/posts',
      health: '/api/health'
    },
    documentation: 'Import the Postman collection to test all endpoints'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0'
  });
});

// Users CRUD Operations

// GET /api/users - Get all users
app.get('/api/users', (req, res) => {
  const { page = 1, limit = 10, role, search } = req.query;
  
  let filteredUsers = [...users];
  
  // Filter by role
  if (role) {
    filteredUsers = filteredUsers.filter(user => user.role === role);
  }
  
  // Search by name or email
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredUsers = filteredUsers.filter(user => 
      user.name.toLowerCase().includes(searchTerm) || 
      user.email.toLowerCase().includes(searchTerm)
    );
  }
  
  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: paginatedUsers,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredUsers.length / limit),
      totalItems: filteredUsers.length,
      itemsPerPage: parseInt(limit)
    }
  });
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
      code: 'USER_NOT_FOUND'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// POST /api/users - Create new user
app.post('/api/users', (req, res) => {
  const userData = req.body;
  
  // Validate input
  const validationErrors = validateUser(userData);
  if (validationErrors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: validationErrors,
      code: 'VALIDATION_ERROR'
    });
  }
  
  // Check if email already exists
  const existingUser = users.find(u => u.email === userData.email);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      error: 'Email already exists',
      code: 'EMAIL_EXISTS'
    });
  }
  
  const newUser = {
    id: uuidv4(),
    name: userData.name.trim(),
    email: userData.email.toLowerCase(),
    age: parseInt(userData.age),
    role: userData.role || 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: 'User created successfully'
  });
});

// PUT /api/users/:id - Update user
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const userData = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
      code: 'USER_NOT_FOUND'
    });
  }
  
  // Validate input
  const validationErrors = validateUser(userData);
  if (validationErrors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: validationErrors,
      code: 'VALIDATION_ERROR'
    });
  }
  
  // Check if email already exists (excluding current user)
  const existingUser = users.find(u => u.email === userData.email && u.id !== id);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      error: 'Email already exists',
      code: 'EMAIL_EXISTS'
    });
  }
  
  const updatedUser = {
    ...users[userIndex],
    name: userData.name.trim(),
    email: userData.email.toLowerCase(),
    age: parseInt(userData.age),
    role: userData.role || users[userIndex].role,
    updatedAt: new Date().toISOString()
  };
  
  users[userIndex] = updatedUser;
  
  res.json({
    success: true,
    data: updatedUser,
    message: 'User updated successfully'
  });
});

// PATCH /api/users/:id - Partial update user
app.patch('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
      code: 'USER_NOT_FOUND'
    });
  }
  
  const updatedUser = {
    ...users[userIndex],
    ...updates,
    id: users[userIndex].id, // Ensure ID cannot be changed
    createdAt: users[userIndex].createdAt, // Ensure createdAt cannot be changed
    updatedAt: new Date().toISOString()
  };
  
  users[userIndex] = updatedUser;
  
  res.json({
    success: true,
    data: updatedUser,
    message: 'User updated successfully'
  });
});

// DELETE /api/users/:id - Delete user
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  
  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'User not found',
      code: 'USER_NOT_FOUND'
    });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    success: true,
    data: deletedUser,
    message: 'User deleted successfully'
  });
});

// Posts CRUD Operations

// GET /api/posts - Get all posts
app.get('/api/posts', (req, res) => {
  const { authorId, status } = req.query;
  
  let filteredPosts = [...posts];
  
  if (authorId) {
    filteredPosts = filteredPosts.filter(post => post.authorId === authorId);
  }
  
  if (status) {
    filteredPosts = filteredPosts.filter(post => post.status === status);
  }
  
  // Add author information
  const postsWithAuthors = filteredPosts.map(post => {
    const author = users.find(u => u.id === post.authorId);
    return {
      ...post,
      author: author ? { id: author.id, name: author.name, email: author.email } : null
    };
  });
  
  res.json({
    success: true,
    data: postsWithAuthors
  });
});

// GET /api/posts/:id - Get post by ID
app.get('/api/posts/:id', (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  
  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Post not found',
      code: 'POST_NOT_FOUND'
    });
  }
  
  const author = users.find(u => u.id === post.authorId);
  const postWithAuthor = {
    ...post,
    author: author ? { id: author.id, name: author.name, email: author.email } : null
  };
  
  res.json({
    success: true,
    data: postWithAuthor
  });
});

// POST /api/posts - Create new post
app.post('/api/posts', (req, res) => {
  const { title, content, authorId, status = 'draft' } = req.body;
  
  if (!title || title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      error: 'Title must be at least 3 characters long',
      code: 'VALIDATION_ERROR'
    });
  }
  
  if (!content || content.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'Content must be at least 10 characters long',
      code: 'VALIDATION_ERROR'
    });
  }
  
  if (!authorId) {
    return res.status(400).json({
      success: false,
      error: 'Author ID is required',
      code: 'VALIDATION_ERROR'
    });
  }
  
  // Verify author exists
  const author = users.find(u => u.id === authorId);
  if (!author) {
    return res.status(400).json({
      success: false,
      error: 'Author not found',
      code: 'AUTHOR_NOT_FOUND'
    });
  }
  
  const newPost = {
    id: uuidv4(),
    title: title.trim(),
    content: content.trim(),
    authorId,
    status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  posts.push(newPost);
  
  res.status(201).json({
    success: true,
    data: newPost,
    message: 'Post created successfully'
  });
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    code: 'NOT_FOUND'
  });
});

app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    code: 'INTERNAL_ERROR'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 RESTful API Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Users endpoint: http://localhost:${PORT}/api/users`);
  console.log(`📝 Posts endpoint: http://localhost:${PORT}/api/posts`);
});

module.exports = app;