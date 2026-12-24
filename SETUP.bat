@echo off
cd /d "%~dp0"
echo Ensure MySQL Server is installed, running, and configured in server\.env.
where node >nul 2>nul || (echo Install Node.js LTS first.& pause & exit /b 1)
where npm >nul 2>nul || (echo npm not found.& pause & exit /b 1)
if not exist "server\.env" (echo Copy server\.env.example to server\.env and configure your MySQL credentials first.& pause & exit /b 1)
call npm run setup
if errorlevel 1 (echo Setup failed. Check MySQL Server, credentials and database permissions.& pause & exit /b 1)
echo Setup complete. Double-click START.bat to launch the website.
pause
