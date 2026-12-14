# Touch the Liquid

A touch-and-sound fluid visualization: glowing rows of dashed lines that ripple, swirl and settle like liquid when you touch them, with generative music and gesture sounds.

Open `index.html` on GitHub Pages (or any web server) and touch, drag, or wave your hands.

## Features

- **Fluid simulation** (WebGL 2): touches and drags push a real-time fluid that bends the lines; squeezed lines glow brighter, then slowly drift back to rest.
- **23 sound/color presets**: each has its own palette and its own generative background music: Neon Rose, Abyssal Cyan, Solar Orange, Ultraviolet, Emerald, Plasma Gold, Midnight Blue, Blood Red, Pastel Dream, Violet Magma, Prismatic, Acid Green, Reggae Sun, Lo-Fi Cafe, Funk Groove, Synthwave Night, Disco Glitter, Nebula Trap, Blue Jazz, Chillwave Mist, Afro Sun, Phantom Phonk, Velvet Soul.
- **Gesture sounds**: tapping makes a droplet tone; dragging makes a liquid whoosh and plucks notes in the preset's key as you cross the lines (higher on the screen = higher notes).
- **Hand tracking**: with a camera, your index fingertips stir the liquid (MediaPipe, loaded from a CDN). If there's no camera, touch still works.
- **Full screen for TVs**: tap the full-screen button, press **F**, or double-click. Buttons and the cursor hide after a few idle seconds.
- Settings (preset, volumes, hand tracking) are remembered in the browser.

Everything is in one file, and all sound is synthesized live with the Web Audio API, so there are no audio files. Sound starts after the first tap, because browsers block audio until you interact.

## Shader Lab

`shader-lab/` is a separate test page comparing ten web shader libraries, each with its own live demo: Three.js, OGL, twgl.js, regl, glslCanvas, LYGIA, Paper Shaders, Hydra, Shader Park and p5.js. Use the chips or the arrow keys to switch, **F** for full screen, **I** to hide the info card. Each demo also works on its own at `shader-lab/demos/<name>.html`.

## Install it on a phone

Open the GitHub Pages link, then:

- **iPhone (Safari):** Share → **Add to Home Screen**.
- **Android (Chrome):** menu → **Install app** (or **Add to Home screen**).

It opens full screen with its own icon, and works offline after the first visit.
