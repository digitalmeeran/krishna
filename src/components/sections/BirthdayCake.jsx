import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';

const CANDLE_POSITIONS = [74, 107, 140, 173, 206];

export default function BirthdayCake({ onNext }) {
  const [stage, setStage] = useState('lit'); // 'lit' | 'wishing' | 'blown'

  const handleMakeWish = () => {
    setStage('wishing');
  };

  const handleBlowCandles = () => {
    if (stage === 'blown') return;
    setStage('blown');

    const colors = ['#f9a8d4', '#c4b5fd', '#fdba74', '#fde68a', '#f472b6'];
    confetti({ particleCount: 75, spread: 80, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 60, origin: { x: 0.15, y: 0.6 }, colors });
      confetti({ particleCount: 55, angle: 120, spread: 60, origin: { x: 0.85, y: 0.6 }, colors });
    }, 220);
  };

  const handleRelight = () => {
    setStage('lit');
  };

  return (
    <motion.section
      className={`glass-card cake-card ${stage === 'wishing' ? 'wish-mode' : ''}`}
      aria-labelledby="cake-heading"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45 }}
    >
      <div className="section-header" style={{ marginBottom: '0.6rem' }}>
        <h2 id="cake-heading" className="font-display section-title">
          Birthday Cake Surprise 🎂
        </h2>
        <p className="section-subtitle">
          {stage === 'lit' && 'Every candle is glowing just for you. Ready to make a birthday wish?'}
          {stage === 'wishing' && 'Close your eyes, make your sweetest wish, then blow out the candles!'}
          {stage === 'blown' && 'Hooray! The wish is sealed in sparkles and confetti.'}
        </p>
      </div>

      <div className="cake-stage">
        <svg
          viewBox="0 0 280 235"
          width="270"
          height="226"
          role="img"
          aria-label={
            stage === 'blown'
              ? 'Birthday cake with extinguished candles'
              : 'Birthday cake with five glowing lit candles'
          }
          onClick={stage === 'wishing' ? handleBlowCandles : undefined}
          style={{ cursor: stage === 'wishing' ? 'pointer' : 'default', overflow: 'visible' }}
        >
          {/* Glowing particles when blown */}
          <AnimatePresence>
            {stage === 'blown' &&
              [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
                <motion.circle
                  key={`spark-${idx}`}
                  cx={50 + idx * 26}
                  cy={65}
                  r={3.5}
                  fill={idx % 2 === 0 ? '#f6cd7b' : '#f472b6'}
                  initial={{ opacity: 0.95, y: 0, scale: 0.7 }}
                  animate={{
                    opacity: [0.95, 1, 0],
                    y: [-10, -55 - (idx % 3) * 14],
                    x: [(idx % 2 === 0 ? -1 : 1) * 12],
                    scale: [0.8, 1.35, 0.3],
                  }}
                  transition={{ duration: 1.5, delay: idx * 0.06 }}
                />
              ))}
          </AnimatePresence>

          {/* Candles */}
          {CANDLE_POSITIONS.map((x, idx) => (
            <g key={x}>
              <rect
                x={x - 5}
                y={58}
                width="10"
                height="38"
                rx="4"
                fill={idx % 2 === 0 ? '#fbcfe8' : '#ddd6fe'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <line
                x1={x}
                y1={53}
                x2={x}
                y2={58}
                stroke="#5b4355"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {stage !== 'blown' ? (
                <motion.g
                  animate={{
                    scale: stage === 'wishing' ? [1, 1.18, 0.95, 1.12, 1] : [1, 1.09, 0.96, 1],
                    rotate: [-3, 3, -2, 0],
                  }}
                  transition={{
                    duration: 1.1 + idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ originX: `${x}px`, originY: '52px' }}
                >
                  <ellipse cx={x} cy={43} rx="8" ry="12" fill="rgba(253, 224, 71, 0.35)" />
                  <path
                    d={`M${x} 31 C${x + 6} 40 ${x + 6} 50 ${x} 52 C${x - 6} 50 ${x - 6} 40 ${x} 31 Z`}
                    fill="#fb923c"
                  />
                  <path
                    d={`M${x} 37 C${x + 3.2} 43 ${x + 3.2} 49 ${x} 51 C${x - 3.2} 49 ${x - 3.2} 43 ${x} 37 Z`}
                    fill="#fef08a"
                  />
                </motion.g>
              ) : (
                <motion.path
                  d={`M${x} 52 Q${x - 6} 40 ${x + 2} 28 Q${x + 8} 18 ${x - 2} 10`}
                  fill="none"
                  stroke="rgba(160, 145, 165, 0.6)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ opacity: 0.9, pathLength: 0.2, y: 4 }}
                  animate={{ opacity: 0, pathLength: 1, y: -18 }}
                  transition={{ duration: 1.4, delay: idx * 0.05 }}
                />
              )}
            </g>
          ))}

          {/* Top cake tier */}
          <rect
            x="62"
            y="94"
            width="156"
            height="52"
            rx="16"
            fill="#ffd6e5"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <path
            d="M62 108 Q80 124 98 109 Q116 96 134 111 Q152 125 170 109 Q188 96 206 111 Q214 116 218 108 L218 98 Q218 94 210 94 L70 94 Q62 94 62 98 Z"
            fill="#fffdf9"
          />

          {/* Bottom cake tier */}
          <rect
            x="38"
            y="142"
            width="204"
            height="64"
            rx="20"
            fill="#ffe1cc"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <path
            d="M38 158 Q60 175 82 159 Q104 144 126 160 Q148 176 170 159 Q192 144 214 160 Q229 170 242 158 L242 148 Q242 142 232 142 L48 142 Q38 142 38 148 Z"
            fill="#f5e9ff"
          />

          {/* Decorative sprinkles */}
          <circle cx="88" cy="130" r="3" fill="#eab308" />
          <circle cx="122" cy="126" r="3" fill="#a855f7" />
          <circle cx="158" cy="131" r="3" fill="#ec4899" />
          <circle cx="192" cy="126" r="3" fill="#f97316" />
          <circle cx="76" cy="184" r="3.5" fill="#ec4899" />
          <circle cx="116" cy="188" r="3.5" fill="#eab308" />
          <circle cx="164" cy="184" r="3.5" fill="#a855f7" />
          <circle cx="204" cy="188" r="3.5" fill="#ec4899" />

          {/* Cake stand */}
          <ellipse cx="140" cy="212" rx="118" ry="12" fill="#f3e8ff" stroke="#ffffff" strokeWidth="2" />
          <rect x="116" y="216" width="48" height="10" rx="5" fill="#e9d5ff" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {stage === 'blown' && (
          <motion.p
            key="wish-text"
            className="font-hand wish-message"
            initial={{ opacity: 0, scale: 0.86, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            May all your wishes come true! ✨
          </motion.p>
        )}
      </AnimatePresence>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.85rem',
          flexWrap: 'wrap',
          marginTop: '0.5rem',
        }}
      >
        {stage === 'lit' && (
          <motion.button
            type="button"
            className="btn-primary"
            onClick={handleMakeWish}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={18} />
            <span>Make a Wish!</span>
          </motion.button>
        )}

        {stage === 'wishing' && (
          <motion.button
            type="button"
            className="btn-primary"
            onClick={handleBlowCandles}
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <Wind size={18} />
            <span>Blow Out the Candles</span>
          </motion.button>
        )}

        {stage === 'blown' && (
          <>
            <button type="button" className="btn-soft" onClick={handleRelight}>
              <RotateCcw size={15} />
              <span>Relight Candles</span>
            </button>

            <motion.button
              type="button"
              className="btn-primary"
              onClick={onNext}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Final Birthday Wish</span>
              <ArrowRight size={18} />
            </motion.button>
          </>
        )}

        {stage !== 'blown' && (
          <button type="button" className="btn-soft" onClick={onNext}>
            <Flame size={15} />
            <span>Skip to Final Wish</span>
          </button>
        )}
      </div>
    </motion.section>
  );
}
