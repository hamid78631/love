import { useEffect, useRef, useState } from 'react';

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const tracks = [
    '/audio/ocean_eyes.mp3',
    '/audio/beyonce.mp3',
    '/audio/billy.mp3'
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Configuration de l'audio
    audio.volume = 0.3;
    audio.src = tracks[currentTrackIndex];

    // Fonction pour démarrer la lecture
    const startPlayback = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        console.log('Musique démarrée:', tracks[currentTrackIndex]);
      } catch (error) {
        console.log('Autoplay bloqué, attente interaction utilisateur:', error);
      }
    };

    // Gérer la fin d'une musique pour passer à la suivante
    const handleTrackEnd = () => {
      console.log('Musique terminée, passage à la suivante');
      const nextIndex = (currentTrackIndex + 1) % tracks.length;
      setCurrentTrackIndex(nextIndex);
    };

    audio.addEventListener('ended', handleTrackEnd);

    // Démarrer immédiatement
    startPlayback();

    // Forcer le démarrage même si autoplay est bloqué
    const forceStart = () => {
      if (audio.paused) {
        console.log('Tentative de démarrage forcé');
        startPlayback();
      }
    };

    // Essayer de démarrer après un court délai
    setTimeout(forceStart, 500);

    // Ajouter un écouteur d'événement global pour démarrer au premier clic
    const handleFirstInteraction = () => {
      if (!isPlaying && audio.paused) {
        console.log('Première interaction détectée, démarrage de la musique');
        startPlayback();
        document.removeEventListener('click', handleFirstInteraction);
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });

    return () => {
      audio.removeEventListener('ended', handleTrackEnd);
      document.removeEventListener('click', handleFirstInteraction);
    };
  }, [currentTrackIndex, isPlaying]);

  return (
    <audio
      ref={audioRef}
      preload="auto"
    />
  );
};

export default AudioPlayer;
