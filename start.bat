@echo off
title LLM Arena v2

echo.
echo ========================================
echo   LLM Arena v2 - Startup
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found
    echo Please install from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/3] Installing dependencies...
    call npm install
    cd server && call npm install && cd ..
    cd client && call npm install && cd ..
    echo.
)

echo [2/3] Starting server on port 3001...
start "Server" cmd /c "cd server && npx tsx watch src/index.ts"

timeout /t 2 /nobreak >nul

echo [3/3] Starting client on port 5173...
start "Client" cmd /c "cd client && npx vite"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   Ready!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:3001
echo ========================================
echo.

start http://localhost:5173

pause
