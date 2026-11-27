import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Eye, EyeOff, KeyRound, Lock, Sparkles } from 'lucide-react';
import { SECRET_PASSWORD } from '../../data/birthdayData';

export default function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isUnlocking) return;

    if (password.trim().toUpperCase() === SECRET_PASSWORD) {
      setError('');
      setIsUnlocking(true);
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.58 },
        colors: ['#f9a8d4', '#c4b5fd', '#fdba74', '#fde68a', '#f472b6'],
      });
      setTimeout(() => {
        onUnlock();
      }, 650);
    } else {
      setError("Oops, that's not the secret word! Try again 💫");
      setShakeKey((prev) => prev + 1);
    }
  };

  return (
    <motion.section
      className="glass-card gate-card"
      aria-labelledby="gate-heading"
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={
        isUnlocking
          ? { opacity: 0, scale: 1.08, y: -12 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <motion.div
        className="gate-badge"
        animate={{ y: [0, -6, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Lock size={30} />
      </motion.div>

      <h1 id="gate-heading" className="font-display gate-title">
        A Little Surprise For You 💗
      </h1>
      <p className="gate-subtitle">
        Something sweet is tucked inside. Enter the secret birthday code to open it.
      </p>

      <motion.form
        key={shakeKey}
        onSubmit={handleSubmit}
        animate={shakeKey > 0 ? { x: [0, -10, 10, -8, 8, -4, 0] } : { x: 0 }}
        transition={{ duration: 0.42 }}
      >
        <div className="password-field-wrap">
          <label htmlFor="birthday-password" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            Secret password
          </label>
          <input
            id="birthday-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter secret code..."
            autoComplete="off"
            className={`password-input ${error ? 'has-error' : ''}`}
          />
          <button
            type="button"
            className="eye-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <p className="gate-error" role="alert">
          {error}
        </p>

        <motion.button
          type="submit"
          className="btn-primary"
          style={{ width: '100%' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={isUnlocking}
        >
          <KeyRound size={18} />
          <span>{isUnlocking ? 'Opening Surprise...' : 'Unlock Surprise'}</span>
          <Sparkles size={17} />
        </motion.button>
      </motion.form>

      <p className="gate-hint">
        Hint: Your name in caps + your favourite number ✨
      </p>
    </motion.section>
  );
}
