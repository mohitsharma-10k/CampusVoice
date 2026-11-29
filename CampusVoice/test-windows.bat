@echo off
echo ===================================================
echo   CampusVoice - Windows Test Suite Runner
echo ===================================================
echo.
cd backend
call npm test
cd ..
echo.
pause
