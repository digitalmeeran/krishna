import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles } from 'lucide-react';

const BALLOONS = [
  { id: 1, color: 'linear-gradient(145deg, #ff9ebb, #e86b9a)', delay: 0 },
  { id: 2, color: 'linear-gradient(145deg, #d7befc, #a47ee6)', delay: 0.2 },
  { id: 3, color: 'linear-gradient(145deg, #ffd1b3, #f49567)', delay: 0.4 },
  { id: 4, color: 'linear-gradient(145deg, #fde29b, #eab24d)', delay: 0.15 },
  { id: 5, color: 'linear-gradient(145deg, #fbc2eb, #e278b6)', delay: 0.35 },
];

export default function BirthdayWelcome({ onNext }) {
  const [bouncedId, setBouncedId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 85,
        origin: { y: 0.45 },
        colors: ['#f9a8d4', '#c4b5fd', '#fdba74', '#fde68a'],
      });
    }, 260);
    return () => clearTimeout(timer);
  }, []);

  const handleBalloonClick = (id) => {
    setBouncedId(id);
    confetti({
      particleCount: 18,
      spread: 50,
      startVelocity: 24,
      origin: { y: 0.4 },
      colors: ['#f9a8d4', '#c4b5fd', '#fde68a', '#fed7aa'],
    });
    setTimeout(() => setBouncedId(null), 450);
  };

  return (
    <motion.section
      className="glass-card welcome-card"
      aria-labelledby="welcome-heading"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ duration: 0.5 }}
    >
      <div className="balloon-cluster" aria-label="Interactive floating balloons">
        {BALLOONS.map((balloon, idx) => (
          <motion.button
            key={balloon.id}
            type="button"
            className="balloon-btn"
            onClick={() => handleBalloonClick(balloon.id)}
            aria-label={`Tap birthday balloon ${idx + 1}`}
            animate={
              bouncedId === balloon.id
                ? { y: [-24, 0], scale: [1.18, 1] }
                : { y: [0, -14, 0], rotate: [idx % 2 === 0 ? -3 : 3, idx % 2 === 0 ? 3 : -3, idx % 2 === 0 ? -3 : 3] }
            }
            transition={
              bouncedId === balloon.id
                ? { duration: 0.4 }
                : { duration: 3.6 + idx * 0.35, delay: balloon.delay, repeat: Infinity, ease: 'easeInOut' }
            }
            whileHover={{ scale: 1.12 }}
          >
            <div className="balloon-body" style={{ background: balloon.color }} />
            <div className="balloon-string" />
          </motion.button>
        ))}
      </div>

      <motion.div
        className="welcome-eyebrow"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Sparkles size={15} />
        <span>It&apos;s Your Special Day</span>
      </motion.div>

      <motion.h1
        id="welcome-heading"
        className="font-display welcome-heading"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <span className="welcome-heading-gradient">Happy Birthday, Krishna!</span>{' '}
        <span className="welcome-heading-emoji" aria-hidden="true">💖</span>
      </motion.h1>

      <motion.p
        className="welcome-wish"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        Today is all about celebrating your warmth, your laughter, and every bright
        moment you bring into the lives around you. Ready to unwrap your little surprise?
      </motion.p>

      <motion.button
        type="button"
        className="btn-primary"
        onClick={onNext}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>Open Your Surprise</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.section>
  );
}
