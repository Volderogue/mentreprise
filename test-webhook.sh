#!/bin/bash
# Script de test du webhook N8N

echo "🧪 Test du webhook N8N..."
echo ""

# Envoyer un lead de test
curl -X POST https://api.maxytravaux.com/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Test",
    "last_name": "Webhook",
    "email": "test@example.com",
    "phone": "0123456789",
    "company": "Test Company",
    "message": "Ceci est un test du webhook N8N",
    "contact_preference": "email"
  }'

echo ""
echo ""
echo "✅ Test envoyé !"
echo ""
echo "📋 Vérifications à faire :"
echo "   1. Vérifier dans N8N que l'exécution apparaît dans la liste (Executions)"
echo "   2. Vérifier les logs de l'API : docker compose logs api --tail=50"
echo ""

