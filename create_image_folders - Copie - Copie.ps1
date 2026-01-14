# Script PowerShell pour créer la structure de dossiers pour les images de produits

$basePath = "assets\images\products"

# Liste des catégories de produits
$categories = @(
    "fruits",
    "legumes",
    "viandes",
    "poissons",
    "produits-laitiers",
    "boulangerie",
    "boissons",
    "epicerie",
    "surgeles",
    "hygiene",
    "entretien"
)

Write-Host "Création de la structure de dossiers pour les images de produits..." -ForegroundColor Green

# Créer le dossier de base
if (-not (Test-Path $basePath)) {
    New-Item -ItemType Directory -Path $basePath -Force | Out-Null
    Write-Host "✓ Dossier créé: $basePath" -ForegroundColor Cyan
}

# Créer les dossiers pour chaque catégorie
foreach ($category in $categories) {
    $categoryPath = Join-Path $basePath $category
    if (-not (Test-Path $categoryPath)) {
        New-Item -ItemType Directory -Path $categoryPath -Force | Out-Null
        Write-Host "✓ Dossier créé: $categoryPath" -ForegroundColor Cyan
    } else {
        Write-Host "→ Dossier existe déjà: $categoryPath" -ForegroundColor Yellow
    }
}

Write-Host "`nStructure de dossiers créée avec succès!" -ForegroundColor Green
Write-Host "Vous pouvez maintenant ajouter les images dans chaque dossier." -ForegroundColor Yellow

