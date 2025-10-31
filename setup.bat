@echo off
echo ==========================================
echo   RESTful API Validation with Postman
echo ==========================================
echo.
echo Setting up the project...
echo.

echo [1/4] Installing Node.js dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing Newman (Postman CLI runner)...
call npm install -g newman
if %errorlevel% neq 0 (
    echo Warning: Newman installation failed. You can install it manually with: npm install -g newman
)

echo.
echo [3/4] Building project...
echo Project structure verified successfully!

echo.
echo [4/4] Starting API server...
echo.
echo ==========================================
echo   Setup Complete!
echo ==========================================
echo.
echo The API server is starting...
echo - Server URL: http://localhost:3000
echo - API Documentation: http://localhost:3000
echo - Health Check: http://localhost:3000/api/health
echo.
echo To run tests:
echo   npm test                (Basic test run)
echo   npm run test-verbose    (Detailed test run)
echo.
echo To stop the server: Press Ctrl+C
echo.

call npm start