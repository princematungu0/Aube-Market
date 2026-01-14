@echo off
chcp 65001 >nul
echo ========================================
echo   Aube Market - Lancement Web
echo ========================================
echo.

REM Essayer de trouver Flutter dans le PATH
where flutter >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Flutter detecte dans le PATH
    goto :run
)

REM Chercher Flutter dans les emplacements standards
if exist "C:\src\flutter\bin\flutter.bat" (
    set FLUTTER_PATH=C:\src\flutter\bin\flutter.bat
    echo [OK] Flutter trouve: C:\src\flutter
    goto :run
)

if exist "%LOCALAPPDATA%\flutter\bin\flutter.bat" (
    set FLUTTER_PATH=%LOCALAPPDATA%\flutter\bin\flutter.bat
    echo [OK] Flutter trouve: %LOCALAPPDATA%\flutter
    goto :run
)

echo [ERREUR] Flutter n'est pas trouve!
echo.
echo Veuillez:
echo 1. Installer Flutter avec: winget install --id=Google.Flutter -e
echo 2. Ou ajouter Flutter au PATH
echo.
pause
exit /b 1

:run
echo.
echo Activation du support web...
if defined FLUTTER_PATH (
    %FLUTTER_PATH% config --enable-web
    echo.
    echo Installation des dependances...
    %FLUTTER_PATH% pub get
    echo.
    echo Lancement de l'application...
    echo L'application sera accessible sur: http://localhost:8080
    echo Appuyez sur Ctrl+C pour arreter
    echo.
    %FLUTTER_PATH% run -d chrome --web-port=8080
) else (
    flutter config --enable-web
    echo.
    echo Installation des dependances...
    flutter pub get
    echo.
    echo Lancement de l'application...
    echo L'application sera accessible sur: http://localhost:8080
    echo Appuyez sur Ctrl+C pour arreter
    echo.
    flutter run -d chrome --web-port=8080
)

pause




