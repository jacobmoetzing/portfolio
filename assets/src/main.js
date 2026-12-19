// Main entry point for Vite
import { setOptimizedImages } from './images.js';

// Set optimized images on load
setOptimizedImages();
// Import SCSS
import '../scss/main.scss';

// Import all JavaScript modules
import './menu.js';
import './upButton.js';
import './portfolio.js';
import './carousel.js';

// Export for potential dynamic imports
export {};