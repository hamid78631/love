import fs from 'fs';
import path from 'path';

// Create placeholder images for testing
const galleryDir = path.join(process.cwd(), 'public', 'gallery');

// Ensure directory exists
if (!fs.existsSync(galleryDir)) {
  fs.mkdirSync(galleryDir, { recursive: true });
}

// Create simple SVG placeholder images
const createPlaceholder = (name, color, text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FFB3C6;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="600" fill="url(#grad)"/>
    <text x="200" y="300" font-size="32" fill="white" text-anchor="middle" font-family="Arial">${text}</text>
  </svg>`;

  fs.writeFileSync(path.join(galleryDir, `${name}.svg`), svg);
  console.log(`✓ Created ${name}.svg`);
};

createPlaceholder('photo-hero', '#FFB3C6', 'Père & Enfant 💕');
createPlaceholder('photo-serenity', '#FFD6E8', 'Sérénité 🌸');
createPlaceholder('photo-confidence', '#FFC0D3', 'Confiance ✨');

console.log('✓ Placeholder images created for testing!');
console.log('Replace them with actual images once ready.');
