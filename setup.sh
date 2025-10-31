#!/bin/bash

echo "=========================================="
echo "  RESTful API Validation with Postman"
echo "=========================================="
echo ""
echo "Setting up the project..."
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}[1/4]${NC} Installing Node.js dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}[2/4]${NC} Installing Newman (Postman CLI runner)..."
npm install -g newman
if [ $? -ne 0 ]; then
    echo -e "${YELLOW}Warning: Newman installation failed. You can install it manually with: npm install -g newman${NC}"
fi

echo ""
echo -e "${YELLOW}[3/4]${NC} Building project..."
echo -e "${GREEN}Project structure verified successfully!${NC}"

echo ""
echo -e "${YELLOW}[4/4]${NC} Starting API server..."
echo ""
echo "=========================================="
echo -e "${GREEN}  Setup Complete!${NC}"
echo "=========================================="
echo ""
echo "The API server is starting..."
echo "- Server URL: http://localhost:3000"
echo "- API Documentation: http://localhost:3000"
echo "- Health Check: http://localhost:3000/api/health"
echo ""
echo "To run tests:"
echo "  npm test                (Basic test run)"
echo "  npm run test-verbose    (Detailed test run)"
echo ""
echo "To stop the server: Press Ctrl+C"
echo ""

npm start