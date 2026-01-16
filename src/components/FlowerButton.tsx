import { ReactNode } from 'react';

interface FlowerButtonProps {
  icon: ReactNode;
  label: string;
  isLocked?: boolean;
  onClick: () => void;
  delay?: number;
  color?: 'rose' | 'lavender' | 'peach' | 'gold';
}

const colorVariants = {
  rose: 'from-primary to-rose-petal',
  lavender: 'from-lavender-soft to-primary/60',
  peach: 'from-peach-romantic to-rose-gold',
  gold: 'from-gold-shimmer to-primary',
};

const FlowerButton = ({ icon, label, isLocked = false, onClick, delay = 0, color = 'rose' }: FlowerButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className={`group flex flex-col items-center gap-3 opacity-0 animate-bloom ${
        isLocked ? 'grayscale opacity-50' : ''
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Flower container */}
      <div className="relative">
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 bg-gradient-to-br ${colorVariants[color]}`} />
        
        {/* Simple circle container */}
        <div className="relative w-18 h-18 md:w-20 md:h-20">
          
          {/* Center icon */}
          <div className="flex items-center justify-center">
            <div className={`w-16 h-16 md:w-18 md:h-18 rounded-full bg-gradient-to-br ${colorVariants[color]} shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
              <span className="text-xl md:text-2xl">
                {icon}
              </span>
            </div>
          </div>
        </div>

        {/* Lock overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🔒</span>
          </div>
        )}
      </div>

      {/* Label */}
      <span className="font-body text-sm md:text-base text-foreground text-center max-w-[100px] leading-tight">
        {label}
      </span>
    </button>
  );
};

export default FlowerButton;
