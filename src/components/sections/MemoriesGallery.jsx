import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EMPTY_SLOT_COUNT,
  INITIAL_MEMORIES,
  MAX_TOTAL_SLOTS,
} from '../../data/birthdayData';

const DEFAULT_CAPTIONS = [
  'Beautiful Memories',
  'Unforgettable Moments',
  'Always Special',
  'Sweetest Vibes',
];

function createInitialSlots() {
  const preloaded = INITIAL_MEMORIES.map((item) => ({
    ...item,
    isUploaded: false,
  }));
  const empty = Array.from({ length: EMPTY_SLOT_COUNT }, (_, idx) => ({
    id: `empty-${idx + 1}`,
    src: null,
    caption: DEFAULT_CAPTIONS[idx % DEFAULT_CAPTIONS.length],
    layout: 'span-square',
    objectPosition: '50% 25%',
    alt: 'Empty memory slot',
    isUploaded: false,
  }));
  return [...preloaded, ...empty];
}

export default function MemoriesGallery({ onNext }) {
  const [slots, setSlots] = useState(createInitialSlots);
  const [activePhotoId, setActivePhotoId] = useState(null);
  const fileInputRef = useRef(null);
  const pendingSlotIdRef = useRef(null);

  const filledPhotos = slots.filter((slot) => Boolean(slot.src));
  const activeIndex = filledPhotos.findIndex((p) => p.id === activePhotoId);
  const activePhoto = activeIndex >= 0 ? filledPhotos[activeIndex] : null;

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setActivePhotoId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % filledPhotos.length;
        setActivePhotoId(filledPhotos[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (activeIndex - 1 + filledPhotos.length) % filledPhotos.length;
        setActivePhotoId(filledPhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhoto, activeIndex, filledPhotos]);

  const triggerUploadForSlot = (slotId) => {
    pendingSlotIdRef.current = slotId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    const targetId = pendingSlotIdRef.current;
    event.target.value = '';
    if (!file || !targetId) return;

    const reader = new FileReader();
    reader.onload = () => {
      const resultUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!resultUrl) return;
      setSlots((prev) =>
        prev.map((slot) =>
          slot.id === targetId
            ? {
                ...slot,
                src: resultUrl,
                alt: file.name.replace(/\.[^.]+$/, '') || 'Uploaded birthday memory',
                isUploaded: true,
              }
            : slot
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const handleClearUploadedSlot = (event, slotId) => {
    event.stopPropagation();
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === slotId ? { ...slot, src: null, isUploaded: false } : slot
      )
    );
    if (activePhotoId === slotId) {
      setActivePhotoId(null);
    }
  };

  const handleAddMoreSlot = () => {
    if (slots.length >= MAX_TOTAL_SLOTS) return;
    setSlots((prev) => [
      ...prev,
      {
        id: `empty-${Date.now()}`,
        src: null,
        caption: 'Beautiful Memories',
        layout: 'span-square',
        objectPosition: '50% 25%',
        alt: 'Empty memory slot',
        isUploaded: false,
      },
    ]);
  };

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
            Tap any photo for a closer look, or add more memories into the open frames.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          aria-label="Upload memory photo"
          onChange={handleFileChange}
        />

        <div className="collage-grid">
          {slots.map((slot, index) =>
            slot.src ? (
              <motion.article
                key={slot.id}
                className={`photo-card ${slot.layout}`}
                onClick={() => setActivePhotoId(slot.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActivePhotoId(slot.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View photo: ${slot.caption}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.35) }}
                whileHover={{ y: -4 }}
              >
                <img
                  src={slot.src}
                  alt={slot.alt}
                  loading="lazy"
                  style={{ objectPosition: slot.objectPosition || '50% 25%' }}
                />

                {slot.isUploaded && (
                  <button
                    type="button"
                    className="photo-remove-btn"
                    onClick={(e) => handleClearUploadedSlot(e, slot.id)}
                    aria-label="Remove uploaded photo"
                    title="Remove photo"
                  >
                    <X size={14} />
                  </button>
                )}

                <div className="photo-caption-bar">
                  <span className="photo-caption-text">{slot.caption}</span>
                  <Sparkles size={14} />
                </div>
              </motion.article>
            ) : (
              <motion.button
                key={slot.id}
                type="button"
                className="empty-slot-card"
                onClick={() => triggerUploadForSlot(slot.id)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.03, 0.35) }}
                aria-label="Add a new memory photo"
              >
                <div className="empty-slot-icon">
                  <ImagePlus size={20} />
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                  Add Memory
                </span>
                <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>
                  Click to upload
                </span>
              </motion.button>
            )
          )}
        </div>

        <div className="gallery-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span className="gallery-count-pill">
              {filledPhotos.length} / {slots.length} memories filled
            </span>
            {slots.length < MAX_TOTAL_SLOTS && (
              <button
                type="button"
                className="btn-soft"
                onClick={handleAddMoreSlot}
              >
                <Plus size={15} />
                <span>Add Frame</span>
              </button>
            )}
          </div>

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
            {activePhoto && (
              <motion.div
                className="lightbox-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={activePhoto.caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActivePhotoId(null)}
              >
                <button
                  type="button"
                  className="lightbox-icon-btn lightbox-close"
                  onClick={() => setActivePhotoId(null)}
                  aria-label="Close photo preview"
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
                    <img src={activePhoto.src} alt={activePhoto.alt} />
                  </div>

                  <div className="lightbox-controls">
                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + filledPhotos.length) % filledPhotos.length;
                        setActivePhotoId(filledPhotos[prevIdx].id);
                      }}
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <div style={{ textAlign: 'center', minWidth: 160 }}>
                      <div className="font-hand" style={{ fontSize: '1.5rem', lineHeight: 1.1 }}>
                        {activePhoto.caption}
                      </div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.78 }}>
                        {activeIndex + 1} of {filledPhotos.length}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={() => {
                        const nextIdx = (activeIndex + 1) % filledPhotos.length;
                        setActivePhotoId(filledPhotos[nextIdx].id);
                      }}
                      aria-label="Next photo"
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
