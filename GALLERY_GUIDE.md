# 📸 Guide d'Intégration des Photos de Galerie

## Structure Actuelle

Votre galerie romantique a été créée avec succès ! Elle contient actuellement **3 photos**:

### 📁 Emplacement: `/public/gallery/`

| Fichier | Section | Jeu | Message |
|---------|---------|-----|---------|
| **photo-hero.svg** | HERO (Vitrine) | Aucun | "Notre Plus Beau Moment" |
| **photo-serenity.svg** | Galerie 1 | 💧 Arrose la Rose | "Ta Sérénité Naturelle" |
| **photo-confidence.svg** | Galerie 2 | 💖 Suis mon Cœur | "La Beauté que tu Refuses de Voir" |

---

## 🖼️ Comment Ajouter vos Vraies Photos

### Étape 1: Préparez vos Images
1. **Photo 1** (Père + enfant - HERO)
   - Dimensions recommandées: 1080x1440px (portrait)
   - Qualité: WebP optimisé (ou JPEG)
   - Chemin final: `photo-hero.jpg` ou `photo-hero.webp`

2. **Photo 2** (Elle seule - Sérénité)
   - Dimensions: 1080x1440px (portrait)
   - Chemin final: `photo-serenity.jpg`

3. **Photo 3** (Selfie - Confiance)
   - Dimensions: 1080x1440px (portrait)
   - Chemin final: `photo-confidence.jpg`

### Étape 2: Placez les Images
```
Copiez vos images dans:
c:\Users\DELL\love\public\gallery\

Les noms doivent correspondre:
- photo-hero.jpg
- photo-serenity.jpg  
- photo-confidence.jpg
```

### Étape 3: Mettez à Jour le Composant

Dans `src/components/GallerySection.tsx`, changez les extensions `.svg` par `.jpg`:

```typescript
const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: '/gallery/photo-hero.jpg',  // ← Changez .svg en .jpg
    title: 'Notre Plus Beau Moment',
    message: 'Toi et moi, ensemble pour l\'éternité',
    game: 'none',
  },
  // ... etc
];
```

---

## 🎮 Mini-Jeux Actuels

### 1️⃣ "Arrose la Rose" (Photo 2)
- **Mécanique**: Swipe vers le haut pour arroser
- **Étapes**: 
  - Arrose 5 fois → la rose s'ouvre
  - Photo révélée avec message
- **Durée**: ~30 secondes

### 2️⃣ "Suis mon Cœur" (Photo 3)
- **Mécanique**: Suis le cœur lumineux avec ta souris
- **Étapes**:
  - Le cœur apparaît et se déplace
  - Chaque fois que tu t'en rapproches, il se déplace
  - Après plusieurs contacts → déverrouillage
- **Durée**: ~60 secondes

### 3️⃣ Photo HERO (Sans jeu)
- Affichage direct de la photo
- Pas d'interaction requise
- Impact maximal

---

## 💬 Personnaliser les Messages

### Modifier les Messages Poétiques

Dans `GallerySection.tsx`, changez les `message`:

```typescript
const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 2,
    src: '/gallery/photo-serenity.jpg',
    title: 'Ta Sérénité Naturelle',
    message: 'VOTRE MESSAGE ICI', // ← Personalisez !
    game: 'water',
  },
  // ...
];
```

**Exemples de messages romantiques**:
```
"Cette fossette quand tu souris"
"Ces yeux dans lesquels je me perds"
"La plus belle œuvre d'art"
"Juste toi. Juste parfaite."
"Cette beauté que tu refuses de voir"
"Le sourire qui illumine mes jours gris"
```

---

## 📱 Ajouter Plus de Photos

Pour ajouter une **4ème, 5ème photo**, etc.:

```typescript
{
  id: 4,  // Numéro unique
  src: '/gallery/photo-new.jpg',
  title: 'Votre Titre',
  message: 'Votre message poétique',
  game: 'water',  // Ou 'heart' ou 'none'
}
```

Et créez le fichier `photo-new.jpg` dans `/public/gallery/`

---

## 🎨 Optimisation des Images

**Pour meilleures performances**:
```bash
Format: WebP si possible (sinon JPEG)
Taille max: 800px de largeur
Compression: 85-90% qualité
Ratio: Portrait 3:4 (1080x1440 idéal)
```

---

## ✅ Checklist Avant Lancement

- [ ] Photos copiées dans `/public/gallery/`
- [ ] Noms fichiers corrects (`photo-hero.jpg`, etc.)
- [ ] Messages personnalisés dans `GallerySection.tsx`
- [ ] Mini-jeux testés et fonctionnels
- [ ] Responsive testé sur mobile/desktop
- [ ] Animations fluides

---

## 🚀 Pour Tester

Une fois les photos en place:
1. Sauvegardez les fichiers
2. Le serveur rechargera automatiquement (Vite HMR)
3. Allez à `http://localhost:8080/`
4. Cliquez sur la fleur "🌸 Galerie" du hub
5. Testez les jeux et animations !

---

## 📞 Support

Si vous avez des questions ou besoin de personnalisations supplémentaires:
- Ajuster les jeux
- Changer les animations
- Ajouter plus de photos
- Modifier les couleurs

**Contactez-moi !** 🌹✨
