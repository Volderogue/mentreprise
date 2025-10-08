# API REST MAXY Travaux

API REST pour la gestion du contenu et des services du site web MAXY Travaux.

## 🚀 Installation

```bash
cd api
npm install
```

## 🔧 Configuration

1. **Générez une clé API sécurisée** :
```bash
node generate-api-key.js
```

2. **Créez le fichier `.env`** :
```bash
cp env.example .env
```

3. **Modifiez le fichier `.env`** avec votre clé API :
```env
API_KEY=votre-clé-api-générée
PORT=3001
NODE_ENV=development
```

4. **Démarrez le serveur** :
```bash
npm start
# ou en mode développement
npm run dev
```

## 📡 Endpoints

### Contenu du site

- **GET** `/api/content` - Récupérer tout le contenu
- **PUT** `/api/content` - Mettre à jour tout le contenu

### Services

- **GET** `/api/services` - Récupérer tous les services
- **PUT** `/api/services` - Mettre à jour tous les services
- **POST** `/api/services` - Ajouter un nouveau service
- **PUT** `/api/services/:id` - Mettre à jour un service spécifique
- **DELETE** `/api/services/:id` - Supprimer un service

### Utilitaires

- **GET** `/api/health` - Vérifier l'état de l'API

## 🔐 Authentification

Toutes les routes de modification (PUT, POST, DELETE) nécessitent une clé API dans le header :

```
x-api-key: votre-clé-api-du-fichier-env
```

⚠️ **Sécurité** : La clé API est stockée dans le fichier `.env` et ne doit jamais être commitée dans Git.

## 📝 Exemples d'utilisation

### Mettre à jour le contenu

```bash
curl -X PUT http://localhost:3001/api/content \
  -H "Content-Type: application/json" \
  -H "x-api-key: votre-clé-api-du-fichier-env" \
  -d @content.json
```

### Ajouter un service

```bash
curl -X POST http://localhost:3001/api/services \
  -H "Content-Type: application/json" \
  -H "x-api-key: votre-clé-api-du-fichier-env" \
  -d '{
    "slug": "nouveau-service",
    "title": "Nouveau Service",
    "subtitle": "Description du service",
    "description": "Description détaillée...",
    "short_description": "Description courte",
    "starting_price": 100,
    "price_unit": "€",
    "category": "Installation",
    "is_featured": false,
    "order_index": 6
  }'
```

### Mettre à jour un service

```bash
curl -X PUT http://localhost:3001/api/services/svc-001 \
  -H "Content-Type: application/json" \
  -H "x-api-key: votre-clé-api-du-fichier-env" \
  -d '{
    "title": "Électricité Mise à Jour",
    "starting_price": 150
  }'
```

## 🔗 Intégration avec n8n

Pour utiliser cette API avec n8n :

1. Créez un nœud HTTP Request
2. Configurez l'URL : `http://localhost:3001/api/content` ou `/api/services`
3. Ajoutez le header : `x-api-key: votre-clé-api-du-fichier-env`
4. Sélectionnez la méthode HTTP appropriée (GET, PUT, POST, DELETE)
5. Ajoutez le body JSON si nécessaire

## 🛡️ Sécurité

- ✅ **Clé API sécurisée** : Stockée dans `.env` (jamais commitée)
- ✅ **Génération automatique** : Utilisez `node generate-api-key.js`
- ✅ **Validation stricte** : Vérification de la clé API à chaque requête
- ✅ **Logs de sécurité** : Tentatives d'accès invalides loggées
- ⚠️ **HTTPS en production** : Utilisez HTTPS en production
- ⚠️ **Limitation IP** : Limitez l'accès par IP si nécessaire
- ⚠️ **Sauvegardes** : Sauvegardez régulièrement vos fichiers JSON

## 📁 Structure des fichiers

```
api/
├── server.js              # Serveur Express
├── package.json           # Dépendances
├── .env                   # Variables d'environnement (créer)
├── env.example            # Exemple de configuration
├── generate-api-key.js    # Générateur de clé API
├── test-api.js           # Script de test
├── n8n-examples.json     # Exemples n8n
├── .gitignore            # Fichiers à ignorer
└── README.md             # Documentation

public/
├── content.json          # Contenu du site
└── services.json         # Services
```
