const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');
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
    console.log(`   GET  /api/health - Vérifier l'état de l'API`);
    console.log(`\n🔑 N'oubliez pas de configurer votre clé API dans le header 'x-api-key'`);
});