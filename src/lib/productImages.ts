// Mapping des produits avec leurs images
interface ProductImages {
  mainImage: string;
  gallery: string[];
  realisations: string[];
}

const productImagesMap: Record<string, ProductImages> = {
  // Conteneurs préfabriqués
  'conteneur-tiare': {
    mainImage: '/images/realisations/composite/project-photos-07.jpg',
    gallery: [
      '/images/realisations/composite/project-photos-07.jpg',
      '/images/realisations/composite/project-photos-05.jpg',
    ],
    realisations: [
      '/images/realisations/composite/project-photos-07.jpg',
      '/images/realisations/composite/project-photos-05.jpg',
    ],
  },

  'conteneur-fara': {
    mainImage: '/images/realisations/composite/project-photos-01.jpg',
    gallery: [
      '/images/realisations/composite/project-photos-01.jpg',
    ],
    realisations: [
      '/images/realisations/composite/project-photos-01.jpg',
    ],
  },

  // Mini Spot Solaire M4
  'mini-spot-solaire-m4': {
    mainImage: '/images/produits/led/m4-product-01.jpg',
    gallery: [
      '/images/produits/led/m4-product-01.jpg',
      '/images/produits/led/m4-product-02.jpg',
      '/images/produits/led/m4-product-03.jpg',
      '/images/produits/led/m4-product-04.jpg',
    ],
    realisations: [
      '/images/realisations/led/m4-realisation-01.jpg',
      '/images/realisations/led/m4-realisation-02.jpg',
      '/images/realisations/led/m4-realisation-03.jpg',
    ],
  },

  // Cube Solaire de Jardin M9
  'cube-solaire-jardin-m9': {
    mainImage: '/images/produits/led/m9-product-01.jpg',
    gallery: [
      '/images/produits/led/m9-product-01.jpg',
      '/images/produits/led/m9-product-02.jpg',
      '/images/produits/led/m9-product-03.jpg',
      '/images/produits/led/m9-product-04.jpg',
    ],
    realisations: [
      '/images/realisations/led/m9-realisation-01.jpg',
      '/images/realisations/led/m9-realisation-02.jpg',
      '/images/realisations/led/m9-realisation-03.jpg',
    ],
  },

  // Sylver Cup Solar Light M12
  'sylver-cup-solar-light-m12': {
    mainImage: '/images/produits/led/m12-product-01.jpg',
    gallery: [
      '/images/produits/led/m12-product-01.jpg',
      '/images/produits/led/m12-product-02.jpg',
      '/images/produits/led/m12-product-03.jpg',
    ],
    realisations: [
      '/images/realisations/led/m12-realisation-01.jpg',
      '/images/realisations/led/m12-realisation-02.jpg',
    ],
  },

  // Projecteur Solaire J4
  'projecteur-solaire-j4': {
    mainImage: '/images/produits/led/j4-product-01.jpg',
    gallery: [
      '/images/produits/led/j4-product-01.jpg',
      '/images/produits/led/j4-product-02.png',
      '/images/produits/led/j4-product-03.jpg',
    ],
    realisations: [
      '/images/realisations/led/j4-realisation-01.jpg',
    ],
  },

  // Park Street Light L2
  'park-street-light-l2': {
    mainImage: '/images/produits/led/l2-product-01.jpg',
    gallery: [
      '/images/produits/led/l2-product-01.jpg',
      '/images/produits/led/l2-product-02.png',
      '/images/produits/led/l2-product-03.jpg',
    ],
    realisations: [
      '/images/realisations/led/l2-realisation-01.jpg',
      '/images/realisations/led/l2-realisation-02.jpeg',
    ],
  },

  // Applique Murale M5
  'm5-applique-murale': {
    mainImage: '/images/produits/led/m5-product-01.jpg',
    gallery: [
      '/images/produits/led/m5-product-01.jpg',
      '/images/produits/led/m5-product-02.jpg',
      '/images/produits/led/m5-product-03.jpg',
      '/images/produits/led/m5-product-04.jpg',
    ],
    realisations: [
      '/images/realisations/led/m5-realisation-01.jpg',
      '/images/realisations/led/m5-realisation-02.jpg',
      '/images/realisations/led/m5-realisation-03.jpg',
      '/images/realisations/led/m5-realisation-04.jpg',
    ],
  },

  // Lames de DECK en composite
  'lames-deck-composite': {
    mainImage: '/images/produits/composite/deck-co-03d-oak-grey-01.png',
    gallery: [
      '/images/produits/composite/deck-co-03d-oak-grey-01.png',
      '/images/produits/composite/deck-co-03d-oak-grey-02.png',
      '/images/produits/composite/deck-co-03d-oak-grey-03.png',
    ],
    realisations: [
      '/images/realisations/composite/project-photos-01.jpg',
      '/images/realisations/composite/project-photos-05.jpg',
      '/images/realisations/composite/wpc-01.jpg',
      '/images/realisations/composite/wpc-15.jpg',
    ],
  },

  // Bardage bois extérieur
  'bardage-bois-exterieur': {
    mainImage: '/images/produits/composite/bardage-composite-ext-01.png',
    gallery: [
      '/images/produits/composite/bardage-composite-ext-01.png',
      '/images/produits/composite/bardage-composite-ext-02.png',
      '/images/produits/composite/bardage-composite-ext-03.png',
    ],
    realisations: [
      '/images/realisations/composite/wpc-01.jpg',
      '/images/realisations/composite/wpc-16.jpg',
      '/images/realisations/composite/wpc-03.png',
    ],
  },

  // Bardage lames intérieur
  'bardage-lames-interieur': {
    mainImage: '/images/produits/composite/bardage-composite-ext-01.png',
    gallery: [
      '/images/produits/composite/bardage-composite-ext-01.png',
      '/images/produits/composite/bardage-composite-ext-02.png',
    ],
    realisations: [
      '/images/realisations/composite/wpc-01.jpg',
      '/images/realisations/composite/wpc-02.png',
    ],
  },

  // Bardage plaque intérieur
  'bardage-plaque-interieur': {
    mainImage: '/images/produits/composite/bardage-composite-ext-01.png',
    gallery: [
      '/images/produits/composite/bardage-composite-ext-01.png',
    ],
    realisations: [
      '/images/realisations/composite/wpc-01.jpg',
    ],
  },

  // Tôles ondulées UPVC
  'toles-ondulees-upvc': {
    mainImage: '/images/realisations/composite/wpc-01.jpg',
    gallery: [
      '/images/realisations/composite/wpc-01.jpg',
    ],
    realisations: [
      '/images/realisations/composite/wpc-01.jpg',
      '/images/realisations/composite/wpc-02.png',
    ],
  },
};

export function getProductImages(slug: string): ProductImages | null {
  return productImagesMap[slug] || null;
}

export function getProductMainImage(slug: string): string | null {
  const images = getProductImages(slug);
  return images?.mainImage || null;
}

export function getProductGallery(slug: string): string[] {
  const images = getProductImages(slug);
  return images?.gallery || [];
}

export function getProductRealisations(slug: string): string[] {
  const images = getProductImages(slug);
  return images?.realisations || [];
}

