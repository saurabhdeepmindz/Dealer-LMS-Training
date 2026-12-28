@echo off
REM Stops the web application that start-local.bat started. Nothing else is touched.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0local-app.ps1" -Action stop
