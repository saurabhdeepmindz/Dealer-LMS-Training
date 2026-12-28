@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0local-app.ps1" -Action status
