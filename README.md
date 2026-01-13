# 🏗️ MAXY Travaux - Site Vitrine & API

Site vitrine moderne pour une entreprise de travaux de bâtiment avec API REST intégrée.

## 🚀 Démarrage rapide

### Prérequis
- Docker et Docker Compose
- Réseau Docker `proxy` (pour nginx-proxy/Let's Encrypt)

### Installation

1. **Cloner le projet**
```bash
git clone <votre-repo>
cd maxytravaux
```

2. **Configurer les variables d'environnement**

Créez un fichier `.env` à la racine :
```bash
cat > .env << 'EOF'
# Domaines pour le service Web
VIRTUAL_HOST=maxytravaux.example.com
LETSENCRYPT_HOST=maxytravaux.example.com
LETSENCRYPT_EMAIL=contact@example.com

# Domaines pour le service API
API_VIRTUAL_HOST=api.maxytravaux.example.com
API_LETSENCRYPT_HOST=api.maxytravaux.example.com
API_LETSENCRYPT_EMAIL=contact@example.com
EOF
```

**⚠️ Modifiez les domaines selon votre configuration !**

3. **Lancer le projet**
```bash
docker-compose up -d
```

✨ **C'est tout !** La clé API sera générée automatiquement au premier démarrage.

### 🔑 Récupérer la clé API

La clé API est générée automatiquement au premier démarrage. Pour la voir :

```bash
docker-compose logs api | grep "SAUVEGARDEZ CETTE CLÉ API"
```

Ou consultez directement le fichier :
```bash
grep "API_KEY" ./api/.env
```

## 📦 Architecture

```
maxytravaux/
├── src/                    # Code source frontend (React + TypeScript)
├── api/                    # API REST (Node.js + Express)
│   ├── server.js          # Serveur API
│   ├── entrypoint.sh      # Script de démarrage avec génération auto de clé
│   ├── .env               # Configuration API (généré automatiquement)
│   └── env.example        # Exemple de configuration
├── public/                # Fichiers statiques et données JSON
│   ├── content.json       # Contenu du site
│   └── services.json      # Services proposés
├── docker-compose.yml     # Configuration Docker
├── Dockerfile.web         # Image pour le frontend
└── Dockerfile.api         # Image pour l'API
```

## 🔧 Développement

### Modifier le contenu du site

**Option 1 : Via l'API (recommandé)**
```bash
# Récupérer le contenu actuel
curl http://api.maxytravaux.example.com/api/content

# Mettre à jour le contenu
curl -X PUT http://api.maxytravaux.example.com/api/content \
  -H "Content-Type: application/json" \
  -H "x-api-key: VOTRE_CLE_API" \
  -d @nouveau-contenu.json
```

**Option 2 : Modification directe**
```bash
# Éditer les fichiers JSON
nano public/content.json
nano public/services.json

# Redémarrer pour appliquer
docker-compose restart web
```

### Tester l'API

Un script de test complet est inclus :
```bash
cd api
npm install
node test-api.js
```

### Générer une nouvelle clé API

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 📡 Endpoints API

### Lecture (publics)
- `GET /api/health` - État de l'API
- `GET /api/content` - Contenu du site
- `GET /api/services` - Liste des services

### Écriture (authentification requise)
- `PUT /api/content` - Mettre à jour le contenu
- `PUT /api/services` - Mettre à jour tous les services
- `POST /api/services` - Ajouter un service
- `PUT /api/services/:id` - Mettre à jour un service
- `DELETE /api/services/:id` - Supprimer un service

**Authentification** : Header `x-api-key: VOTRE_CLE_API`

## 🔐 Sécurité

- ✅ Clé API 256 bits auto-générée
- ✅ Fichiers `.env` exclus de Git
- ✅ Permissions restrictives (600) sur les fichiers sensibles
- ✅ Healthchecks intégrés
- ✅ Restart automatique des conteneurs

## 📚 Commandes utiles

```bash
# Voir les logs
docker-compose logs -f

# Logs de l'API uniquement
docker-compose logs -f api

# Redémarrer les services
docker-compose restart

# Arrêter les services
docker-compose down

# Reconstruire les images
docker-compose build --no-cache

# Voir l'état des services
docker-compose ps
```

## 🛠️ Maintenance

### Sauvegarder les données
```bash
# Sauvegarder les fichiers JSON
tar -czf backup-$(date +%Y%m%d).tar.gz public/*.json api/.env
```

### Restaurer une sauvegarde
```bash
tar -xzf backup-YYYYMMDD.tar.gz
docker-compose restart
```

### Mettre à jour le projet
```bash
git pull
docker-compose build
docker-compose up -d
```

## 🧪 Tests

### Tester l'API localement
```bash
cd api
cp env.example .env
# Modifier .env avec votre clé API
npm install
node server.js
```

Dans un autre terminal :
```bash
cd api
node test-api.js
```

## 📝 Intégration n8n

Des exemples de workflows n8n sont disponibles dans `api/n8n-examples.json` pour :
- Mettre à jour le contenu automatiquement
- Synchroniser depuis un CMS externe
- Gérer les prix depuis Google Sheets
- Et plus encore...

## 🆘 Dépannage

### La clé API n'est pas générée
```bash
# Supprimer le fichier .env et redémarrer
rm api/.env
docker-compose restart api
docker-compose logs api
```

### Les modifications ne sont pas prises en compte
```bash
# Reconstruire les images
docker-compose build --no-cache
docker-compose up -d
```

### Erreur de connexion
```bash
# Vérifier que le réseau proxy existe
docker network ls | grep proxy

# Créer le réseau si nécessaire
docker network create proxy
```

## 📞 Support

Pour toute question ou problème, consultez :
- Les logs : `docker-compose logs`
- Le fichier `api/README.md` pour plus de détails sur l'API
- Le fichier `api/test-api.js` pour des exemples d'utilisation

## 📄 Licence

Projet propriétaire - MAXY Travaux

---

**Développé avec ❤️ pour MAXY Travaux**


