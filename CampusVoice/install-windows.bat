@echo off
echo ===================================================
echo   CampusVoice - Windows Dependency Installer
echo ===================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in your PATH!
    echo Please install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/2] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies!
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [2/2] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies!
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo ===================================================
echo   All dependencies installed successfully!
echo   Next Step: Run "seed-windows.bat" then "start-windows.bat"
echo ===================================================
echo.
pause
