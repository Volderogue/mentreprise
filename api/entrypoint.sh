#!/bin/sh
# Entrypoint script pour l'API MAXY Travaux
# Génère automatiquement une clé API au premier démarrage

set -e

ENV_FILE="/app/api/.env"

echo "🚀 Démarrage de l'API MAXY Travaux..."

# Vérifier si le fichier .env existe
if [ ! -f "$ENV_FILE" ]; then
    echo "⚠️  Fichier .env non trouvé"
    echo "🔑 Génération automatique de la configuration..."
    
    # Générer une clé API sécurisée
    API_KEY=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
    
    # Créer le fichier .env avec la configuration par défaut
    cat > "$ENV_FILE" << EOF
# Configuration de l'API MAXY Travaux
# Générée automatiquement le $(date)

# Port du serveur
PORT=3001

# Clé API pour l'authentification
API_KEY=${API_KEY}

# Environnement
NODE_ENV=production

# Logs
LOG_LEVEL=info
EOF
    
    # Sécuriser les permissions du fichier
    chmod 600 "$ENV_FILE"
    
    echo "✅ Configuration créée avec succès!"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "🔐 IMPORTANT - SAUVEGARDEZ CETTE CLÉ API :"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "   ${API_KEY}"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "Cette clé est nécessaire pour accéder à l'API."
    echo "Elle est sauvegardée dans ./api/.env"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
else
    echo "✅ Fichier .env existant trouvé"
    
    # Vérifier que la clé API est configurée
    if ! grep -q "^API_KEY=.*[^[:space:]]" "$ENV_FILE"; then
        echo "⚠️  API_KEY non configurée dans .env"
        echo "🔑 Génération d'une nouvelle clé..."
        
        API_KEY=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
        
        # Ajouter ou remplacer la ligne API_KEY
        if grep -q "^API_KEY=" "$ENV_FILE"; then
            sed -i "s/^API_KEY=.*/API_KEY=${API_KEY}/" "$ENV_FILE"
        else
            echo "API_KEY=${API_KEY}" >> "$ENV_FILE"
        fi
        
        echo "✅ Nouvelle clé API générée: ${API_KEY}"
    fi
fi

echo ""
echo "🌐 Démarrage du serveur sur le port ${PORT:-3001}..."
echo ""

# Charger les variables d'environnement et lancer le serveur
export $(grep -v '^#' "$ENV_FILE" | xargs)
exec node server.js


