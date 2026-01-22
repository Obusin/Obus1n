@echo off
echo Installing Obu's Portfolio Website Dependencies...
echo.

echo [1/2] Installing server dependencies...
cd server
call npm install
cd ..

echo.
echo [2/2] Installing client dependencies...
cd client
call npm install
cd ..

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Open a terminal and run: cd server ^&^& npm run dev
echo 2. Open another terminal and run: cd client ^&^& npm run dev
echo.
echo The backend will run on http://localhost:5000
echo The frontend will run on http://localhost:3000
echo.
pause

