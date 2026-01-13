/**
 * Script d'optimisation automatique des images
 * 
 * Installation : npm install --save-dev sharp
 * Exécution : node optimize-images.js
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  quality: 85,
  maxWidth: 1200,
  formats: ['jpg', 'webp'], // Générer JPG et WebP
  inputDir: './public/images/produits',
  outputDir: './public/images/produits-optimized'
};

// Créer le dossier de sortie s'il n'existe pas
if (!fs.existsSync(CONFIG.outputDir)) {
  fs.mkdirSync(CONFIG.outputDir, { recursive: true });
}

// Fonction pour optimiser une image
async function optimizeImage(inputPath, outputDir) {
  const fileName = path.basename(inputPath, path.extname(inputPath));
  const stats = fs.statSync(inputPath);
  const sizeBefore = (stats.size / 1024 / 1024).toFixed(2);
  
  console.log(`📸 Optimisation : ${fileName}`);
  console.log(`   Taille avant : ${sizeBefore} MB`);
  
  try {
    // Optimiser en JPG
    const jpgPath = path.join(outputDir, `${fileName}.jpg`);
    await sharp(inputPath)
      .resize(CONFIG.maxWidth, null, {
        withoutEnlargement: true,
        fit: 'inside'
      })
      .jpeg({ quality: CONFIG.quality, progressive: true })
      .toFile(jpgPath);
    
    const jpgStats = fs.statSync(jpgPath);
    const jpgSize = (jpgStats.size / 1024 / 1024).toFixed(2);
    const jpgGain = ((1 - jpgStats.size / stats.size) * 100).toFixed(1);
    
    console.log(`   ✅ JPG : ${jpgSize} MB (-${jpgGain}%)`);
    
    // Optimiser en WebP
    const webpPath = path.join(outputDir, `${fileName}.webp`);
    await sharp(inputPath)
      .resize(CONFIG.maxWidth, null, {
        withoutEnlargement: true,
        fit: 'inside'
      })
      .webp({ quality: CONFIG.quality })
      .toFile(webpPath);
    
    const webpStats = fs.statSync(webpPath);
    const webpSize = (webpStats.size / 1024 / 1024).toFixed(2);
    const webpGain = ((1 - webpStats.size / stats.size) * 100).toFixed(1);
    
    console.log(`   ✅ WebP : ${webpSize} MB (-${webpGain}%)`);
    console.log('');
    
    return {
      original: fileName,
      sizeBefore: parseFloat(sizeBefore),
      sizeAfterJpg: parseFloat(jpgSize),
      sizeAfterWebp: parseFloat(webpSize),
      gainJpg: parseFloat(jpgGain),
      gainWebp: parseFloat(webpGain)
    };
  } catch (error) {
    console.error(`   ❌ Erreur : ${error.message}`);
    console.log('');
    return null;
  }
}

// Fonction pour parcourir un dossier récursivement
function getImages(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      getImages(filePath, fileList);
    } else if (/\.(png|jpg|jpeg)$/i.test(file)) {
      const size = stat.size / 1024 / 1024; // Taille en MB
      // Optimiser uniquement les images > 100 KB
      if (size > 0.1) {
        fileList.push(filePath);
      }
    }
  });
  
  return fileList;
}

// Fonction principale
async function main() {
  console.log('🚀 Démarrage de l\'optimisation des images...\n');
  
  const images = getImages(CONFIG.inputDir);
  console.log(`📂 ${images.length} images trouvées\n`);
  
  const results = [];
  
  for (const imagePath of images) {
    const result = await optimizeImage(imagePath, CONFIG.outputDir);
    if (result) {
      results.push(result);
    }
  }
  
  // Statistiques finales
  console.log('═'.repeat(60));
  console.log('📊 STATISTIQUES FINALES');
  console.log('═'.repeat(60));
  
  const totalBefore = results.reduce((sum, r) => sum + r.sizeBefore, 0);
  const totalAfterJpg = results.reduce((sum, r) => sum + r.sizeAfterJpg, 0);
  const totalAfterWebp = results.reduce((sum, r) => sum + r.sizeAfterWebp, 0);
  const avgGainJpg = results.reduce((sum, r) => sum + r.gainJpg, 0) / results.length;
  const avgGainWebp = results.reduce((sum, r) => sum + r.gainWebp, 0) / results.length;
  
  console.log(`Images optimisées : ${results.length}`);
  console.log(`Taille totale avant : ${totalBefore.toFixed(2)} MB`);
  console.log(`Taille totale après (JPG) : ${totalAfterJpg.toFixed(2)} MB`);
  console.log(`Taille totale après (WebP) : ${totalAfterWebp.toFixed(2)} MB`);
  console.log(`Gain moyen JPG : ${avgGainJpg.toFixed(1)}%`);
  console.log(`Gain moyen WebP : ${avgGainWebp.toFixed(1)}%`);
  console.log(`\n✨ Optimisation terminée !`);
  console.log(`📁 Images optimisées sauvegardées dans : ${CONFIG.outputDir}`);
}

// Exécuter le script
main().catch(console.error);




