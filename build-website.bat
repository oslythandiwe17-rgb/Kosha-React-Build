@echo off
setlocal
cd /d "%~dp0"
echo.
echo ==============================================
echo   Kosha Website - Install and Build
ECHO ==============================================
echo.

set "NPM_CMD=npm.cmd"
where npm.cmd >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\npm.cmd" (
    set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"
  ) else (
    echo ERROR: npm could not be found.
    echo Open the Node.js Command Prompt and run this file again.
    pause
    exit /b 1
  )
)

echo [1/2] Installing website packages...
call "%NPM_CMD%" install
if errorlevel 1 (
  echo.
  echo INSTALL FAILED. Check your internet connection, then run this file again.
  pause
  exit /b 1
)

echo.
echo [2/2] Building the Hostinger website files...
call "%NPM_CMD%" run build
if errorlevel 1 (
  echo.
  echo BUILD FAILED. Take a screenshot of the error and send it for assistance.
  pause
  exit /b 1
)

echo.
echo ==============================================
echo SUCCESS! The website is ready.
echo Upload everything INSIDE the dist folder to
ECHO Hostinger public_html.
echo ==============================================
start "" "%~dp0dist"
pause
