# A Little Surprise For Krishna 🎀

A soft, colourful, 6-section interactive birthday surprise website built with React, Vite, Framer Motion, and Lucide React.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Secret Code

- **Password:** `KRISHNA27` (editable in `src/data/birthdayData.js`)

## Adding More Photos

1. **Right in the website:** In **Section 3 (Our Beautiful Memories)**, click any open **"Add Memory"** frame to upload an image directly from your device. You can also click **"Add Frame"** to expand up to 20 total frames.
2. **Permanently in the code (for deployment):**
   - Put your extra `.jpg` / `.png` / `.webp` photos in `src/assets/photos/`.
   - Import them at the top of `src/data/birthdayData.js` and add entries to `INITIAL_MEMORIES` (with `src`, `caption`, `layout`, `objectPosition`, and `alt`).

## Adding the "Tere Liye" Music File

1. Place your audio file at `public/audio/tere-liye.mp3` (create the `public/audio/` folder if needed).
2. Or click the **upload icon** inside the floating music player on the site to load the audio file directly from your device.
3. Music never autoplays—the visitor starts it manually with the Play button and can adjust volume or mute anytime.
"# krishna" 
"# krishna" 
