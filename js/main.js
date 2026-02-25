/* ========================================
   Audio.Family — Main Entry Point
   ======================================== */

import { initAnimations } from './animations.js';
import { initNav } from './nav.js';
import { initWaveform } from './waveform.js';

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initAnimations();
    initWaveform();
});
