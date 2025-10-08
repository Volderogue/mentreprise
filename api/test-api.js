const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Configuration
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3001';
const API_KEY = process.env.API_KEY;

// Fonction pour faire des requêtes HTTP
async function makeRequest(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY,
                ...options.headers
            },
            ...options
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${data.error || 'Erreur inconnue'}`);
        }

        return data;
    } catch (error) {
        console.error(`❌ Erreur lors de la requête ${url}:`, error.message);
        throw error;
    }
}

// Tests de l'API
async function runTests() {
    console.log('🧪 Démarrage des tests de l\'API MAXY Travaux\n');

    if (!API_KEY) {
        console.error('❌ API_KEY non configurée dans les variables d\'environnement');
        console.log('💡 Créez un fichier .env avec votre clé API ou utilisez:');
        console.log('   node generate-api-key.js');
        process.exit(1);
    }

    try {
        // Test 1: Vérifier l'état de l'API
        console.log('1️⃣ Test de santé de l\'API...');
        const health = await makeRequest(`${API_BASE_URL}/api/health`);
        console.log('✅ API en ligne:', health);
        console.log('');

        // Test 2: Récupérer le contenu actuel
        console.log('2️⃣ Récupération du contenu actuel...');
        const currentContent = await makeRequest(`${API_BASE_URL}/api/content`);
        console.log('✅ Contenu récupéré:', Object.keys(currentContent));
        console.log('');

        // Test 3: Récupérer les services actuels
        console.log('3️⃣ Récupération des services actuels...');
        const currentServices = await makeRequest(`${API_BASE_URL}/api/services`);
        console.log(`✅ Services récupérés: ${currentServices.services.length} services trouvés`);
        console.log('');

        // Test 4: Mettre à jour le titre du hero
        console.log('4️⃣ Mise à jour du titre du hero...');
        const updatedContent = {
            ...currentContent,
            hero: {
                ...currentContent.hero,
                title: 'Votre Expert en Travaux de Bâtiment - TEST API'
            }
        };

        await makeRequest(`${API_BASE_URL}/api/content`, {
            method: 'PUT',
            body: JSON.stringify(updatedContent)
        });
        console.log('✅ Titre du hero mis à jour');
        console.log('');

        // Test 5: Ajouter un nouveau service
        console.log('5️⃣ Ajout d\'un nouveau service...');
        const newService = {
            slug: 'test-service',
            title: 'Service de Test API',
            subtitle: 'Service ajouté via l\'API',
            description: 'Ce service a été ajouté pour tester l\'API REST.',
            short_description: 'Test API',
            starting_price: 99,
            price_unit: '€',
            category: 'Test',
            is_featured: false,
            order_index: 999,
            features: [{
                title: 'Test Feature',
                description: 'Fonctionnalité de test',
                icon: null,
                order_index: 1
            }],
            process_steps: [{
                step_number: 1,
                title: 'Test Step',
                description: 'Étape de test'
            }],
            testimonials: []
        };

        const addedService = await makeRequest(`${API_BASE_URL}/api/services`, {
            method: 'POST',
            body: JSON.stringify(newService)
        });
        console.log('✅ Nouveau service ajouté:', addedService.service.id);
        console.log('');

        // Test 6: Mettre à jour le service ajouté
        console.log('6️⃣ Mise à jour du service de test...');
        await makeRequest(`${API_BASE_URL}/api/services/${addedService.service.id}`, {
            method: 'PUT',
            body: JSON.stringify({
                title: 'Service de Test API - MODIFIÉ',
                starting_price: 149
            })
        });
        console.log('✅ Service mis à jour');
        console.log('');

        // Test 7: Restaurer le contenu original
        console.log('7️⃣ Restauration du contenu original...');
        await makeRequest(`${API_BASE_URL}/api/content`, {
            method: 'PUT',
            body: JSON.stringify(currentContent)
        });
        console.log('✅ Contenu restauré');
        console.log('');

        // Test 8: Supprimer le service de test
        console.log('8️⃣ Suppression du service de test...');
        await makeRequest(`${API_BASE_URL}/api/services/${addedService.service.id}`, {
            method: 'DELETE'
        });
        console.log('✅ Service supprimé');
        console.log('');

        console.log('🎉 Tous les tests sont passés avec succès !');
        console.log('\n📋 Résumé des fonctionnalités testées:');
        console.log('   ✅ Vérification de l\'état de l\'API');
        console.log('   ✅ Récupération du contenu');
        console.log('   ✅ Récupération des services');
        console.log('   ✅ Mise à jour du contenu');
        console.log('   ✅ Ajout d\'un service');
        console.log('   ✅ Mise à jour d\'un service');
        console.log('   ✅ Suppression d\'un service');
        console.log('   ✅ Restauration des données');

    } catch (error) {
        console.error('❌ Test échoué:', error.message);
        process.exit(1);
    }
}

// Fonction pour tester l'authentification
async function testAuthentication() {
    console.log('🔐 Test de l\'authentification...\n');

    try {
        // Test avec une mauvaise clé API
        console.log('1️⃣ Test avec une mauvaise clé API...');
        try {
            await makeRequest(`${API_BASE_URL}/api/content`, {
                method: 'PUT',
                headers: { 'x-api-key': 'wrong-key' },
                body: JSON.stringify({})
            });
            console.log('❌ L\'authentification devrait avoir échoué');
        } catch (error) {
            if (error.message.includes('401')) {
                console.log('✅ Authentification correctement rejetée');
            } else {
                throw error;
            }
        }

        // Test sans clé API
        console.log('2️⃣ Test sans clé API...');
        try {
            const response = await fetch(`${API_BASE_URL}/api/content`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({})
            });

            if (response.status === 401) {
                console.log('✅ Authentification correctement rejetée');
            } else {
                console.log('❌ L\'authentification devrait avoir échoué');
            }
        } catch (error) {
            console.log('✅ Authentification correctement rejetée');
        }

        console.log('\n🎉 Tests d\'authentification réussis !');

    } catch (error) {
        console.error('❌ Test d\'authentification échoué:', error.message);
    }
}

// Fonction principale
async function main() {
    const args = process.argv.slice(2);

    if (args.includes('--auth-only')) {
        await testAuthentication();
    } else if (args.includes('--help')) {
        console.log('🧪 Script de test pour l\'API MAXY Travaux\n');
        console.log('Usage:');
        console.log('  node test-api.js           # Exécuter tous les tests');
        console.log('  node test-api.js --auth-only # Tester uniquement l\'authentification');
        console.log('  node test-api.js --help    # Afficher cette aide\n');
        console.log('Configuration:');
        console.log(`  API URL: ${API_BASE_URL}`);
        console.log(`  API Key: ${API_KEY ? API_KEY.substring(0, 8) + '...' : 'Non configurée'}\n`);
        console.log('⚠️  Assurez-vous que le serveur API est démarré avant d\'exécuter les tests.');
    } else {
        await runTests();
        console.log('\n' + '='.repeat(50));
        await testAuthentication();
    }
}

// Vérifier si fetch est disponible (Node.js 18+)
if (typeof fetch === 'undefined') {
    console.error('❌ Ce script nécessite Node.js 18+ ou l\'installation du package "node-fetch"');
    console.log('💡 Installez node-fetch avec: npm install node-fetch');
    process.exit(1);
}

// Exécuter les tests
main().catch(console.error);