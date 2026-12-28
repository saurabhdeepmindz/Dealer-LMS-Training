@echo off
REM Starts the web application of the release built so far. Optional: the port (default 3200).
setlocal
set "PORT=%~1"
if "%PORT%"=="" set "PORT=3200"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0local-app.ps1" -Action start -Port %PORT%
if errorlevel 1 pause
