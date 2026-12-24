@echo off
cd /d "%~dp0"
echo Ensure MySQL Server is running before setup. Internet is needed for npm packages.
where node >nul 2>nul || (echo Install Node.js first. & pause & exit /b 1)
call npm run prepare:local
if errorlevel 1 (echo Installation failed. Check MySQL Server and server\.env settings. & pause & exit /b 1)
echo Complete. Double-click RUN_WEBSITE.bat to start the full website.
pause
