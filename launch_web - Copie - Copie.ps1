# Script PowerShell pour lancer l'application Flutter en mode web depuis la racine
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Aube Market - Lancement Web" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier si Flutter est installé
$flutterCheck = flutter --version 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur: Flutter n'est pas installé ou n'est pas dans le PATH" -ForegroundColor Red
    Write-Host "Veuillez installer Flutter depuis: https://flutter.dev" -ForegroundColor Yellow
    pause
    exit 1
}

Write-Host "✓ Flutter détecté" -ForegroundColor Green
Write-Host ""

# Vérifier si le support web est activé
Write-Host "Vérification du support web..." -ForegroundColor Yellow
flutter config --enable-web 2>&1 | Out-Null

# Installer les dépendances
Write-Host "Installation des dépendances..." -ForegroundColor Yellow
flutter pub get

if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur lors de l'installation des dépendances" -ForegroundColor Red
    pause
    exit 1
}

Write-Host "✓ Dépendances installées" -ForegroundColor Green
Write-Host ""

# Lancer l'application en mode web
Write-Host "Lancement de l'application en mode web..." -ForegroundColor Yellow
Write-Host "L'application sera accessible sur: http://localhost:8080" -ForegroundColor Cyan
Write-Host ""
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Yellow
Write-Host ""

flutter run -d chrome --web-port=8080





