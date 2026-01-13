# Optimisation des Images

## 📊 Images à Optimiser

Les images suivantes sont trop lourdes et ralentissent le chargement du site :

### Images très lourdes (> 2 MB)
- `public/images/produits/composite/photos-pub-facebook-02.png` - **3.1 MB**
- `public/images/produits/composite/photos-pub-facebook-01.png` - **2.7 MB**
- `public/images/produits/composite/photos-pub-facebook-03.png` - **2.6 MB**
- `public/images/produits/composite/photos-pub-facebook-04.png` - **2.4 MB**

### Images moyennes (500 KB - 900 KB)
- `public/images/produits/composite/deck-co-03d-oak-grey-04.png` - **820 KB**
- `public/images/produits/composite/CO-03D Smoke grey  (2).png` - **820 KB**
- `public/images/produits/composite/CO-09 OAK(4)(1).png` - **764 KB**
- `public/images/produits/composite/bardage-composite-ext-04.png` - **764 KB**

## 🔧 Solutions d'Optimisation

### Option 1 : Utiliser ImageMagick (Recommandé)

```bash
# Installer ImageMagick
sudo apt install imagemagick

# Optimiser toutes les images PNG lourdes en JPG (qualité 85%)
cd public/images/produits/composite
for file in photos-pub-facebook-*.png; do
  convert "$file" -quality 85 -strip "${file%.png}.jpg"
done

# Optimiser les autres PNG
for file in *.png; do
  convert "$file" -quality 85 -strip -resize '1200x>' "${file%.png}-optimized.jpg"
done
```

### Option 2 : Utiliser des outils en ligne

1. **TinyPNG** : https://tinypng.com/
   - Glisser-déposer les images PNG
   - Télécharger les versions optimisées

2. **Squoosh** : https://squoosh.app/
   - Convertir PNG → WebP ou JPG
   - Réduire la qualité à 80-85%

### Option 3 : Script Node.js automatique

```bash
# Installer sharp (outil d'optimisation d'images pour Node.js)
npm install --save-dev sharp

# Créer et exécuter le script d'optimisation
node optimize-images.js
```

## 📝 Recommandations

### Formats d'images
- **Photos / Réalisations** : JPG (qualité 80-85%)
- **Logos / Icônes** : PNG ou SVG
- **Images web modernes** : WebP (meilleur compression)

### Dimensions maximales
- **Images de produits** : 1200px de largeur max
- **Images de hero** : 1920px de largeur max
- **Images de galerie** : 800px de largeur max
- **Vignettes** : 400px de largeur max

### Poids cible
- **Images hero** : < 300 KB
- **Images produits** : < 150 KB
- **Images galerie** : < 100 KB
- **Vignettes** : < 50 KB

## ✅ Résultats attendus

Après optimisation :
- **photos-pub-facebook-01.png** (2.7 MB) → **~200 KB** (-92%)
- **photos-pub-facebook-02.png** (3.1 MB) → **~220 KB** (-93%)
- **Temps de chargement** : -60% à -70%
- **Score PageSpeed** : +20 à +30 points

## 🚀 Impact sur les performances

### Avant optimisation
- Poids total des images : ~15-20 MB
- Temps de chargement : 5-8 secondes (connexion 4G)
- Score PageSpeed : 40-50/100

### Après optimisation
- Poids total des images : ~3-5 MB
- Temps de chargement : 1-2 secondes (connexion 4G)
- Score PageSpeed : 70-85/100

## 📌 Actions prioritaires

1. **Urgent** : Optimiser les 4 fichiers `photos-pub-facebook-*.png`
2. **Important** : Convertir tous les PNG de produits en JPG
3. **Recommandé** : Implémenter le lazy loading pour les images
4. **Bonus** : Générer des versions WebP pour les navigateurs modernes




