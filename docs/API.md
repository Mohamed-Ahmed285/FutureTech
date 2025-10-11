# Public API Documentation

This project exposes browser-side behaviors implemented in `script.js`. While there are no module exports, the following public interactions are available via DOM elements and events.

## Theme Toggle

- **Element**: `#theme-toggle`
- **Behavior**: Toggles `light` class on `document.body` and updates toggle button text to `☀️` or `🌙`.
- **Side effects**: Adds/removes `light` CSS class, which should be styled in `style.css`.

### Usage

Ensure your HTML includes a button with `id="theme-toggle"` and that `script.js` is loaded after the element exists.

```html
<button id="theme-toggle">🌙</button>
<script src="/script.js" defer></script>
```

The script automatically attaches a click listener and manages state.

### Example CSS

```css
/* Light mode overrides */
body.light {
  background: #ffffff;
  color: #111111;
}
```

---

## Parallax Effect on Mouse Move

- **Element**: `.laptop` (any element matching this selector)
- **Behavior**: On `mousemove`, adjusts the `.laptop` element's `transform` to create a subtle 3D parallax rotation based on cursor position.
- **Transform**: `rotateX(${y - 20}deg) rotateY(${20 - x}deg)` where `x` and `y` are computed from viewport center vs. cursor.

### Usage

Include an element with class `laptop` and load `script.js`.

```html
<div class="laptop">...</div>
<script src="/script.js" defer></script>
```

### Example CSS

```css
.laptop {
  transform-style: preserve-3d;
  transition: transform 150ms ease-out;
}
```

---

## Notes

- The behaviors are automatically initialized; there are no functions to call.
- If you need to customize selectors or thresholds, consider refactoring `script.js` to expose initialization functions with options, e.g. `initThemeToggle({ selector: '#theme-toggle' })` and `initParallax({ selector: '.laptop', sensitivity: 40 })`.
