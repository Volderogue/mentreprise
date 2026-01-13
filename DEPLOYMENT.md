# 🚀 Guide de déploiement - MAXY Travaux

## Résumé des améliorations

### ✅ Automatisation de la clé API
- Génération automatique au premier démarrage via `entrypoint.sh`
- Plus besoin de créer manuellement le fichier `.env` pour l'API
- Clé persistée dans un volume Docker

### ✅ Configuration simplifiée
- Un seul fichier `.env` à la racine pour les domaines
- Variables d'environnement uniformisées
- Pas de valeurs en dur dans le docker-compose.yml

### ✅ Bonnes pratiques Docker
- Pas de version dans docker-compose.yml (utilise latest par défaut)
- Healthchecks intégrés pour surveiller les services
- Images tagguées (`latest`)
- Dépendances gérées avec `depends_on`

### ✅ Nettoyage du projet
Fichiers supprimés :
- ❌ `INSTALLATION.txt` (obsolète)
- ❌ `ENV_SETUP.md` (remplacé par README.md)
- ❌ `catalogue_webmarketing.code-workspace` (référence invalide)
- ❌ `public/images/hero-image.jpg` (doublon)
- ❌ `public/WhatsApp Image...` (fichier temporaire)

## 📋 Checklist de déploiement

### 1. Créer le réseau Docker proxy
```bash
docker network create proxy
```

### 2. Créer le fichier .env
```bash
cat > .env << 'EOF'
# Domaines pour le service Web
VIRTUAL_HOST=maxytravaux.votredomaine.com
LETSENCRYPT_HOST=maxytravaux.votredomaine.com
LETSENCRYPT_EMAIL=votre-email@example.com

# Domaines pour le service API
API_VIRTUAL_HOST=api.maxytravaux.votredomaine.com
API_LETSENCRYPT_HOST=api.maxytravaux.votredomaine.com
API_LETSENCRYPT_EMAIL=votre-email@example.com
EOF
```

**⚠️ Important : Remplacez les domaines et l'email par vos vraies valeurs !**

### 3. Lancer les services
```bash
docker-compose up -d
```

### 4. Récupérer la clé API générée
```bash
# Option 1 : Voir les logs
docker-compose logs api | grep -A 5 "SAUVEGARDEZ"

# Option 2 : Lire le fichier .env
cat api/.env | grep API_KEY
```

**🔐 IMPORTANT : Sauvegardez cette clé dans un gestionnaire de mots de passe !**

### 5. Tester l'installation
```bash
# Tester le healthcheck de l'API
curl https://api.maxytravaux.votredomaine.com/api/health

# Tester le site web
curl https://maxytravaux.votredomaine.com
```

## 🔧 Configuration nginx-proxy

Assurez-vous d'avoir nginx-proxy et letsencrypt-companion installés :

```bash
docker run -d -p 80:80 -p 443:443 \
  --name nginx-proxy \
  --net proxy \
  -v /var/run/docker.sock:/tmp/docker.sock:ro \
  -v nginx-certs:/etc/nginx/certs \
  -v nginx-vhost:/etc/nginx/vhost.d \
  -v nginx-html:/usr/share/nginx/html \
  nginxproxy/nginx-proxy

docker run -d \
  --name nginx-proxy-letsencrypt \
  --net proxy \
  --volumes-from nginx-proxy \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  -e DEFAULT_EMAIL=votre-email@example.com \
  nginxproxy/acme-companion
```

## 📊 Vérification post-déploiement

### Vérifier les conteneurs
```bash
docker-compose ps
```

Vous devriez voir :
- `maxytravaux-web` - healthy
- `maxytravaux-api` - healthy

### Vérifier les logs
```bash
# Tous les logs
docker-compose logs

# Logs de l'API uniquement
docker-compose logs api

# Logs en temps réel
docker-compose logs -f
```

### Vérifier les certificats SSL
```bash
# Vérifier que les certificats sont créés
docker exec nginx-proxy ls /etc/nginx/certs | grep maxytravaux
```

## 🔐 Sécurité

### Permissions des fichiers sensibles
```bash
# Vérifier les permissions
ls -la api/.env

# Devrait afficher : -rw------- (600)
# Si ce n'est pas le cas :
chmod 600 api/.env
```

### Backup de la clé API
```bash
# Créer une sauvegarde sécurisée
mkdir -p ~/backups/maxytravaux
cp api/.env ~/backups/maxytravaux/.env.backup
chmod 600 ~/backups/maxytravaux/.env.backup
```

## 🔄 Mise à jour

### Mettre à jour le code
```bash
# Récupérer les dernières modifications
git pull

# Reconstruire les images
docker-compose build

# Redémarrer les services
docker-compose up -d
```

### Mettre à jour les données
```bash
# Sauvegarder avant
cp public/content.json public/content.json.backup
cp public/services.json public/services.json.backup

# Modifier les fichiers
nano public/content.json

# Appliquer les changements
docker-compose restart web
```

## 🆘 Dépannage

### La clé API n'est pas générée
```bash
# Supprimer le fichier .env et relancer
rm api/.env
docker-compose restart api

# Voir les logs pour récupérer la clé
docker-compose logs api
```

### Les certificats SSL ne se créent pas
```bash
# Vérifier les logs de letsencrypt-companion
docker logs nginx-proxy-letsencrypt

# Vérifier les variables d'environnement
docker-compose exec web env | grep -E "VIRTUAL_HOST|LETSENCRYPT"
```

### Erreur 502 Bad Gateway
```bash
# Vérifier que les services sont healthy
docker-compose ps

# Vérifier les logs
docker-compose logs

# Redémarrer les services
docker-compose restart
```

### L'API ne répond pas
```bash
# Vérifier le healthcheck
docker-compose exec api curl -f http://localhost:3001/api/health

# Vérifier que curl est installé
docker-compose exec api which curl

# Si curl n'est pas trouvé, rebuild l'image
docker-compose build --no-cache api
docker-compose up -d
```

## 📈 Monitoring

### Vérifier l'utilisation des ressources
```bash
docker stats maxytravaux-web maxytravaux-api
```

### Vérifier l'espace disque
```bash
# Taille des logs
docker-compose logs --tail=0 | wc -l

# Nettoyer les anciens logs
docker-compose down
docker-compose up -d
```

## 🔄 Rollback

En cas de problème après une mise à jour :

```bash
# Revenir à la version précédente
git checkout <commit-précédent>

# Reconstruire
docker-compose build

# Relancer
docker-compose up -d

# Restaurer les données
cp public/content.json.backup public/content.json
cp public/services.json.backup public/services.json
docker-compose restart web
```

## 📝 Notes importantes

1. **Sauvegarde régulière** : Mettez en place une sauvegarde automatique de `api/.env` et `public/*.json`
2. **Monitoring** : Configurez un outil de monitoring (Uptime Robot, etc.)
3. **Logs** : Rotation des logs Docker pour éviter de saturer le disque
4. **Mises à jour** : Testez toujours en local avant de déployer en production

---

**Date de dernière mise à jour** : $(date +"%Y-%m-%d")
**Version** : 2.0 (avec auto-génération de clé API)


