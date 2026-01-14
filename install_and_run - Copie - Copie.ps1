# Script complet: Installation de Flutter + Lancement de l'application
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Aube Market - Installation & Lancement" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Fonction pour vérifier Flutter
function Test-Flutter {
    $flutterPath = Get-Command flutter -ErrorAction SilentlyContinue
    return $null -ne $flutterPath
}

# Vérifier si Flutter est installé
if (-not (Test-Flutter)) {
    Write-Host "Flutter n'est pas installé. Installation en cours..." -ForegroundColor Yellow
    Write-Host ""
    
    # Essayer avec winget
    $wingetCheck = Get-Command winget -ErrorAction SilentlyContinue
    if ($wingetCheck) {
        Write-Host "Installation via winget..." -ForegroundColor Cyan
        winget install --id=Google.Flutter -e --accept-package-agreements --accept-source-agreements --silent
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ Flutter installé!" -ForegroundColor Green
            Write-Host "Redémarrage du PATH..." -ForegroundColor Yellow
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
        }
    } else {
        Write-Host ""
        Write-Host "⚠️  Flutter n'est pas installé et winget n'est pas disponible." -ForegroundColor Red
        Write-Host ""
        Write-Host "Veuillez installer Flutter manuellement:" -ForegroundColor Yellow
        Write-Host "1. Téléchargez depuis: https://docs.flutter.dev/get-started/install/windows" -ForegroundColor Cyan
        Write-Host "2. Extrayez dans C:\src\flutter" -ForegroundColor Cyan
        Write-Host "3. Ajoutez C:\src\flutter\bin au PATH" -ForegroundColor Cyan
        Write-Host "4. Redémarrez ce script" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Ou installez winget depuis le Microsoft Store" -ForegroundColor Yellow
        pause
        exit 1
    }
}

# Attendre un peu pour que le PATH soit mis à jour
Start-Sleep -Seconds 2

# Vérifier à nouveau Flutter
if (-not (Test-Flutter)) {
    Write-Host ""
    Write-Host "⚠️  Flutter n'est toujours pas détecté dans le PATH." -ForegroundColor Red
    Write-Host "Veuillez redémarrer votre terminal et réessayer." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Ou ajoutez manuellement Flutter au PATH:" -ForegroundColor Cyan
    Write-Host "  setx PATH `"%PATH%;C:\src\flutter\bin`"" -ForegroundColor White
    pause
    exit 1
}

Write-Host "✓ Flutter détecté!" -ForegroundColor Green
flutter --version
Write-Host ""

# Activer le support web
Write-Host "Activation du support web..." -ForegroundColor Yellow
flutter config --enable-web
Write-Host ""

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

# Vérifier Flutter Doctor
Write-Host "Vérification de l'environnement Flutter..." -ForegroundColor Yellow
flutter doctor
Write-Host ""

# Lancer l'application
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Lancement de l'application..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "L'application sera accessible sur: http://localhost:8080" -ForegroundColor Cyan
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Yellow
Write-Host ""

flutter run -d chrome --web-port=8080





