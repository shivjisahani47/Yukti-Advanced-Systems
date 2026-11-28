@echo off
title Push Yukti Advanced Systems to GitHub
echo ============================================================
echo   YUKTI ADVANCED SYSTEMS - GITHUB DEPLOYMENT
echo   Target: https://github.com/shivjisahani47/Yukti-Advanced-Systems.git
echo ============================================================
echo.
echo Pushing committed files to main branch...
echo If prompted, please authenticate via your GitHub account or browser.
echo.
"%~dp0git.cmd" push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo ============================================================
    echo   SUCCESS! All files pushed to GitHub successfully.
    echo   View online: https://github.com/shivjisahani47/Yukti-Advanced-Systems
    echo ==============================================
) else (
    echo.
    echo [NOTE] If authentication failed, you can generate a Personal
    echo Access Token at: https://github.com/settings/tokens (with 'repo' scope)
    echo and use it as your password.
)
echo.
pause
