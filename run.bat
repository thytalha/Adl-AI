@echo off
setlocal
cd /d "%~dp0"
echo AdlAI Web App - local launcher
where node >nul 2>nul
if errorlevel 1 goto nonode
where npm >nul 2>nul
if errorlevel 1 goto nonode
if exist node_modules goto rundev
echo Installing dependencies - first run only...
call npm install
if errorlevel 1 goto failed
:rundev
echo Starting AdlAI at http://localhost:5173
echo Your browser will open in a few seconds. If it says the site cannot be reached, wait a moment and refresh.
start "" cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:5173"
call npm run dev
goto end
:nonode
echo Node.js was not found. Install Node 20 or newer from nodejs.org and run this file again.
pause
goto end
:failed
echo npm install failed. Check your internet connection and run this file again.
pause
:end
endlocal
