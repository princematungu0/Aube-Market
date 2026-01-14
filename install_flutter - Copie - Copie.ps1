# Script d'installation automatique de Flutter pour Windows
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Installation de Flutter SDK" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier si Flutter est déjà installé
$flutterPath = Get-Command flutter -ErrorAction SilentlyContinue
if ($flutterPath) {
    Write-Host "✓ Flutter est déjà installé!" -ForegroundColor Green
    flutter --version
    exit 0
}

Write-Host "Flutter n'est pas installé. Démarrage de l'installation..." -ForegroundColor Yellow
Write-Host ""

# Méthode 1: Essayer avec winget (Windows Package Manager)
Write-Host "Tentative d'installation via winget..." -ForegroundColor Cyan
$wingetCheck = Get-Command winget -ErrorAction SilentlyContinue

if ($wingetCheck) {
    Write-Host "✓ winget détecté. Installation en cours..." -ForegroundColor Green
    winget install --id=Google.Flutter -e --accept-package-agreements --accept-source-agreements
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✓ Flutter installé avec succès via winget!" -ForegroundColor Green
        Write-Host ""
        Write-Host "IMPORTANT: Vous devez redémarrer votre terminal ou ajouter Flutter au PATH manuellement." -ForegroundColor Yellow
        Write-Host "Chemin d'installation typique: C:\src\flutter" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Pour ajouter Flutter au PATH:" -ForegroundColor Yellow
        Write-Host "1. Ouvrez les Variables d'environnement" -ForegroundColor White
        Write-Host "2. Ajoutez C:\src\flutter\bin au PATH système" -ForegroundColor White
        Write-Host "3. Redémarrez votre terminal" -ForegroundColor White
        exit 0
    }
}

# Méthode 2: Téléchargement manuel
Write-Host ""
Write-Host "winget non disponible. Instructions pour installation manuelle:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Téléchargez Flutter depuis: https://docs.flutter.dev/get-started/install/windows" -ForegroundColor Cyan
Write-Host "2. Extrayez l'archive dans C:\src\flutter" -ForegroundColor Cyan
Write-Host "3. Ajoutez C:\src\flutter\bin au PATH système" -ForegroundColor Cyan
Write-Host "4. Redémarrez votre terminal" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ou utilisez Chocolatey:" -ForegroundColor Yellow
Write-Host "  choco install flutter" -ForegroundColor White
Write-Host ""

# Essayer avec Chocolatey
$chocoCheck = Get-Command choco -ErrorAction SilentlyContinue
if ($chocoCheck) {
    Write-Host "Chocolatey détecté. Voulez-vous installer Flutter avec Chocolatey? (O/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -eq "O" -or $response -eq "o") {
        choco install flutter -y
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ Flutter installé avec succès via Chocolatey!" -ForegroundColor Green
            exit 0
        }
    }
}

Write-Host ""
Write-Host "Installation terminée. Veuillez suivre les instructions ci-dessus." -ForegroundColor Yellow
Write-Host "Après l'installation, exécutez: flutter doctor" -ForegroundColor Cyan





