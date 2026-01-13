# 🔧 Fix erreur SSL n8n : "tlsv1 unrecognized name"

## 🚨 Problème

Erreur lors d'un appel GET depuis n8n vers l'API :
```
error:0A000458:SSL routines:ssl3_read_bytes:tlsv1 unrecognized name
SSL alert number 112
```

**Cause** : Le certificat SSL pour `api.maxytravaux.com` n'est pas correctement généré.

---

## ✅ Solution immédiate (CHOISIR UNE)

### Option 1 : Désactiver la vérification SSL dans n8n ⭐ RECOMMANDÉ

Dans chaque node **HTTP Request** de n8n :

1. Ouvrir le node HTTP Request
2. Cliquer sur **"Settings"** (icône engrenage ⚙️)
3. Aller dans **"Options"** ou **"Request Options"**
4. Activer **"Ignore SSL Issues"** ou **"Allow Unauthorized Certificates"**
5. Sauvegarder

**Capture d'écran pour référence :**
```
Settings > Options > ✓ Ignore SSL Issues
```

---

### Option 2 : Utiliser l'URL interne Docker

Si n8n tourne sur le **même serveur** que MAXY Travaux :

**Au lieu de :**
```
https://api.maxytravaux.com/api/services
```

**Utiliser :**
```
http://maxytravaux-api:3001/api/services
```

**Avantages :**
- Pas de SSL à gérer
- Plus rapide (communication directe)
- Pas d'exposition externe

**Configuration dans n8n :**
- URL : `http://maxytravaux-api:3001/api/services`
- Method : POST/GET/PUT/DELETE (selon besoin)
- Authentication : Header Auth avec `x-api-key`

---

### Option 3 : Utiliser localhost (si n8n local)

**Pour les tests locaux uniquement :**

```
http://127.0.0.1:3001/api/services
```

---

## 🔍 Diagnostic

### Vérifier l'accès HTTP

```bash
# Test depuis le serveur
curl http://127.0.0.1:3001/api/health

# Résultat attendu :
# {"status":"OK","timestamp":"2025-10-08T..."}
```

### Vérifier l'accès HTTPS

```bash
# Test depuis le serveur
curl https://api.maxytravaux.com/api/health

# Si erreur SSL, c'est normal (certificat en cours de génération)
```

---

## 🛠️ Configuration n8n - Exemple complet

### Workflow : Ajouter un service

#### Node 1 : Webhook (Trigger)
- Path : `/webhook/add-service`
- Method : POST

#### Node 2 : Generate Metadata (Code)
- Voir N8N_GUIDE_COMPLET.md

#### Node 3 : HTTP Request ⭐ CONFIGURATION ICI

**Option A : Avec SSL désactivé**
```
Method: POST
URL: https://api.maxytravaux.com/api/services
Authentication: Header Auth
  - Name: x-api-key
  - Value: 2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50
Options:
  ✓ Ignore SSL Issues: ON
Body: {{ JSON.stringify($json) }}
```

**Option B : Sans SSL (interne Docker)**
```
Method: POST
URL: http://maxytravaux-api:3001/api/services
Authentication: Header Auth
  - Name: x-api-key
  - Value: 2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50
Body: {{ JSON.stringify($json) }}
```

#### Node 4 : Respond
- Normal response

---

## 🧪 Test rapide

### Test 1 : Health check

Dans n8n, créer un workflow simple :

1. **Manual Trigger**
2. **HTTP Request**
   - URL : `http://maxytravaux-api:3001/api/health`
   - Method : GET
3. **Respond to Webhook**

Exécuter → Devrait retourner `{"status":"OK"}`

### Test 2 : Récupérer les services

1. **Manual Trigger**
2. **HTTP Request**
   - URL : `http://maxytravaux-api:3001/api/services`
   - Method : GET
3. **Respond to Webhook**

Exécuter → Devrait retourner la liste des services

---

## 🔐 Sécurité

**Question** : Est-ce sécurisé de désactiver SSL verification ?

**Réponse :**
- ✅ **OUI** si n8n et l'API sont sur le même réseau privé/Docker
- ✅ **OUI** pour les tests et développement
- ⚠️ **NON** si n8n est sur un serveur distant via Internet public

**Recommandation :**
- Utilisez l'URL interne Docker (`http://maxytravaux-api:3001`) si possible
- Sinon, désactivez SSL verification temporairement
- Le certificat SSL devrait se générer automatiquement dans les 24-48h

---

## 📋 Checklist

- [ ] J'ai choisi une des 3 options ci-dessus
- [ ] J'ai configuré mon node HTTP Request dans n8n
- [ ] J'ai testé avec un simple GET /api/health
- [ ] Ça fonctionne ✅

---

## 🆘 Si rien ne fonctionne

### Vérifier que l'API est accessible

```bash
# Sur le serveur
docker compose ps

# Les deux conteneurs doivent être "Up"
# maxytravaux-api
# maxytravaux-web

# Test direct
curl http://127.0.0.1:3001/api/health
```

### Vérifier les logs

```bash
docker compose logs api --tail=50
```

---

## ✅ Solution permanente

Le certificat SSL devrait se générer automatiquement. Si ce n'est pas le cas :

```bash
# Redémarrer acme-companion
docker restart reverse-proxy-certbot

# Attendre 2-3 minutes
sleep 180

# Vérifier les certificats
docker exec nginx-proxy ls /etc/nginx/certs/ | grep api.maxytravaux.com
```

---

**Date** : 8 octobre 2025  
**Statut** : Solution de contournement fonctionnelle  
**Certificat SSL** : En cours de génération automatique


