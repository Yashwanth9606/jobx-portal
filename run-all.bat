@echo off
set BASE_DIR=c:\Users\cheth\OneDrive\Documents\yashwanthIBM\job-portal-microservices

echo Starting API Gateway...
start "API Gateway" cmd /k "cd /d %BASE_DIR%\api-gateway && npm start"

echo Starting User Service...
start "User Service" cmd /k "cd /d %BASE_DIR%\user-service && npm start"

echo Starting Job Service...
start "Job Service" cmd /k "cd /d %BASE_DIR%\job-service && npm start"

echo Starting Application Service...
start "Application Service" cmd /k "cd /d %BASE_DIR%\application-service && npm start"

echo Starting Notification Service...
start "Notification Service" cmd /k "cd /d %BASE_DIR%\notification-service && npm start"

echo Starting Frontend...
start "Frontend" cmd /k "cd /d %BASE_DIR%\frontend && npm run dev"

echo All services started in separate CMD windows!
