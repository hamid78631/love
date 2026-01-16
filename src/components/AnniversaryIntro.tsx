import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AnniversaryIntro = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);

  useEffect(() => {
    // Phases d'animation pour un effet cinématographique
    const phaseTimer = setTimeout(() => setCurrentPhase(1), 800);
    const phase2Timer = setTimeout(() => setCurrentPhase(2), 2000);
    const phase3Timer = setTimeout(() => setCurrentPhase(3), 3500);
    
    // L'intro disparaît après 6 secondes
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setShowIntro(false);
      }, 1000);
    }, 6000);

    return () => {
      clearTimeout(phaseTimer);
      clearTimeout(phase2Timer);
      clearTimeout(phase3Timer);
      clearTimeout(timer);
    };
  }, []);

  if (!showIntro) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 overflow-hidden"
    >
      {/* Fond doux */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-tl from-blue-900/30 via-transparent to-purple-900/30"
          animate={{
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Particules légères */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <div className="w-1 h-1 bg-white/60 rounded-full" />
          </motion.div>
        ))}
      </div>

      {/* Quelques cœurs flottants */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-2xl md:text-3xl"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
            }}
            animate={{
              y: -100,
              rotate: [0, 180],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeOut",
            }}
          >
            {['💖', '💕', '💝'][Math.floor(Math.random() * 3)]}
          </motion.div>
        ))}
      </div>

      {/* Contenu principal */}
      <motion.div
        className="relative z-10 text-center px-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: currentPhase >= 1 ? 1 : 0.8,
          opacity: currentPhase >= 1 ? 1 : 0,
        }}
        transition={{ 
          duration: 1.2, 
          delay: 0.3,
          type: "spring",
          stiffness: 80,
        }}
      >
        {/* Phase 1: Éclat doux */}
        <AnimatePresence>
          {currentPhase === 0 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              exit={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-24 h-24 bg-gradient-radial from-pink-400/50 to-purple-600/30 rounded-full blur-xl animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 2: Texte principal */}
        <AnimatePresence>
          {currentPhase >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.h1
                className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(255,255,255,0.3)",
                    "0 0 40px rgba(255,255,255,0.6)",
                    "0 0 20px rgba(255,255,255,0.3)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <motion.span
                  className="inline-block bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                  }}
                  style={{
                    backgroundSize: "200% 200%",
                  }}
                >
                  Joyeux
                </motion.span>
                <br />
                <motion.span
                  className="inline-block"
                  animate={{
                    color: ["#ffffff", "#ff69b4", "#ffffff"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  Anniversaire
                </motion.span>
              </motion.h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 3: Message personnel */}
        <AnimatePresence>
          {currentPhase >= 2 && (
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="mt-6"
            >
              <motion.h2
                className="text-4xl md:text-6xl font-light text-white leading-tight"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <motion.span
                  className="inline-block bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                  style={{
                    backgroundSize: "200% 200%",
                  }}
                >
                  à toi
                </motion.span>
              </motion.h2>
              
              <motion.h3
                className="text-3xl md:text-5xl font-light text-pink-100 mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.span
                  className="inline-block"
                  animate={{
                    color: ["#ffffff", "#ff69b4", "#ffffff"],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                  }}
                >
                  ma vie
                </motion.span>
                <motion.span
                  className="inline-block ml-3 text-4xl"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  💕
                </motion.span>
              </motion.h3>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 4: Fin simple */}
        <AnimatePresence>
          {currentPhase >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-16 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                className="text-6xl md:text-7xl"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                💖
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Voile de lumière subtil */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
    </motion.div>
  );
};

export default AnniversaryIntro;
