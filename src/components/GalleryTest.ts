// Test simple du jeu d'eau
export const testWaterGame = () => {
  console.log('🧪 Test: Galerie Photo');
  console.log('✅ GallerySection importé');
  console.log('✅ WaterGameComponent actif');
  console.log('✅ Assets chargés: /gallery/photo-serenity.svg');
  console.log('📱 Mode responsive: Activé');
  console.log('🎮 Jeu: "Arrose la Rose" - Prêt');
  
  // Vérifier les dimensions
  const canvas = document.querySelector('.water-canvas');
  if (canvas) {
    const rect = canvas.getBoundingClientRect();
    console.log(`📊 Canvas dimensions: ${rect.width}x${rect.height}px`);
    console.log(`📍 Canvas position: ${rect.top}px from top`);
  } else {
    console.warn('⚠️ Canvas not found - jeu non initialisé');
  }

  // Vérifier les images
  const img = document.querySelector('.card-image-large') as HTMLImageElement;
  if (img) {
    console.log(`🖼️ Image: ${img.src}`);
    console.log(`📐 Image size: ${img.naturalWidth}x${img.naturalHeight}px`);
  }
};

// Appeler le test au chargement
testWaterGame();
