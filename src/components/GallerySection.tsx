import { useState } from 'react';
import './GallerySection.css';

interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  message: string;
}

interface GalleryProps {
  partnerName: string;
  onBack: () => void;
}

// Photos data - SIMPLE
const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: '/gallery/photo-1.jpeg',
    title: 'Ton sourire',
    message: 'Ton sourire illumine chaque moment de ma vie',
  },
  {
    id: 2,
    src: '/gallery/photo-2.jpeg',
    title: 'Voici la beauté que tu refuses d\'accepter',
    message: 'Douce comme une rose, forte comme une guerrière',
  },
  {
    id: 3,
    src: '/gallery/photo-3.jpeg',
    title: 'Beauté naturelle',
    message: 'Tu es belle sans effort, juste en étant toi-même',
  },
  {
    id: 4,
    src: '/gallery/photo-4.jpeg',
    title: 'Ton innocence>>>',
    message: 'Chaque instant avec toi devient précieux',
  },
  {
    id: 5,
    src: '/gallery/photo-5.jpeg',
    title: 'Ton essence',
    message: 'Je t\'aime pour qui tu es vraiment',
  },
  {
    id: 6,
    src: '/gallery/photo-6.jpeg',
    title: 'Ta tendresse',
    message: 'Tes regards me disent tout ce que je dois savoir',
  },
  {
    id: 7,
    src: '/gallery/photo-7.jpeg',
    title: 'Ma reine',
    message: 'Tu régnes sur mon cœur sans effort',
  },
  {
    id: 8,
    src: '/gallery/photo-8.jpeg',
    title: 'Grâce et élégance',
    message: 'Chaque geste de toi est une danse',
  },
  {
    id: 9,
    src: '/gallery/photo-9.jpeg',
    title: 'Mon amour',
    message: 'Tu es la raison de mon bonheur',
  },
  {
    id: 10,
    src: '/gallery/photo-10.jpeg',
    title: 'À jamais toi',
    message: 'Je veux te regarder comme ça pour toujours',
  },
  {
    id: 11,
    src: '/gallery/photo-11.jpeg',
    title: 'Trésor',
    message: 'Tu es plus précieuse que toutes les richesses du monde',
  },
  {
    id: 12,
    src: '/gallery/photo-12.jpeg',
    title: 'Infini',
    message: 'Mon amour pour toi est sans limite',
  },
  {
    id: 13,
    src: '/gallery/photo-13.png',
    title: 'Et enfin, ton histoire',
    message: 'Chaque jour avec toi est un cadeau du destin',
  },
];

// Modal Photo
const PhotoModal = ({
  photo,
  onClose,
}: {
  photo: GalleryPhoto;
  onClose: () => void;
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="photo-reveal">
          <div className="photo-container">
            <img src={photo.src} alt={photo.title} className="photo-image" />
          </div>

          <div className="message-container">
            <h3 className="photo-title">{photo.title}</h3>
            <p className="photo-message">{photo.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Gallery Component - SIMPLE
const GallerySection = ({ partnerName, onBack }: GalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <div className="gallery-section">
      {/* Header */}
      <div className="gallery-header">
        <button className="back-button" onClick={onBack}>
          ← Retour
        </button>
        <h1 className="gallery-title">Tout ce qui m'attire chez toi</h1>
      </div>

      {/* Gallery Grid - Simple */}
      <div className="gallery-container">
        <div className="photos-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="photo-card"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="photo-frame">
                <img src={photo.src} alt={photo.title} className="card-photo" />
              </div>
              <div className="card-info">
                <h3>{photo.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}

      {/* Floating Petals */}
      <div className="petals-container">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="petal" style={{ animationDelay: `${i * 0.5}s` }}></div>
        ))}
      </div>
    </div>
  );
};

export default GallerySection;
