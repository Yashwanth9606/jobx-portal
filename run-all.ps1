$baseDir = "c:\Users\cheth\OneDrive\Documents\yashwanthIBM\job-portal-microservices"
Write-Host "Starting API Gateway..."
Start-Process powershell -ArgumentList "-NoExit -Title 'API Gateway' -Command `"cd '$baseDir\api-gateway'; npm start`""

Write-Host "Starting User Service..."
Start-Process powershell -ArgumentList "-NoExit -Title 'User Service' -Command `"cd '$baseDir\user-service'; npm start`""

Write-Host "Starting Job Service..."
Start-Process powershell -ArgumentList "-NoExit -Title 'Job Service' -Command `"cd '$baseDir\job-service'; npm start`""

Write-Host "Starting Application Service..."
Start-Process powershell -ArgumentList "-NoExit -Title 'Application Service' -Command `"cd '$baseDir\application-service'; npm start`""

Write-Host "Starting Notification Service..."
Start-Process powershell -ArgumentList "-NoExit -Title 'Notification Service' -Command `"cd '$baseDir\notification-service'; npm start`""

Write-Host "Starting Frontend..."
Start-Process powershell -ArgumentList "-NoExit -Title 'Frontend' -Command `"cd '$baseDir\frontend'; npm run dev`""

Write-Host "All services started in separate windows!"
