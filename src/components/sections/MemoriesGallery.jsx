import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ALL_MEMORIES,
  GALLERY_MEMORIES,
  GALLERY_VIDEOS,
} from '../../data/birthdayData';

function RotatedLightboxVideo({ src, alt, rotateDeg }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div className="lightbox-rotated-wrap">
      <div
        className={`lightbox-rotated-stage ${rotateDeg === -90 ? 'is-neg90' : ''}`}
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          playsInline
          aria-label={alt}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
      <div className="lightbox-video-bar">
        <button
          type="button"
          className="lightbox-icon-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause size={17} /> : <Play size={17} style={{ marginLeft: 2 }} />}
        </button>
        <button
          type="button"
          className="lightbox-icon-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>
    </div>
  );
}

export default function MemoriesGallery({ onNext }) {
  const [activeId, setActiveId] = useState(null);

  const activeIndex = ALL_MEMORIES.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? ALL_MEMORIES[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setActiveId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % ALL_MEMORIES.length;
        setActiveId(ALL_MEMORIES[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx =
          (activeIndex - 1 + ALL_MEMORIES.length) % ALL_MEMORIES.length;
        setActiveId(ALL_MEMORIES[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem, activeIndex]);

  return (
    <>
      <motion.section
        className="glass-card gallery-wrapper"
        aria-labelledby="memories-heading"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.45 }}
      >
        <div className="section-header">
          <h2 id="memories-heading" className="font-display section-title">
            Our Beautiful Memories 📸
          </h2>
          <p className="section-subtitle">
            Tap any photo or video for a closer look through your favourite moments.
          </p>
        </div>

        <div className="collage-grid">
          {GALLERY_MEMORIES.map((photo, index) => (
            <motion.article
              key={photo.id}
              className={`photo-card ${photo.layout}`}
              onClick={() => setActiveId(photo.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(photo.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View photo: ${photo.caption}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.04, 0.35) }}
              whileHover={{ y: -4 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{ objectPosition: photo.objectPosition || '50% 20%' }}
              />

              <div className="photo-caption-bar">
                <span className="photo-caption-text">{photo.caption}</span>
                <Sparkles size={14} />
              </div>
            </motion.article>
          ))}

          {GALLERY_VIDEOS.map((video, index) => (
            <motion.article
              key={video.id}
              className={`photo-card video-card ${video.layout} ${
                video.rotateDeg === 90
                  ? 'video-rotated-90'
                  : video.rotateDeg === -90
                    ? 'video-rotated-neg90'
                    : ''
              }`}
              onClick={() => setActiveId(video.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(video.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Play video: ${video.caption}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min((GALLERY_MEMORIES.length + index) * 0.04, 0.45) }}
              whileHover={{ y: -4 }}
            >
              <video
                src={`${video.src}#t=0.1`}
                muted
                playsInline
                preload="metadata"
                aria-label={video.alt}
                style={{ objectPosition: video.objectPosition || '50% 30%' }}
              />

              <div className="video-play-badge" aria-hidden="true">
                <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
              </div>

              <div className="photo-caption-bar">
                <span className="photo-caption-text">{video.caption}</span>
                <Video size={14} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="gallery-footer">
          <span className="gallery-count-pill">
            {GALLERY_MEMORIES.length} photos · {GALLERY_VIDEOS.length} videos
          </span>

          <motion.button
            type="button"
            className="btn-primary"
            onClick={onNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Read Your Letter</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </motion.section>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                className="lightbox-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveId(null)}
              >
                <button
                  type="button"
                  className="lightbox-icon-btn lightbox-close"
                  onClick={() => setActiveId(null)}
                  aria-label="Close memory preview"
                >
                  <X size={20} />
                </button>

                <motion.div
                  className="lightbox-content"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="lightbox-img-frame">
                    {activeItem.type === 'video' ? (
                      activeItem.rotateDeg === 90 || activeItem.rotateDeg === -90 ? (
                        <RotatedLightboxVideo
                          key={activeItem.id}
                          src={activeItem.src}
                          alt={activeItem.alt}
                          rotateDeg={activeItem.rotateDeg}
                        />
                      ) : (
                        <video
                          key={activeItem.id}
                          src={activeItem.src}
                          controls
                          autoPlay
                          playsInline
                          aria-label={activeItem.alt}
                        />
                      )
                    ) : (
                      <img src={activeItem.src} alt={activeItem.alt} />
                    )}
                  </div>

                  <div className="lightbox-controls">
                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + ALL_MEMORIES.length) %
                          ALL_MEMORIES.length;
                        setActiveId(ALL_MEMORIES[prevIdx].id);
                      }}
                      aria-label="Previous memory"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <div style={{ textAlign: 'center', minWidth: 160 }}>
                      <div className="font-hand" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>
                        {activeItem.caption}
                      </div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>
                        {activeIndex + 1} of {ALL_MEMORIES.length}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={() => {
                        const nextIdx = (activeIndex + 1) % ALL_MEMORIES.length;
                        setActiveId(ALL_MEMORIES[nextIdx].id);
                      }}
                      aria-label="Next memory"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
