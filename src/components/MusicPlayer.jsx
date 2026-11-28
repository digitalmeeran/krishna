import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MUSIC_TRACK } from '../data/birthdayData';

export default function MusicPlayer() {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleVolumeChange = (event) => {
    const nextVol = Number(event.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="music-dock">
      <audio
        ref={audioRef}
        src={MUSIC_TRACK.src}
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      <motion.aside
        className="music-pill"
        aria-label="Music player"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <button
          type="button"
          className="music-play-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${MUSIC_TRACK.title}` : `Play ${MUSIC_TRACK.title}`}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
        </button>

        <div className="music-meta">
          <span className="music-title">
            <Music size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {MUSIC_TRACK.title}
          </span>
          <span className="music-sub">
            {isPlaying ? 'Playing...' : 'Tap play'}
          </span>
        </div>

        <div className="music-vol-wrap">
          <button
            type="button"
            className="music-icon-btn"
            onClick={handleToggleMute}
            aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
          >
            {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="music-slider"
            aria-label="Music volume"
          />
        </div>
      </motion.aside>
    </div>
  );
}
