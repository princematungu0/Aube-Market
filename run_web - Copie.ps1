# Script pour lancer l'application web - Cherche Flutter automatiquement
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Aube Market - Lancement Web" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Fonction pour trouver Flutter
function Find-Flutter {
    $flutterPaths = @(
        "C:\src\flutter\bin\flutter.bat",
        "$env:LOCALAPPDATA\flutter\bin\flutter.bat",
        "$env:USERPROFILE\flutter\bin\flutter.bat",
        "$env:ProgramFiles\flutter\bin\flutter.bat",
        "$env:ProgramFiles(x86)\flutter\bin\flutter.bat"
    )
    
    # Chercher dans le PATH
    $flutterInPath = Get-Command flutter -ErrorAction SilentlyContinue
    if ($flutterInPath) {
        return "flutter"
    }
    
    # Chercher dans les emplacements standards
    foreach ($path in $flutterPaths) {
        if (Test-Path $path) {
            return $path
        }
    }
    
    # Chercher récursivement dans les disques
    Write-Host "Recherche de Flutter dans le système..." -ForegroundColor Yellow
    $drives = Get-PSDrive -PSProvider FileSystem | Select-Object -ExpandProperty Root
    foreach ($drive in $drives) {
        $found = Get-ChildItem -Path $drive -Filter "flutter.bat" -Recurse -ErrorAction SilentlyContinue -Depth 3 | Select-Object -First 1
        if ($found) {
            Write-Host "Flutter trouvé: $($found.FullName)" -ForegroundColor Green
            return $found.FullName
        }
    }
    
    return $null
}

# Trouver Flutter
$flutterCmd = Find-Flutter

if (-not $flutterCmd) {
    Write-Host ""
    Write-Host "❌ Flutter n'est pas trouvé sur votre système." -ForegroundColor Red
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Yellow
    Write-Host "1. Installer Flutter avec winget:" -ForegroundColor Cyan
    Write-Host "   winget install --id=Google.Flutter -e" -ForegroundColor White
    Write-Host ""
    Write-Host "2. Télécharger manuellement depuis:" -ForegroundColor Cyan
    Write-Host "   https://docs.flutter.dev/get-started/install/windows" -ForegroundColor White
    Write-Host ""
    Write-Host "3. Si Flutter est installé, ajoutez-le au PATH:" -ForegroundColor Cyan
    Write-Host "   [Environment]::SetEnvironmentVariable('Path', `$env:Path + ';C:\src\flutter\bin', 'User')" -ForegroundColor White
    Write-Host ""
    pause
    exit 1
}

Write-Host "✓ Flutter trouvé!" -ForegroundColor Green
Write-Host ""

# Afficher la version
& $flutterCmd --version
Write-Host ""

# Activer le support web
Write-Host "Activation du support web..." -ForegroundColor Yellow
& $flutterCmd config --enable-web
Write-Host ""

# Installer les dépendances
Write-Host "Installation des dépendances..." -ForegroundColor Yellow
& $flutterCmd pub get

if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur lors de l'installation des dépendances" -ForegroundColor Red
    pause
    exit 1
}

Write-Host "✓ Dépendances installées" -ForegroundColor Green
Write-Host ""

# Lancer l'application
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Lancement de l'application web..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "L'application sera accessible sur: http://localhost:8080" -ForegroundColor Cyan
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Yellow
Write-Host ""

& $flutterCmd run -d chrome --web-port=8080




