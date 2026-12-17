Then create Bat file inside Project Folder run_backup.bat 
@echo off
 
echo ========================================
echo Starting Express Project Backup...
echo ========================================
 
"C:\Program Files\nodejs\node.exe" "C:\Users\Swati Parmar\Express_Project\backup.js"
 
if %ERRORLEVEL% EQU 0 (
    echo.
    echo Project Backup Completed Successfully.
) else (
    echo.
    echo Project Backup Failed.
)
 
echo ========================================
 
exit /b 0
 