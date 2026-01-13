# 📝 Changelog - MAXY Travaux

## [2.0.0] - 2025-10-08

### ✨ Nouvelles fonctionnalités

#### 🔐 Génération automatique de clé API
- **Script entrypoint.sh** : Génération automatique d'une clé API sécurisée au premier démarrage
- **Persistance** : La clé est sauvegardée dans `api/.env` via un volume Docker
- **Sécurité** : Permissions restrictives (600) et clé de 256 bits
- Plus besoin de créer manuellement la configuration de l'API

#### 🐳 Améliorations Docker

**docker-compose.yml**
- ✅ Suppression de la directive `version` (bonnes pratiques Docker Compose v2+)
- ✅ Ajout de tags d'images : `maxytravaux-web:latest` et `maxytravaux-api:latest`
- ✅ Healthchecks intégrés pour surveiller la santé des conteneurs
- ✅ Dépendances gérées avec `depends_on`
- ✅ Variables d'environnement uniformisées (plus de valeurs en dur)
- ✅ Suppression de `env_file` dans le service API (géré par l'entrypoint)
- ✅ Volume pour persister `api/.env`

**Dockerfile.api**
- ✅ Installation de `curl` pour les healthchecks
- ✅ Utilisation d'un script `ENTRYPOINT` au lieu de `CMD`
- ✅ Permissions correctes sur le script d'entrypoint

#### 📁 Configuration simplifiée

**Fichier .env racine**
```bash
# Variables pour le service Web
VIRTUAL_HOST=maxytravaux.example.com
LETSENCRYPT_HOST=maxytravaux.example.com
LETSENCRYPT_EMAIL=contact@example.com

# Variables pour le service API
API_VIRTUAL_HOST=api.maxytravaux.example.com
API_LETSENCRYPT_HOST=api.maxytravaux.example.com
API_LETSENCRYPT_EMAIL=contact@example.com
```

**Fichier api/.env** (généré automatiquement)
- Plus besoin de le créer manuellement
- Génération au premier `docker-compose up`
- Persiste entre les redémarrages

### 🧹 Nettoyage du projet

#### Fichiers supprimés
- ❌ `INSTALLATION.txt` - Référençait des fichiers inexistants (Makefile, setup-check.sh)
- ❌ `ENV_SETUP.md` - Remplacé par README.md plus complet
- ❌ `catalogue_webmarketing.code-workspace` - Référence à un chemin Desktop invalide
- ❌ `public/WhatsApp Image 2025-08-20 à 08.49.21_1e1e9ac6.jpg` - Fichier temporaire non utilisé
- ❌ `public/images/hero-image.jpg` - Doublon (existe dans `src/assets/`)

#### Fichiers conservés

**Scripts utiles**
- ✅ `api/generate-api-key.js` - Utile pour générer une nouvelle clé manuellement
- ✅ `api/test-api.js` - Suite de tests complète pour l'API
- ✅ `api/n8n-examples.json` - Exemples d'intégration avec n8n

**Fonctionnalités optionnelles**
- ✅ Supabase (`src/lib/supabase.ts`) - Utilisé de manière conditionnelle pour stocker les leads
- ✅ Dossier `supabase/` - Migrations pour la base de données (optionnel)

### 📚 Nouvelle documentation

#### Fichiers créés
1. **README.md** - Documentation complète
   - Guide de démarrage rapide
   - Architecture du projet
   - Endpoints API
   - Commandes utiles
   - Dépannage

2. **DEPLOYMENT.md** - Guide de déploiement
   - Checklist de déploiement
   - Configuration nginx-proxy
   - Vérifications post-déploiement
   - Procédures de mise à jour
   - Guide de rollback
   - Dépannage avancé

3. **CHANGELOG.md** - Historique des modifications (ce fichier)

### 🔒 Améliorations de sécurité

**Fichier .gitignore amélioré**
- ✅ Sections organisées (Logs, Dependencies, Build, IDE, OS, Environment, etc.)
- ✅ Protection explicite de `api/.env`
- ✅ Protection des fichiers `.code-workspace`
- ✅ Protection des backups (*.backup, *.bak)
- ✅ Protection des fichiers temporaires

**Permissions**
- ✅ Script entrypoint.sh définit les permissions 600 sur api/.env
- ✅ Clé API de 256 bits (32 bytes en hexadécimal)

### 🚀 Workflow de déploiement simplifié

**Avant (v1.x)**
```bash
# 1. Créer le fichier .env racine
# 2. Créer le fichier api/.env
# 3. Générer une clé API manuellement
node api/generate-api-key.js
# 4. Copier la clé dans api/.env
# 5. Lancer docker-compose
docker-compose up -d
```

**Maintenant (v2.0)**
```bash
# 1. Créer le fichier .env racine
cat > .env << 'EOF'
VIRTUAL_HOST=maxytravaux.com
LETSENCRYPT_HOST=maxytravaux.com
LETSENCRYPT_EMAIL=contact@example.com
API_VIRTUAL_HOST=api.maxytravaux.com
API_LETSENCRYPT_HOST=api.maxytravaux.com
API_LETSENCRYPT_EMAIL=contact@example.com
EOF

# 2. C'est tout !
docker-compose up -d
```

La clé API est générée automatiquement et affichée dans les logs.

### 📊 Résumé des changements

| Catégorie | Avant | Après | Amélioration |
|-----------|-------|-------|--------------|
| Fichiers de config manuels | 2 (.env + api/.env) | 1 (.env) | -50% |
| Étapes de déploiement | 5 | 2 | -60% |
| Fichiers inutiles | 5 | 0 | -100% |
| Documentation | Fragmentée | Complète | +100% |
| Healthchecks | ❌ | ✅ | Nouveau |
| Auto-génération clé API | ❌ | ✅ | Nouveau |

### 🔄 Migration depuis v1.x

Si vous migrez depuis une version antérieure :

1. **Sauvegarder votre clé API actuelle**
   ```bash
   cp api/.env api/.env.backup
   ```

2. **Mettre à jour les fichiers**
   ```bash
   git pull
   ```

3. **Créer le nouveau fichier .env racine**
   ```bash
   # Adapter les domaines selon votre config
   cat > .env << 'EOF'
   VIRTUAL_HOST=votre-domaine.com
   # ... etc
   EOF
   ```

4. **Reconstruire et relancer**
   ```bash
   docker-compose down
   docker-compose build
   docker-compose up -d
   ```

Votre clé API existante sera conservée si `api/.env` existe déjà.

### 🐛 Corrections de bugs

- Correction des chemins d'images dupliqués
- Suppression de références à des fichiers inexistants
- Nettoyage des fichiers temporaires

### 📝 Notes

- **Compatibilité** : Docker Compose v2+ recommandé
- **Node.js** : v18+ requis (pour fetch native)
- **Supabase** : Optionnel, le code fonctionne sans

### 🎯 Prochaines étapes

- [ ] Ajouter des tests automatisés
- [ ] Configurer CI/CD
- [ ] Ajouter monitoring (Prometheus/Grafana)
- [ ] Ajouter rotation automatique des logs
- [ ] Documentation API Swagger/OpenAPI

---

## [1.0.0] - 2025-08-20

### Fonctionnalités initiales
- Site vitrine React + TypeScript
- API REST Node.js + Express
- Gestion de contenu via JSON
- Docker Compose

---

**Format** : [Semantic Versioning](https://semver.org/)
**Types de changements** : ✨ Nouveau | 🔒 Sécurité | 🐛 Correction | 🔄 Modification | ❌ Suppression


