# 📥 Guide d'Installation - Flutter pour Aube Market

## 🚀 Installation Rapide (Recommandé)

### Option 1 : Script Automatique

Double-cliquez sur `install_and_run.ps1` - Ce script va :
1. ✅ Vérifier si Flutter est installé
2. ✅ Installer Flutter automatiquement (si nécessaire)
3. ✅ Configurer le support web
4. ✅ Installer les dépendances
5. ✅ Lancer l'application

### Option 2 : Installation Manuelle

## 📋 Prérequis

- Windows 10/11
- Au moins 2 GB d'espace disque libre
- Connexion Internet

## 🔧 Installation de Flutter

### Méthode 1 : Winget (Windows Package Manager) - Le Plus Simple

1. **Ouvrez PowerShell en tant qu'administrateur**

2. **Installez Flutter** :
```powershell
winget install --id=Google.Flutter -e
```

3. **Ajoutez Flutter au PATH** (si nécessaire) :
```powershell
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\src\flutter\bin", "User")
```

4. **Redémarrez votre terminal**

### Méthode 2 : Téléchargement Manuel

1. **Téléchargez Flutter** :
   - Allez sur : https://docs.flutter.dev/get-started/install/windows
   - Téléchargez le SDK Flutter (fichier ZIP)

2. **Extrayez l'archive** :
   - Extrayez dans `C:\src\flutter`
   - ⚠️ **Ne pas** extraire dans un dossier avec des espaces ou des caractères spéciaux

3. **Ajoutez Flutter au PATH** :
   - Ouvrez "Variables d'environnement" dans Windows
   - Ajoutez `C:\src\flutter\bin` au PATH utilisateur
   - Redémarrez votre terminal

### Méthode 3 : Chocolatey

Si vous avez Chocolatey installé :

```powershell
choco install flutter -y
```

## ✅ Vérification de l'Installation

Après l'installation, vérifiez que tout fonctionne :

```powershell
flutter doctor
```

Cette commande vous indiquera ce qui est configuré et ce qui manque.

## 🎯 Configuration Requise

Flutter nécessite également :

1. **Git** (généralement déjà installé)
2. **Android Studio** (pour le développement Android) - Optionnel pour le web
3. **Chrome** (pour tester l'application web) - ✅ Déjà installé normalement

## 🌐 Lancer l'Application Web

Une fois Flutter installé :

### Option A : Script Automatique
```powershell
.\install_and_run.ps1
```

### Option B : Commandes Manuelles
```powershell
# Activer le support web
flutter config --enable-web

# Installer les dépendances
flutter pub get

# Lancer l'application
flutter run -d chrome
```

## 🐛 Résolution de Problèmes

### Erreur : "Flutter n'est pas reconnu"

**Solution** :
1. Vérifiez que Flutter est dans le PATH
2. Redémarrez votre terminal
3. Vérifiez le chemin : `C:\src\flutter\bin`

### Erreur : "Web support is not enabled"

**Solution** :
```powershell
flutter config --enable-web
```

### Erreur : "No devices found"

**Solution** :
```powershell
# Vérifier les appareils disponibles
flutter devices

# Forcer Chrome
flutter run -d chrome
```

### Erreur lors de `flutter pub get`

**Solution** :
```powershell
# Nettoyer le cache
flutter clean
flutter pub get
```

## 📚 Ressources Utiles

- **Documentation Flutter** : https://docs.flutter.dev
- **Guide d'installation Windows** : https://docs.flutter.dev/get-started/install/windows
- **Flutter Doctor** : Exécutez `flutter doctor -v` pour des détails complets

## 🎉 Après l'Installation

Une fois Flutter installé et configuré :

1. ✅ L'application sera accessible sur `http://localhost:8080`
2. ✅ Vous pourrez développer et tester en temps réel
3. ✅ Les modifications seront reflétées automatiquement (hot reload)

## 💡 Astuces

- Utilisez `flutter doctor` régulièrement pour vérifier votre configuration
- Gardez Flutter à jour avec `flutter upgrade`
- Pour le développement web, Chrome est recommandé

---

**Besoin d'aide ?** Consultez la documentation Flutter ou créez une issue sur le projet.





