import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, MailOpen, Sparkles } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../../data/birthdayData';

export default function BirthdayLetter({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const isTypingDone = typedCount >= BIRTHDAY_LETTER.length;

  useEffect(() => {
    if (!isOpen || isTypingDone) return undefined;

    const timer = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= BIRTHDAY_LETTER.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 24);

    return () => clearInterval(timer);
  }, [isOpen, isTypingDone]);

  const visibleText = BIRTHDAY_LETTER.slice(0, typedCount);

  return (
    <motion.section
      className="glass-card letter-stage"
      aria-labelledby="letter-heading"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45 }}
    >
      <div className="section-header" style={{ marginBottom: '1rem' }}>
        <h2 id="letter-heading" className="font-display section-title">
          A Little Message 💌
        </h2>
        <p className="section-subtitle">
          {isOpen
            ? 'Written straight from the heart (with a little best-friend honesty).'
            : 'Tap the envelope to open your birthday note.'}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -12 }}
          >
            <motion.button
              type="button"
              className="envelope-btn"
              onClick={() => setIsOpen(true)}
              aria-label="Open birthday letter envelope"
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="envelope-body">
                <div className="envelope-flap" />
                <motion.div
                  className="envelope-seal"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart size={24} fill="currentColor" />
                </motion.div>
                <span
                  className="font-hand"
                  style={{ fontSize: '1.35rem', color: '#6b3f5e', fontWeight: 700 }}
                >
                  For Krishna 💗
                </span>
              </div>
            </motion.button>

            <div>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setIsOpen(true)}
              >
                <MailOpen size={18} />
                <span>Open Envelope</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-content"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
          >
            <div className="letter-paper">
              <p className="letter-body-text">
                {visibleText}
                {!isTypingDone && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.85rem',
                flexWrap: 'wrap',
              }}
            >
              {!isTypingDone && (
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() => setTypedCount(BIRTHDAY_LETTER.length)}
                >
                  <Sparkles size={15} />
                  <span>Show Full Note</span>
                </button>
              )}

              <motion.button
                type="button"
                className="btn-primary"
                onClick={onNext}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Time for Cake!</span>
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
