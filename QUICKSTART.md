# ⚡ Guide de démarrage rapide - MAXY Travaux

## 🎯 En 3 minutes chrono

### 📋 Prérequis
- [x] Docker installé
- [x] Docker Compose installé
- [x] Réseau Docker `proxy` créé

```bash
# Créer le réseau si nécessaire
docker network create proxy
```

---

## 🚀 Installation Express

### 1️⃣ Créer le fichier .env (30 secondes)

```bash
cd /home/digiconseil/projects/maxytravaux

cat > .env << 'EOF'
VIRTUAL_HOST=maxytravaux.votredomaine.com
LETSENCRYPT_HOST=maxytravaux.votredomaine.com
LETSENCRYPT_EMAIL=votre-email@example.com
API_VIRTUAL_HOST=api.maxytravaux.votredomaine.com
API_LETSENCRYPT_HOST=api.maxytravaux.votredomaine.com
API_LETSENCRYPT_EMAIL=votre-email@example.com
EOF
```

**⚠️ IMPORTANT : Modifiez les domaines et l'email !**

### 2️⃣ Lancer le projet (1 minute)

```bash
docker-compose up -d
```

### 3️⃣ Récupérer la clé API (30 secondes)

```bash
# Voir la clé dans les logs
docker-compose logs api | grep -A 5 "SAUVEGARDEZ"

# Ou directement dans le fichier
cat api/.env | grep API_KEY
```

**🔐 Sauvegardez cette clé dans un gestionnaire de mots de passe !**

---

## ✅ Vérification

### Tester l'API
```bash
curl https://api.maxytravaux.votredomaine.com/api/health
```

Résultat attendu :
```json
{"status":"OK","timestamp":"2025-10-08T16:30:00.000Z"}
```

### Tester le site
```bash
curl -I https://maxytravaux.votredomaine.com
```

Résultat attendu : `HTTP/2 200`

---

## 🎉 C'est fait !

Votre site est maintenant en ligne :
- 🌐 **Site web** : https://maxytravaux.votredomaine.com
- 🔌 **API** : https://api.maxytravaux.votredomaine.com
- 📊 **Health check** : https://api.maxytravaux.votredomaine.com/api/health

---

## 📚 Prochaines étapes

### Personnaliser le contenu

**Option 1 : Via l'API**
```bash
# Récupérer le contenu actuel
curl https://api.maxytravaux.com/api/content > content.json

# Modifier content.json avec votre éditeur favori
nano content.json

# Envoyer les modifications
curl -X PUT https://api.maxytravaux.com/api/content \
  -H "Content-Type: application/json" \
  -H "x-api-key: VOTRE_CLE_API" \
  -d @content.json
```

**Option 2 : Modification directe**
```bash
# Éditer les fichiers JSON
nano public/content.json
nano public/services.json

# Redémarrer pour appliquer
docker-compose restart web
```

### Ajouter un service

```bash
curl -X POST https://api.maxytravaux.com/api/services \
  -H "Content-Type: application/json" \
  -H "x-api-key: VOTRE_CLE_API" \
  -d '{
    "slug": "peinture-batiment",
    "title": "Peinture de bâtiment",
    "subtitle": "Intérieur et extérieur",
    "description": "Service de peinture professionnelle...",
    "short_description": "Peinture pro",
    "starting_price": 150,
    "price_unit": "€",
    "category": "Finitions",
    "is_featured": true,
    "order_index": 1
  }'
```

---

## 🔧 Commandes utiles

```bash
# Voir les logs en temps réel
docker-compose logs -f

# Redémarrer les services
docker-compose restart

# Arrêter les services
docker-compose down

# Voir l'état des conteneurs
docker-compose ps

# Reconstruire les images
docker-compose build --no-cache

# Mettre à jour
git pull && docker-compose build && docker-compose up -d
```

---

## 🆘 Problèmes courants

### Erreur : "network proxy not found"
```bash
docker network create proxy
docker-compose up -d
```

### Le site ne s'affiche pas
```bash
# Vérifier les logs
docker-compose logs web

# Vérifier nginx-proxy
docker logs nginx-proxy
```

### L'API ne répond pas
```bash
# Vérifier les logs
docker-compose logs api

# Tester en local
docker-compose exec api curl http://localhost:3001/api/health
```

### Pas de certificat SSL
```bash
# Attendre 1-2 minutes après le lancement

# Vérifier les logs de letsencrypt
docker logs nginx-proxy-letsencrypt

# Vérifier que les domaines sont bien configurés
docker-compose exec web env | grep VIRTUAL_HOST
```

---

## 📖 Documentation complète

- 📘 [README.md](README.md) - Documentation générale
- 🚀 [DEPLOYMENT.md](DEPLOYMENT.md) - Guide de déploiement détaillé
- 📝 [CHANGELOG.md](CHANGELOG.md) - Historique des modifications
- 🔌 [api/README.md](api/README.md) - Documentation de l'API

---

## 💡 Astuces

### Backup automatique
```bash
# Créer un script de backup
cat > backup.sh << 'EOF'
#!/bin/bash
tar -czf backup-$(date +%Y%m%d-%H%M%S).tar.gz \
  public/content.json \
  public/services.json \
  api/.env
EOF

chmod +x backup.sh

# Ajouter à crontab pour backup quotidien
crontab -e
# Ajouter : 0 2 * * * /chemin/vers/backup.sh
```

### Monitoring simple
```bash
# Vérifier l'uptime
docker-compose ps

# Vérifier les ressources
docker stats maxytravaux-web maxytravaux-api

# Vérifier l'espace disque
df -h
```

### Test de charge
```bash
# Installer Apache Bench
sudo apt-get install apache2-utils

# Tester l'API
ab -n 1000 -c 10 https://api.maxytravaux.com/api/health

# Tester le site
ab -n 1000 -c 10 https://maxytravaux.com/
```

---

**🎊 Félicitations, votre site MAXY Travaux est opérationnel !**


