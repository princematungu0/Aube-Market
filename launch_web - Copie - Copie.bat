@echo off
chcp 65001 >nul
REM Script batch pour lancer l'application Flutter en mode web depuis la racine
echo ========================================
echo   Aube Market - Lancement Web
echo ========================================
echo.

REM Vérifier si Flutter est installé
flutter --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Flutter n'est pas installé ou n'est pas dans le PATH
    echo Veuillez installer Flutter depuis: https://flutter.dev
    pause
    exit /b 1
)

echo [OK] Flutter détecté
echo.

REM Vérifier si le support web est activé
echo Vérification du support web...
flutter config --enable-web >nul 2>&1

REM Installer les dépendances
echo Installation des dépendances...
flutter pub get

if errorlevel 1 (
    echo [ERREUR] Erreur lors de l'installation des dépendances
    pause
    exit /b 1
)

echo [OK] Dépendances installées
echo.

REM Lancer l'application en mode web
echo Lancement de l'application en mode web...
echo L'application sera accessible sur: http://localhost:8080
echo.
echo Appuyez sur Ctrl+C pour arrêter le serveur
echo.

flutter run -d chrome --web-port=8080

pause





