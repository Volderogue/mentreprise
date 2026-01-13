# Guide de déploiement Dokploy pour Mentreprise

Ce guide explique comment déployer l'application Mentreprise sur Dokploy avec Docker Swarm et Traefik.

## 📋 Prérequis

- Une instance Dokploy configurée et accessible
- Un cluster Docker Swarm initialisé
- Les domaines `mentreprise.com` et `api.mentreprise.com` pointant vers votre serveur

## 🚀 Déploiement avec Dokploy

### 1. Configuration dans Dokploy

1. **Créer une nouvelle application**
   - Dans l'interface Dokploy, cliquez sur "Nouvelle application"
   - Sélectionnez "Docker Compose" comme type d'application

2. **Connecter le repository Git**
   - Repository : `https://github.com/Volderogue/mentreprise`
   - Branche : `main`
   - Fichier Compose : `docker-compose.swarm.yml`

3. **Configuration des domaines**
   - **Web** : `mentreprise.com`, `www.mentreprise.com`
   - **API** : `api.mentreprise.com`
   - Dokploy gérera automatiquement les certificats SSL via Let's Encrypt

### 2. Variables d'environnement

Configurez les variables d'environnement dans Dokploy pour l'API :

```
NODE_ENV=production
PORT=3001
```

**Note** : La clé API sera générée automatiquement au premier démarrage par le script `entrypoint.sh`.

### 3. Volumes persistants

Les volumes suivants seront créés automatiquement par Docker Swarm :

- `mentreprise_content` : Fichier `content.json`
- `mentreprise_services` : Fichier `services.json`
- `mentreprise_uploads` : Dossier des uploads
- `mentreprise_public` : Dossier public pour l'API
- `nginx_logs` : Logs Nginx

### 4. Configuration Traefik

Les labels Traefik sont déjà configurés dans `docker-compose.swarm.yml` :

- **Web** : Routage vers `mentreprise.com` et `www.mentreprise.com`
- **API** : Routage vers `api.mentreprise.com`
- **SSL** : Certificats Let's Encrypt automatiques
- **Redirection** : `www.mentreprise.com` → `mentreprise.com`

### 5. Healthchecks

Les deux services incluent des healthchecks :

- **Web** : Vérifie que Nginx répond sur le port 80
- **API** : Vérifie que l'API répond sur le port 3001

## 🔧 Configuration avancée

### Mise à l'échelle

Par défaut :
- **Web** : 2 répliques
- **API** : 1 réplique

Pour modifier le nombre de répliques, éditez `docker-compose.swarm.yml` :

```yaml
deploy:
  replicas: 3  # Modifier selon vos besoins
```

### Ressources

Les limites de ressources sont configurées :

- **Web** : 1 CPU, 512M RAM
- **API** : 0.5 CPU, 256M RAM

Ajustez selon vos besoins dans `docker-compose.swarm.yml`.

## 📊 Monitoring

### Logs

Les logs sont accessibles directement dans l'interface Dokploy ou via :

```bash
# Logs du service web
docker service logs mentreprise_web

# Logs du service API
docker service logs mentreprise_api
```

### Healthchecks

Vérifiez le statut des healthchecks :

```bash
# Statut des services
docker service ps mentreprise_web
docker service ps mentreprise_api
```

## 🔄 Mise à jour

Dokploy peut être configuré pour déployer automatiquement à chaque push sur la branche `main`.

Pour un déploiement manuel :

1. Dans Dokploy, allez dans les paramètres de l'application
2. Cliquez sur "Redéployer" ou "Mettre à jour"

## 🛠️ Dépannage

### Service ne démarre pas

1. Vérifiez les logs dans Dokploy
2. Vérifiez que les volumes sont créés
3. Vérifiez que le réseau `web` existe (créé automatiquement par Dokploy)

### Problèmes de certificats SSL

1. Vérifiez que les domaines pointent vers votre serveur
2. Vérifiez les logs Traefik pour les erreurs Let's Encrypt
3. Assurez-vous que les ports 80 et 443 sont ouverts

### API ne répond pas

1. Vérifiez que le fichier `.env` est créé (généré automatiquement)
2. Vérifiez les logs de l'API
3. Vérifiez que le healthcheck passe

## 📝 Notes importantes

- Les fichiers JSON (`content.json`, `services.json`) sont montés en volumes pour permettre les mises à jour sans reconstruire l'image
- Le dossier `uploads` est persistant et partagé entre les services
- Les certificats SSL sont gérés automatiquement par Traefik
- Les healthchecks permettent à Docker Swarm de redémarrer automatiquement les services en cas de problème

## 🔐 Sécurité

- Les certificats SSL sont renouvelés automatiquement par Let's Encrypt
- Les fichiers `.env` ne sont jamais commités dans Git
- Les volumes sont isolés par service
- Les healthchecks permettent une détection rapide des problèmes

## 📚 Ressources

- [Documentation Dokploy](https://dokploy.com/docs)
- [Documentation Docker Swarm](https://docs.docker.com/engine/swarm/)
- [Documentation Traefik](https://doc.traefik.io/traefik/)

