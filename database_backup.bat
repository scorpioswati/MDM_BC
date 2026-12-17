@echo off

echo ========================================
echo Starting MongoDB Database Backup
echo ========================================

REM MongoDB Database Tools
set "MONGODUMP=C:\Program Files\MongoDB\mongodb-database-tools-windows-x86_64-100.18.0\bin\mongodump.exe"

REM MongoDB Connection
set "MONGO_HOST=127.0.0.1"
set "MONGO_PORT=27017"
set "DATABASE_NAME=contacts"

REM Backup Location
set "BACKUP_ROOT=C:\Users\Swati Parmar\Express_project_backup\Database_Backups"

REM Create today's date
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format dd-MM-yyyy"') do set "BACKUP_DATE=%%i"

REM Today's backup folder
set "BACKUP_FOLDER=%BACKUP_ROOT%\%BACKUP_DATE%_%DATABASE_NAME%"

REM Create backup directories
if not exist "%BACKUP_ROOT%" mkdir "%BACKUP_ROOT%"
if not exist "%BACKUP_FOLDER%" mkdir "%BACKUP_FOLDER%"

echo.
echo Database   : %DATABASE_NAME%
echo Host       : %MONGO_HOST%
echo Port       : %MONGO_PORT%
echo Backup To  : %BACKUP_FOLDER%
echo.

REM Check mongodump exists
if not exist "%MONGODUMP%" (
    echo ERROR: mongodump.exe not found!
    echo Location:
    echo %MONGODUMP%
    exit /b 1
)

echo Starting mongodump...
echo.

"%MONGODUMP%" --host %MONGO_HOST% --port %MONGO_PORT% --db "%DATABASE_NAME%" --out "%BACKUP_FOLDER%"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo MongoDB BACKUP SUCCESSFUL
    echo ========================================
    echo Database:
    echo %DATABASE_NAME%
    echo.
    echo Backup Location:
    echo %BACKUP_FOLDER%
    echo ========================================
) else (
    echo.
    echo ========================================
    echo MongoDB BACKUP FAILED
    echo ========================================
    echo Error Code: %ERRORLEVEL%
    echo ========================================
    exit /b 1
)