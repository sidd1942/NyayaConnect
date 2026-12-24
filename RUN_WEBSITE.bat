@echo off
cd /d "%~dp0"
if not exist "server\.env" (echo Configure server\.env and run INSTALL_AND_BUILD.bat first. & pause & exit /b 1)
if not exist "client\dist\index.html" (echo Run INSTALL_AND_BUILD.bat first. & pause & exit /b 1)
if not exist "server\node_modules" (echo Run INSTALL_AND_BUILD.bat first. & pause & exit /b 1)
echo Ensure MySQL Server is running. The website runs on http://localhost:5000/
set SERVE_WEB=1
start "NyayaConnect website" cmd /k "npm start"
echo Open http://localhost:5000/ when the server console says it is running.
pause
