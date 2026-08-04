@echo off
setlocal
cd /d "%~dp0"
set "NPM_CMD=npm.cmd"
where npm.cmd >nul 2>nul
if errorlevel 1 set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"
call "%NPM_CMD%" run dev
pause
