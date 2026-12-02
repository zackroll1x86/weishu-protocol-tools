@echo off
cd /d "%~dp0"

echo ============================================
echo  Weishu Protocol - One-click demo recorder
echo ============================================
echo.

echo [1/3] Installing Playwright (first run may take a while)...
call npm i -D playwright
if errorlevel 1 goto fail

echo.
echo [2/3] Installing Chromium browser...
call npx playwright install chromium
if errorlevel 1 goto fail

echo.
echo [3/3] Recording demo...
call node record_demo.mjs
if errorlevel 1 goto fail

echo.
echo Done! Opening output folder...
if not exist "%~dp0output" mkdir "%~dp0output"
start "" "%~dp0output"
echo Output: %~dp0output\demo.webm
pause
exit /b 0

:fail
echo.
echo Failed. Check the errors above (usually Node.js is missing, or network is blocked).
pause
exit /b 1
