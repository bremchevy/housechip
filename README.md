# HouseChip — Scrollytelling Landing Page

A premium, Awwwards-level scrollytelling experience built with Next.js 14, Framer Motion, and HTML5 Canvas. Features a scroll-driven animation of an architectural house deconstructing and reassembling.

## Features

- **Scroll-driven animation** — Smooth image sequence playback linked to scroll position
- **Premium aesthetic** — Clean, minimalist, Apple-like design with white-on-white gallery feel
- **High-performance canvas** — Optimized HTML5 Canvas rendering with device pixel ratio support
- **Responsive design** — Works seamlessly on mobile, tablet, and desktop
- **Smooth text overlays** — Editorial-style typography with elegant fade transitions
- **Preloading system** — All frames preloaded before animation begins

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your image sequence:**
   - Place your image frames in `/public/sequence/`
   - Name them: `frame_0.webp`, `frame_1.webp`, `frame_2.webp`, etc.
   - Use WebP format for optimal performance
   - Ensure all images have the same dimensions and aspect ratio
   - The background color should match `#ffffff` for seamless blending

3. **Configure frame count:**
   - Open `src/app/page.tsx`
   - Update `DEFAULT_FRAME_COUNT` to match your total number of frames
   - Or let the app auto-detect (checks up to 200 frames)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```
housechip/
├── public/
│   └── sequence/          # Your image sequence goes here
│       ├── frame_0.webp
│       ├── frame_1.webp
│       └── ...
├── src/
│   ├── app/
│   │   ├── page.tsx       # Main landing page with text overlays
│   │   ├── layout.tsx     # Root layout with Inter font
│   │   └── globals.css    # Premium typography and styling
│   └── components/
│       └── HouseScroll.tsx # Canvas component with scroll animation
└── package.json
```

## Customization

### Text Overlays

Edit the text content and scroll positions in `src/app/page.tsx`:

- **0% Scroll** — "Built from the ground up." (centered)
- **30% Scroll** — "A solid digital foundation." (left-aligned)
- **60% Scroll** — "Modular systems. Infinite scale." (right-aligned)
- **90% Scroll** — "Bring every part together." (centered with CTA)

### Colors

The design uses a pure white background (`#ffffff`). To match your images:

1. Use an eyedropper tool to extract the exact hex color from your image backgrounds
2. Update `#ffffff` in `src/components/HouseScroll.tsx` (line 115) and `src/app/page.tsx` (background classes)

### Scroll Duration

Adjust the scroll height in `src/components/HouseScroll.tsx`:

```tsx
<div className="relative h-[400vh] w-full">  // Change 400vh to adjust scroll length
```

## Performance Tips

- **Image format:** Use WebP for best compression and quality
- **Image dimensions:** Recommended 1920x1080 or 2560x1440 for desktop
- **Frame count:** 60-120 frames typically provides smooth animation
- **Optimization:** Images are preloaded before animation begins

## Browser Support

- Chrome/Edge (latest)
- Safari (latest)
- Firefox (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tech Stack

- **Next.js 14** — App Router
- **React 19** — UI framework
- **Framer Motion** — Scroll animations and transitions
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **HTML5 Canvas** — High-performance image rendering

## License

MIT
