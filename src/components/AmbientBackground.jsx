import { motion } from 'framer-motion';

const FLOATING_ITEMS = [
  { id: 1, symbol: '💗', left: '6%', top: '18%', size: 18, duration: 9, delay: 0 },
  { id: 2, symbol: '✨', left: '16%', top: '72%', size: 16, duration: 11, delay: 1.2 },
  { id: 3, symbol: '🌸', left: '28%', top: '12%', size: 17, duration: 10, delay: 0.6 },
  { id: 4, symbol: '💫', left: '72%', top: '14%', size: 16, duration: 12, delay: 1.8 },
  { id: 5, symbol: '💕', left: '86%', top: '28%', size: 18, duration: 9.5, delay: 0.4 },
  { id: 6, symbol: '🌷', left: '90%', top: '74%', size: 18, duration: 11.5, delay: 1.5 },
  { id: 7, symbol: '✨', left: '54%', top: '86%', size: 15, duration: 10.5, delay: 2.1 },
  { id: 8, symbol: '💖', left: '42%', top: '8%', size: 15, duration: 12.5, delay: 0.9 },
];

export default function AmbientBackground({ highlightFlowers = false }) {
  return (
    <div className="ambient-layer" aria-hidden="true">
      <motion.div
        className="ambient-blob blob-pink"
        animate={{ x: [0, 30, -15, 0], y: [0, 20, -10, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-blob blob-lavender"
        animate={{ x: [0, -28, 18, 0], y: [0, -22, 14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-blob blob-peach"
        animate={{ x: [0, -18, 22, 0], y: [0, 24, -14, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-blob blob-gold"
        animate={{ scale: [1, 1.12, 0.96, 1], opacity: [0.55, 0.72, 0.55] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {FLOATING_ITEMS.map((item) => (
        <motion.span
          key={item.id}
          className="floating-particle"
          style={{
            left: item.left,
            top: item.top,
            fontSize: highlightFlowers ? item.size + 4 : item.size,
            opacity: highlightFlowers ? 0.72 : 0.48,
          }}
          animate={{
            y: [0, -18, 4, -12, 0],
            x: [0, 8, -6, 4, 0],
            rotate: [0, 8, -6, 4, 0],
            opacity: highlightFlowers ? [0.45, 0.85, 0.55] : [0.3, 0.65, 0.3],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  );
}
