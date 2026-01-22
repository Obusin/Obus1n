@echo off
echo ========================================
echo Testing Development Servers
echo ========================================
echo.

echo Testing Backend Server (Port 5000)...
curl http://localhost:5000/api/health
echo.
echo.

echo Testing Frontend Server (Port 3000)...
curl http://localhost:3000
echo.
echo.

echo Testing Frontend CSS...
curl http://localhost:3000/src/index.css
echo.
echo.

echo ========================================
echo Test Complete
echo ========================================
pause

