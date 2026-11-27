import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';
import { MUSIC_TRACK } from '../data/birthdayData';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);

  const [audioSrc, setAudioSrc] = useState(MUSIC_TRACK.src);
  const [customFileName, setCustomFileName] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 5500);
    return () => clearTimeout(timer);
  }, [notice]);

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
      setNotice('');
    } catch {
      setIsPlaying(false);
      setNotice(
        'Audio file not found yet. Add public/audio/tere-liye.mp3 or click the upload button to pick "Tere Liye" from your device.'
      );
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

  const handlePickAudio = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setAudioSrc(nextUrl);
    setCustomFileName(file.name);
    setIsPlaying(false);
    setNotice(`Loaded "${file.name}". Press play whenever you're ready!`);

    event.target.value = '';
  };

  return (
    <div className="music-dock">
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          if (isPlaying) setIsPlaying(false);
        }}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        hidden
        aria-label="Choose audio file for Tere Liye"
        onChange={handlePickAudio}
      />

      <AnimatePresence>
        {notice && (
          <motion.div
            className="music-toast"
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>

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
            {isPlaying ? 'Playing...' : customFileName ? 'Ready to play' : 'Tap play'}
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

          <button
            type="button"
            className="music-icon-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Choose Tere Liye audio file"
            aria-label="Choose audio file"
          >
            <Upload size={14} />
          </button>
        </div>
      </motion.aside>
    </div>
  );
}
