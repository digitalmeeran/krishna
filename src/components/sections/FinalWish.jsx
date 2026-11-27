import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flower2, Heart, RotateCcw, Sparkles } from 'lucide-react';

export default function FinalWish({ onReplay }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 45,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#f9a8d4', '#ddd6fe', '#fed7aa', '#fde68a'],
      });
    }, 220);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      className="glass-card final-card"
      aria-labelledby="final-heading"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.9rem',
          marginBottom: '1rem',
        }}
        aria-hidden="true"
      >
        <motion.span
          animate={{ y: [0, -7, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: '#e86b9a' }}
        >
          <Flower2 size={28} />
        </motion.span>
        <motion.span
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: '#d94e84' }}
        >
          <Heart size={32} fill="#f9a8d4" />
        </motion.span>
        <motion.span
          animate={{ y: [0, -7, 0], rotate: [8, -8, 8] }}
          transition={{ duration: 3.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: '#d89b38' }}
        >
          <Sparkles size={28} />
        </motion.span>
      </div>

      <h2 id="final-heading" className="font-display final-heading">
        Once Again, Happy Birthday, Krishna!
      </h2>

      <p className="welcome-wish" style={{ marginBottom: '2rem' }}>
        May this year wrap you in happiness, gentle mornings, adventures worth remembering,
        and friends who adore you just as much as you deserve. Always cheering for you! 🌷💗
      </p>

      <motion.button
        type="button"
        className="btn-primary"
        onClick={onReplay}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <RotateCcw size={18} />
        <span>Replay Your Surprise</span>
      </motion.button>
    </motion.section>
  );
}
