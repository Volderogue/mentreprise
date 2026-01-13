const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Chemin vers les fichiers JSON
const CONTENT_FILE = path.join(__dirname, '../public/content.json');
const SERVICES_FILE = path.join(__dirname, '../public/services.json');

// Middleware d'authentification sécurisé
const authenticate = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    const validApiKey = process.env.API_KEY;

    if (!validApiKey) {
        console.error('❌ API_KEY non configurée dans les variables d\'environnement');
        return res.status(500).json({ error: 'Configuration serveur invalide' });
    }

    if (!apiKey) {
        return res.status(401).json({ error: 'Clé API manquante' });
    }

    if (apiKey !== validApiKey) {
        console.warn(`⚠️ Tentative d'accès avec une clé API invalide: ${apiKey.substring(0, 8)}...`);
        return res.status(401).json({ error: 'Clé API invalide' });
    }

    next();
};

// Routes pour le contenu
app.get('/api/content', async(req, res) => {
    try {
        const data = await fs.readFile(CONTENT_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la lecture du contenu' });
    }
});

app.put('/api/content', authenticate, async(req, res) => {
    try {
        // Validation basique du JSON
        JSON.stringify(req.body);

        await fs.writeFile(CONTENT_FILE, JSON.stringify(req.body, null, 4), 'utf8');
        res.json({ message: 'Contenu mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la mise à jour du contenu' });
    }
});

// Routes pour les services
app.get('/api/services', async(req, res) => {
    try {
        const data = await fs.readFile(SERVICES_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la lecture des services' });
    }
});

app.put('/api/services', authenticate, async(req, res) => {
    try {
        // Validation basique du JSON
        JSON.stringify(req.body);

        await fs.writeFile(SERVICES_FILE, JSON.stringify(req.body, null, 4), 'utf8');
        res.json({ message: 'Services mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la mise à jour des services' });
    }
});

// Route pour mettre à jour un service spécifique
app.put('/api/services/:id', authenticate, async(req, res) => {
    try {
        const serviceId = req.params.id;
        const updatedService = req.body;

        const data = await fs.readFile(SERVICES_FILE, 'utf8');
        const servicesData = JSON.parse(data);

        const serviceIndex = servicesData.services.findIndex(s => s.id === serviceId);
        if (serviceIndex === -1) {
            return res.status(404).json({ error: 'Service non trouvé' });
        }

        servicesData.services[serviceIndex] = {...servicesData.services[serviceIndex], ...updatedService };

        await fs.writeFile(SERVICES_FILE, JSON.stringify(servicesData, null, 4), 'utf8');
        res.json({ message: 'Service mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la mise à jour du service' });
    }
});

// Route pour ajouter un nouveau service
app.post('/api/services', authenticate, async(req, res) => {
    try {
        const newService = req.body;

        const data = await fs.readFile(SERVICES_FILE, 'utf8');
        const servicesData = JSON.parse(data);

        // Générer un ID unique si non fourni
        if (!newService.id) {
            const maxId = Math.max(...servicesData.services.map(s => parseInt(s.id.split('-')[1]) || 0));
            newService.id = `svc-${String(maxId + 1).padStart(3, '0')}`;
        }

        servicesData.services.push(newService);

        await fs.writeFile(SERVICES_FILE, JSON.stringify(servicesData, null, 4), 'utf8');
        res.json({ message: 'Service ajouté avec succès', service: newService });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de l\'ajout du service' });
    }
});

// Route pour supprimer un service
app.delete('/api/services/:id', authenticate, async(req, res) => {
    try {
        const serviceId = req.params.id;

        const data = await fs.readFile(SERVICES_FILE, 'utf8');
        const servicesData = JSON.parse(data);

        const serviceIndex = servicesData.services.findIndex(s => s.id === serviceId);
        if (serviceIndex === -1) {
            return res.status(404).json({ error: 'Service non trouvé' });
        }

        servicesData.services.splice(serviceIndex, 1);

        await fs.writeFile(SERVICES_FILE, JSON.stringify(servicesData, null, 4), 'utf8');
        res.json({ message: 'Service supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la suppression du service' });
    }
});

// Route pour les leads (formulaire de contact)
app.post('/api/leads', async(req, res) => {
    try {
        const leadData = req.body;

        // Validation basique
        if (!leadData.email || !leadData.phone) {
            return res.status(400).json({ error: 'Email et téléphone requis' });
        }

        if (!leadData.first_name || !leadData.last_name) {
            return res.status(400).json({ error: 'Nom et prénom requis' });
        }

        // Métadonnées du site (multi-tenant)
        const siteMeta = {
            site_id: process.env.SITE_ID || (req.headers.host || '').split(':')[0],
            site_name: process.env.SITE_NAME || 'M.Entreprise',
            site_email: process.env.SITE_EMAIL || 'import.mentreprise@gmail.com',
            notify_email: process.env.NOTIFY_EMAIL || process.env.SITE_EMAIL || 'import.mentreprise@gmail.com',
        };

        // Enrichir les données
        const enrichedLead = {
            ...leadData,
            ...siteMeta,
            submitted_at: new Date().toISOString(),
            source: 'website',
            ip_address: req.ip || req.connection.remoteAddress,
        };

        // Envoyer à n8n
        const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

        if (!N8N_WEBHOOK_URL) {
            console.error('❌ N8N_WEBHOOK_URL non configurée');
            return res.status(500).json({ error: 'Configuration serveur invalide' });
        }

        console.log('🔄 Envoi vers n8n:', N8N_WEBHOOK_URL);
        console.log('🏷️  Site:', siteMeta);

        const bodyString = JSON.stringify(enrichedLead);
        let signature = '';
        if (process.env.WEBHOOK_SECRET) {
            signature = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET)
                .update(bodyString)
                .digest('hex');
        }

        const headers = {
            'Content-Type': 'application/json',
            'X-Site-Id': siteMeta.site_id,
        };
        if (signature) headers['X-Signature'] = signature;

        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers,
            body: bodyString,
        });

        console.log('📥 Réponse n8n:', response.status, response.statusText);

        if (!response.ok) {
            const responseBody = await response.text();
            console.error('❌ Erreur n8n:', response.status, response.statusText);
            console.error('❌ Body:', responseBody);
            throw new Error('Erreur lors de l\'envoi à n8n');
        }

        console.log('✅ Lead envoyé à n8n:', leadData.email);
        res.json({ success: true, message: 'Votre demande a été envoyée avec succès' });
    } catch (error) {
        console.error('❌ Erreur lead:', error);
        res.status(500).json({ error: 'Erreur lors de l\'envoi de votre demande' });
    }
});

// Route de santé
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erreur interne du serveur' });
});

app.listen(PORT, () => {
    console.log(`🚀 API Server démarré sur le port ${PORT}`);
    console.log(`📝 Endpoints disponibles:`);
    console.log(`   GET  /api/content - Récupérer le contenu`);
    console.log(`   PUT  /api/content - Mettre à jour le contenu`);
    console.log(`   GET  /api/services - Récupérer les services`);
    console.log(`   PUT  /api/services - Mettre à jour tous les services`);
    console.log(`   PUT  /api/services/:id - Mettre à jour un service`);
    console.log(`   POST /api/services - Ajouter un service`);
    console.log(`   DELETE /api/services/:id - Supprimer un service`);
    console.log(`   POST /api/leads - Envoyer un lead (formulaire)`);
    console.log(`   GET  /api/health - Vérifier l'état de l'API`);
    console.log(`\n🔑 N'oubliez pas de configurer votre clé API dans le header 'x-api-key'`);
    console.log(`📧 Webhook n8n configuré: ${process.env.N8N_WEBHOOK_URL ? '✅' : '❌'}`);
});