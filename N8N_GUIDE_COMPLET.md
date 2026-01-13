# 📘 Guide complet n8n pour MAXY Travaux

## 🎯 Vue d'ensemble

Votre système est maintenant configuré avec :
- ✅ **Formulaire de contact** → API MAXY → n8n → Email
- ✅ **Webhook sécurisé** : `https://nn.digiconseil.fr/webhook/b737c48d-c5ca-4460-84aa-d50f08ce83dd`
- ✅ **API REST** pour gérer les services

---

## 📋 Workflow 1 : Réception des leads (formulaire de contact)

### 🔧 Configuration n8n

#### Étape 1 : Créer le webhook

1. **Ajouter un node "Webhook"**
   - Name : `Webhook - Leads`
   - Webhook URLs : `Production URL`
   - Path : `/webhook/b737c48d-c5ca-4460-84aa-d50f08ce83dd`
   - HTTP Method : `POST`
   - Response Mode : `Respond to Webhook Node`

2. **Structure des données reçues** :
```json
{
  "first_name": "Jean",
  "last_name": "Dupont",
  "email": "jean.dupont@example.com",
  "phone": "0612345678",
  "company": "Entreprise XYZ",
  "message": "Je souhaite un devis pour...",
  "contact_preference": "phone",
  "service_id": "svc-001",
  "service_name": "Électricité",
  "submitted_at": "2025-10-08T15:30:00.000Z",
  "source": "website",
  "ip_address": "192.168.1.1"
}
```

#### Étape 2 : Formater l'email

3. **Ajouter un node "Code"**
   - Name : `Format Lead Email`
   - Mode : `Run Once for All Items`
   - JavaScript Code :

```javascript
const lead = $input.first().json;

const emailBody = `
📧 NOUVELLE DEMANDE DE CONTACT - MAXY TRAVAUX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 INFORMATIONS CLIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nom complet : ${lead.first_name} ${lead.last_name}
   Email : ${lead.email}
   Téléphone : ${lead.phone}
   ${lead.company ? 'Entreprise : ' + lead.company : 'Particulier'}

📋 DÉTAILS DE LA DEMANDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Service demandé : ${lead.service_name || 'Non spécifié'}
   ID du service : ${lead.service_id || 'N/A'}
   
   Préférence de contact : ${lead.contact_preference === 'phone' ? '📞 Téléphone' : '📧 Email'}
   
   Message :
   "${lead.message}"

⏰ INFORMATIONS SYSTÈME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Date de soumission : ${new Date(lead.submitted_at).toLocaleString('fr-FR', { 
     dateStyle: 'full', 
     timeStyle: 'short' 
   })}
   Source : ${lead.source}
   IP : ${lead.ip_address || 'N/A'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔔 ACTION REQUISE : Contacter le client dans les 24h
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

const emailHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
    .header { background: #1e3a5f; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .section { margin: 20px 0; padding: 15px; background: #f5f5f5; border-left: 4px solid #f9a825; }
    .label { font-weight: bold; color: #1e3a5f; }
    .message { background: #fff; padding: 15px; border: 1px solid #ddd; border-radius: 4px; margin: 10px 0; }
    .footer { text-align: center; margin-top: 20px; padding: 15px; background: #1e3a5f; color: white; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏗️ MAXY TRAVAUX</h1>
      <p>Nouvelle demande de contact</p>
    </div>
    <div class="content">
      <div class="section">
        <h2>👤 Informations Client</h2>
        <p><span class="label">Nom :</span> ${lead.first_name} ${lead.last_name}</p>
        <p><span class="label">Email :</span> <a href="mailto:${lead.email}">${lead.email}</a></p>
        <p><span class="label">Téléphone :</span> <a href="tel:${lead.phone}">${lead.phone}</a></p>
        ${lead.company ? '<p><span class="label">Entreprise :</span> ' + lead.company + '</p>' : ''}
      </div>
      
      <div class="section">
        <h2>📋 Détails de la demande</h2>
        <p><span class="label">Service :</span> ${lead.service_name || 'Non spécifié'}</p>
        <p><span class="label">Préférence de contact :</span> ${lead.contact_preference === 'phone' ? '📞 Téléphone' : '📧 Email'}</p>
        <div class="message">
          <strong>Message :</strong><br>
          ${lead.message}
        </div>
      </div>
      
      <div class="section">
        <h2>⏰ Informations</h2>
        <p><span class="label">Date :</span> ${new Date(lead.submitted_at).toLocaleString('fr-FR')}</p>
        <p><span class="label">Source :</span> ${lead.source}</p>
      </div>
    </div>
    <div class="footer">
      <p><strong>🔔 ACTION REQUISE</strong></p>
      <p>Contacter le client dans les 24 heures</p>
    </div>
  </div>
</body>
</html>
`;

return {
  json: {
    ...lead,
    email_subject: `🏗️ Nouveau lead : ${lead.first_name} ${lead.last_name} - ${lead.service_name || 'Demande générale'}`,
    email_body_text: emailBody,
    email_body_html: emailHTML
  }
};
```

#### Étape 3 : Envoyer l'email

4. **Ajouter un node "Send Email"**
   - Name : `Send Email to Support`
   - From Email : `noreply@maxytravaux.com`
   - To Email : `support@digiconseil.fr`
   - Subject : `={{ $json.email_subject }}`
   - Email Type : `HTML`
   - HTML : `={{ $json.email_body_html }}`
   - **Credentials** : Configurer votre SMTP

#### Étape 4 : Répondre au webhook

5. **Ajouter un node "Respond to Webhook"**
   - Name : `Respond Success`
   - Respond With : `JSON`
   - Response Body : `{"success": true, "message": "Lead reçu avec succès"}`

### 🔗 Connexions des nodes

```
Webhook - Leads 
    ↓
Format Lead Email
    ↓
Send Email to Support
    ↓
Respond Success
```

---

## 📋 Workflow 2 : Créer un nouveau service via n8n

### 🎯 Configuration complète dans n8n

#### Node 1 : Webhook (Trigger)

1. **Ajouter un node "Webhook"**
   - Name : `Webhook - Add Service`
   - Path : Laisser par défaut (ex: `/webhook-test/add-service`)
   - HTTP Method : `POST`
   - Response Mode : `Respond to Webhook Node`

#### Node 2 : Générer les métadonnées du service

2. **Ajouter un node "Code"**
   - Name : `Generate Service Metadata`
   - JavaScript Code :

```javascript
const input = $input.first().json;

// Générer un ID unique
const timestamp = Date.now();
const random = Math.floor(Math.random() * 1000);
const serviceId = `svc-${String(timestamp).slice(-6)}-${random}`;

// Créer le slug depuis le titre
const slug = input.title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

// Construire l'objet service complet
const service = {
  id: serviceId,
  slug: slug,
  title: input.title || '',
  subtitle: input.subtitle || '',
  description: input.description || '',
  short_description: input.short_description || '',
  starting_price: parseFloat(input.starting_price) || 0,
  price_unit: input.price_unit || '€',
  image_url: input.image_url || null,
  category: input.category || 'Général',
  is_featured: input.is_featured === true || input.is_featured === 'true',
  order_index: parseInt(input.order_index) || 999,
  features: Array.isArray(input.features) ? input.features : [],
  process_steps: Array.isArray(input.process_steps) ? input.process_steps : [],
  testimonials: Array.isArray(input.testimonials) ? input.testimonials : []
};

return { json: service };
```

#### Node 3 : Envoyer à l'API MAXY Travaux

3. **Ajouter un node "HTTP Request"**

**Configuration détaillée :**

| Paramètre | Valeur |
|-----------|--------|
| **Name** | `Add Service to API` |
| **Method** | `POST` |
| **URL** | `https://api.maxytravaux.com/api/services` |
| **Authentication** | `Generic Credential Type` → `Header Auth` |
| **Send Headers** | `ON` |
| **Headers** | |
| - Name | `Content-Type` |
| - Value | `application/json` |
| **Send Body** | `ON` |
| **Body Content Type** | `JSON` |
| **Specify Body** | `Using JSON` |
| **JSON** | `={{ JSON.stringify($json) }}` |

**Credentials Header Auth :**
- **Credential Name** : `MAXY Travaux API`
- **Name** : `x-api-key`
- **Value** : `2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50`

#### Node 4 : Répondre avec le résultat

4. **Ajouter un node "Respond to Webhook"**
   - Name : `Respond with Service`
   - Respond With : `JSON`
   - Response Body : `={{ $json }}`

### 🔗 Connexions des nodes

```
Webhook - Add Service
    ↓
Generate Service Metadata
    ↓
Add Service to API
    ↓
Respond with Service
```

---

## 🧪 Test complet : Ajouter un service

### Via cURL

```bash
curl -X POST https://nn.digiconseil.fr/webhook/VOTRE-WEBHOOK-ID \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Climatisation",
    "subtitle": "Installation et maintenance",
    "description": "Installation de systèmes de climatisation réversibles pour un confort optimal été comme hiver. Nous proposons des solutions économes en énergie avec maintenance préventive et dépannage rapide.",
    "short_description": "Clim réversible, maintenance, dépannage",
    "starting_price": 2500,
    "price_unit": "€",
    "category": "Installation",
    "is_featured": true,
    "order_index": 6,
    "features": [
      {
        "title": "Économies d'\''énergie",
        "description": "Systèmes A+++ économes",
        "icon": null,
        "order_index": 1
      },
      {
        "title": "Confort 4 saisons",
        "description": "Chaud en hiver, frais en été",
        "icon": null,
        "order_index": 2
      }
    ],
    "process_steps": [
      {
        "step_number": 1,
        "title": "Étude thermique",
        "description": "Dimensionnement adapté à votre espace"
      },
      {
        "step_number": 2,
        "title": "Installation",
        "description": "Pose professionnelle et discrète"
      },
      {
        "step_number": 3,
        "title": "Mise en service",
        "description": "Tests et réglages optimaux"
      },
      {
        "step_number": 4,
        "title": "Maintenance",
        "description": "Contrat d'\''entretien disponible"
      }
    ],
    "testimonials": []
  }'
```

### Via Postman

1. **Method** : `POST`
2. **URL** : `https://nn.digiconseil.fr/webhook/VOTRE-WEBHOOK-ID`
3. **Headers** : 
   - `Content-Type: application/json`
4. **Body** (raw JSON) : Copier le JSON ci-dessus

---

## 📊 Récapitulatif des endpoints

| Fonction | URL | Méthode | Auth |
|----------|-----|---------|------|
| **Formulaire de contact** | `https://api.maxytravaux.com/api/leads` | POST | ❌ Aucune |
| **Ajouter un service** | `https://api.maxytravaux.com/api/services` | POST | ✅ x-api-key |
| **Modifier un service** | `https://api.maxytravaux.com/api/services/:id` | PUT | ✅ x-api-key |
| **Supprimer un service** | `https://api.maxytravaux.com/api/services/:id` | DELETE | ✅ x-api-key |
| **Récupérer les services** | `https://api.maxytravaux.com/api/services` | GET | ❌ Aucune |

---

## 🔐 Sécurité

### ✅ Ce qui est sécurisé

1. **Webhook n8n caché** : L'URL n'est pas exposée dans le code frontend
2. **API avec authentification** : Tous les endpoints de modification nécessitent la clé API
3. **Validation côté serveur** : L'API valide les données avant de les transmettre
4. **Logs** : Toutes les soumissions sont loggées côté API

### 🔑 Clés importantes

- **API Key** : `2d65b79e7b8fa230c602e2ff2f644c1573c711f204fa9ffdefbd61bfde528c50`
- **Webhook n8n** : `https://nn.digiconseil.fr/webhook/b737c48d-c5ca-4460-84aa-d50f08ce83dd`

---

## ✅ Checklist finale

- [ ] Créer le workflow "Reception des leads" dans n8n
- [ ] Configurer le SMTP pour l'envoi d'emails
- [ ] Tester le formulaire de contact sur le site
- [ ] Créer le workflow "Ajouter un service" dans n8n
- [ ] Tester l'ajout d'un service via webhook
- [ ] Vérifier la réception des emails

---

**Date de création** : 8 octobre 2025  
**Webhook sécurisé** : ✅ Actif  
**API** : ✅ Opérationnelle


