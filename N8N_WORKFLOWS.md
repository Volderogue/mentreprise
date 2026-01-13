# 🔗 Workflows n8n pour MAXY Travaux

## 📋 Table des matières

1. [Configuration n8n](#configuration-n8n)
2. [Workflow 1 : Ajouter un nouveau service](#workflow-1--ajouter-un-nouveau-service)
3. [Workflow 2 : Recevoir les leads et envoyer un email](#workflow-2--recevoir-les-leads-et-envoyer-un-email)
4. [Workflow 3 : Mettre à jour un service existant](#workflow-3--mettre-à-jour-un-service-existant)

---

## 🔐 Configuration n8n

### Credentials à créer

**1. MAXY Travaux API**
- Type : `Header Auth`
- Name : `MAXY Travaux API`
- Header Name : `x-api-key`
- Header Value : `2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50`

**2. Email SMTP (pour l'envoi de mails)**
- Type : `SMTP`
- Name : `MAXY Email`
- Host : votre serveur SMTP
- Port : 587
- User : votre email
- Password : votre mot de passe

---

## Workflow 1 : Ajouter un nouveau service

### 📝 Description
Ajoute un nouveau service via l'API MAXY Travaux

### 🔧 Nodes

```json
{
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "add-service",
        "httpMethod": "POST",
        "responseMode": "responseNode",
        "options": {}
      }
    },
    {
      "name": "Generate Service ID",
      "type": "n8n-nodes-base.code",
      "parameters": {
        "jsCode": "// Générer un ID unique pour le service\nconst timestamp = Date.now();\nconst random = Math.floor(Math.random() * 1000);\nconst serviceId = `svc-${String(timestamp).slice(-6)}-${random}`;\n\n// Créer le slug depuis le titre\nconst slug = $input.item.json.title\n  .toLowerCase()\n  .normalize('NFD')\n  .replace(/[\\u0300-\\u036f]/g, '')\n  .replace(/[^a-z0-9]+/g, '-')\n  .replace(/^-+|-+$/g, '');\n\nreturn {\n  json: {\n    id: serviceId,\n    slug: slug,\n    title: $input.item.json.title,\n    subtitle: $input.item.json.subtitle || '',\n    description: $input.item.json.description || '',\n    short_description: $input.item.json.short_description || '',\n    starting_price: parseFloat($input.item.json.starting_price) || 0,\n    price_unit: $input.item.json.price_unit || '€',\n    image_url: $input.item.json.image_url || null,\n    category: $input.item.json.category || 'Général',\n    is_featured: $input.item.json.is_featured || false,\n    order_index: parseInt($input.item.json.order_index) || 999,\n    features: $input.item.json.features || [],\n    process_steps: $input.item.json.process_steps || [],\n    testimonials: $input.item.json.testimonials || []\n  }\n};"
      }
    },
    {
      "name": "Add Service to API",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "url": "https://api.maxytravaux.com/api/services",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "method": "POST",
        "sendHeaders": true,
        "headerParameters": {
          "parameter": [
            {
              "name": "Content-Type",
              "value": "application/json"
            }
          ]
        },
        "sendBody": true,
        "bodyParameters": {
          "parameters": []
        },
        "jsonBody": "={{ JSON.stringify($json) }}",
        "options": {}
      },
      "credentials": {
        "httpHeaderAuth": {
          "name": "MAXY Travaux API"
        }
      }
    },
    {
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "parameters": {
        "options": {}
      }
    }
  ],
  "connections": {
    "Webhook": {
      "main": [
        [
          {
            "node": "Generate Service ID",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Generate Service ID": {
      "main": [
        [
          {
            "node": "Add Service to API",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Add Service to API": {
      "main": [
        [
          {
            "node": "Respond to Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```

### 📡 Test via cURL

```bash
curl -X POST https://votre-n8n.com/webhook/add-service \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Climatisation",
    "subtitle": "Installation et maintenance",
    "description": "Installation de systèmes de climatisation réversibles...",
    "short_description": "Clim réversible, maintenance, dépannage",
    "starting_price": 2500,
    "price_unit": "€",
    "category": "Installation",
    "is_featured": true,
    "order_index": 6,
    "features": [
      {
        "title": "Économies d'\''énergie",
        "description": "Systèmes performants",
        "icon": null,
        "order_index": 1
      }
    ],
    "process_steps": [
      {
        "step_number": 1,
        "title": "Étude thermique",
        "description": "Dimensionnement adapté"
      }
    ]
  }'
```

---

## Workflow 2 : Recevoir les leads et envoyer un email

### 📝 Description
Reçoit les demandes de contact depuis le site et envoie un email de notification

### 🔧 Nodes

```json
{
  "nodes": [
    {
      "name": "Webhook - Leads",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "leads",
        "httpMethod": "POST",
        "responseMode": "responseNode",
        "responseData": "{ \"success\": true, \"message\": \"Lead reçu avec succès\" }",
        "options": {}
      }
    },
    {
      "name": "Format Lead Data",
      "type": "n8n-nodes-base.code",
      "parameters": {
        "jsCode": "const lead = $input.item.json;\n\nconst emailBody = `\nNouvelle demande de contact MAXY Travaux\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n👤 Client\n   Nom : ${lead.first_name} ${lead.last_name}\n   Email : ${lead.email}\n   Téléphone : ${lead.phone}\n   ${lead.company ? 'Entreprise : ' + lead.company : ''}\n\n📋 Demande\n   Service : ${lead.service_name || 'Non spécifié'}\n   Préférence de contact : ${lead.contact_preference === 'phone' ? 'Téléphone' : 'Email'}\n   Message :\n   ${lead.message}\n\n⏰ Date de soumission\n   ${new Date(lead.submitted_at).toLocaleString('fr-FR')}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nSource : ${lead.source}\n`;\n\nreturn {\n  json: {\n    ...lead,\n    formatted_email_body: emailBody,\n    email_subject: `Nouveau lead : ${lead.first_name} ${lead.last_name} - ${lead.service_name || 'Demande générale'}`\n  }\n};"
      }
    },
    {
      "name": "Send Email Notification",
      "type": "n8n-nodes-base.emailSend",
      "parameters": {
        "fromEmail": "noreply@maxytravaux.com",
        "toEmail": "support@digiconseil.fr",
        "subject": "={{ $json.email_subject }}",
        "text": "={{ $json.formatted_email_body }}",
        "options": {}
      },
      "credentials": {
        "smtp": {
          "name": "MAXY Email"
        }
      }
    },
    {
      "name": "Save to Spreadsheet (Optional)",
      "type": "n8n-nodes-base.googleSheets",
      "parameters": {
        "operation": "append",
        "sheetId": "votre-sheet-id",
        "range": "Leads!A:L",
        "options": {}
      }
    },
    {
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "parameters": {
        "respondWith": "text",
        "responseBody": "{ \"success\": true }",
        "options": {}
      }
    }
  ],
  "connections": {
    "Webhook - Leads": {
      "main": [
        [
          {
            "node": "Format Lead Data",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Format Lead Data": {
      "main": [
        [
          {
            "node": "Send Email Notification",
            "type": "main",
            "index": 0
          },
          {
            "node": "Save to Spreadsheet (Optional)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send Email Notification": {
      "main": [
        [
          {
            "node": "Respond to Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```

### 🔧 Configuration du formulaire

**Modifier le fichier** `src/components/LeadForm.tsx` :

```typescript
// Ligne 10 : Remplacer par votre URL webhook n8n
const N8N_WEBHOOK_URL = 'https://votre-n8n.com/webhook/leads';
```

---

## Workflow 3 : Mettre à jour un service existant

### 📝 Description
Met à jour un service via son ID

### 🔧 Nodes (simple)

```json
{
  "nodes": [
    {
      "name": "Webhook - Update Service",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "update-service",
        "httpMethod": "PUT"
      }
    },
    {
      "name": "Update Service via API",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "url": "=https://api.maxytravaux.com/api/services/{{ $json.service_id }}",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "method": "PUT",
        "sendBody": true,
        "jsonBody": "={{ JSON.stringify($json.updates) }}",
        "options": {}
      },
      "credentials": {
        "httpHeaderAuth": {
          "name": "MAXY Travaux API"
        }
      }
    }
  ]
}
```

### 📡 Test via cURL

```bash
curl -X PUT https://votre-n8n.com/webhook/update-service \
  -H "Content-Type: application/json" \
  -d '{
    "service_id": "svc-001",
    "updates": {
      "starting_price": 150,
      "is_featured": true
    }
  }'
```

---

## 🎯 Résumé des URLs webhook

| Fonction | URL webhook | Méthode |
|----------|------------|---------|
| Ajouter un service | `https://votre-n8n.com/webhook/add-service` | POST |
| Recevoir les leads | `https://votre-n8n.com/webhook/leads` | POST |
| Mettre à jour un service | `https://votre-n8n.com/webhook/update-service` | PUT |

---

## 🔑 Rappel : Configuration de l'authentification

Dans n8n, pour tous les appels à l'API MAXY Travaux :

1. **Type** : Header Auth
2. **Header name** : `x-api-key`
3. **Header value** : `2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50`

---

## ✅ Checklist finale

- [ ] Créer les credentials dans n8n (API + Email)
- [ ] Importer les workflows
- [ ] Activer les webhooks
- [ ] Tester l'ajout d'un service
- [ ] Mettre à jour l'URL webhook dans `LeadForm.tsx`
- [ ] Tester le formulaire de contact
- [ ] Vérifier la réception des emails

---

**Documentation créée le** : 8 octobre 2025  
**Version de l'API** : 2.0


