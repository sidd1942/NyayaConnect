@echo off
cd /d "%~dp0"
if not exist "server\.env" (echo Configure server\.env and run SETUP.bat first.& pause & exit /b 1)
if not exist "server\node_modules" (echo Run SETUP.bat first.& pause & exit /b 1)
if not exist "client\node_modules" (echo Run SETUP.bat first.& pause & exit /b 1)
echo Ensure MySQL Server is running.
start "NyayaConnect backend" cmd /k "npm run server"
start "NyayaConnect frontend" cmd /k "npm run client"
echo When Vite displays the Local URL, visit http://localhost:5173/
start "" "http://localhost:5173/"
