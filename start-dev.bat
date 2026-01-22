@echo off
echo Starting Obu's Portfolio Website...
echo.

echo Starting backend server...
start "Backend Server" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting frontend development server...
start "Frontend Dev Server" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo Development servers are starting...
echo ========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause > nul

