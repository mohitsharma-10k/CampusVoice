@echo off
echo ===================================================
echo   CampusVoice - Windows Database Seeder
echo ===================================================
echo.
echo Populating 4 departments, demo officers, students, and grievances...
cd backend
call npm run seed
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Database seeding failed!
    echo Please make sure MongoDB Community Server is running on your machine.
    echo Default: mongodb://127.0.0.1:27017/campusvoice
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo ===================================================
echo   Database Seeded Successfully!
echo   Demo Accounts Available (Password: password123):
echo     - Student: aarav.student@campusvoice.edu
echo     - Officer: alex.it@campusvoice.edu
echo     - Admin:   admin@campusvoice.edu
echo ===================================================
echo.
pause
