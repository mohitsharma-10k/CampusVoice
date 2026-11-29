@echo off
echo ===================================================
echo   CampusVoice - Windows 1-Click System Launcher
echo ===================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "backend\node_modules\" (
    echo [NOTICE] Dependencies not detected. Running installer first...
    call install-windows.bat
)

echo [1/2] Starting CampusVoice Backend (Express + Socket.io on :5001)...
start "CampusVoice - Backend Server (:5001)" cmd /k "cd backend && npm start"

echo [2/2] Starting CampusVoice Frontend (Vite Dev Server on :5173)...
start "CampusVoice - Frontend Dev (:5173)" cmd /k "cd frontend && npm run dev"

echo.
echo Waiting 3 seconds for servers to initialize...
timeout /t 3 /nobreak >nul

echo Opening browser at http://localhost:5173/ ...
start http://localhost:5173/

echo.
echo ===================================================
echo   CampusVoice is now running!
echo   - Frontend:  http://localhost:5173/
echo   - Backend:   http://localhost:5001/api/health
echo   - Playbook:  See "playbook.pdf" in this folder!
echo ===================================================
echo (Keep the two opened command prompt windows open while using the app)
echo.
pause
