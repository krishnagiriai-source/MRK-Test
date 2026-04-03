@echo off
echo ==========================================
echo   MRK Foods Website - Windows Setup
echo ==========================================
echo.
echo Step 1: Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from https://nodejs.org
    echo Download the LTS version (18 or higher)
    pause
    exit /b 1
)
echo.
echo Step 2: Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)
echo.
echo Step 3: Starting development server...
echo.
echo ==========================================
echo   Website running at: http://localhost:3000
echo   Press CTRL+C to stop
echo ==========================================
echo.
npm run dev
pause
