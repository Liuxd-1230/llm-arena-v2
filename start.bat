@echo off
chcp 65001 >nul
title LLM Arena v2

echo.
echo ╔══════════════════════════════════════════╗
echo ║   LLM Arena v2 - 一键启动               ║
echo ╚══════════════════════════════════════════╝
echo.

:: 检查 Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] 未找到 Node.js，请先安装 https://nodejs.org/
    pause
    exit /b 1
)

:: 检查 node_modules
if not exist "node_modules" (
    echo [1/3] 首次运行，安装依赖...
    call npm install
    if %errorlevel% neq 0 (
        echo [错误] 安装依赖失败
        pause
        exit /b 1
    )
    echo.
)

:: 启动服务器
echo [2/3] 启动后端服务器 (端口 3001)...
start "LLM Arena Server" cmd /c "cd server && npx tsx watch src/index.ts"

:: 等待服务器启动
timeout /t 2 /nobreak >nul

:: 启动前端
echo [3/3] 启动前端开发服务器 (端口 5173)...
start "LLM Arena Client" cmd /c "cd client && npx vite"

:: 等待前端启动
timeout /t 3 /nobreak >nul

echo.
echo ╔══════════════════════════════════════════╗
echo ║   启动完成！                              ║
echo ║                                          ║
echo ║   前端: http://localhost:5173             ║
echo ║   后端: http://localhost:3001             ║
echo ║                                          ║
echo ║   关闭此窗口不会停止服务                   ║
echo ║   要停止服务，请关闭弹出的两个窗口         ║
echo ╚══════════════════════════════════════════╝
echo.

:: 自动打开浏览器
start http://localhost:5173

pause
