const crypto = require('crypto');

console.log('🔑 Générateur de clé API sécurisée\n');

// Générer une clé API de 32 bytes (256 bits)
const apiKey = crypto.randomBytes(32).toString('hex');

console.log('✅ Clé API générée:');
console.log(apiKey);
console.log('\n📝 Instructions:');
console.log('1. Copiez cette clé dans votre fichier .env:');
console.log(`   API_KEY=${apiKey}`);
console.log('\n2. Assurez-vous que le fichier .env est dans votre .gitignore');
console.log('\n3. Redémarrez votre serveur API');
console.log('\n⚠️  IMPORTANT: Gardez cette clé secrète et ne la partagez jamais !');