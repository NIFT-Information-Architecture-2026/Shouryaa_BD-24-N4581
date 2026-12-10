/**
 * CHALKFLOW — Mindful Productivity & Botanical Focus Engine
 * Refined Interactive Architecture & Handcrafted Wildflower Meadow
 * Creative Director: Shouryaa (Fashion Communication, NIFT Hyderabad)
 * Technical Architect: Antigravity
 */

function uiIcon(name, extraClass = '', id = '') {
  const cls = extraClass ? `ui-icon ${extraClass}` : 'ui-icon';
  const idAttr = id ? ` id="${id}"` : '';
  return `<svg class="${cls}"${idAttr} aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function setUiIcon(el, name) {
  if (!el) return;
  const use = el.querySelector('use');
  if (use) {
    use.setAttribute('href', `#icon-${name}`);
  } else {
    el.innerHTML = `<use href="#icon-${name}"></use>`;
  }
}

// ==========================================================================
// ==========================================================================
// 1. CHALK BOTANICAL SPECIES LIBRARY & SVG ARTWORK ENGINE
// ==========================================================================
const BotanicalSpeciesLibrary = {
  SPECIES_ORDER: [
    'cosmos', 'cornflower', 'iris', 'daisy', 'sunflower', 'lavender',
    'calendula', 'poppy', 'bluebell', 'forget-me-not', 'tulip', 'anemone'
  ],

  resolveSpeciesKey(specimenName, day = 1) {
    if (specimenName && typeof specimenName === 'string') {
      const s = specimenName.toLowerCase();
      if (s.includes('lavender') || s.includes('heather') || s.includes('lupine') || s.includes('spike')) return 'lavender';
      if (s.includes('sunflower') || s.includes('rudbeckia') || s.includes('dahlia') || s.includes('helianthus')) return 'sunflower';
      if (s.includes('bluebell') || s.includes('bell') || s.includes('harebell') || s.includes('campanula')) return 'bluebell';
      if (s.includes('iris') || s.includes('orchid') || s.includes('pansy') || s.includes('violet')) return 'iris';
      if (s.includes('poppy') || s.includes('carnation') || s.includes('papaver')) return 'poppy';
      if (s.includes('tulip') || s.includes('crocus') || s.includes('tulipa')) return 'tulip';
      if (s.includes('forget') || s.includes('jasmine') || s.includes('hydrangea') || s.includes('myosotis')) return 'forget-me-not';
      if (s.includes('calendula') || s.includes('marigold') || s.includes('zinnia') || s.includes('terracotta')) return 'calendula';
      if (s.includes('cornflower') || s.includes('aster') || s.includes('bachelor') || s.includes('centaurea')) return 'cornflower';
      if (s.includes('anemone') || s.includes('hibiscus') || s.includes('william') || s.includes('windflower')) return 'anemone';
      if (s.includes('cosmos')) return 'cosmos';
      if (s.includes('daisy') || s.includes('chamomile') || s.includes('coneflower') || s.includes('buttercup') || s.includes('primrose')) return 'daisy';
    }
    const safeDay = Math.max(1, parseInt(day, 10) || 1);
    return this.SPECIES_ORDER[(safeDay - 1) % this.SPECIES_ORDER.length];
  },

  getSpeciesDisplayName(key) {
    const names = {
      'daisy': 'Meadow Daisy',
      'lavender': 'Wild Lavender',
      'poppy': 'Flanders Poppy',
      'tulip': 'Garden Tulip',
      'cosmos': 'Sunburst Cosmos',
      'sunflower': 'Golden Sunflower',
      'bluebell': 'Woodland Bluebell',
      'iris': 'Royal Iris',
      'forget-me-not': 'Sky Forget-Me-Not',
      'calendula': 'Sunset Calendula',
      'cornflower': 'Blue Cornflower',
      'anemone': 'French Anemone'
    };
    return names[key] || 'Wild Botanical';
  },

  // --------------------------------------------------------------------------
  // MEADOW PANORAMA ARTWORK (Anchored at soil line 0, 215)
  // --------------------------------------------------------------------------
  renderMeadowPlant(speciesKey, stage, ctx = {}) {
    const { isToday = false, isFuture = false, day = 1, specimenName = '' } = ctx;

    // STAGE 0: RESTING SEED (Neutral calm earth & dormant seed study)
    if (stage === 0) {
      const moundStroke = isFuture ? 'stroke-dasharray="3,2" opacity="0.55"' : 'opacity="0.72"';
      const seedOpacity = isFuture ? '0.45' : '0.78';

      let seedDetail = `<ellipse class="plant-seed" cx="0" cy="217" rx="4.5" ry="2.6" fill="var(--botanical-soil)" opacity="${seedOpacity}" stroke="var(--botanical-outline)" stroke-width="1.1" />`;
      if (speciesKey === 'sunflower') {
        seedDetail = `<ellipse class="plant-seed" cx="0" cy="217" rx="5.2" ry="3" fill="#2E1D0E" stroke="var(--botanical-outline)" stroke-width="1.2" opacity="${seedOpacity}" />`;
      } else if (speciesKey === 'tulip' || speciesKey === 'iris') {
        seedDetail = `
          <path class="plant-seed" d="M -4.2 219 C -5 213 0 210 0 210 C 0 210 5 213 4.2 219 Z" fill="var(--botanical-soil)" stroke="var(--botanical-outline)" stroke-width="1.1" opacity="${seedOpacity}" />
          <path d="M 0 219 Q 0 224 -2 227" stroke="var(--botanical-soil)" stroke-width="1" fill="none" opacity="0.6" />
        `;
      }

      return `
        <path class="plant-soil-mound" d="M -22 215 Q 0 206 22 215 Z" fill="var(--bg-surface-elevated)" stroke="var(--botanical-outline)" stroke-width="1.6" ${moundStroke} />
        ${seedDetail}
        <circle cx="-8" cy="218" r="1" fill="var(--botanical-soil)" opacity="0.5" />
        <circle cx="9" cy="216" r="1" fill="var(--botanical-soil)" opacity="0.5" />
      `;
    }

    // STAGE 1: THE SPROUT
    if (stage === 1) {
      let leafMorph = `
        <g class="plant-leaves">
          <path d="M 0 178 C -15 172 -23 179 -20 188 C -14 192 -6 186 0 180 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          <path d="M 0 179 Q -9 182 -16 186" stroke="var(--chalk-mint)" stroke-width="1" fill="none" opacity="0.8" />
          <path d="M 0 178 C 15 172 23 179 20 188 C 14 192 6 186 0 180 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          <path d="M 0 179 Q 9 182 16 186" stroke="var(--chalk-mint)" stroke-width="1" fill="none" opacity="0.8" />
        </g>
      `;
      let stemStroke = `stroke-width="2.6"`;
      if (speciesKey === 'sunflower') {
        stemStroke = `stroke-width="3.5"`;
      } else if (speciesKey === 'lavender' || speciesKey === 'cornflower') {
        leafMorph = `
          <g class="plant-leaves">
            <line x1="0" y1="182" x2="-15" y2="174" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="182" x2="15" y2="174" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
          </g>
        `;
      } else if (speciesKey === 'iris' || speciesKey === 'tulip' || speciesKey === 'bluebell') {
        leafMorph = `
          <g class="plant-leaves">
            <path d="M -3 215 L -7 174 L 0 168 L 7 174 L 3 215 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
        `;
      } else if (speciesKey === 'cosmos' || speciesKey === 'anemone') {
        leafMorph = `
          <g class="plant-leaves">
            <path d="M 0 182 Q -10 177 -17 172 M -9 178 L -13 169 M -12 176 L -16 182" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <path d="M 0 182 Q 10 177 17 172 M 9 178 L 13 169 M 12 176 L 16 182" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
        `;
      }

      return `
        <path class="plant-soil-mound" d="M -20 215 Q 0 207 20 215 Z" fill="var(--bg-surface-elevated)" stroke="var(--botanical-outline)" stroke-width="1.6" />
        <path class="plant-stem" d="M 0 215 Q 1 195 0 176" stroke="var(--chalk-mint)" ${stemStroke} stroke-linecap="round" fill="none" />
        ${leafMorph}
      `;
    }

    // STAGE 2: BRANCHING STEM
    if (stage === 2) {
      let stemPath = `M 0 215 Q -2 180 0 144`;
      let stemWidth = `2.6`;
      let leaves = `
        <g class="plant-leaves">
          <path d="M -1 195 C -20 190 -29 197 -25 206 C -16 209 -7 202 -1 196 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          <path d="M 0 188 C 20 183 29 189 26 198 C 18 202 7 195 0 190 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          <path d="M -1 170 C -18 163 -26 169 -22 178 C -14 181 -6 175 -1 171 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          <path d="M 0 163 C 17 156 24 162 22 171 C 15 174 6 168 0 164 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
        </g>
      `;

      if (speciesKey === 'sunflower') {
        stemPath = `M 0 215 Q -2 170 0 135`;
        stemWidth = `3.6`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -1 185 C -29 172 -35 192 -21 202 C -8 204 -3 194 -1 187 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 1 165 C 29 152 35 172 21 182 C 8 184 3 174 1 167 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
        `;
      } else if (speciesKey === 'lavender' || speciesKey === 'cornflower') {
        stemPath = `M 0 215 L 0 138`;
        leaves = `
          <g class="plant-leaves">
            <line x1="0" y1="195" x2="-19" y2="188" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="195" x2="19" y2="188" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="175" x2="-21" y2="167" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="175" x2="21" y2="167" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="155" x2="-17" y2="148" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
            <line x1="0" y1="155" x2="17" y2="148" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
          </g>
        `;
      } else if (speciesKey === 'tulip') {
        stemPath = `M 0 215 Q -1 180 0 148`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -2 215 C -26 195 -22 155 -12 142 C -15 165 -10 190 -2 210 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 2 215 C 26 195 22 155 12 142 C 15 165 10 190 2 210 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
        `;
      } else if (speciesKey === 'iris') {
        stemPath = `M 0 215 L 0 135`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -4 215 L -14 130 L -8 150 L -2 215 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 4 215 L 14 125 L 8 145 L 2 215 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
        `;
      } else if (speciesKey === 'bluebell') {
        stemPath = `M 0 215 Q -3 175 0 145 Q 3 130 -6 128`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -4 215 C -24 200 -18 175 -8 165 C -12 185 -6 200 -2 215" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
            <path d="M 4 215 C 24 200 18 175 8 165 C 12 185 6 200 2 215" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'cosmos' || speciesKey === 'poppy') {
        leaves = `
          <g class="plant-leaves">
            <path d="M 0 185 Q -12 180 -23 172 M -12 180 L -18 168 M -16 176 L -21 185" stroke="var(--chalk-mint)" stroke-width="1.5" stroke-linecap="round" fill="none" />
            <path d="M 0 168 Q 12 163 23 155 M 12 163 L 18 151 M 16 159 L 21 168" stroke="var(--chalk-mint)" stroke-width="1.5" stroke-linecap="round" fill="none" />
          </g>
        `;
      }

      return `
        <path class="plant-soil-mound" d="M -18 215 Q 0 209 18 215 Z" fill="var(--bg-surface-elevated)" stroke="var(--botanical-outline)" stroke-width="1.6" />
        <path class="plant-stem" d="${stemPath}" stroke="var(--chalk-mint)" stroke-width="${stemWidth}" stroke-linecap="round" fill="none" />
        ${leaves}
      `;
    }

    // STAGE 3: SWELLING BUD
    if (stage === 3) {
      let budPath = '';
      let stemD = `M 0 215 Q -2 165 0 118`;
      let stemWidth = `2.6`;
      let leaves = `
        <g class="plant-leaves">
          <path d="M -1 185 C -19 178 -27 188 -19 195 C -11 196 -5 190 -1 186 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          <path d="M 0 172 C 19 165 25 174 19 182 C 11 183 5 177 0 173 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
        </g>
      `;

      if (speciesKey === 'lavender') {
        stemD = `M 0 215 L 0 95`;
        budPath = `
          <g class="plant-bud">
            <ellipse cx="0" cy="90" rx="3.8" ry="4.8" fill="rgba(179, 136, 255, 0.52)" stroke="#B388FF" stroke-width="1.6" />
            <ellipse cx="0" cy="80" rx="3.4" ry="4.8" fill="rgba(179, 136, 255, 0.52)" stroke="#B388FF" stroke-width="1.6" />
            <ellipse cx="0" cy="71" rx="3" ry="4.2" fill="rgba(179, 136, 255, 0.52)" stroke="#B388FF" stroke-width="1.6" />
            <path d="M 0 65 L 0 58" stroke="#B388FF" stroke-width="2" stroke-linecap="round" />
          </g>
        `;
      } else if (speciesKey === 'sunflower') {
        stemD = `M 0 215 Q -2 150 0 88`;
        stemWidth = `3.6`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -2 170 C -32 155 -40 176 -26 190 C -12 192 -5 180 -2 172 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.2" />
            <path d="M 1 140 C 32 125 40 146 26 160 C 12 162 5 150 1 142 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.2" />
          </g>
        `;
        budPath = `
          <g class="plant-bud">
            <circle cx="0" cy="84" r="10.5" fill="rgba(255, 209, 102, 0.34)" stroke="#F4A261" stroke-width="2" />
            <path d="M -10 84 Q -16 76 -8 72 M 10 84 Q 16 76 8 72 M -6 94 Q -10 102 0 98 M 6 94 Q 10 102 0 98" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
            <circle cx="0" cy="84" r="5" fill="#3D1E06" stroke="#FFD166" stroke-width="1" />
          </g>
        `;
      } else if (speciesKey === 'tulip') {
        stemD = `M 0 215 Q -1 165 0 112`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -2 215 C -28 190 -24 148 -14 135 C -16 160 -10 185 -2 210 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 2 215 C 28 190 24 148 14 135 C 16 160 10 185 2 210 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
        `;
        budPath = `
          <g class="plant-bud">
            <path d="M -6.5 112 C -12.5 98 -4 84 0 80 C 4 84 12.5 98 6.5 112 Z" fill="rgba(255, 92, 138, 0.42)" stroke="#FF5C8A" stroke-width="2.2" />
            <path d="M 0 112 Q 0 96 0 80" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'bluebell') {
        stemD = `M 0 215 Q -4 160 0 125 Q 4 100 -12 95`;
        budPath = `
          <g class="plant-bud">
            <ellipse cx="-10" cy="102" rx="4.2" ry="6.2" transform="rotate(25 -10 102)" fill="rgba(67, 97, 238, 0.44)" stroke="#4361EE" stroke-width="2" />
            <ellipse cx="-3" cy="112" rx="3.8" ry="5.8" transform="rotate(20 -3 112)" fill="rgba(67, 97, 238, 0.44)" stroke="#4361EE" stroke-width="2" />
          </g>
        `;
      } else if (speciesKey === 'iris') {
        stemD = `M 0 215 L 0 108`;
        leaves = `
          <g class="plant-leaves">
            <path d="M -5 215 L -16 115 L -9 140 L -2 215 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 5 215 L 16 110 L 9 135 L 2 215 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
        `;
        budPath = `
          <g class="plant-bud">
            <path d="M -5 108 C -8 92 0 76 0 72 C 0 76 8 92 5 108 Z" fill="rgba(114, 9, 183, 0.45)" stroke="#7209B7" stroke-width="2" />
            <path d="M -4 108 Q -8 116 0 114 Q 8 116 4 108" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'poppy') {
        stemD = `M 0 215 Q 4 160 0 118 Q -4 105 -12 106`;
        budPath = `
          <g class="plant-bud">
            <ellipse cx="-12" cy="112" rx="6.2" ry="7.8" fill="rgba(230, 57, 70, 0.42)" stroke="#E63946" stroke-width="2.2" />
            <path d="M -12 105 Q -14 112 -12 119" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
            <path d="M -16 108 Q -10 106 -8 108" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'cornflower') {
        budPath = `
          <g class="plant-bud">
            <path d="M -6 118 C -8 110 0 106 0 106 C 0 106 8 110 6 118 Z" fill="#2B4C3F" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" />
            <path d="M -4 107 L -6 96 L 0 100 L 6 96 L 4 107 Z" fill="#0077B6" stroke="var(--botanical-petal-stroke)" stroke-width="0.9" />
          </g>
        `;
      } else if (speciesKey === 'calendula') {
        budPath = `
          <g class="plant-bud">
            <circle cx="0" cy="108" r="9" fill="rgba(247, 127, 0, 0.42)" stroke="#F77F00" stroke-width="2" />
            <circle cx="0" cy="108" r="4.5" fill="#FCBF49" />
          </g>
        `;
      } else if (speciesKey === 'forget-me-not') {
        stemD = `M 0 215 Q -2 165 0 120 Q 5 104 12 106`;
        budPath = `
          <g class="plant-bud">
            <circle cx="2" cy="110" r="4" fill="#48CAE4" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <circle cx="10" cy="106" r="3.4" fill="#F4A6C1" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
          </g>
        `;
      } else {
        budPath = `
          <g class="plant-bud">
            <path d="M -3 122 C -10 116 -9 107 -1 112" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
            <path d="M 3 122 C 10 116 9 107 1 112" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
            <path d="M 0 116 C -9 104 -5 92 0 86 C 5 92 9 104 0 116 Z" fill="rgba(239, 71, 111, 0.35)" stroke="#EF476F" stroke-width="2.2" />
            <path d="M 0 108 Q 0 92 0 88" stroke="var(--botanical-petal-stroke)" stroke-width="1" fill="none" opacity="0.8" />
          </g>
        `;
      }

      return `
        <path class="plant-soil-mound" d="M -18 215 Q 0 209 18 215 Z" fill="var(--bg-surface-elevated)" stroke="var(--botanical-outline)" stroke-width="1.6" />
        <path class="plant-stem" d="${stemD}" stroke="var(--chalk-mint)" stroke-width="${stemWidth}" stroke-linecap="round" fill="none" />
        ${leaves}
        ${budPath}
      `;
    }

    // STAGE 4: FULL BLOOM
    return this.renderMeadowFullBloom(speciesKey);
  },

  renderMeadowFullBloom(speciesKey) {
    switch (speciesKey) {
      // 1. DAISY: Round bright yellow centre surrounded by 16 long narrow white petals
      case 'daisy': {
        const petals = [];
        for (let i = 0; i < 16; i++) {
          const angle = i * 22.5;
          petals.push(`<ellipse cx="0" cy="-18" rx="3.6" ry="10" transform="rotate(${angle} 0 0)" fill="var(--botanical-ivory)" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />`);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -2 155 0 102" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -1 175 C -18 168 -24 178 -16 185 C -9 186 -5 180 -1 176 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 0 155 C 18 148 24 158 16 165 C 9 166 5 160 0 156 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
          <g transform="translate(0, 96)">
            <g class="plant-petals">
              ${petals.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="9" fill="#FFD166" stroke="var(--botanical-petal-stroke)" stroke-width="2" />
              <circle cx="0" cy="0" r="5.5" fill="none" stroke="#B78103" stroke-width="1.2" stroke-dasharray="2,1.5" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-24" y="82" font-family="'Kalam', cursive" font-size="12" fill="var(--botanical-cream)">✦</text>
            <text x="22" y="86" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 2. LAVENDER: Tall narrow flower spike made of tiered small purple blossoms
      case 'lavender': {
        const tiers = [
          { y: 52, rx: 5, ry: 4, c: '#B388FF' },
          { y: 62, rx: 7.5, ry: 5, c: '#9D4EDD' },
          { y: 73, rx: 9, ry: 5.5, c: '#7B2CBF' },
          { y: 85, rx: 9.5, ry: 6, c: '#9D4EDD' },
          { y: 98, rx: 9, ry: 6, c: '#7B2CBF' },
          { y: 112, rx: 8, ry: 5.5, c: '#5A189A' }
        ];
        const spikeWhorls = tiers.map(t => `
          <g transform="translate(0, ${t.y})">
            <ellipse cx="-5" cy="0" rx="${t.rx * 0.5}" ry="${t.ry * 0.7}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" opacity="0.95" />
            <ellipse cx="5" cy="0" rx="${t.rx * 0.5}" ry="${t.ry * 0.7}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" opacity="0.95" />
            <ellipse cx="0" cy="-2" rx="${t.rx * 0.6}" ry="${t.ry * 0.7}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.9" opacity="0.95" />
            <circle cx="0" cy="-1" r="1.5" fill="var(--botanical-ivory)" opacity="0.8" />
          </g>
        `).join('\n');

        return `
          <path class="plant-stem" d="M 0 215 L 0 52" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <line x1="0" y1="185" x2="-18" y2="175" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="185" x2="18" y2="175" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="165" x2="-22" y2="154" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="165" x2="22" y2="154" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="0" y1="145" x2="-18" y2="136" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
            <line x1="0" y1="145" x2="18" y2="136" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
            <line x1="0" y1="128" x2="-14" y2="120" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" />
            <line x1="0" y1="128" x2="14" y2="120" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" />
          </g>
          <g class="plant-petals">
            ${spikeWhorls}
          </g>
          <g class="plant-bloom-core">
            <path d="M 0 48 L 0 42" stroke="var(--botanical-petal-stroke)" stroke-width="1.8" stroke-linecap="round" />
            <circle cx="0" cy="42" r="2.2" fill="var(--botanical-cream)" />
          </g>
          <g class="plant-sparkles">
            <text x="-18" y="44" font-family="'Kalam', cursive" font-size="12" fill="#B388FF">✦</text>
            <text x="16" y="58" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 3. POPPY: Four broad, delicate papery petals with a dark centre on nodding graceful stem
      case 'poppy': {
        return `
          <path class="plant-stem" d="M 0 215 Q 5 155 0 92" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 0 175 Q -14 165 -22 170 Q -18 160 -26 155 Q -14 156 0 165" stroke="var(--chalk-mint)" stroke-width="1.8" fill="rgba(6, 214, 160, 0.2)" />
            <path d="M 0 150 Q 14 140 22 145 Q 18 135 26 130 Q 14 132 0 142" stroke="var(--chalk-mint)" stroke-width="1.8" fill="rgba(6, 214, 160, 0.2)" />
          </g>
          <g transform="translate(0, 88)">
            <g class="plant-petals">
              <path d="M 0 0 C -22 -6 -28 -28 0 -26 C 28 -28 22 -6 0 0 Z" fill="#E63946" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 0 0 C -32 -10 -34 16 -12 20 C -2 14 0 6 0 0 Z" fill="#D90429" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 0 0 C 32 -10 34 16 12 20 C 2 14 0 6 0 0 Z" fill="#D90429" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 0 0 C -18 18 -10 26 0 26 C 10 26 18 18 0 0 Z" fill="#FF4D6D" opacity="0.92" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="8" fill="#1D1E2C" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <circle cx="0" cy="0" r="12" fill="none" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" stroke-dasharray="2,2" opacity="0.85" />
              <path d="M -4 -4 L 4 4 M -4 4 L 4 -4 M 0 -5 L 0 5 M -5 0 L 5 0" stroke="var(--botanical-ivory)" stroke-width="1" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-26" y="68" font-family="'Kalam', cursive" font-size="12" fill="#FF4D6D">✦</text>
            <text x="24" y="74" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 4. TULIP: Cup-shaped flower with upright petals and broad smooth clasping leaves
      case 'tulip': {
        return `
          <path class="plant-stem" d="M 0 215 Q -1 160 0 96" stroke="var(--chalk-mint)" stroke-width="3" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -2 215 C -34 185 -26 130 -14 112 C -18 145 -10 180 -2 210 Z" fill="rgba(6, 214, 160, 0.25)" stroke="var(--chalk-mint)" stroke-width="2.2" />
            <path d="M 2 215 C 34 185 26 130 14 112 C 18 145 10 180 2 210 Z" fill="rgba(6, 214, 160, 0.25)" stroke="var(--chalk-mint)" stroke-width="2.2" />
          </g>
          <g transform="translate(0, 92)">
            <g class="plant-petals">
              <path d="M -16 6 C -22 -14 -12 -34 0 -36 C 12 -34 22 -14 16 6 Z" fill="#F72585" opacity="0.9" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -16 6 C -20 -10 -16 -28 -6 -32 C -2 -14 -4 0 0 6 Z" fill="#FF5C8A" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <path d="M 16 6 C 20 -10 16 -28 6 -32 C 2 -14 4 0 0 6 Z" fill="#FF5C8A" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <path d="M -9 6 C -10 -12 -5 -30 0 -34 C 5 -30 10 -12 9 6 Z" fill="#FF85A1" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
            </g>
            <g class="plant-bloom-core">
              <path d="M 0 0 L 0 -16" stroke="var(--botanical-petal-stroke)" stroke-width="1.6" stroke-linecap="round" />
              <circle cx="0" cy="-16" r="2" fill="var(--chalk-amber)" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-22" y="60" font-family="'Kalam', cursive" font-size="12" fill="#FF85A1">✦</text>
            <text x="20" y="64" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 5. COSMOS: Wide, slightly separated petals with 3-notched tips & feathery dill leaves
      case 'cosmos': {
        const petals = [];
        for (let i = 0; i < 8; i++) {
          const angle = i * 45;
          petals.push(`
            <g transform="rotate(${angle} 0 0)">
              <path d="M -5 -6 C -8 -16 -6 -24 0 -26 C 6 -24 8 -16 5 -6 Z" fill="#E07A5F" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M -3 -25 L -2 -28 L 0 -26 L 2 -28 L 3 -25" stroke="var(--botanical-petal-stroke)" stroke-width="1" fill="none" />
            </g>
          `);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -2 155 0 98" stroke="var(--chalk-mint)" stroke-width="2.4" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 0 180 Q -14 175 -24 165 M -12 175 L -18 160 M -18 170 L -22 180" stroke="var(--chalk-mint)" stroke-width="1.5" fill="none" />
            <path d="M 0 160 Q 14 155 24 145 M 12 155 L 18 140 M 18 150 L 22 160" stroke="var(--chalk-mint)" stroke-width="1.5" fill="none" />
          </g>
          <g transform="translate(0, 94)">
            <g class="plant-petals">
              ${petals.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="7.5" fill="#4A2E1B" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <circle cx="0" cy="0" r="4" fill="var(--chalk-amber)" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-24" y="74" font-family="'Kalam', cursive" font-size="12" fill="var(--chalk-amber)">✦</text>
            <text x="22" y="78" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 6. SUNFLOWER: Massive dark centre surrounded by 24 golden ray petals, thick stem, heart leaves
      case 'sunflower': {
        const petals = [];
        for (let i = 0; i < 24; i++) {
          const angle = i * 15;
          petals.push(`<ellipse cx="0" cy="-24" rx="4.8" ry="11" transform="rotate(${angle} 0 0)" fill="#FFD166" opacity="0.95" stroke="#FFB703" stroke-width="1.2" />`);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -3 130 0 56" stroke="var(--chalk-mint)" stroke-width="4.2" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -3 172 C -38 155 -48 180 -30 196 C -14 198 -6 184 -3 174 Z" fill="rgba(6, 214, 160, 0.26)" stroke="var(--chalk-mint)" stroke-width="2.4" />
            <path d="M -3 174 Q -22 178 -30 194" stroke="var(--chalk-mint)" stroke-width="1.2" fill="none" />
            <path d="M 2 136 C 38 118 48 142 30 158 C 14 160 6 146 2 138 Z" fill="rgba(6, 214, 160, 0.26)" stroke="var(--chalk-mint)" stroke-width="2.4" />
            <path d="M 2 138 Q 22 142 30 156" stroke="var(--chalk-mint)" stroke-width="1.2" fill="none" />
          </g>
          <g transform="translate(0, 52)">
            <g class="plant-petals">
              ${petals.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="14.5" fill="#2E1D0E" stroke="#FFD166" stroke-width="2.4" />
              <circle cx="0" cy="0" r="10.5" fill="none" stroke="var(--botanical-ivory)" stroke-width="1.2" stroke-dasharray="2,2" opacity="0.8" />
              <circle cx="0" cy="0" r="6.5" fill="none" stroke="#FFD166" stroke-width="1.2" stroke-dasharray="2,2" opacity="0.8" />
              <circle cx="0" cy="0" r="2.8" fill="var(--botanical-ivory)" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-38" y="44" font-family="'Kalam', cursive" font-size="14" fill="var(--chalk-amber)">✦</text>
            <text x="36" y="48" font-family="'Kalam', cursive" font-size="12" fill="var(--chalk-amber)">✦</text>
            <text x="20" y="24" font-family="'Kalam', cursive" font-size="14" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 7. BLUEBELL: Several downward-facing bell-shaped flowers along a curved nodding stem
      case 'bluebell': {
        return `
          <path class="plant-stem" d="M 0 215 Q -4 160 0 125 Q 4 92 -16 88" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -4 215 C -26 195 -20 165 -10 150 C -14 175 -8 198 -2 215" stroke="var(--chalk-mint)" stroke-width="2.2" fill="none" />
            <path d="M 4 215 C 26 195 20 165 10 150 C 14 175 8 198 2 215" stroke="var(--chalk-mint)" stroke-width="2.2" fill="none" />
          </g>
          <g class="plant-petals">
            <g transform="translate(-16, 88) rotate(30)">
              <path d="M 0 0 C -6 6 -8 16 -10 20 C -4 18 0 18 2 20 C 0 16 -2 6 0 0 Z" fill="#4361EE" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -10 20 Q -6 17 -4 21 Q -2 18 2 20" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
            </g>
            <g transform="translate(-8, 98) rotate(22)">
              <path d="M 0 0 C -7 8 -10 18 -12 24 C -5 22 0 22 3 24 C 0 18 -3 8 0 0 Z" fill="#3A0CA3" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -12 24 Q -7 20 -4 25 Q -1 21 3 24" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
            </g>
            <g transform="translate(0, 114) rotate(15)">
              <path d="M 0 0 C -8 8 -11 20 -13 26 C -6 24 0 24 3 26 C 0 20 -4 8 0 0 Z" fill="#4361EE" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -13 26 Q -8 22 -4 27 Q 0 23 3 26" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
            </g>
            <g transform="translate(2, 132) rotate(10)">
              <path d="M 0 0 C -7 7 -10 18 -11 23 C -5 21 0 21 3 23 C 0 18 -3 7 0 0 Z" fill="#4CC9F0" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -11 23 Q -6 20 -3 24 Q 0 20 3 23" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
            </g>
          </g>
          <g class="plant-bloom-core">
            <circle cx="-16" cy="88" r="2.5" fill="var(--botanical-cream)" />
          </g>
          <g class="plant-sparkles">
            <text x="-26" y="74" font-family="'Kalam', cursive" font-size="12" fill="#4CC9F0">✦</text>
            <text x="18" y="94" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 8. IRIS: Large layered petals with distinct upright standards & drooping falls with golden beard
      case 'iris': {
        return `
          <path class="plant-stem" d="M 0 215 L 0 85" stroke="var(--chalk-mint)" stroke-width="2.8" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -6 215 L -20 100 L -12 125 L -2 215 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 6 215 L 20 95 L 12 120 L 2 215 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
          <g transform="translate(0, 80)">
            <g class="plant-petals">
              <path d="M 0 -4 C -8 -16 -12 -34 0 -40 C 12 -34 8 -16 0 -4 Z" fill="#9D4EDD" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -3 -4 C -18 -14 -24 -28 -12 -34 C -4 -24 0 -12 -3 -4 Z" fill="#7209B7" opacity="0.9" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 3 -4 C 18 -14 24 -28 12 -34 C 4 -24 0 -12 3 -4 Z" fill="#7209B7" opacity="0.9" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 0 0 C -14 6 -24 24 -16 32 C -8 26 -2 14 0 0 Z" fill="#560BAD" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <path d="M 0 0 C 14 6 24 24 16 32 C 8 26 2 14 0 0 Z" fill="#560BAD" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
              <path d="M 0 0 C -6 12 -8 30 0 36 C 8 30 6 12 0 0 Z" fill="#3F37C9" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="1.4" />
            </g>
            <g class="plant-bloom-core">
              <path d="M 0 4 L 0 20" stroke="#FFD166" stroke-width="2.6" stroke-linecap="round" />
              <path d="M -6 6 L -10 18" stroke="#FFD166" stroke-width="2" stroke-linecap="round" />
              <path d="M 6 6 L 10 18" stroke="#FFD166" stroke-width="2" stroke-linecap="round" />
              <circle cx="0" cy="0" r="4" fill="var(--botanical-ivory)" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-26" y="44" font-family="'Kalam', cursive" font-size="13" fill="#B388FF">✦</text>
            <text x="24" y="50" font-family="'Kalam', cursive" font-size="11" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 9. FORGET-ME-NOT: Multi-floret spray of tiny 5-petalled sky-blue flowers with yellow eyes
      case 'forget-me-not': {
        const florets = [
          { x: 0, y: 82, r: 8.5 },
          { x: -16, y: 96, r: 7.5 },
          { x: 16, y: 92, r: 7.5 },
          { x: -12, y: 114, r: 6.8 },
          { x: 14, y: 110, r: 6.8 },
          { x: 0, y: 126, r: 6.5 }
        ];

        const floretSVG = florets.map(f => {
          const petals = [];
          for (let i = 0; i < 5; i++) {
            const angle = i * 72;
            petals.push(`<ellipse cx="0" cy="-${f.r * 0.7}" rx="${f.r * 0.42}" ry="${f.r * 0.48}" transform="rotate(${angle} 0 0)" fill="#48CAE4" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" opacity="0.95" />`);
          }
          return `
            <g transform="translate(${f.x}, ${f.y})">
              ${petals.join('\n')}
              <circle cx="0" cy="0" r="${f.r * 0.28}" fill="#FFD166" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" />
              <circle cx="0" cy="0" r="${f.r * 0.12}" fill="#FFFFFF" />
            </g>
          `;
        }).join('\n');

        return `
          <path class="plant-stem" d="M 0 215 Q -1 165 0 82 M 0 135 Q -10 115 -16 96 M 0 130 Q 10 110 16 92 M -8 145 Q -12 125 -12 114 M 6 140 Q 12 122 14 110" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 0 185 Q -14 180 -20 174 M 0 170 Q 14 165 20 160" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
          </g>
          <g class="plant-petals">
            ${floretSVG}
          </g>
          <g class="plant-bloom-core">
            <circle cx="0" cy="82" r="1.5" fill="var(--botanical-cream)" />
          </g>
          <g class="plant-sparkles">
            <text x="-26" y="74" font-family="'Kalam', cursive" font-size="12" fill="#48CAE4">✦</text>
            <text x="24" y="80" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 10. CALENDULA: Multiple dense layers of narrow orange petals
      case 'calendula': {
        const outerPetals = [];
        for (let i = 0; i < 18; i++) {
          const angle = i * 20;
          outerPetals.push(`<ellipse cx="0" cy="-18" rx="3.4" ry="9" transform="rotate(${angle} 0 0)" fill="#F77F00" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" />`);
        }
        const innerPetals = [];
        for (let i = 0; i < 14; i++) {
          const angle = i * 25.7 + 10;
          innerPetals.push(`<ellipse cx="0" cy="-12" rx="2.8" ry="6.5" transform="rotate(${angle} 0 0)" fill="#FCBF49" opacity="0.98" stroke="var(--botanical-petal-stroke)" stroke-width="0.6" />`);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -2 155 0 96" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 0 175 C -18 168 -25 178 -18 186 C -10 188 -4 182 0 176 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 0 152 C 18 145 25 155 18 163 C 10 165 4 159 0 153 Z" fill="rgba(6, 214, 160, 0.22)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
          <g transform="translate(0, 92)">
            <g class="plant-petals">
              ${outerPetals.join('\n')}
              ${innerPetals.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="6.5" fill="#7F260F" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <circle cx="0" cy="0" r="3" fill="#D62828" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-24" y="74" font-family="'Kalam', cursive" font-size="12" fill="#FCBF49">✦</text>
            <text x="22" y="78" font-family="'Kalam', cursive" font-size="10" fill="#F77F00">✦</text>
          </g>
        `;
      }

      // 11. CORNFLOWER: Pointed fringed blue petals & scaly pinecone cup (involucre)
      case 'cornflower': {
        const florets = [];
        for (let i = 0; i < 12; i++) {
          const angle = i * 30;
          florets.push(`
            <g transform="rotate(${angle} 0 0)">
              <path d="M 0 0 L -4 -18 L -2 -24 L 0 -21 L 2 -24 L 4 -18 Z" fill="#0077B6" opacity="0.95" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" />
            </g>
          `);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -2 150 0 86" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <line x1="0" y1="180" x2="-22" y2="168" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
            <line x1="0" y1="155" x2="22" y2="144" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
          </g>
          <g transform="translate(0, 80)">
            <path d="M -8 10 C -10 2 0 -2 0 -2 C 0 -2 10 2 8 10 C 6 16 -6 16 -8 10 Z" fill="#2B4C3F" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            <path d="M -6 4 L 6 4 M -5 8 L 5 8 M -3 12 L 3 12" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" opacity="0.75" />
            <g class="plant-petals">
              ${florets.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="6" fill="#1D3557" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <circle cx="0" cy="0" r="3" fill="#48CAE4" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-24" y="60" font-family="'Kalam', cursive" font-size="12" fill="#48CAE4">✦</text>
            <text x="22" y="66" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 12. ANEMONE: Broad petals surrounding contrasting dark centre with leafy collar
      case 'anemone': {
        const petals = [];
        for (let i = 0; i < 6; i++) {
          const angle = i * 60;
          petals.push(`<ellipse cx="0" cy="-16" rx="10" ry="13" transform="rotate(${angle} 0 0)" fill="var(--botanical-ivory)" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />`);
        }
        return `
          <path class="plant-stem" d="M 0 215 Q -2 155 0 94" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M -1 180 C -18 174 -24 182 -18 190 C -11 191 -5 186 -1 181 Z" fill="rgba(6, 214, 160, 0.2)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 0 160 C 18 154 24 162 18 170 C 11 171 5 166 0 161 Z" fill="rgba(6, 214, 160, 0.2)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
          <g transform="translate(0, 102)">
            <path d="M 0 0 L -12 6 L -6 2 L -14 -2 L -6 -4 L 0 0" stroke="var(--chalk-mint)" stroke-width="1.6" fill="rgba(6, 214, 160, 0.25)" />
            <path d="M 0 0 L 12 6 L 6 2 L 14 -2 L 6 -4 L 0 0" stroke="var(--chalk-mint)" stroke-width="1.6" fill="rgba(6, 214, 160, 0.25)" />
          </g>
          <g transform="translate(0, 90)">
            <g class="plant-petals">
              ${petals.join('\n')}
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="12" fill="none" stroke="var(--botanical-petal-stroke)" stroke-width="1" stroke-dasharray="2,1.5" />
              <circle cx="0" cy="0" r="8.5" fill="#14171A" stroke="var(--botanical-petal-stroke)" stroke-width="1.5" />
              <circle cx="0" cy="0" r="3" fill="#3A0CA3" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="-24" y="68" font-family="'Kalam', cursive" font-size="12" fill="var(--botanical-cream)">✦</text>
            <text x="22" y="72" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }
    }
  },

  // --------------------------------------------------------------------------
  // STANDALONE ICON SVG (viewBox 0 0 100 100)
  // For Nature Journal grid, Day Modal, and Dashboard Today's Flower Preview
  // --------------------------------------------------------------------------
  renderIconSVG(speciesKey, stage, size = 36, animClass = '', day = 1) {
    let innerArtwork = '';

    // STAGE 0: Resting Seed (Calm, organic earth & seed study — neutral rest state)
    if (stage === 0) {
      let seedSilhouette = `
        <ellipse cx="50" cy="70" rx="10" ry="6.5" transform="rotate(-14 50 70)" fill="var(--botanical-soil)" opacity="0.72" stroke="var(--botanical-outline)" stroke-width="1.6" />
        <path d="M 44 71 Q 50 67 56 69" stroke="var(--botanical-ivory)" stroke-width="1" opacity="0.6" fill="none" />
      `;
      if (speciesKey === 'tulip' || speciesKey === 'iris') {
        seedSilhouette = `
          <path d="M 42 74 C 40 65 48 59 50 57 C 52 59 60 65 58 74 Z" fill="var(--botanical-soil)" opacity="0.78" stroke="var(--botanical-outline)" stroke-width="1.6" />
          <path d="M 50 57 Q 51 66 50 74" stroke="var(--botanical-ivory)" stroke-width="0.9" opacity="0.5" fill="none" />
        `;
      } else if (speciesKey === 'sunflower') {
        seedSilhouette = `
          <ellipse cx="50" cy="70" rx="9" ry="5.5" transform="rotate(-18 50 70)" fill="#3E2A1E" stroke="var(--botanical-outline)" stroke-width="1.6" />
          <path d="M 43 72 L 56 68" stroke="var(--botanical-ivory)" stroke-width="1.1" opacity="0.65" />
        `;
      }
      innerArtwork = `
        <path class="plant-soil-mound" d="M 14 78 Q 50 68 86 78" stroke="var(--botanical-outline)" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.65" />
        <path class="plant-soil-mound" d="M 20 82 Q 50 75 80 82" stroke="var(--border-chalk)" stroke-width="1.2" stroke-dasharray="3,4" fill="none" />
        <g class="plant-seed">
          ${seedSilhouette}
          <path d="M 50 76 Q 51 83 47 89 M 50 79 Q 55 83 57 88" stroke="var(--botanical-soil)" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.7" />
        </g>
        <circle cx="30" cy="80" r="1.2" fill="var(--botanical-soil)" opacity="0.5" />
        <circle cx="71" cy="79" r="1.1" fill="var(--botanical-soil)" opacity="0.45" />
        <circle cx="58" cy="84" r="1" fill="var(--botanical-soil)" opacity="0.4" />
      `;
    } else if (stage === 1) {
      // STAGE 1: The Sprout (Distinct cotyledons & first shoot per species)
      let sproutLeaves = `
        <g class="plant-leaves">
          <path d="M 50 50 C 31 44 21 52 27 62 C 35 67 45 59 50 52 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          <path d="M 50 51 Q 38 55 30 60" stroke="var(--chalk-mint)" stroke-width="1.1" fill="none" opacity="0.75" />
          <path d="M 50 50 C 69 44 79 52 73 62 C 65 67 55 59 50 52 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          <path d="M 50 51 Q 62 55 70 60" stroke="var(--chalk-mint)" stroke-width="1.1" fill="none" opacity="0.75" />
        </g>
      `;
      let stemW = 2.6;
      if (speciesKey === 'sunflower') {
        stemW = 3.5;
        sproutLeaves = `
          <g class="plant-leaves">
            <path d="M 49 52 C 26 42 18 56 26 66 C 36 70 46 62 49 54 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.2" />
            <path d="M 51 52 C 74 42 82 56 74 66 C 64 70 54 62 51 54 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.2" />
            <path d="M 49 53 L 28 62 M 51 53 L 72 62" stroke="var(--chalk-mint)" stroke-width="1.1" opacity="0.75" />
          </g>
        `;
      } else if (speciesKey === 'lavender' || speciesKey === 'cornflower') {
        sproutLeaves = `
          <g class="plant-leaves">
            <path d="M 50 56 Q 36 48 28 46" stroke="var(--chalk-mint)" stroke-width="2.2" stroke-linecap="round" fill="none" />
            <path d="M 50 56 Q 64 48 72 46" stroke="var(--chalk-mint)" stroke-width="2.2" stroke-linecap="round" fill="none" />
            <path d="M 50 66 Q 38 62 32 60" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.85" />
            <path d="M 50 66 Q 62 62 68 60" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.85" />
          </g>
        `;
      } else if (speciesKey === 'iris' || speciesKey === 'tulip' || speciesKey === 'bluebell') {
        sproutLeaves = `
          <g class="plant-leaves">
            <path d="M 48 88 C 36 68 36 46 42 36 C 44 52 46 70 49 88 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 52 88 C 64 68 64 44 58 34 C 56 50 54 70 51 88 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
        `;
      } else if (speciesKey === 'cosmos' || speciesKey === 'anemone') {
        sproutLeaves = `
          <g class="plant-leaves">
            <path d="M 50 54 Q 36 48 28 42 M 38 49 L 34 38 M 34 46 L 26 49" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" fill="none" />
            <path d="M 50 54 Q 64 48 72 42 M 62 49 L 66 38 M 66 46 L 74 49" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" fill="none" />
          </g>
        `;
      }
      innerArtwork = `
        <path class="plant-soil-mound" d="M 16 88 Q 50 82 84 88" stroke="var(--botanical-outline)" stroke-width="1.6" fill="none" opacity="0.7" />
        <path class="plant-stem" d="M 50 88 Q 51 66 50 48" stroke="var(--chalk-mint)" stroke-width="${stemW}" stroke-linecap="round" fill="none" />
        ${sproutLeaves}
      `;
    } else if (stage === 2) {
      // STAGE 2: Branching Stem (Species-distinct foliage silhouettes & midribs)
      let stemPath = `M 50 92 Q 48 62 50 30`;
      let stemW = 2.6;
      let leaves = `
        <g class="plant-leaves">
          <path d="M 49 76 C 28 69 18 78 24 87 C 33 90 42 82 49 76 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          <path d="M 50 62 C 70 55 80 64 74 73 C 65 76 56 68 50 62 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          <path d="M 49 48 C 30 41 25 50 32 57 C 39 59 46 53 49 48 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
        </g>
      `;
      if (speciesKey === 'lavender') {
        leaves = `
          <g class="plant-leaves">
            <line x1="50" y1="80" x2="29" y2="71" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="50" y1="80" x2="71" y2="71" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="50" y1="64" x2="27" y2="54" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="50" y1="64" x2="73" y2="54" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="50" y1="48" x2="32" y2="40" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
            <line x1="50" y1="48" x2="68" y2="40" stroke="var(--chalk-mint)" stroke-width="1.8" stroke-linecap="round" />
          </g>
        `;
      } else if (speciesKey === 'tulip') {
        leaves = `
          <g class="plant-leaves">
            <path d="M 48 92 C 18 74 22 40 34 28 C 31 52 38 74 48 90 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 52 92 C 82 74 78 40 66 28 C 69 52 62 74 52 90 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
        `;
      } else if (speciesKey === 'iris') {
        leaves = `
          <g class="plant-leaves">
            <path d="M 46 92 L 30 30 L 39 50 L 48 92 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 54 92 L 70 26 L 61 46 L 52 92 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
        `;
      } else if (speciesKey === 'sunflower') {
        stemW = 3.5;
        leaves = `
          <g class="plant-leaves">
            <path d="M 48 74 C 20 60 14 82 28 90 C 39 92 46 82 48 76 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.1" />
            <path d="M 52 54 C 80 40 86 62 72 70 C 61 72 54 62 52 56 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2.1" />
            <path d="M 47 75 L 26 83 M 53 55 L 74 63" stroke="var(--chalk-mint)" stroke-width="1" opacity="0.7" />
          </g>
        `;
      } else if (speciesKey === 'poppy' || speciesKey === 'cosmos') {
        leaves = `
          <g class="plant-leaves">
            <path d="M 50 76 Q 34 68 24 60 M 35 68 L 30 55 M 30 64 L 22 68 M 40 71 L 34 78" stroke="var(--chalk-mint)" stroke-width="1.7" stroke-linecap="round" fill="none" />
            <path d="M 50 58 Q 66 50 76 42 M 65 50 L 70 37 M 70 46 L 78 50 M 60 53 L 66 60" stroke="var(--chalk-mint)" stroke-width="1.7" stroke-linecap="round" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'bluebell') {
        stemPath = `M 50 92 Q 47 62 50 38 Q 52 26 40 24`;
        leaves = `
          <g class="plant-leaves">
            <path d="M 47 92 C 26 76 28 52 38 42 C 35 60 40 76 48 90" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
            <path d="M 53 92 C 74 76 72 52 62 42 C 65 60 60 76 52 90" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
          </g>
        `;
      }
      innerArtwork = `
        <path class="plant-soil-mound" d="M 18 92 Q 50 86 82 92" stroke="var(--botanical-outline)" stroke-width="1.6" fill="none" opacity="0.7" />
        <path class="plant-stem" d="${stemPath}" stroke="var(--chalk-mint)" stroke-width="${stemW}" stroke-linecap="round" fill="none" />
        ${leaves}
      `;
    } else if (stage === 3) {
      // STAGE 3: Swelling Bud (All 12 species buds & distinctive calyxes)
      let stemD = `M 50 92 Q 49 62 50 32`;
      let budGroup = `
        <g class="plant-bud" transform="translate(50, 30)">
          <path d="M -6 0 Q 0 -7 6 0 Z" fill="var(--chalk-mint)" stroke="var(--chalk-mint)" stroke-width="1.2" />
          <path d="M -5 0 C -11 -12 -6 -25 0 -29 C 4 -20 2 -8 0 0 Z" fill="var(--bg-surface-elevated)" stroke="#E07A5F" stroke-width="1.9" />
          <path d="M 5 0 C 11 -12 6 -25 0 -29 C -4 -20 -2 -8 0 0 Z" fill="var(--bg-surface-elevated)" stroke="#E07A5F" stroke-width="1.9" />
        </g>
      `;
      if (speciesKey === 'lavender') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 22)">
            <ellipse cx="0" cy="20" rx="4.2" ry="5" fill="rgba(179, 136, 255, 0.55)" stroke="#B388FF" stroke-width="1.6" />
            <ellipse cx="0" cy="10" rx="3.8" ry="5" fill="rgba(157, 78, 221, 0.55)" stroke="#B388FF" stroke-width="1.6" />
            <ellipse cx="0" cy="0" rx="3.2" ry="4.4" fill="rgba(123, 44, 191, 0.55)" stroke="#B388FF" stroke-width="1.6" />
          </g>
        `;
      } else if (speciesKey === 'tulip') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 26)">
            <path d="M -9 16 C -15 3 -6 -14 0 -18 C 6 -14 15 3 9 16 Z" fill="rgba(255, 92, 138, 0.45)" stroke="#FF5C8A" stroke-width="2" />
            <path d="M 0 16 Q 0 -1 0 -17" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'sunflower') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 25)">
            <circle cx="0" cy="0" r="12" fill="rgba(255, 209, 102, 0.35)" stroke="#F4A261" stroke-width="2" />
            <path d="M -12 0 Q -19 -8 -9 -13 M 12 0 Q 19 -8 9 -13 M -7 12 Q -12 20 0 16 M 7 12 Q 12 20 0 16" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
            <circle cx="0" cy="0" r="5.5" fill="#3D1E06" stroke="#FFD166" stroke-width="1.2" />
          </g>
        `;
      } else if (speciesKey === 'poppy') {
        stemD = `M 50 92 Q 52 60 48 34 Q 45 24 38 26`;
        budGroup = `
          <g class="plant-bud" transform="translate(37, 32)">
            <ellipse cx="0" cy="0" rx="7" ry="9" fill="rgba(230, 57, 70, 0.45)" stroke="#E63946" stroke-width="2" />
            <path d="M 0 -8 Q -3 0 0 8" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'bluebell') {
        stemD = `M 50 92 Q 48 62 50 38 Q 52 22 38 20`;
        budGroup = `
          <g class="plant-bud">
            <ellipse cx="38" cy="27" rx="4.5" ry="6.5" transform="rotate(24 38 27)" fill="rgba(67, 97, 238, 0.45)" stroke="#4361EE" stroke-width="1.8" />
            <ellipse cx="47" cy="36" rx="4" ry="6" transform="rotate(18 47 36)" fill="rgba(76, 201, 240, 0.4)" stroke="#4361EE" stroke-width="1.8" />
          </g>
        `;
      } else if (speciesKey === 'iris') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 26)">
            <path d="M -6 14 C -10 -4 0 -18 0 -22 C 0 -18 10 -4 6 14 Z" fill="rgba(114, 9, 183, 0.45)" stroke="#9D4EDD" stroke-width="2" />
            <path d="M -5 14 Q -9 22 0 20 Q 9 22 5 14" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'cornflower') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 30)">
            <path d="M -7 8 C -9 0 0 -4 0 -4 C 0 -4 9 0 7 8 C 5 14 -5 14 -7 8 Z" fill="#2B4C3F" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" />
            <path d="M -5 -2 L -7 -12 L -2 -9 L 0 -15 L 2 -9 L 7 -12 L 5 -2 Z" fill="#0077B6" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" />
          </g>
        `;
      } else if (speciesKey === 'calendula') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 28)">
            <circle cx="0" cy="0" r="10" fill="rgba(247, 127, 0, 0.45)" stroke="#F77F00" stroke-width="2" />
            <circle cx="0" cy="0" r="5" fill="#FCBF49" />
            <path d="M -9 6 Q 0 13 9 6" stroke="var(--chalk-mint)" stroke-width="1.8" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'daisy' || speciesKey === 'anemone') {
        budGroup = `
          <g class="plant-bud" transform="translate(50, 28)">
            <path d="M -7 8 C -12 -4 -5 -16 0 -18 C 5 -16 12 -4 7 8 Z" fill="var(--botanical-ivory)" stroke="var(--botanical-petal-stroke)" stroke-width="1.6" />
            <path d="M -7 8 Q 0 13 7 8" stroke="var(--chalk-mint)" stroke-width="2" fill="none" />
          </g>
        `;
      } else if (speciesKey === 'forget-me-not') {
        stemD = `M 50 92 Q 49 64 50 38 Q 52 24 60 26 Q 66 28 60 34`;
        budGroup = `
          <g class="plant-bud">
            <circle cx="52" cy="30" r="4" fill="#48CAE4" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <circle cx="60" cy="26" r="3.5" fill="#F4A6C1" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <circle cx="61" cy="33" r="3" fill="#48CAE4" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
          </g>
        `;
      }
      innerArtwork = `
        <path class="plant-soil-mound" d="M 20 92 Q 50 86 80 92" stroke="var(--botanical-outline)" stroke-width="1.6" fill="none" opacity="0.7" />
        <path class="plant-stem" d="${stemD}" stroke="var(--chalk-mint)" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <g class="plant-leaves">
          <path d="M 49 70 C 27 61 19 49 36 53 C 44 55 48 63 49 70 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          <path d="M 50 56 C 73 46 81 36 64 42 C 56 44 52 50 50 56 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
        </g>
        ${budGroup}
      `;
    } else {
      // STAGE 4: Full Bloom (Scaled cleanly inside viewBox 0 0 100 100 for larger presence)
      innerArtwork = `<g transform="translate(50, 94) scale(1.06) translate(-50, -94)">${this.renderIconFullBloom(speciesKey)}</g>`;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" class="flower-chalk-svg ${animClass}">
        ${innerArtwork}
      </svg>
    `;
  },

  renderIconFullBloom(speciesKey) {
    switch (speciesKey) {
      // 1. DAISY
      case 'daisy': {
        const petals = [];
        for (let i = 0; i < 16; i++) {
          const angle = i * 22.5;
          petals.push(`<ellipse cx="50" cy="20" rx="3" ry="9.5" transform="rotate(${angle} 50 35)" fill="var(--botanical-ivory)" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />`);
        }
        return `
          <path class="plant-stem" d="M 50 94 L 50 42" stroke="var(--chalk-mint)" stroke-width="2.8" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 50 74 C 30 67 24 79 35 85 C 42 87 48 80 50 75 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 50 58 C 70 51 76 63 65 69 C 58 71 52 64 50 59 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
          <g class="plant-petals">
            ${petals.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="35" r="8" fill="#FFD166" stroke="var(--botanical-petal-stroke)" stroke-width="1.5" />
            <circle cx="50" cy="35" r="4.6" fill="none" stroke="#9C6603" stroke-width="1.1" stroke-dasharray="2,1.2" />
          </g>
          <g class="plant-sparkles">
            <text x="20" y="22" font-family="'Kalam', cursive" font-size="11" fill="var(--chalk-amber)">✦</text>
            <text x="76" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 2. LAVENDER
      case 'lavender': {
        const tiers = [
          { y: 17, rx: 4.5, ry: 3.8, c: '#B388FF' },
          { y: 24, rx: 6.5, ry: 4.4, c: '#9D4EDD' },
          { y: 32, rx: 8.2, ry: 4.8, c: '#7B2CBF' },
          { y: 41, rx: 8.8, ry: 5.2, c: '#9D4EDD' },
          { y: 51, rx: 8, ry: 4.8, c: '#7B2CBF' }
        ];
        const spikeWhorls = tiers.map(t => `
          <g transform="translate(50, ${t.y})">
            <ellipse cx="-4.5" cy="0" rx="${t.rx * 0.52}" ry="${t.ry * 0.72}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" opacity="0.96" />
            <ellipse cx="4.5" cy="0" rx="${t.rx * 0.52}" ry="${t.ry * 0.72}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" opacity="0.96" />
            <ellipse cx="0" cy="-1.5" rx="${t.rx * 0.62}" ry="${t.ry * 0.72}" fill="${t.c}" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" opacity="0.96" />
          </g>
        `).join('\n');
        return `
          <path class="plant-stem" d="M 50 94 L 50 16" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <line x1="50" y1="81" x2="31" y2="73" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" />
            <line x1="50" y1="81" x2="69" y2="73" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" />
            <line x1="50" y1="67" x2="29" y2="58" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" />
            <line x1="50" y1="67" x2="71" y2="58" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" />
          </g>
          <g class="plant-petals">
            ${spikeWhorls}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="12" r="2" fill="var(--botanical-cream)" />
          </g>
          <g class="plant-sparkles">
            <text x="22" y="23" font-family="'Kalam', cursive" font-size="11" fill="#9D4EDD">✦</text>
            <text x="75" y="28" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 3. POPPY
      case 'poppy': {
        return `
          <path class="plant-stem" d="M 50 94 Q 53 66 50 38" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 50 72 Q 35 64 27 71 Q 30 60 23 55 Q 35 58 50 66" stroke="var(--chalk-mint)" stroke-width="1.9" fill="var(--botanical-leaf-fill)" />
            <path d="M 50 56 Q 65 48 73 55 Q 70 44 77 39 Q 65 42 50 50" stroke="var(--chalk-mint)" stroke-width="1.9" fill="var(--botanical-leaf-fill)" />
          </g>
          <g transform="translate(50, 34)">
            <g class="plant-petals">
              <path d="M 0 0 C -19 -6 -25 -24 0 -23 C 25 -24 19 -6 0 0 Z" fill="#E63946" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M 0 0 C -27 -8 -29 14 -10 17 C -2 12 0 5 0 0 Z" fill="#D90429" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M 0 0 C 27 -8 29 14 10 17 C 2 12 0 5 0 0 Z" fill="#D90429" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M 0 0 C -15 15 -9 22 0 22 C 9 22 15 15 0 0 Z" fill="#FF4D6D" opacity="0.94" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            </g>
            <g class="plant-bloom-core">
              <circle cx="0" cy="0" r="6.8" fill="#1D1E2C" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <circle cx="0" cy="0" r="10.2" fill="none" stroke="var(--botanical-cream)" stroke-width="1" stroke-dasharray="2,2" opacity="0.85" />
              <path d="M -3 -3 L 3 3 M -3 3 L 3 -3" stroke="var(--botanical-ivory)" stroke-width="0.9" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="20" y="21" font-family="'Kalam', cursive" font-size="11" fill="#E63946">✦</text>
            <text x="76" y="24" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 4. TULIP
      case 'tulip': {
        return `
          <path class="plant-stem" d="M 50 94 Q 48 66 50 42" stroke="var(--chalk-mint)" stroke-width="3.2" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 48 94 C 18 74 22 36 33 24 C 29 50 37 78 48 90 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 52 94 C 82 74 78 36 67 24 C 71 50 63 78 52 90 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
          </g>
          <g transform="translate(50, 38)">
            <g class="plant-petals">
              <path d="M -15 6 C -20 -12 -11 -29 0 -31 C 11 -29 20 -12 15 6 Z" fill="#F72585" opacity="0.92" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M -15 6 C -18 -9 -14 -24 -5 -28 C -2 -12 -3 0 0 6 Z" fill="#FF5C8A" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M 15 6 C 18 -9 14 -24 5 -28 C 2 -12 3 0 0 6 Z" fill="#FF5C8A" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
              <path d="M -8.5 6 C -9.5 -10 -4 -26 0 -29 C 4 -26 9.5 -10 8.5 6 Z" fill="#FF85A1" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            </g>
            <g class="plant-bloom-core">
              <path d="M 0 0 L 0 -13" stroke="var(--botanical-cream)" stroke-width="1.4" stroke-linecap="round" />
              <circle cx="0" cy="-13" r="1.8" fill="var(--chalk-amber)" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="20" y="20" font-family="'Kalam', cursive" font-size="11" fill="#F72585">✦</text>
            <text x="76" y="24" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 5. COSMOS
      case 'cosmos': {
        const petals = [];
        for (let i = 0; i < 8; i++) {
          const angle = i * 45;
          petals.push(`
            <g transform="rotate(${angle} 50 34)">
              <path d="M 45.5 29 C 42 20 44 14 50 12 C 56 14 58 20 54.5 29 Z" fill="#E07A5F" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="0.9" />
              <path d="M 47.5 13 L 48.8 10 L 50 12 L 51.2 10 L 52.5 13" stroke="var(--botanical-petal-stroke)" stroke-width="0.8" fill="none" />
            </g>
          `);
        }
        return `
          <path class="plant-stem" d="M 50 94 Q 49 68 50 40" stroke="var(--chalk-mint)" stroke-width="2.5" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 50 74 Q 36 70 27 61 M 38 70 L 33 56 M 33 66 L 28 74" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" fill="none" />
            <path d="M 50 60 Q 64 56 73 47 M 62 56 L 67 42 M 67 52 L 72 60" stroke="var(--chalk-mint)" stroke-width="1.6" stroke-linecap="round" fill="none" />
          </g>
          <g class="plant-petals">
            ${petals.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="34" r="6.2" fill="#4A2E1B" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            <circle cx="50" cy="34" r="3.4" fill="var(--chalk-amber)" stroke="var(--botanical-cream)" stroke-width="0.7" />
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="var(--chalk-amber)">✦</text>
            <text x="76" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 6. SUNFLOWER
      case 'sunflower': {
        const petals = [];
        for (let i = 0; i < 20; i++) {
          const angle = i * 18;
          petals.push(`<ellipse cx="50" cy="11" rx="3.7" ry="10" transform="rotate(${angle} 50 28)" fill="#FFD166" opacity="0.96" stroke="#D98B04" stroke-width="0.9" />`);
        }
        return `
          <path class="plant-stem" d="M 50 94 Q 48 60 50 34" stroke="var(--chalk-mint)" stroke-width="3.8" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 48 74 C 20 62 14 80 27 90 C 38 92 45 82 48 76 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 52 54 C 80 42 86 60 73 70 C 62 72 55 62 52 56 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="2" />
            <path d="M 47 75 L 26 83 M 53 55 L 74 63" stroke="var(--chalk-mint)" stroke-width="1" opacity="0.75" />
          </g>
          <g class="plant-petals">
            ${petals.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="28" r="10.8" fill="#2E1D0E" stroke="#D98B04" stroke-width="1.8" />
            <circle cx="50" cy="28" r="7.5" fill="none" stroke="var(--botanical-ivory)" stroke-width="1" stroke-dasharray="2,2" opacity="0.8" />
            <circle cx="50" cy="28" r="4.5" fill="none" stroke="#FFD166" stroke-width="1" stroke-dasharray="2,2" opacity="0.85" />
            <circle cx="50" cy="28" r="2.2" fill="var(--botanical-ivory)" />
          </g>
          <g class="plant-sparkles">
            <text x="19" y="19" font-family="'Kalam', cursive" font-size="12" fill="var(--chalk-amber)">✦</text>
            <text x="78" y="21" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 7. BLUEBELL
      case 'bluebell': {
        return `
          <path class="plant-stem" d="M 50 94 Q 48 64 50 40 Q 52 24 37 20" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 47 94 C 28 80 32 58 41 48" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" fill="none" />
            <path d="M 53 94 C 72 80 68 58 59 48" stroke="var(--chalk-mint)" stroke-width="2.1" stroke-linecap="round" fill="none" />
          </g>
          <g class="plant-petals">
            <g transform="translate(37, 20) rotate(30)">
              <path d="M 0 0 C -5 5 -7 13 -9 17 C -3 15 0 15 2 17 C 0 13 -2 5 0 0 Z" fill="#4361EE" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            </g>
            <g transform="translate(44, 28) rotate(22)">
              <path d="M 0 0 C -6 6 -8 15 -10 20 C -4 18 0 18 2 20 C 0 15 -2 6 0 0 Z" fill="#3A0CA3" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            </g>
            <g transform="translate(50, 42) rotate(15)">
              <path d="M 0 0 C -6 6 -8 16 -10 21 C -5 19 0 19 2 21 C 0 16 -3 6 0 0 Z" fill="#4361EE" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            </g>
            <g transform="translate(52, 56) rotate(10)">
              <path d="M 0 0 C -5 5 -7 14 -9 18 C -4 16 0 16 2 18 C 0 14 -2 5 0 0 Z" fill="#4CC9F0" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            </g>
          </g>
          <g class="plant-bloom-core">
            <circle cx="37" cy="20" r="2.2" fill="var(--botanical-cream)" />
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="#4361EE">✦</text>
            <text x="74" y="26" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 8. IRIS
      case 'iris': {
        return `
          <path class="plant-stem" d="M 50 94 L 50 38" stroke="var(--chalk-mint)" stroke-width="2.9" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 45 94 L 32 42 L 40 58 L 48 94 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 55 94 L 68 38 L 60 54 L 52 94 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
          <g transform="translate(50, 32)">
            <g class="plant-petals">
              <path d="M 0 -3 C -7 -12 -10 -27 0 -31 C 10 -27 7 -12 0 -3 Z" fill="#9D4EDD" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M -2 -3 C -15 -10 -19 -21 -10 -25 C -3 -17 0 -9 -2 -3 Z" fill="#7209B7" opacity="0.92" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M 2 -3 C 15 -10 19 -21 10 -25 C 3 -17 0 -9 2 -3 Z" fill="#7209B7" opacity="0.92" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
              <path d="M 0 0 C -12 5 -19 19 -13 25 C -6 21 -2 11 0 0 Z" fill="#560BAD" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" />
              <path d="M 0 0 C 12 5 19 19 13 25 C 6 21 2 11 0 0 Z" fill="#560BAD" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" />
              <path d="M 0 0 C -6 9 -7 23 0 28 C 7 23 6 9 0 0 Z" fill="#3F37C9" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1.1" />
            </g>
            <g class="plant-bloom-core">
              <path d="M 0 3 L 0 15" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round" />
              <path d="M -5 5 L -8 14" stroke="#FFD166" stroke-width="1.6" stroke-linecap="round" />
              <path d="M 5 5 L 8 14" stroke="#FFD166" stroke-width="1.6" stroke-linecap="round" />
              <circle cx="0" cy="0" r="3" fill="var(--botanical-ivory)" />
            </g>
          </g>
          <g class="plant-sparkles">
            <text x="20" y="19" font-family="'Kalam', cursive" font-size="11" fill="#9D4EDD">✦</text>
            <text x="76" y="23" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 9. FORGET-ME-NOT
      case 'forget-me-not': {
        const florets = [
          { x: 50, y: 24, r: 7 },
          { x: 37, y: 37, r: 6.2 },
          { x: 63, y: 35, r: 6.2 },
          { x: 41, y: 52, r: 5.6 },
          { x: 59, y: 50, r: 5.6 }
        ];
        const floretSVG = florets.map(f => {
          const petals = [];
          for (let i = 0; i < 5; i++) {
            const angle = i * 72;
            petals.push(`<ellipse cx="0" cy="-${f.r * 0.72}" rx="${f.r * 0.44}" ry="${f.r * 0.5}" transform="rotate(${angle} 0 0)" fill="#48CAE4" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" opacity="0.96" />`);
          }
          return `
            <g transform="translate(${f.x}, ${f.y})">
              ${petals.join('\n')}
              <circle cx="0" cy="0" r="${f.r * 0.28}" fill="#FFD166" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" />
              <circle cx="0" cy="0" r="${f.r * 0.12}" fill="#FFFFFF" />
            </g>
          `;
        }).join('\n');
        return `
          <path class="plant-stem" d="M 50 94 Q 49 60 50 24 M 50 68 Q 41 54 37 37 M 50 64 Q 59 52 63 35 M 46 72 Q 43 60 41 52 M 54 70 Q 57 60 59 50" stroke="var(--chalk-mint)" stroke-width="1.9" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 49 84 C 33 76 28 84 35 90 C 42 91 47 87 49 84 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
            <path d="M 51 80 C 67 72 72 80 65 86 C 58 87 53 83 51 80 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.8" />
          </g>
          <g class="plant-petals">
            ${floretSVG}
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="#2A9D8F">✦</text>
            <text x="74" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 10. CALENDULA
      case 'calendula': {
        const outerPetals = [];
        for (let i = 0; i < 18; i++) {
          const angle = i * 20;
          outerPetals.push(`<ellipse cx="50" cy="18" rx="2.9" ry="8.2" transform="rotate(${angle} 50 33)" fill="#F77F00" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" />`);
        }
        const innerPetals = [];
        for (let i = 0; i < 14; i++) {
          const angle = i * 25.7 + 10;
          innerPetals.push(`<ellipse cx="50" cy="23" rx="2.3" ry="5.8" transform="rotate(${angle} 50 33)" fill="#FCBF49" opacity="0.98" stroke="var(--botanical-petal-stroke)" stroke-width="0.5" />`);
        }
        return `
          <path class="plant-stem" d="M 50 94 Q 49 66 50 38" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 50 74 C 31 67 27 78 37 84 C 44 85 48 79 50 74 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 50 56 C 69 49 73 60 63 66 C 56 67 52 61 50 56 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
          <g class="plant-petals">
            ${outerPetals.join('\n')}
            ${innerPetals.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="33" r="5.8" fill="#7F260F" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <circle cx="50" cy="33" r="2.6" fill="#D62828" />
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="#F77F00">✦</text>
            <text x="75" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }

      // 11. CORNFLOWER
      case 'cornflower': {
        const florets = [];
        for (let i = 0; i < 12; i++) {
          const angle = i * 30;
          florets.push(`
            <g transform="rotate(${angle} 50 31)">
              <path d="M 50 31 L 46.8 17 L 47.8 11 L 50 14 L 52.2 11 L 53.2 17 Z" fill="#0077B6" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" />
            </g>
          `);
        }
        return `
          <path class="plant-stem" d="M 50 94 Q 49 66 50 36" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <line x1="50" y1="74" x2="31" y2="63" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
            <line x1="50" y1="56" x2="69" y2="47" stroke="var(--chalk-mint)" stroke-width="2" stroke-linecap="round" />
          </g>
          <g transform="translate(50, 31)">
            <path d="M -6.5 8 C -8.5 2 0 -1 0 -1 C 0 -1 8.5 2 6.5 8 C 5 13 -5 13 -6.5 8 Z" fill="#2B4C3F" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <path d="M -5 3 L 5 3 M -4 6 L 4 6" stroke="var(--botanical-petal-stroke)" stroke-width="0.7" opacity="0.75" />
          </g>
          <g class="plant-petals">
            ${florets.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="31" r="5.2" fill="#1D3557" stroke="var(--botanical-petal-stroke)" stroke-width="1" />
            <circle cx="50" cy="31" r="2.6" fill="#48CAE4" />
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="#0077B6">✦</text>
            <text x="75" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--botanical-cream)">✦</text>
          </g>
        `;
      }

      // 12. ANEMONE
      case 'anemone': {
        const petals = [];
        for (let i = 0; i < 6; i++) {
          const angle = i * 60;
          petals.push(`<ellipse cx="50" cy="20" rx="8.5" ry="11.5" transform="rotate(${angle} 50 33)" fill="var(--botanical-ivory)" opacity="0.96" stroke="var(--botanical-petal-stroke)" stroke-width="1" />`);
        }
        return `
          <path class="plant-stem" d="M 50 94 Q 49 66 50 38" stroke="var(--chalk-mint)" stroke-width="2.7" stroke-linecap="round" fill="none" />
          <g class="plant-leaves">
            <path d="M 49 74 C 35 68 30 77 37 83 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
            <path d="M 50 60 C 65 54 70 63 63 69 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.9" />
          </g>
          <g transform="translate(50, 44)">
            <path d="M 0 0 L -11 5 L -5 2 L -12 -2 L -5 -3 L 0 0" stroke="var(--chalk-mint)" stroke-width="1.5" fill="var(--botanical-leaf-fill)" />
            <path d="M 0 0 L 11 5 L 5 2 L 12 -2 L 5 -3 L 0 0" stroke="var(--chalk-mint)" stroke-width="1.5" fill="var(--botanical-leaf-fill)" />
          </g>
          <g class="plant-petals">
            ${petals.join('\n')}
          </g>
          <g class="plant-bloom-core">
            <circle cx="50" cy="33" r="10.2" fill="none" stroke="var(--botanical-petal-stroke)" stroke-width="0.9" stroke-dasharray="2,1.5" />
            <circle cx="50" cy="33" r="6.8" fill="#14171A" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            <circle cx="50" cy="33" r="2.6" fill="#5A189A" />
          </g>
          <g class="plant-sparkles">
            <text x="21" y="23" font-family="'Kalam', cursive" font-size="11" fill="var(--botanical-cream)">✦</text>
            <text x="75" y="25" font-family="'Kalam', cursive" font-size="10" fill="var(--chalk-amber)">✦</text>
          </g>
        `;
      }
    }
  }
};

const ChalkBotanicals = {
  renderRestingSeed(size = 36, animClass = '', day = 1, specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(specimenName, day);
    return BotanicalSpeciesLibrary.renderIconSVG(key, 0, size, animClass, day);
  },

  renderFirstSprout(size = 36, animClass = '', day = 1, specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(specimenName, day);
    return BotanicalSpeciesLibrary.renderIconSVG(key, 1, size, animClass, day);
  },

  renderBranchingStem(size = 38, animClass = '', day = 1, specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(specimenName, day);
    return BotanicalSpeciesLibrary.renderIconSVG(key, 2, size, animClass, day);
  },

  renderSwellingBud(size = 40, animClass = '', day = 1, specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(specimenName, day);
    return BotanicalSpeciesLibrary.renderIconSVG(key, 3, size, animClass, day);
  },

  renderFullBloom(size = 48, day = 1, animClass = '', specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(specimenName, day);
    return BotanicalSpeciesLibrary.renderIconSVG(key, 4, size, animClass, day);
  },

  getBotanicalSVG(stage, size = 36, day = 1, animClass = '', specimenName = '') {
    const key = BotanicalSpeciesLibrary.resolveSpeciesKey(
      specimenName || (typeof AppState !== 'undefined' && AppState?.gardenData?.[day]?.specimen) || (typeof BOTANICAL_SPECIMENS !== 'undefined' ? BOTANICAL_SPECIMENS[day - 1] : ''),
      day
    );
    return BotanicalSpeciesLibrary.renderIconSVG(key, stage, size, animClass, day);
  }
};


// ==========================================================================
// 1.0 CHALKFLOW BRAND IDENTITY (HAND-DRAWN SPROUT & REFINED LETTERING)
// ==========================================================================
const ChalkflowBrand = {
  // Compact sprout-only symbol (for sidebar compact, favicon, and maximized focus header)
  // Two leaves, upright center shoot, stem, and root base loop (no wide wavy line squeezed in)
  renderSproutIconSVG(size = 46, isDarkTile = false) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" class="chalkflow-sprout-icon" aria-label="Chalkflow Sprout Symbol" style="overflow:visible;">
        <defs>
          <radialGradient id="sproutHaloGrad" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stop-color="var(--logo-leaf-fill, #52B795)" stop-opacity="0.18" />
            <stop offset="45%" stop-color="var(--logo-chalk-stroke, #FAF8F5)" stop-opacity="0.04" />
            <stop offset="100%" stop-color="transparent" stop-opacity="0" />
          </radialGradient>
          <filter id="sproutChalkGrain" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.65" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        ${isDarkTile ? `
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" class="sprout-tile-bg" />
          <rect x="2" y="2" width="96" height="96" rx="22" ry="22" fill="url(#sproutHaloGrad)" />
        ` : ''}
        <g filter="url(#sproutChalkGrain)">
          <!-- Left Leaf (Angled up-left, organic soft green fill with chalk contour) -->
          <path d="M 48.5 54 C 44 45, 37 38, 22 42 C 20 48, 28 56, 47.5 56 Z" 
                class="chalk-leaf-fill" />
          <path d="M 48.5 54 C 44 45, 37 38, 22 42 C 20 48, 28 56, 47.5 56" 
                fill="none" class="chalk-leaf-stroke" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Right Leaf (Taller, longer, sweeping up-right with sharp pointed tip) -->
          <path d="M 50.5 53 C 58 40, 66 31, 80 26 C 82 35, 73 48, 51.5 55.5 Z" 
                class="chalk-leaf-fill" />
          <path d="M 50.5 53 C 58 40, 66 31, 80 26 C 82 35, 73 48, 51.5 55.5" 
                fill="none" class="chalk-leaf-stroke" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Slender Upright Bud / Center Shoot -->
          <path d="M 49.6 54 L 49.6 42" 
                class="chalk-bud-fill" stroke-width="3" stroke-linecap="round" />
          <path d="M 49.6 54 L 49.6 42" 
                class="chalk-bud-highlight" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />

          <!-- Vertical Stem -->
          <path d="M 49.5 54 L 49.5 76" 
                fill="none" class="chalk-stem-fill" stroke-width="3.4" stroke-linecap="round" />
          <path d="M 49.5 54 L 49.5 76" 
                fill="none" class="chalk-stem-highlight" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />

          <!-- Organic Stem Base Loop (From continuous hand-drawn illustration) -->
          <path d="M 49.5 76 C 49 81, 46 84, 43 82 C 40 79, 42 74, 48 74 C 54 74, 57 79, 54 83 C 51 86, 46 85, 43 81" 
                fill="none" class="chalk-baseline-stroke" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      </svg>
    `;
  },

  // Primary horizontal logo: Refined sprout on the left + "Chalkflow" written in authentic slender chalk
  renderPrimaryLogoSVG(width = 208, height = 48) {
    return `
      <svg width="${width}" height="${height}" viewBox="0 0 200 48" class="chalkflow-primary-logo" aria-label="Chalkflow Brand Logo" style="overflow:visible;">
        <defs>
          <!-- Authentic Slender Chalk Texture & Fine Powder Edge Filter -->
          <filter id="primaryLogoChalkFilter" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="chalkNoise" />
            <feDisplacementMap in="SourceGraphic" in2="chalkNoise" scale="0.75" xChannelSelector="R" yChannelSelector="G" result="displacedChalk" />
          </filter>
        </defs>

        <!-- Left Sprout (x: 2 to 50, y: 2 to 44) -->
        <g filter="url(#primaryLogoChalkFilter)">
          <!-- Left Leaf -->
          <path d="M 28 24 C 22 17, 16 13, 6 16 C 5 22, 12 28, 27 26 Z" 
                class="chalk-leaf-fill" />
          <path d="M 28 24 C 22 17, 16 13, 6 16 C 5 22, 12 28, 27 26" 
                fill="none" class="chalk-leaf-stroke" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Right Leaf -->
          <path d="M 30 23 C 36 13, 42 6, 54 3 C 56 10, 48 20, 31 25 Z" 
                class="chalk-leaf-fill" />
          <path d="M 30 23 C 36 13, 42 6, 54 3 C 56 10, 48 20, 31 25" 
                fill="none" class="chalk-leaf-stroke" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Center Shoot -->
          <path d="M 29.5 24 L 29.5 15" stroke="var(--logo-leaf-fill, #52B795)" stroke-width="2.4" stroke-linecap="round" />
          <path d="M 29.5 24 L 29.5 15" stroke="var(--logo-chalk-stroke, #FAF8F5)" stroke-width="1" stroke-linecap="round" opacity="0.85" />

          <!-- Stem -->
          <path d="M 29.5 24 L 29.5 37" stroke="var(--logo-leaf-fill, #52B795)" stroke-width="2.6" stroke-linecap="round" />
          <path d="M 29.5 24 L 29.5 37" stroke="var(--logo-chalk-stroke, #FAF8F5)" stroke-width="1" stroke-linecap="round" opacity="0.8" />

          <!-- Gentle Wavy Ground Line & Root Loop (Localized strictly under sprout, stops at x=48) -->
          <path d="M 3 36 C 9 34, 17 35, 25 36 C 28 37, 30 39, 28 41 C 26 43, 23 41, 24 37 C 25 34, 29 35, 33 36.5 C 37 38, 41 37, 43 33.5 C 44.5 30, 41.5 28.5, 40 31.5 C 39 34.5, 42.5 38, 48 37" 
                fill="none" class="chalk-baseline-stroke" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        </g>

        <!-- Chalkflow Hand-Written in Slender Authentic Chalk -->
        <g filter="url(#primaryLogoChalkFilter)">
          <!-- Powdery Chalk Dust Halo -->
          <text x="54" y="32" class="chalk-wordmark-dust chalk-font">Chalkflow</text>
          <!-- Main Slender Chalk Text -->
          <text x="54" y="32" class="chalk-wordmark-main chalk-font">Chalkflow</text>
        </g>
      </svg>
    `;
  }
};

const ChalkMeadowPanorama = {
  renderPlantStage(x, day, dayData, isToday, isFuture = false, animClass = '', animDelay = 0) {
    const stage = dayData ? (dayData.stage ?? 0) : 0;
    const rawSpecimen = dayData?.specimen || (typeof BOTANICAL_SPECIMENS !== 'undefined' ? BOTANICAL_SPECIMENS[day - 1] : '');
    const speciesKey = BotanicalSpeciesLibrary.resolveSpeciesKey(rawSpecimen, day);
    const plantArtwork = BotanicalSpeciesLibrary.renderMeadowPlant(speciesKey, stage, {
      isToday,
      isFuture,
      day,
      specimenName: rawSpecimen
    });

    const labelColor = isToday ? 'style="fill: var(--chalk-amber); font-weight:700;"' : (isFuture ? 'style="opacity: 0.55;"' : '');
    const underlineColor = isToday ? 'stroke="var(--chalk-amber)" stroke-width="2.2"' : (isFuture ? 'stroke="var(--border-chalk)" stroke-width="1.2" stroke-dasharray="3,2" opacity="0.45"' : 'stroke="var(--text-primary)" stroke-width="2" opacity="0.8"');
    const isBloom = stage === 4;
    const todayPedestal = isToday ? `
      <!-- Soft Amber Ground Highlight for Today's Specimen (highlighted wash, no circle) -->
      <ellipse cx="0" cy="220" rx="38" ry="8" fill="rgba(255, 209, 102, 0.16)" />
    ` : (isBloom ? `
      <!-- Soft Coral Bloom Pedestal for Completed Specimen -->
      <ellipse cx="0" cy="220" rx="32" ry="8" fill="rgba(255, 183, 178, 0.12)" />
    ` : '');

    const hotspotClasses = [
      'meadow-plant-hotspot',
      isToday ? 'is-today-plant' : '',
      isFuture ? 'is-future-plant' : '',
      isBloom ? 'is-bloom-plant' : '',
      animClass || ''
    ].filter(Boolean).join(' ');

    const delayStyle = animDelay ? `style="--plant-delay: ${animDelay.toFixed(2)}s;"` : '';

    return `
      <g class="meadow-day-column" transform="translate(${x}, 0)" data-day="${day}" id="meadow-day-${day}">
        <!-- Full-column click target hitbox -->
        <rect x="-45" y="10" width="90" height="245" fill="transparent" class="meadow-day-click-target" style="cursor: pointer;" />
        ${todayPedestal}
        <!-- Living Plant Specimen (anchored at soil line 0, 215 and gently enlarged for legibility) -->
        <g transform="translate(0, 215) scale(1.14) translate(0, -215)">
          <g class="${hotspotClasses}" ${delayStyle} id="plant-hotspot-d${day}">
            ${plantArtwork}
          </g>
        </g>
        <!-- Ground Day Number & Highlight (anchored, static) -->
        ${isToday ? `<rect x="-19" y="222" width="38" height="15" rx="4" fill="rgba(255, 209, 102, 0.22)" />` : ''}
        <text x="0" y="${isToday ? 234 : 238}" class="meadow-chalk-label" ${labelColor} text-anchor="middle">D${day}</text>
        <path d="M -16 ${isToday ? 241 : 244} Q 0 ${isToday ? 243 : 246} 16 ${isToday ? 241 : 244}" ${underlineColor} stroke-linecap="round" fill="none" />
      </g>
    `;
  },

  renderMeadow(container) {
    if (!container) return;

    const totalDays = GardenView ? GardenView.daysInMonth : (CurrentDateInfo ? CurrentDateInfo.daysInMonth : 30);
    const slotWidth = 110;
    const startX = 65;
    const totalWidth = startX * 2 + (totalDays - 1) * slotWidth;

    const meadowSlots = [];
    for (let day = 1; day <= totalDays; day++) {
      const x = startX + (day - 1) * slotWidth;
      meadowSlots.push({ day, x });
    }

    const monthGarden = getGardenDataForMonth(GardenView ? GardenView.monthKey : CurrentDateInfo.monthKey);

    const isFirstGardenEntrance = !hasVisitedGardenThisSession && (AppState.activeSurface === 'progress-garden' || !AppState.activeSurface);

    const plantsSVG = meadowSlots.map(slot => {
      const isToday = GardenView.isCurrentMonth && slot.day === TODAY_DAY_NUM;
      const isFuture = GardenView.isCurrentMonth && slot.day > TODAY_DAY_NUM;
      let dayData = monthGarden[slot.day];
      if (!dayData) {
        dayData = {
          specimen: BOTANICAL_SPECIMENS[slot.day - 1] || 'Autumn Wildflower',
          tasks: 0,
          planned: 0,
          focus: 0,
          stage: 0
        };
      } else if (isFuture && !dayData.isImported) {
        // Enforce stage 0 resting seed placeholder for future dates
        dayData = { ...dayData, stage: 0, tasks: 0, focus: 0 };
      }

      // Determine animation class and staggered delay
      let animClass = '';
      let animDelay = 0;

      if (isToday && activeStageEvolutionDay === slot.day && activeStageEvolutionClass) {
        // Active botanical stage evolution taking place right now!
        animClass = activeStageEvolutionClass;
        animDelay = 0;
      } else if (isFirstGardenEntrance) {
        // First visible visit to garden this session: staggered emergence centered around Today
        const distFromToday = Math.abs(slot.day - TODAY_DAY_NUM);
        animDelay = distFromToday <= 3 ? distFromToday * 0.15 : 0.45 + (distFromToday - 3) * 0.06;
        animClass = 'garden-entrance-anim';
      } else {
        // Gentle living wind sway
        animClass = 'is-wind-swaying';
        const distFromToday = Math.abs(slot.day - TODAY_DAY_NUM);
        animDelay = ((slot.day * 3) % 7) * 0.35;
      }

      return this.renderPlantStage(slot.x, slot.day, dayData, isToday, isFuture, animClass, animDelay);
    }).join('\n');

    // Generate organic ground tufts, clover trefoils, small fern curls, pebbles, and soft grass variation
    let sceneryTufts = '';
    for (let day = 1; day < totalDays; day++) {
      const midX = startX + (day - 1) * slotWidth + (slotWidth / 2);
      const bladeH = 11 + (day % 4) * 3;
      const swayOffset = (day % 2 === 0) ? 2 : -2;
      sceneryTufts += `
        <ellipse cx="${midX - 18}" cy="217.5" rx="4.2" ry="1.8" fill="var(--bg-surface)" stroke="var(--botanical-soil)" stroke-width="1" opacity="0.65" />
        <ellipse cx="${midX + 16}" cy="218" rx="2.5" ry="1.2" fill="none" stroke="var(--botanical-soil)" stroke-width="0.9" opacity="0.55" />
        <path d="M ${midX - 4} 215 Q ${midX - 6 + swayOffset} ${215 - bladeH} ${midX - 10} ${212 - bladeH} M ${midX} 215 Q ${midX + 1} ${213 - bladeH} ${midX + 4} ${210 - bladeH} M ${midX + 3} 215 Q ${midX + 7} ${215 - bladeH + 3} ${midX + 12} ${213 - bladeH + 2}" stroke="var(--chalk-mint)" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.72" />
      `;
      if (day % 3 === 0) {
        // Gentle three-leaf meadow clover accent
        sceneryTufts += `
          <g transform="translate(${midX + 24}, 215)" opacity="0.7">
            <line x1="0" y1="0" x2="0" y2="-8" stroke="var(--chalk-mint)" stroke-width="1.2" />
            <circle cx="-2.8" cy="-9" r="2.2" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1" />
            <circle cx="2.8" cy="-9" r="2.2" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1" />
            <circle cx="0" cy="-12" r="2.2" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1" />
          </g>
        `;
      }
    }

    // Soft distant horizon hill contour + drifting sunlit pollen motes
    const hillWaves = [];
    for (let hx = 0; hx <= totalWidth; hx += 220) {
      hillWaves.push(`Q ${hx + 110} 190 ${hx + 220} 215`);
    }
    const horizonContourPath = `M 0 215 ${hillWaves.join(' ')}`;

    let pollenMotes = '';
    for (let day = 1; day <= totalDays; day += 3) {
      const mx = startX + (day - 1) * slotWidth + 24;
      const my = 72 + ((day * 19) % 78);
      const delay = ((day % 5) * 0.9).toFixed(1);
      pollenMotes += `<circle class="meadow-pollen-mote" cx="${mx}" cy="${my}" r="1.8" fill="var(--chalk-amber)" style="animation-delay: ${delay}s;" />`;
    }

    // Sky fauna: high-contrast butterflies & bees gliding at intervals along the continuous month landscape
    let skyFauna = '';
    for (let day = 1; day <= totalDays; day += 4) {
      const fx = startX + (day - 1) * slotWidth + 45;
      if (day % 8 === 1) {
        skyFauna += `
          <g class="meadow-sky-butterfly" transform="translate(${fx}, 44)">
            <line x1="0" y1="-7" x2="0" y2="7" stroke="var(--botanical-outline)" stroke-width="1.6" stroke-linecap="round" />
            <path d="M 0 -2 C -11 -10 -15 2 -2 3 Z" fill="rgba(245, 199, 101, 0.42)" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            <path d="M 0 2 C -8 3 -10 10 -2 6 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.1" />
            <path d="M 0 -2 C 11 -10 15 2 2 3 Z" fill="rgba(245, 199, 101, 0.42)" stroke="var(--botanical-petal-stroke)" stroke-width="1.2" />
            <path d="M 0 2 C 8 3 10 10 2 6 Z" fill="var(--botanical-leaf-fill)" stroke="var(--chalk-mint)" stroke-width="1.1" />
          </g>
        `;
      } else {
        skyFauna += `
          <g class="meadow-sky-bee" transform="translate(${fx}, 40)">
            <ellipse cx="0" cy="0" rx="5.5" ry="3.8" fill="#FFD166" stroke="var(--botanical-outline)" stroke-width="1.1" />
            <line x1="-1.5" y1="-3.2" x2="-1.5" y2="3.2" stroke="#181A1D" stroke-width="1.1" />
            <line x1="2" y1="-3.2" x2="2" y2="3.2" stroke="#181A1D" stroke-width="1.1" />
            <ellipse cx="-1.5" cy="-5" rx="3.5" ry="2" transform="rotate(-25 -1.5 -5)" fill="var(--botanical-ivory)" opacity="0.85" stroke="var(--botanical-outline)" stroke-width="0.9" />
            <ellipse cx="2" cy="-5" rx="3.5" ry="2" transform="rotate(25 2 -5)" fill="var(--botanical-ivory)" opacity="0.85" stroke="var(--botanical-outline)" stroke-width="0.9" />
          </g>
        `;
      }
    }

    const svgHTML = `
      <svg viewBox="0 0 ${totalWidth} 320" class="meadow-panorama-svg" style="width:${totalWidth}px; min-width:${totalWidth}px; height:320px;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="chalk-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="meadowHorizonWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--chalk-mint)" stop-opacity="0.02" />
            <stop offset="100%" stop-color="var(--chalk-mint)" stop-opacity="0.11" />
          </linearGradient>
        </defs>

        <!-- Gently Undulating Distant Field Contour & Soft Horizon Atmosphere -->
        <g transform="translate(0, 36)">
          <path d="${horizonContourPath} L ${totalWidth} 225 L 0 225 Z" fill="url(#meadowHorizonWash)" opacity="0.55" />
          <path d="${horizonContourPath}" stroke="var(--border-chalk-dashed)" stroke-width="1.2" fill="none" opacity="0.45" />

          <!-- Ambient Drifting Pollen Motes -->
          ${pollenMotes}

          <!-- Continuous Shared Ground Horizon Line across all ${totalDays} Days -->
          <path d="M 0 215 L ${totalWidth} 215" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.72" />
          <path d="M 0 220 L ${totalWidth} 220" stroke="var(--border-chalk)" stroke-width="1.2" stroke-dasharray="6,4" fill="none" opacity="0.55" />

          <!-- Meadow Grass Tufts, Clovers & Pebbles along Horizon -->
          ${sceneryTufts}

          <!-- Sky Fauna (Butterflies & Bees) -->
          ${skyFauna}

          <!-- Dynamic Botanical Plants (Full Month Days 1 to ${totalDays}) -->
          ${plantsSVG}
        </g>
      </svg>
    `;

    container.innerHTML = svgHTML;

    if (isFirstGardenEntrance) {
      setTimeout(() => {
        hasVisitedGardenThisSession = true;
        const entranceHotspots = container.querySelectorAll('.garden-entrance-anim');
        entranceHotspots.forEach((el, idx) => {
          el.classList.remove('garden-entrance-anim');
          el.classList.add('is-wind-swaying');
          el.style.setProperty('--sway-delay', `${((idx * 3) % 7) * 0.35}s`);
        });
      }, 3400);
    }

    // Attach click listeners to all active specimen day columns & hotspots
    meadowSlots.forEach(slot => {
      const dayCol = container.querySelector(`#meadow-day-${slot.day}`);
      const hotspot = container.querySelector(`#plant-hotspot-d${slot.day}`);
      const clickTarget = dayCol || hotspot;
      if (clickTarget) {
        clickTarget.addEventListener('click', (e) => {
          if (container.dataset.hasDragged === 'true') return;
          e.stopPropagation();
          AudioEngine.playChalkScratch();
          emitDustParticles((hotspot || clickTarget).getBoundingClientRect());
          
          const isToday = GardenView.isCurrentMonth && slot.day === TODAY_DAY_NUM;
          const isFuture = GardenView.isCurrentMonth && slot.day > TODAY_DAY_NUM;
          let dayData = monthGarden[slot.day];
          if (!dayData) {
            dayData = {
              specimen: BOTANICAL_SPECIMENS[slot.day - 1] || 'Autumn Wildflower',
              tasks: 0,
              planned: 0,
              focus: 0,
              stage: 0
            };
          } else if (isFuture && !dayData.isImported) {
            dayData = { ...dayData, stage: 0, tasks: 0, focus: 0 };
          }
          openGardenDayModal(slot.day, dayData, GROWTH_STAGE_NAMES[dayData.stage || 0]);
        });
      }
    });
  }
};

// ==========================================================================
// 2. DATA STATE & LOCAL STORAGE PERSISTENCE
// ==========================================================================
function getLocalDateInfo() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = `${year}-${month}-${day}`;
  const dayNum = now.getDate();
  const daysInMonth = new Date(year, now.getMonth() + 1, 0).getDate();

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const tomYear = tomorrow.getFullYear();
  const tomMonth = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const tomDay = String(tomorrow.getDate()).padStart(2, '0');
  const tomorrowStr = `${tomYear}-${tomMonth}-${tomDay}`;

  const dayAfterTomorrow = new Date(now);
  dayAfterTomorrow.setDate(now.getDate() + 2);
  const datYear = dayAfterTomorrow.getFullYear();
  const datMonth = String(dayAfterTomorrow.getMonth() + 1).padStart(2, '0');
  const datDay = String(dayAfterTomorrow.getDate()).padStart(2, '0');
  const dayAfterTomorrowStr = `${datYear}-${datMonth}-${datDay}`;

  const endOfWeek = new Date(now);
  const dayOfWeek = now.getDay();
  const daysUntilSunday = dayOfWeek === 0 ? 0 : (7 - dayOfWeek);
  endOfWeek.setDate(now.getDate() + daysUntilSunday);
  const eowYear = endOfWeek.getFullYear();
  const eowMonth = String(endOfWeek.getMonth() + 1).padStart(2, '0');
  const eowDay = String(endOfWeek.getDate()).padStart(2, '0');
  const endOfWeekStr = `${eowYear}-${eowMonth}-${eowDay}`;

  // Next week calculations (starts day after endOfWeek, ends 7 days later)
  const nextWeekStart = new Date(endOfWeek);
  nextWeekStart.setDate(endOfWeek.getDate() + 1);
  const nwsYear = nextWeekStart.getFullYear();
  const nwsMonth = String(nextWeekStart.getMonth() + 1).padStart(2, '0');
  const nwsDay = String(nextWeekStart.getDate()).padStart(2, '0');
  const nextWeekStartStr = `${nwsYear}-${nwsMonth}-${nwsDay}`;

  const endOfNextWeek = new Date(endOfWeek);
  endOfNextWeek.setDate(endOfWeek.getDate() + 7);
  const eonwYear = endOfNextWeek.getFullYear();
  const eonwMonth = String(endOfNextWeek.getMonth() + 1).padStart(2, '0');
  const eonwDay = String(endOfNextWeek.getDate()).padStart(2, '0');
  const endOfNextWeekStr = `${eonwYear}-${eonwMonth}-${eonwDay}`;

  const nextWeekSample = new Date(nextWeekStart);
  nextWeekSample.setDate(nextWeekStart.getDate() + 2);
  const nextWeekSampleStr = `${nextWeekSample.getFullYear()}-${String(nextWeekSample.getMonth() + 1).padStart(2, '0')}-${String(nextWeekSample.getDate()).padStart(2, '0')}`;

  const laterSample = new Date(now);
  laterSample.setDate(now.getDate() + 18);
  const laterSampleStr = `${laterSample.getFullYear()}-${String(laterSample.getMonth() + 1).padStart(2, '0')}-${String(laterSample.getDate()).padStart(2, '0')}`;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const friendlyStr = now.toLocaleDateString('en-US', options);
  const monthName = now.toLocaleDateString('en-US', { month: 'long' });

  return {
    dateStr,
    dayNum,
    daysInMonth,
    tomorrowStr,
    dayAfterTomorrowStr,
    endOfWeekStr,
    nextWeekStartStr,
    endOfNextWeekStr,
    nextWeekSampleStr,
    laterSampleStr,
    friendlyStr,
    monthName,
    monthNum: now.getMonth() + 1,
    monthKey: `${year}-${month}`,
    year
  };
}

let CurrentDateInfo = getLocalDateInfo();
let TODAY_DATE = CurrentDateInfo.dateStr;
let TOMORROW_DATE = CurrentDateInfo.tomorrowStr;
let DAY_AFTER_TOMORROW_DATE = CurrentDateInfo.dayAfterTomorrowStr;
let THIS_WEEK_END_DATE = CurrentDateInfo.endOfWeekStr;
let NEXT_WEEK_START_DATE = CurrentDateInfo.nextWeekStartStr;
let NEXT_WEEK_END_DATE = CurrentDateInfo.endOfNextWeekStr;
let TODAY_DAY_NUM = CurrentDateInfo.dayNum;
let isSystemInitializing = true;
let hasVisitedGardenThisSession = false;
let activeStageEvolutionDay = null;
let activeStageEvolutionClass = '';

let GardenView = {
  year: CurrentDateInfo.year,
  month: CurrentDateInfo.monthNum,
  get monthKey() {
    return `${this.year}-${String(this.month).padStart(2, '0')}`;
  },
  get isCurrentMonth() {
    return this.year === CurrentDateInfo.year && this.month === CurrentDateInfo.monthNum;
  },
  get daysInMonth() {
    return new Date(this.year, this.month, 0).getDate();
  },
  get monthName() {
    return new Date(this.year, this.month - 1, 1).toLocaleDateString('en-US', { month: 'long' });
  }
};

const OCTOBER_2026_HISTORICAL_GARDEN = {
  1: { specimen: 'Sunburst Cosmos', tasks: 5, planned: 5, focus: 110, stage: 4 },
  2: { specimen: 'Purple Wild Aster', tasks: 4, planned: 4, focus: 85, stage: 4 },
  3: { specimen: 'Dormant Soil', tasks: 0, planned: 0, focus: 0, stage: 0 },
  4: { specimen: 'White Coneflower', tasks: 6, planned: 6, focus: 120, stage: 4 },
  5: { specimen: 'Golden Rudbeckia', tasks: 5, planned: 5, focus: 95, stage: 4 },
  6: { specimen: 'Heather Blossom', tasks: 3, planned: 4, focus: 55, stage: 2 },
  7: { specimen: 'Autumn Terracotta', tasks: 5, planned: 5, focus: 100, stage: 4 },
  8: { specimen: 'Meadow Daisy', tasks: 4, planned: 4, focus: 90, stage: 4 },
  9: { specimen: 'Winter Jasmine', tasks: 5, planned: 5, focus: 105, stage: 4 },
  10: { specimen: 'Forget-Me-Not', tasks: 0, planned: 0, focus: 0, stage: 0 },
  11: { specimen: 'Wild Poppy', tasks: 6, planned: 6, focus: 115, stage: 4 },
  12: { specimen: 'Lavender Sprig', tasks: 4, planned: 5, focus: 75, stage: 3 },
  13: { specimen: 'Chamomile', tasks: 5, planned: 5, focus: 90, stage: 4 },
  14: { specimen: 'Coneflower', tasks: 5, planned: 5, focus: 100, stage: 4 },
  15: { specimen: 'Sunburst Dahlia', tasks: 1, planned: 3, focus: 45, stage: 1 }
};

function getGardenDataForMonth(monthKey) {
  if (monthKey === CurrentDateInfo.monthKey) {
    return AppState.gardenData || {};
  }
  if (AppState && AppState.monthlyGardens && AppState.monthlyGardens[monthKey]) {
    return AppState.monthlyGardens[monthKey];
  }
  if (monthKey === '2026-10') {
    return OCTOBER_2026_HISTORICAL_GARDEN;
  }
  return {};
}

function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const GROWTH_STAGE_NAMES = ['Resting Seed', 'The Sprout', 'Branching Stem', 'Swelling Bud', 'Full Bloom'];

const BOTANICAL_SPECIMENS = [
  'Sunburst Cosmos', 'Blue Cornflower', 'Velvet Iris', 'English Daisy', 'Golden Sunflower',
  'Wild Lavender', 'Sunset Calendula', 'Scarlet Poppy', 'Woodland Bluebell', 'Sky Forget-Me-Not',
  'Crimson Tulip', 'French Anemone', 'Chamomile Daisy', 'Royal Iris', 'Giant Sunflower',
  'Highland Lavender', 'Coral Cosmos', 'Fringed Cornflower', 'Golden Calendula', 'Flanders Poppy',
  'Spring Bluebell', 'Alpine Forget-Me-Not', 'Dutch Tulip', 'White Anemone', 'Meadow Daisy',
  'Purple Iris', 'Autumn Sunflower', 'Fragrant Lavender', 'Amber Cosmos', 'Cornflower Blue', 'Garden Tulip'
];
const BOTANICAL_SPECIMENS_OCTOBER = BOTANICAL_SPECIMENS;

const STORAGE_KEY = 'chalkflow_state_v8';

function processDateCarryOvers(tasks) {
  if (!Array.isArray(tasks)) return [];
  const seenIds = new Set();
  const deduplicated = [];

  tasks.forEach(task => {
    if (!task || typeof task !== 'object') return;
    if (!task.id) {
      task.id = `task-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    }
    // Prevent duplicate tasks by id
    if (seenIds.has(task.id)) return;
    seenIds.add(task.id);

    // Carry over past uncompleted tasks to today
    if (task.targetDate < TODAY_DATE && task.status !== 'COMPLETED') {
      task.targetDate = TODAY_DATE;
      task.isCarriedOver = true;
    }

    deduplicated.push(task);
  });

  return deduplicated;
}

function getScheduledTasksForDate(dateStr) {
  if (!AppState || !AppState.tasks || !Array.isArray(AppState.tasks)) return [];
  const seenIds = new Set();
  return AppState.tasks.filter(t => {
    if (!t || typeof t !== 'object' || !t.id) return false;
    if (seenIds.has(t.id)) return false;
    seenIds.add(t.id);
    return t.targetDate === dateStr;
  });
}

function buildInitialGardenData(todayDay) {
  const data = {};
  const samplePast = [
    { specimen: 'Sunburst Cosmos', tasks: 5, planned: 5, focus: 110, stage: 4 },
    { specimen: 'Purple Wild Aster', tasks: 4, planned: 4, focus: 85, stage: 4 },
    { specimen: 'White Coneflower', tasks: 4, planned: 5, focus: 75, stage: 3 },
    { specimen: 'Golden Rudbeckia', tasks: 5, planned: 5, focus: 95, stage: 4 },
    { specimen: 'Heather Blossom', tasks: 3, planned: 4, focus: 55, stage: 2 },
    { specimen: 'Autumn Terracotta', tasks: 5, planned: 5, focus: 100, stage: 4 },
    { specimen: 'Meadow Daisy', tasks: 4, planned: 4, focus: 90, stage: 4 },
    { specimen: 'Winter Jasmine', tasks: 5, planned: 5, focus: 105, stage: 4 }
  ];

  for (let d = 1; d <= 31; d++) {
    if (d < todayDay) {
      const s = samplePast[(d - 1) % samplePast.length];
      data[d] = {
        specimen: BOTANICAL_SPECIMENS[d - 1] || s.specimen,
        tasks: s.tasks,
        planned: s.planned,
        focus: s.focus,
        stage: s.stage
      };
    } else if (d === todayDay) {
      data[d] = {
        specimen: BOTANICAL_SPECIMENS[todayDay - 1] || 'Sunburst Dahlia',
        tasks: 1,
        planned: 3,
        focus: 0,
        stage: 1
      };
    } else {
      // Future dates: Resting seeds, empty plots (never bloomed or completed)
      data[d] = {
        specimen: BOTANICAL_SPECIMENS[d - 1] || 'Autumn Wildflower',
        tasks: 0,
        planned: 0,
        focus: 0,
        stage: 0
      };
    }
  }
  return data;
}

const DEFAULT_STATE = {
  theme: 'theme-parchment-cream',
  activeSurface: 'dashboard',
  userName: 'Shouryaa',
  completedCollapsed: false,
  upcomingViewMode: 'list',
  recentlyErasedTasks: [],
  tasks: [
    // Today's Slate Tasks
    {
      id: 'task-1',
      title: 'Review weekly project priorities & outline next milestones',
      priority: 'HIGH',
      category: 'ACADEMIC',
      estTime: 45,
      targetDate: TODAY_DATE,
      status: 'TODO',
      isCarriedOver: true,
      subtasks: [
        { id: 'sub-1-1', title: 'Audit active action items and deadlines', completed: true },
        { id: 'sub-1-2', title: 'Confirm top three outcomes for the day', completed: false }
      ],
      isExpanded: false
    },
    {
      id: 'task-2',
      title: 'Draft follow-up notes & share key decisions with the team',
      priority: 'MEDIUM',
      category: 'CREATIVE',
      estTime: 30,
      targetDate: TODAY_DATE,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [],
      isExpanded: false
    },
    {
      id: 'task-3',
      title: 'Clear inbox & tidy workspace desk setup',
      priority: 'LOW',
      category: 'WELLNESS',
      estTime: 20,
      targetDate: TODAY_DATE,
      status: 'COMPLETED',
      isCarriedOver: false,
      subtasks: [],
      isExpanded: false
    },
    // Upcoming Tasks for Tomorrow
    {
      id: 'task-4',
      title: 'Prepare presentation slides & talking points for kickoff',
      priority: 'HIGH',
      category: 'ACADEMIC',
      estTime: 60,
      targetDate: TOMORROW_DATE,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [
        { id: 'sub-4-1', title: 'Finalize headline metrics & visual examples', completed: true },
        { id: 'sub-4-2', title: 'Refine timeline slide and next steps', completed: false },
        { id: 'sub-4-3', title: 'Run through pacing once aloud', completed: false }
      ],
      isExpanded: false
    },
    {
      id: 'task-tomorrow-2',
      title: 'Compile quarterly budget & resource checklist',
      priority: 'HIGH',
      category: 'ACADEMIC',
      estTime: 45,
      targetDate: TOMORROW_DATE,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [],
      isExpanded: false
    },
    {
      id: 'task-tomorrow-3',
      title: 'Refine creative moodboard & visual inspiration archive',
      priority: 'MEDIUM',
      category: 'CREATIVE',
      estTime: 40,
      targetDate: TOMORROW_DATE,
      status: 'TODO',
      subtasks: [],
      isExpanded: false
    },
    {
      id: 'task-tomorrow-4',
      title: 'Feedback & alignment check-in on upcoming launch',
      priority: 'LOW',
      category: 'ACADEMIC',
      estTime: 30,
      targetDate: TOMORROW_DATE,
      status: 'TODO',
      subtasks: [],
      isExpanded: false
    },
    // Later This Week
    {
      id: 'task-5',
      title: 'Read two chapters of current non-fiction book',
      priority: 'MEDIUM',
      category: 'ACADEMIC',
      estTime: 30,
      targetDate: THIS_WEEK_END_DATE,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [],
      isExpanded: false
    },
    {
      id: 'task-week-2',
      title: 'Restock notebooks, pens & desk supplies',
      priority: 'LOW',
      category: 'CREATIVE',
      estTime: 25,
      targetDate: THIS_WEEK_END_DATE,
      status: 'TODO',
      subtasks: [],
      isExpanded: false
    },
    // Next Week
    {
      id: 'task-next-week-1',
      title: 'Quarterly goals review & milestone planning session',
      priority: 'HIGH',
      category: 'ACADEMIC',
      estTime: 90,
      targetDate: CurrentDateInfo.nextWeekSampleStr,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [
        { id: 'sub-nw-1', title: 'Summarize wins and lessons learned', completed: false },
        { id: 'sub-nw-2', title: 'Map key focus blocks for next month', completed: false }
      ],
      isExpanded: false
    },
    // Later (Beyond Next Week)
    {
      id: 'task-later-1',
      title: 'Personal portfolio refresh & archive cleanup',
      priority: 'MEDIUM',
      category: 'CREATIVE',
      estTime: 60,
      targetDate: CurrentDateInfo.laterSampleStr,
      status: 'TODO',
      isCarriedOver: false,
      subtasks: [],
      isExpanded: false
    }
  ],
  habitResetVersion: 2,
  lastHabitDate: TODAY_DATE,
  habits: [
    { id: 'h-1', name: 'Drink 4 Liters Water', icon: '💧', type: 'COUNTER', current: 0, target: 4, unit: 'L', completions: Math.min(13, TODAY_DAY_NUM) },
    { id: 'h-2', name: '30 Mins Focused Reading', icon: '📖', type: 'COUNTER', current: 0, target: 30, unit: 'm', completions: Math.min(12, TODAY_DAY_NUM) },
    { id: 'h-3', name: 'Morning Creative Warm-Up', icon: '🎨', type: 'CHECK', current: 0, target: 1, unit: '', completions: Math.min(11, TODAY_DAY_NUM) },
    { id: 'h-4', name: 'Evening Walk / Rest', icon: '🌿', type: 'CHECK', current: 0, target: 1, unit: '', completions: Math.min(12, TODAY_DAY_NUM) }
  ],
  focusTimeLoggedToday: 0,
  completedFocusSessionsToday: 0,
  focusSessions: [],
  focusBackground: 'classic-chalkboard',
  focusAnimationMode: 'subtle',
  habitHistory: {},
  soundPrefs: {
    interfaceEnabled: false,
    interfaceVolume: 0.45,
    ambientMuted: false,
    ambientVolume: 0.5,
    ambientSound: 'rain',
    chimeEnabled: true,
    chimeVolume: 0.6
  },
  gardenData: buildInitialGardenData(TODAY_DAY_NUM),
  monthlyGardens: {
    '2026-10': OCTOBER_2026_HISTORICAL_GARDEN,
    [CurrentDateInfo.monthKey]: buildInitialGardenData(TODAY_DAY_NUM)
  }
};

function sanitizeFocusAndGrowthData(state) {
  // 1. Safety backup of raw localStorage before any mutation
  try {
    const rawSaved = localStorage.getItem(STORAGE_KEY);
    if (rawSaved && !localStorage.getItem('chalkflow_backup_before_focus_fix')) {
      localStorage.setItem('chalkflow_backup_before_focus_fix', rawSaved);
    }
  } catch (e) {
    console.warn('Focus fix backup warning:', e);
  }

  // 2. Ensure genuine focusSessions array exists
  if (!Array.isArray(state.focusSessions)) {
    state.focusSessions = [];
  }

  // Ensure completedFocusSessionsToday is initialized
  if (typeof state.completedFocusSessionsToday !== 'number') {
    state.completedFocusSessionsToday = (state.gardenData && state.gardenData[TODAY_DAY_NUM] && state.gardenData[TODAY_DAY_NUM].completedSessions) || 0;
  }

  // 3. Compute genuine focus minutes earned today from recorded sessions
  const genuineTodaySessions = state.focusSessions.filter(s => s && s.date === TODAY_DATE);
  const genuineTodayMins = genuineTodaySessions.reduce((sum, s) => sum + (Number(s.durationMins) || 0), 0);

  // If there are no genuine recorded sessions, the 45m was purely demonstration seed data.
  // Safely reset it to 0 genuine minutes without modifying genuine tasks or habits.
  if (state.focusSessions.length === 0) {
    state.focusTimeLoggedToday = 0;
  } else {
    state.focusTimeLoggedToday = genuineTodayMins;
  }

  // 4. Synchronize today's gardenData focus & planned task count
  if (state.gardenData && state.gardenData[TODAY_DAY_NUM]) {
    delete state.gardenData[TODAY_DAY_NUM].highestPlannedCount;
    state.gardenData[TODAY_DAY_NUM].focus = state.focusTimeLoggedToday;
    state.gardenData[TODAY_DAY_NUM].completedSessions = state.completedFocusSessionsToday;

    // Strict Full Bloom check:
    // Full bloom strictly requires BOTH 100% planned daily tasks completed AND >= 45m genuine focus recorded today.
    // If either condition is not met, cap at Stage 3.
    const todayTasks = (state.tasks || []).filter(t => t && t.targetDate === TODAY_DATE);
    const dayGarden = state.gardenData[TODAY_DAY_NUM];
    const erasedCount = (dayGarden && dayGarden.erasedTasksCount) || 0;
    const completedTasksCount = todayTasks.filter(t => t.status === 'COMPLETED').length + erasedCount;
    const plannedTasksCount = todayTasks.length + erasedCount;
    const allTasksDone = plannedTasksCount > 0 && completedTasksCount >= plannedTasksCount;

    if (dayGarden.stage === 4 || dayGarden.highestEarnedStage === 4) {
      if (!allTasksDone || state.focusTimeLoggedToday < 45) {
        dayGarden.stage = Math.min(3, dayGarden.stage || 3);
        dayGarden.highestEarnedStage = Math.min(3, dayGarden.highestEarnedStage || 3);
      }
    }
  }

  if (state.monthlyGardens && state.monthlyGardens[CurrentDateInfo.monthKey]) {
    state.monthlyGardens[CurrentDateInfo.monthKey] = state.gardenData;
  }
}

function ensureSoundPrefs(state) {
  if (!state) return;
  const defaults = {
    interfaceEnabled: false,
    interfaceVolume: 0.45,
    ambientMuted: false,
    ambientVolume: 0.5,
    ambientSound: 'rain',
    chimeEnabled: true,
    chimeVolume: 0.6
  };
  const sp = state.soundPrefs || {};
  state.soundPrefs = {
    interfaceEnabled: typeof sp.interfaceEnabled === 'boolean' ? sp.interfaceEnabled : defaults.interfaceEnabled,
    interfaceVolume: Number.isFinite(Number(sp.interfaceVolume)) ? Math.min(1, Math.max(0, Number(sp.interfaceVolume))) : defaults.interfaceVolume,
    ambientMuted: typeof sp.ambientMuted === 'boolean' ? sp.ambientMuted : defaults.ambientMuted,
    ambientVolume: Number.isFinite(Number(sp.ambientVolume)) ? Math.min(1, Math.max(0, Number(sp.ambientVolume))) : defaults.ambientVolume,
    ambientSound: typeof sp.ambientSound === 'string' ? sp.ambientSound : defaults.ambientSound,
    chimeEnabled: typeof sp.chimeEnabled === 'boolean' ? sp.chimeEnabled : defaults.chimeEnabled,
    chimeVolume: Number.isFinite(Number(sp.chimeVolume)) ? Math.min(1, Math.max(0, Number(sp.chimeVolume))) : defaults.chimeVolume
  };
}

let AppState = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.userName) parsed.userName = 'Shouryaa';
      if (!parsed.gardenData) parsed.gardenData = {};
      if (!parsed.monthlyGardens) parsed.monthlyGardens = {};
      if (!parsed.habitHistory) parsed.habitHistory = {};
      checkAndPerformDailyHabitReset(parsed);
      ensureHabitHistoryInitialized(parsed);
      
      // Ensure historical October 2026 garden is available for previous month navigation
      if (!parsed.monthlyGardens['2026-10']) {
        parsed.monthlyGardens['2026-10'] = OCTOBER_2026_HISTORICAL_GARDEN;
      }

      // Preserve all existing historical garden data
      parsed.gardenData = { ...DEFAULT_STATE.gardenData, ...parsed.gardenData };
      if (!parsed.gardenData[TODAY_DAY_NUM]) {
        parsed.gardenData[TODAY_DAY_NUM] = {
          specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
          tasks: 0,
          planned: 0,
          focus: 0,
          stage: 0
        };
      }
      
      // Sanitize future dates: Ensure days > TODAY_DAY_NUM never display completed or bloomed flowers
      // unless legitimately imported data is present
      for (let d = TODAY_DAY_NUM + 1; d <= 31; d++) {
        if (!parsed.gardenData[d]) {
          parsed.gardenData[d] = {
            specimen: BOTANICAL_SPECIMENS[d - 1] || 'Autumn Wildflower',
            tasks: 0,
            planned: 0,
            focus: 0,
            stage: 0
          };
        } else if (!parsed.gardenData[d].isImported) {
          parsed.gardenData[d].stage = 0;
          parsed.gardenData[d].tasks = 0;
          parsed.gardenData[d].focus = 0;
        }
      }

      parsed.monthlyGardens[CurrentDateInfo.monthKey] = parsed.gardenData;

      parsed.tasks = processDateCarryOvers(parsed.tasks || DEFAULT_STATE.tasks);
      if (!Array.isArray(parsed.recentlyErasedTasks)) {
        parsed.recentlyErasedTasks = [];
      }
      parsed.completedCollapsed = Boolean(parsed.completedCollapsed);
      parsed.upcomingViewMode = parsed.upcomingViewMode === 'week' ? 'week' : 'list';
      if (parsed.gardenData && parsed.gardenData[TODAY_DAY_NUM]) {
        delete parsed.gardenData[TODAY_DAY_NUM].highestPlannedCount;
        const todaySched = (parsed.tasks || []).filter(t => t && t.targetDate === TODAY_DATE);
        parsed.gardenData[TODAY_DAY_NUM].planned = todaySched.length + (parsed.gardenData[TODAY_DAY_NUM].erasedTasksCount || 0);
      }
      sanitizeFocusAndGrowthData(parsed);
      ensureSoundPrefs(parsed);
      const VALID_BG_KEYS = ['classic-chalkboard', 'rainy-window', 'forest-retreat', 'still-waters', 'quiet-library', 'quiet-journal'];
      if (!VALID_BG_KEYS.includes(parsed.focusBackground)) {
        parsed.focusBackground = 'classic-chalkboard';
      }
      const VALID_ANIM_MODES = ['static', 'subtle', 'immersive'];
      if (!VALID_ANIM_MODES.includes(parsed.focusAnimationMode)) {
        parsed.focusAnimationMode = 'subtle';
      }
      return parsed;
    }
    const oldSaved = localStorage.getItem('chalkflow_state_v7') || localStorage.getItem('chalkflow_state_v6');
    if (oldSaved) {
      const oldState = JSON.parse(oldSaved);
      const migrated = { ...DEFAULT_STATE };
      if (oldState.theme) migrated.theme = oldState.theme;
      if (oldState.tasks) migrated.tasks = processDateCarryOvers(oldState.tasks);
      if (oldState.habits) migrated.habits = oldState.habits;
      if (oldState.userName) migrated.userName = oldState.userName;
      if (oldState.focusTimeLoggedToday !== undefined) migrated.focusTimeLoggedToday = oldState.focusTimeLoggedToday;
      migrated.gardenData = { ...DEFAULT_STATE.gardenData, ...(oldState.gardenData || {}) };
      migrated.monthlyGardens = {
        '2026-10': OCTOBER_2026_HISTORICAL_GARDEN,
        [CurrentDateInfo.monthKey]: migrated.gardenData
      };
      if (!migrated.gardenData[TODAY_DAY_NUM]) {
        migrated.gardenData[TODAY_DAY_NUM] = {
          specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
          tasks: 0,
          planned: 0,
          focus: 0,
          stage: 0
        };
      }
      for (let d = TODAY_DAY_NUM + 1; d <= 31; d++) {
        if (!migrated.gardenData[d]) {
          migrated.gardenData[d] = {
            specimen: BOTANICAL_SPECIMENS[d - 1] || 'Autumn Wildflower',
            tasks: 0,
            planned: 0,
            focus: 0,
            stage: 0
          };
        } else if (!migrated.gardenData[d].isImported) {
          migrated.gardenData[d].stage = 0;
          migrated.gardenData[d].tasks = 0;
          migrated.gardenData[d].focus = 0;
        }
      }
      checkAndPerformDailyHabitReset(migrated);
      ensureHabitHistoryInitialized(migrated);
      sanitizeFocusAndGrowthData(migrated);
      ensureSoundPrefs(migrated);
      return migrated;
    }
    return DEFAULT_STATE;
  } catch (e) {
    return DEFAULT_STATE;
  }
}

function saveState() {
  try {
    if (!AppState.monthlyGardens) AppState.monthlyGardens = {};
    if (CurrentDateInfo && CurrentDateInfo.monthKey) {
      AppState.monthlyGardens[CurrentDateInfo.monthKey] = AppState.gardenData;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(AppState));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

// ==========================================================================
// 3. WEB AUDIO API SYNTHESIZER (ORGANIC AUDIO & CHALK ACOUSTICS)
// ==========================================================================
class SoundscapeEngine {
  constructor() {
    this.ctx = null;
    this.masterLimiter = null;
    this.activeNodes = [];
    this.activeTimers = [];
    this.activeChimes = [];
    this.fadingCleanups = [];
    this.bufferCache = {};
    this.soundSessionId = 0;
    this.currentSound = 'none';
    this.ambientGain = null;
    this.interfaceEnabled = false; // Optional and disabled by default
    this.interfaceVolume = 0.45;
    this.ambientMuted = false;
    this.volume = 0.5;
    this.chimeEnabled = true;
    this.chimeVolume = 0.6;
    this.lastPlayedAt = {};
    this.hasUserInteracted = false;
  }

  unlockFromGesture() {
    this.hasUserInteracted = true;
    try {
      this.initContext();
    } catch (e) {}
  }

  initContext() {
    if (!this.hasUserInteracted) return null;
    try {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return null;
        this.ctx = new AudioContext();
        this.masterLimiter = this.ctx.createDynamicsCompressor();
        this.masterLimiter.threshold.setValueAtTime(-14, this.ctx.currentTime);
        this.masterLimiter.knee.setValueAtTime(20, this.ctx.currentTime);
        this.masterLimiter.ratio.setValueAtTime(5, this.ctx.currentTime);
        this.masterLimiter.attack.setValueAtTime(0.008, this.ctx.currentTime);
        this.masterLimiter.release.setValueAtTime(0.2, this.ctx.currentTime);
        this.masterLimiter.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch (e) {
      return null;
    }
  }

  getDestination() {
    return this.masterLimiter || (this.ctx ? this.ctx.destination : null);
  }

  applyPrefs(prefs = {}) {
    if (typeof prefs.interfaceEnabled === 'boolean') this.interfaceEnabled = prefs.interfaceEnabled;
    if (Number.isFinite(Number(prefs.interfaceVolume))) this.interfaceVolume = Number(prefs.interfaceVolume);
    if (typeof prefs.ambientMuted === 'boolean') this.ambientMuted = prefs.ambientMuted;
    if (Number.isFinite(Number(prefs.ambientVolume))) this.volume = Number(prefs.ambientVolume);
    if (typeof prefs.chimeEnabled === 'boolean') this.chimeEnabled = prefs.chimeEnabled;
    if (Number.isFinite(Number(prefs.chimeVolume))) this.chimeVolume = Number(prefs.chimeVolume);
    this._syncAmbientGain();
  }

  _canPlay(key, cooldownMs = 110, channel = 'ui') {
    const now = performance.now();
    if (now - (this.lastPlayedAt[key] || 0) < cooldownMs) return false;
    if (channel === 'ui' && now - (this.lastPlayedAt['_anyUi'] || 0) < 70) return false;
    this.lastPlayedAt[key] = now;
    if (channel === 'ui') this.lastPlayedAt['_anyUi'] = now;
    return true;
  }

  _syncAmbientGain() {
    if (this.ambientGain && this.ctx) {
      const target = this.ambientMuted ? 0 : Math.max(0, Math.min(1, this.volume));
      this.ambientGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, parseFloat(val) || 0));
    this._syncAmbientGain();
  }

  setAmbientMuted(muted) {
    this.ambientMuted = Boolean(muted);
    this._syncAmbientGain();
  }

  _teardownNodes(nodes, gainNode) {
    nodes.forEach(node => {
      try { if (typeof node.stop === 'function') node.stop(); } catch (e) {}
      try { node.disconnect(); } catch (e) {}
    });
    if (gainNode) {
      try { gainNode.disconnect(); } catch (e) {}
    }
  }

  stopAll(options = {}) {
    const immediate = Boolean(options && options.immediate);
    const fadeSec = Number.isFinite(options && options.fadeSec) ? options.fadeSec : 0.28;

    this.soundSessionId += 1;

    if (Array.isArray(this.activeTimers)) {
      this.activeTimers.forEach(id => clearTimeout(id));
      this.activeTimers = [];
    }

    const oldNodes = this.activeNodes.slice();
    const oldGain = this.ambientGain;
    this.activeNodes = [];
    this.ambientGain = null;
    this.currentSound = 'none';

    if (!oldNodes.length && !oldGain) return;

    if (immediate || !this.ctx || !oldGain) {
      this._teardownNodes(oldNodes, oldGain);
      return;
    }

    try {
      const now = this.ctx.currentTime;
      const g = oldGain.gain;
      const cur = Number.isFinite(g.value) ? Math.max(0.0001, g.value) : 0.0001;
      g.cancelScheduledValues(now);
      g.setValueAtTime(cur, now);
      g.linearRampToValueAtTime(0.0001, now + fadeSec);
      const cleanupTimer = setTimeout(() => {
        this._teardownNodes(oldNodes, oldGain);
      }, Math.ceil((fadeSec + 0.08) * 1000));
      this.fadingCleanups.push(cleanupTimer);
    } catch (e) {
      this._teardownNodes(oldNodes, oldGain);
    }
  }

  stopChimes() {
    if (!this.activeChimes.length) return;
    const stale = this.activeChimes.splice(0, this.activeChimes.length);
    const ctx = this.ctx;
    stale.forEach(({ gain, nodes }) => {
      try {
        if (ctx && gain) {
          const now = ctx.currentTime;
          const cur = Math.max(0.0001, gain.gain.value || 0.0001);
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(cur, now);
          gain.gain.linearRampToValueAtTime(0.0001, now + 0.05);
        }
        setTimeout(() => this._teardownNodes(nodes, gain), 70);
      } catch (e) {
        this._teardownNodes(nodes, gain);
      }
    });
  }

  // Soft tactile wooden/felt click (never sharp or electronic)
  playButtonTap() {
    if (!this.interfaceEnabled || this.interfaceVolume <= 0) return;
    if (!this._canPlay('tap', 95, 'ui')) return;
    try {
      const ctx = this.initContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const dest = this.getDestination();

      // Warm damped wooden body thump with tiny organic pitch variation
      const basePitch = 176 + Math.random() * 18;
      const bodyOsc = ctx.createOscillator();
      const bodyLp = ctx.createBiquadFilter();
      const bodyGain = ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime(basePitch, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(82, now + 0.022);
      bodyLp.type = 'lowpass';
      bodyLp.frequency.setValueAtTime(680, now);

      const bodyVol = Math.max(0.001, 0.065 * this.interfaceVolume);
      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.linearRampToValueAtTime(bodyVol, now + 0.003);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      bodyOsc.connect(bodyLp);
      bodyLp.connect(bodyGain);
      bodyGain.connect(dest);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.034);

      // Subtle damped felt contact whisper
      const puffLen = Math.floor(ctx.sampleRate * 0.012);
      const puffBuf = ctx.createBuffer(1, puffLen, ctx.sampleRate);
      const d = puffBuf.getChannelData(0);
      for (let i = 0; i < puffLen; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (puffLen * 0.35));
      }
      const puffSrc = ctx.createBufferSource();
      puffSrc.buffer = puffBuf;
      const puffBp = ctx.createBiquadFilter();
      puffBp.type = 'bandpass';
      puffBp.frequency.setValueAtTime(860, now);
      puffBp.Q.setValueAtTime(1.3, now);
      const puffGain = ctx.createGain();
      const puffVol = Math.max(0.0005, 0.028 * this.interfaceVolume);
      puffGain.gain.setValueAtTime(0.0001, now);
      puffGain.gain.linearRampToValueAtTime(puffVol, now + 0.002);
      puffGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      puffSrc.connect(puffBp);
      puffBp.connect(puffGain);
      puffGain.connect(dest);
      puffSrc.start(now);
    } catch (e) {}
  }

  // Soft graphite pencil tick for checking off tasks & habits
  playPencilTick() {
    if (!this.interfaceEnabled || this.interfaceVolume <= 0) return;
    if (!this._canPlay('pencil', 110, 'ui')) return;
    try {
      const ctx = this.initContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.048);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.32));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.Q.setValueAtTime(2.0, now);

      const gain = ctx.createGain();
      const level = Math.max(0.001, 0.11 * this.interfaceVolume);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(level, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.getDestination());
      noise.start(now);
    } catch (e) {}
  }

  // Soft chalk stroke for pinning/adding new tasks, habits & notes
  playChalkScratch() {
    if (!this.interfaceEnabled || this.interfaceVolume <= 0) return;
    if (!this._canPlay('chalk', 130, 'ui')) return;
    try {
      const ctx = this.initContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.085);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.42));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1750, now);
      filter.Q.setValueAtTime(1.8, now);

      const gain = ctx.createGain();
      const level = Math.max(0.001, 0.105 * this.interfaceVolume);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(level, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.getDestination());
      noise.start(now);
    } catch (e) {}
  }

  // Soft felt eraser sweep for deleting tasks or clearing completed items
  playFeltEraserSweep() {
    if (!this.interfaceEnabled || this.interfaceVolume <= 0) return;
    if (!this._canPlay('eraser', 180, 'ui')) return;
    try {
      const ctx = this.initContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.22);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);

      const gain = ctx.createGain();
      const level = Math.max(0.001, 0.14 * this.interfaceVolume);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(level, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.getDestination());
      noise.start(now);
      noise.stop(now + 0.23);
    } catch (e) {}
  }

  // Warm calming felt-mallet chime synthesizer (ducking overlaps automatically)
  _playHarmonicChime(freqs, staggerSec, sustainSec, peakGain, warmthCutoff = 1750) {
    if (!this.chimeEnabled || this.chimeVolume <= 0) return;
    try {
      const ctx = this.initContext();
      if (!ctx) return;

      this.stopChimes();

      const baseTime = ctx.currentTime;
      const masterChimeGain = ctx.createGain();
      masterChimeGain.gain.setValueAtTime(1, baseTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(warmthCutoff, baseTime);
      filter.Q.setValueAtTime(0.5, baseTime);

      filter.connect(masterChimeGain);
      masterChimeGain.connect(this.getDestination());

      const voiceNodes = [];
      const totalDur = freqs.length * staggerSec + sustainSec + 0.15;

      freqs.forEach((freq, idx) => {
        const start = baseTime + idx * staggerSec;
        const oscMain = ctx.createOscillator();
        const oscWarm = ctx.createOscillator();
        const oscSub = idx === 0 ? ctx.createOscillator() : null;
        const gainMain = ctx.createGain();
        const gainWarm = ctx.createGain();

        // Subtle warm chorus warmth without metallic brightness
        oscMain.type = 'sine';
        oscMain.frequency.setValueAtTime(freq, start);
        oscWarm.type = 'triangle';
        oscWarm.frequency.setValueAtTime(freq * 1.002, start);

        const vol = Math.max(0.001, peakGain * this.chimeVolume);
        gainMain.gain.setValueAtTime(0.0001, start);
        gainMain.gain.linearRampToValueAtTime(vol, start + 0.042);
        gainMain.gain.exponentialRampToValueAtTime(0.0001, start + sustainSec);

        gainWarm.gain.setValueAtTime(0.0001, start);
        gainWarm.gain.linearRampToValueAtTime(vol * 0.22, start + 0.055);
        gainWarm.gain.exponentialRampToValueAtTime(0.0001, start + sustainSec * 0.72);

        oscMain.connect(gainMain);
        oscWarm.connect(gainWarm);
        gainMain.connect(filter);
        gainWarm.connect(filter);

        oscMain.start(start);
        oscWarm.start(start);
        oscMain.stop(start + sustainSec + 0.06);
        oscWarm.stop(start + sustainSec * 0.78 + 0.06);
        voiceNodes.push(oscMain, oscWarm);

        if (oscSub) {
          const gainSub = ctx.createGain();
          oscSub.type = 'sine';
          oscSub.frequency.setValueAtTime(freq * 0.5, start);
          gainSub.gain.setValueAtTime(0.0001, start);
          gainSub.gain.linearRampToValueAtTime(vol * 0.26, start + 0.06);
          gainSub.gain.exponentialRampToValueAtTime(0.0001, start + sustainSec * 1.05);
          oscSub.connect(gainSub);
          gainSub.connect(filter);
          oscSub.start(start);
          oscSub.stop(start + sustainSec * 1.1 + 0.06);
          voiceNodes.push(oscSub);
        }
      });

      const entry = { gain: masterChimeGain, nodes: voiceNodes };
      this.activeChimes.push(entry);
      setTimeout(() => {
        const idx = this.activeChimes.indexOf(entry);
        if (idx >= 0) this.activeChimes.splice(idx, 1);
        this._teardownNodes([], masterChimeGain);
        try { filter.disconnect(); } catch (e) {}
      }, Math.ceil(totalDur * 1000));
    } catch (e) {}
  }

  // Delicate chime when today's flower reaches Full Bloom
  playBloomChime() {
    if (!this._canPlay('bloom', 850, 'chime')) return;
    this._playHarmonicChime([392.0, 493.88, 587.33], 0.11, 1.35, 0.095, 1800);
  }

  // Calming grounding chime when Deep Focus begins
  playFocusStartSound() {
    if (!this._canPlay('focus_start', 750, 'chime')) return;
    this._playHarmonicChime([220.0, 329.63], 0.08, 1.45, 0.09, 1450);
  }

  // Warm, calming chord when Deep Focus session completes
  playFocusCompleteChime() {
    if (!this._canPlay('focus_complete', 1200, 'chime')) return;
    this._playHarmonicChime([293.66, 369.99, 440.0, 587.33], 0.15, 2.05, 0.105, 1600);
  }

  _getSeamlessStereoNoiseBuffer(ctx, color = 'pink', durationSec = 16) {
    const cacheKey = `${color}_${durationSec}_${ctx.sampleRate}`;
    if (this.bufferCache[cacheKey]) return this.bufferCache[cacheKey];

    const sr = ctx.sampleRate;
    const length = Math.floor(durationSec * sr);
    const fadeLen = Math.min(Math.floor(sr * 1.2), Math.floor(length * 0.16));
    const buffer = ctx.createBuffer(2, length, sr);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      const raw = new Float32Array(length + fadeLen);

      if (color === 'brown') {
        let lastOut = 0;
        let sum = 0;
        for (let i = 0; i < raw.length; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.017 * white) / 1.017;
          const val = Math.max(-0.92, Math.min(0.92, lastOut * 3.0));
          raw[i] = val;
          sum += val;
        }
        const mean = sum / raw.length;
        for (let i = 0; i < raw.length; i++) raw[i] -= mean;
      } else {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        let sum = 0;
        for (let i = 0; i < raw.length; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          const val = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
          b6 = white * 0.115926;
          raw[i] = val;
          sum += val;
        }
        const mean = sum / raw.length;
        for (let i = 0; i < raw.length; i++) raw[i] -= mean;
      }

      // Crossfade tail onto head with equal-power trig curve so loop wrap is inaudible
      for (let i = 0; i < length; i++) {
        data[i] = raw[i];
      }
      for (let i = 0; i < fadeLen; i++) {
        const t = i / fadeLen;
        const winIn = Math.sin(t * Math.PI * 0.5);
        const winOut = Math.cos(t * Math.PI * 0.5);
        data[i] = raw[i] * winIn + raw[length + i] * winOut;
      }
    }

    this.bufferCache[cacheKey] = buffer;
    return buffer;
  }

  _connectPanAndTarget(ctx, node, panValue, dest) {
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.88, Math.min(0.88, panValue)), ctx.currentTime);
      node.connect(panner);
      panner.connect(dest);
      return panner;
    }
    node.connect(dest);
    return node;
  }

  _scheduleRandomEvent(sessionToken, sessionId, minMs, maxMs, callback) {
    if (this.soundSessionId !== sessionId || this.currentSound !== sessionToken) return;
    const delay = minMs + Math.random() * (maxMs - minMs);
    const id = setTimeout(() => {
      if (this.soundSessionId !== sessionId || this.currentSound !== sessionToken || !this.ctx || !this.ambientGain) return;
      try {
        callback();
      } catch (e) {}
      this._scheduleRandomEvent(sessionToken, sessionId, minMs, maxMs, callback);
    }, delay);
    this.activeTimers.push(id);
  }

  playSoundscape(type) {
    const ctx = this.initContext();
    const prevSound = this.currentSound;
    this.stopAll({ immediate: false, fadeSec: 0.28 });

    if (!type || type === 'none' || !ctx) {
      this.currentSound = 'none';
      return;
    }

    const sessionId = this.soundSessionId;
    this.currentSound = type;
    const masterAmb = ctx.createGain();
    this.ambientGain = masterAmb;

    const targetGain = this.ambientMuted ? 0 : Math.max(0, Math.min(1, this.volume));
    const fadeInTc = prevSound === 'none' ? 0.16 : 0.2;
    masterAmb.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterAmb.gain.setTargetAtTime(targetGain, ctx.currentTime, fadeInTc);
    masterAmb.connect(this.getDestination());

    const pinkBuffer = this._getSeamlessStereoNoiseBuffer(ctx, 'pink', 16);
    const brownBuffer = this._getSeamlessStereoNoiseBuffer(ctx, 'brown', 16);

    const makeLoop = (buf) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.start(ctx.currentTime, Math.random() * 8);
      this.activeNodes.push(src);
      return src;
    };

    const makeLfo = (hz, minVal, maxVal, param) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, ctx.currentTime);
      const mid = (minVal + maxVal) * 0.5;
      const amp = (maxVal - minVal) * 0.5;
      param.setValueAtTime(mid, ctx.currentTime);
      g.gain.setValueAtTime(amp, ctx.currentTime);
      osc.connect(g);
      g.connect(param);
      osc.start();
      this.activeNodes.push(osc);
      return osc;
    };

    if (type === 'brown-noise') {
      // Smooth warm balanced Brownian blanket
      const src = makeLoop(brownBuffer);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 44;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 480;
      const warmShelf = ctx.createBiquadFilter();
      warmShelf.type = 'lowshelf';
      warmShelf.frequency.value = 135;
      warmShelf.gain.value = 3.0;

      const bodyGain = ctx.createGain();
      makeLfo(0.028, 0.45, 0.51, bodyGain.gain);
      makeLfo(0.018, 410, 560, lp.frequency);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(warmShelf);
      warmShelf.connect(bodyGain);
      bodyGain.connect(masterAmb);

    } else if (type === 'rain') {
      // Layer 1: Natural steady stereo rainfall sheet
      const rainSrc = makeLoop(pinkBuffer);
      const rainHp = ctx.createBiquadFilter();
      rainHp.type = 'highpass';
      rainHp.frequency.value = 175;
      const rainLp = ctx.createBiquadFilter();
      rainLp.type = 'lowpass';
      rainLp.Q.value = 0.55;
      const rainGain = ctx.createGain();

      makeLfo(0.044, 1150, 2100, rainLp.frequency);
      makeLfo(0.025, 0.30, 0.40, rainGain.gain);

      rainSrc.connect(rainHp);
      rainHp.connect(rainLp);
      rainLp.connect(rainGain);
      rainGain.connect(masterAmb);

      // Layer 2: Warm low windowpane/roof acoustic warmth
      const roofSrc = makeLoop(brownBuffer);
      const roofLp = ctx.createBiquadFilter();
      roofLp.type = 'lowpass';
      roofLp.frequency.value = 235;
      const roofGain = ctx.createGain();
      roofGain.gain.value = 0.24;
      roofSrc.connect(roofLp);
      roofLp.connect(roofGain);
      roofGain.connect(masterAmb);

      // Layer 3: Soft airy mist over outer foliage
      const mistSrc = makeLoop(pinkBuffer);
      const mistBp = ctx.createBiquadFilter();
      mistBp.type = 'bandpass';
      mistBp.frequency.value = 3100;
      mistBp.Q.value = 0.6;
      const mistGain = ctx.createGain();
      makeLfo(0.062, 0.025, 0.055, mistGain.gain);
      mistSrc.connect(mistBp);
      mistBp.connect(mistGain);
      mistGain.connect(masterAmb);

      // Layer 4: Organic filtered glass/leaf water droplet taps (no sonar bloops)
      this._scheduleRandomEvent('rain', sessionId, 240, 760, () => {
        const now = ctx.currentTime;
        const burst = Math.random() < 0.3 ? 2 : 1;
        for (let i = 0; i < burst; i++) {
          const t = now + i * (0.045 + Math.random() * 0.085);
          const len = Math.floor(ctx.sampleRate * (0.011 + Math.random() * 0.01));
          const dBuf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = dBuf.getChannelData(0);
          for (let k = 0; k < len; k++) {
            d[k] = (Math.random() * 2 - 1) * Math.exp(-k / (len * 0.26));
          }
          const src = ctx.createBufferSource();
          src.buffer = dBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(1650 + Math.random() * 2100, t);
          bp.Q.setValueAtTime(3.2 + Math.random() * 1.8, t);
          const dropGain = ctx.createGain();
          const peak = 0.032 + Math.random() * 0.038;
          dropGain.gain.setValueAtTime(0.0001, t);
          dropGain.gain.linearRampToValueAtTime(peak, t + 0.002);
          dropGain.gain.exponentialRampToValueAtTime(0.0001, t + len / ctx.sampleRate);
          src.connect(bp);
          bp.connect(dropGain);
          this._connectPanAndTarget(ctx, dropGain, (Math.random() * 1.5) - 0.75, masterAmb);
          src.start(t);
        }
      });

    } else if (type === 'campfire') {
      // Layer 1: Warm glowing hearth rumble
      const hearthSrc = makeLoop(brownBuffer);
      const hearthHp = ctx.createBiquadFilter();
      hearthHp.type = 'highpass';
      hearthHp.frequency.value = 55;
      const hearthLp = ctx.createBiquadFilter();
      hearthLp.type = 'lowpass';
      hearthLp.frequency.value = 285;
      const hearthGain = ctx.createGain();
      makeLfo(0.14, 0.25, 0.34, hearthGain.gain);
      makeLfo(0.075, 230, 355, hearthLp.frequency);

      hearthSrc.connect(hearthHp);
      hearthHp.connect(hearthLp);
      hearthLp.connect(hearthGain);
      hearthGain.connect(masterAmb);

      // Layer 2: Soft warm mid flame body & gentle ember air
      const flameSrc = makeLoop(pinkBuffer);
      const flameBp = ctx.createBiquadFilter();
      flameBp.type = 'bandpass';
      flameBp.frequency.value = 420;
      flameBp.Q.value = 0.65;
      const flameGain = ctx.createGain();
      makeLfo(0.18, 0.11, 0.18, flameGain.gain);
      flameSrc.connect(flameBp);
      flameBp.connect(flameGain);
      flameGain.connect(masterAmb);

      const emberSrc = makeLoop(pinkBuffer);
      const emberBp = ctx.createBiquadFilter();
      emberBp.type = 'bandpass';
      emberBp.frequency.value = 1200;
      emberBp.Q.value = 0.75;
      const emberGain = ctx.createGain();
      makeLfo(0.11, 0.035, 0.07, emberGain.gain);
      emberSrc.connect(emberBp);
      emberBp.connect(emberGain);
      emberGain.connect(masterAmb);

      // Layer 3: Balanced clustered dry firewood crackles & warm low pops
      this._scheduleRandomEvent('campfire', sessionId, 280, 920, () => {
        const now = ctx.currentTime;
        const hits = Math.random() < 0.4 ? 2 : 1;
        const panBase = (Math.random() * 1.1) - 0.55;
        for (let i = 0; i < hits; i++) {
          const t = now + i * (0.045 + Math.random() * 0.12);
          const len = Math.floor(ctx.sampleRate * (0.015 + Math.random() * 0.018));
          const cBuf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = cBuf.getChannelData(0);
          for (let k = 0; k < len; k++) {
            d[k] = (Math.random() * 2 - 1) * Math.exp(-k / (len * 0.28));
          }
          const src = ctx.createBufferSource();
          src.buffer = cBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(1250 + Math.random() * 1900, t);
          bp.Q.setValueAtTime(1.8 + Math.random() * 1.8, t);
          const cGain = ctx.createGain();
          const peak = 0.055 + Math.random() * 0.075;
          cGain.gain.setValueAtTime(0.0001, t);
          cGain.gain.linearRampToValueAtTime(peak, t + 0.0025);
          cGain.gain.exponentialRampToValueAtTime(0.0001, t + len / ctx.sampleRate);
          src.connect(bp);
          bp.connect(cGain);
          this._connectPanAndTarget(ctx, cGain, panBase + (Math.random() * 0.18 - 0.09), masterAmb);
          src.start(t);

          if (i === 0 && Math.random() < 0.34) {
            const popOsc = ctx.createOscillator();
            const popGain = ctx.createGain();
            popOsc.type = 'sine';
            popOsc.frequency.setValueAtTime(160 + Math.random() * 65, t);
            popOsc.frequency.exponentialRampToValueAtTime(62, t + 0.028);
            popGain.gain.setValueAtTime(0.0001, t);
            popGain.gain.linearRampToValueAtTime(0.036, t + 0.004);
            popGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
            popOsc.connect(popGain);
            this._connectPanAndTarget(ctx, popGain, panBase, masterAmb);
            popOsc.start(t);
            popOsc.stop(t + 0.035);
          }
        }
      });

    } else if (type === 'forest') {
      // Layer 1: Deep misty pine valley floor
      const floorSrc = makeLoop(brownBuffer);
      const floorHp = ctx.createBiquadFilter();
      floorHp.type = 'highpass';
      floorHp.frequency.value = 45;
      const floorLp = ctx.createBiquadFilter();
      floorLp.type = 'lowpass';
      floorLp.frequency.value = 200;
      const floorGain = ctx.createGain();
      makeLfo(0.031, 0.14, 0.21, floorGain.gain);
      floorSrc.connect(floorHp);
      floorHp.connect(floorLp);
      floorLp.connect(floorGain);
      floorGain.connect(masterAmb);

      // Layer 2: Rolling evergreen canopy wind swells
      const windSrc = makeLoop(pinkBuffer);
      const windHp = ctx.createBiquadFilter();
      windHp.type = 'highpass';
      windHp.frequency.value = 130;
      const windBp = ctx.createBiquadFilter();
      windBp.type = 'bandpass';
      windBp.Q.value = 0.8;
      const windGain = ctx.createGain();
      makeLfo(0.048, 310, 790, windBp.frequency);
      makeLfo(0.036, 0.20, 0.36, windGain.gain);

      windSrc.connect(windHp);
      windHp.connect(windBp);
      windBp.connect(windGain);
      windGain.connect(masterAmb);

      // Layer 3: Upper pine-needle breeze shimmer out of phase
      const leafSrc = makeLoop(pinkBuffer);
      const leafBp = ctx.createBiquadFilter();
      leafBp.type = 'bandpass';
      leafBp.frequency.value = 2250;
      leafBp.Q.value = 0.75;
      const leafGain = ctx.createGain();
      makeLfo(0.068, 0.014, 0.048, leafGain.gain);
      leafSrc.connect(leafBp);
      leafBp.connect(leafGain);
      leafGain.connect(masterAmb);

      // Layer 4: Subtle distant woodland bird call softened through air absorption
      this._scheduleRandomEvent('forest', sessionId, 5200, 11000, () => {
        const now = ctx.currentTime;
        const notes = 2 + Math.floor(Math.random() * 2);
        const pan = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.4);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1650, now);
        this._connectPanAndTarget(ctx, lp, pan, masterAmb);

        for (let i = 0; i < notes; i++) {
          const t = now + i * (0.16 + Math.random() * 0.08);
          const osc = ctx.createOscillator();
          const bGain = ctx.createGain();
          const f0 = 1520 + Math.random() * 520;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f0, t);
          osc.frequency.exponentialRampToValueAtTime(f0 * (1.12 + Math.random() * 0.08), t + 0.075);
          osc.frequency.exponentialRampToValueAtTime(f0 * 0.98, t + 0.13);
          bGain.gain.setValueAtTime(0.0001, t);
          bGain.gain.linearRampToValueAtTime(0.0095, t + 0.025);
          bGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
          osc.connect(bGain);
          bGain.connect(lp);
          osc.start(t);
          osc.stop(t + 0.16);
        }
      });

    } else if (type === 'library') {
      // Layer 1: Warm hushed study room-tone acoustic cushion
      const roomSrc = makeLoop(brownBuffer);
      const roomHp = ctx.createBiquadFilter();
      roomHp.type = 'highpass';
      roomHp.frequency.value = 55;
      const roomLp = ctx.createBiquadFilter();
      roomLp.type = 'lowpass';
      roomLp.frequency.value = 285;
      const roomGain = ctx.createGain();
      makeLfo(0.024, 0.24, 0.30, roomGain.gain);
      roomSrc.connect(roomHp);
      roomHp.connect(roomLp);
      roomLp.connect(roomGain);
      roomGain.connect(masterAmb);

      // Layer 2: Soft acoustic air warmth
      const airSrc = makeLoop(pinkBuffer);
      const airLp = ctx.createBiquadFilter();
      airLp.type = 'lowpass';
      airLp.frequency.value = 540;
      const airGain = ctx.createGain();
      airGain.gain.value = 0.05;
      airSrc.connect(airLp);
      airLp.connect(airGain);
      airGain.connect(masterAmb);

      // Layer 3: Ultra-gentle damped antique wooden mantle tick & occasional warm paper brush
      let tickPhase = 0;
      this._scheduleRandomEvent('library', sessionId, 985, 1015, () => {
        const now = ctx.currentTime;
        tickPhase = (tickPhase + 1) % 2;
        const tLen = Math.floor(ctx.sampleRate * 0.014);
        const tBuf = ctx.createBuffer(1, tLen, ctx.sampleRate);
        const td = tBuf.getChannelData(0);
        for (let k = 0; k < tLen; k++) {
          td[k] = (Math.random() * 2 - 1) * Math.exp(-k / (tLen * 0.25));
        }
        const tSrc = ctx.createBufferSource();
        tSrc.buffer = tBuf;
        const tBp = ctx.createBiquadFilter();
        tBp.type = 'bandpass';
        tBp.frequency.setValueAtTime(tickPhase === 0 ? 780 : 640, now);
        tBp.Q.setValueAtTime(2.6, now);
        const tGain = ctx.createGain();
        tGain.gain.setValueAtTime(0.0001, now);
        tGain.gain.linearRampToValueAtTime(0.018, now + 0.002);
        tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
        tSrc.connect(tBp);
        tBp.connect(tGain);
        this._connectPanAndTarget(ctx, tGain, 0.42, masterAmb);
        tSrc.start(now);

        // Soft paper page turn every ~10-16s
        if (Math.random() < 0.08) {
          const len = Math.floor(ctx.sampleRate * 0.24);
          const pBuf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = pBuf.getChannelData(0);
          for (let k = 0; k < len; k++) {
            const env = Math.sin((k / len) * Math.PI);
            d[k] = (Math.random() * 2 - 1) * env * 0.28;
          }
          const pSrc = ctx.createBufferSource();
          pSrc.buffer = pBuf;
          const pBp = ctx.createBiquadFilter();
          pBp.type = 'bandpass';
          pBp.frequency.setValueAtTime(760, now + 0.06);
          pBp.Q.setValueAtTime(1.2, now + 0.06);
          const pGain = ctx.createGain();
          pGain.gain.setValueAtTime(0.0001, now + 0.06);
          pGain.gain.linearRampToValueAtTime(0.036, now + 0.14);
          pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
          pSrc.connect(pBp);
          pBp.connect(pGain);
          this._connectPanAndTarget(ctx, pGain, -0.32, masterAmb);
          pSrc.start(now + 0.06);
        }
      });
    }
  }
}

const AudioEngine = new SoundscapeEngine();

// ==========================================================================
// 4. UI CONTROLLER & DOM MANAGEMENT
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  syncDateDisplays();
  initTheme();
  initSoundDesignSystem();
  initBrandIdentity();
  initUserProfile();
  initNavigation();
  initDashboard();
  initTodaySlate();
  initUpcomingTasks();
  initProgressGarden();
  initHabitLedger();
  initDeepFocus();
  initDailyRollover();
  updateGlobalGrowthMetrics();
  isSystemInitializing = false;
});

// --------------------------------------------------------------------------
// A.0 USER PROFILE & DATE CONTROLLER
// --------------------------------------------------------------------------
function syncDateDisplays() {
  CurrentDateInfo = getLocalDateInfo();
  TODAY_DATE = CurrentDateInfo.dateStr;
  TOMORROW_DATE = CurrentDateInfo.tomorrowStr;
  DAY_AFTER_TOMORROW_DATE = CurrentDateInfo.dayAfterTomorrowStr;
  THIS_WEEK_END_DATE = CurrentDateInfo.endOfWeekStr;
  NEXT_WEEK_START_DATE = CurrentDateInfo.nextWeekStartStr;
  NEXT_WEEK_END_DATE = CurrentDateInfo.endOfNextWeekStr;
  TODAY_DAY_NUM = CurrentDateInfo.dayNum;

  const liveDateEl = document.getElementById('live-date-str');
  if (liveDateEl) {
    liveDateEl.innerText = CurrentDateInfo.friendlyStr;
  }

  const dashDateHeading = document.getElementById('dash-live-date-heading');
  if (dashDateHeading) {
    dashDateHeading.innerText = CurrentDateInfo.friendlyStr;
  }

  const slateDateSubtext = document.getElementById('slate-header-date');
  if (slateDateSubtext) {
    slateDateSubtext.innerText = CurrentDateInfo.friendlyStr;
  }

  const monthHeadingEl = document.getElementById('current-month-heading');
  if (monthHeadingEl) {
    monthHeadingEl.innerText = `${CurrentDateInfo.monthName} ${CurrentDateInfo.year} — Botanical Wildflower Meadow`;
  }
}

function checkDailyRollover() {
  const latestDateInfo = getLocalDateInfo();
  if (latestDateInfo.dateStr === TODAY_DATE) {
    return false;
  }

  // Day has changed!
  CurrentDateInfo = latestDateInfo;
  TODAY_DATE = latestDateInfo.dateStr;
  TOMORROW_DATE = latestDateInfo.tomorrowStr;
  DAY_AFTER_TOMORROW_DATE = latestDateInfo.dayAfterTomorrowStr;
  THIS_WEEK_END_DATE = latestDateInfo.endOfWeekStr;
  NEXT_WEEK_START_DATE = latestDateInfo.nextWeekStartStr;
  NEXT_WEEK_END_DATE = latestDateInfo.endOfNextWeekStr;
  TODAY_DAY_NUM = latestDateInfo.dayNum;

  syncDateDisplays();

  // 1. Process tasks carryovers for new date
  if (AppState && AppState.tasks) {
    AppState.tasks = processDateCarryOvers(AppState.tasks);
  }

  // 2. Perform daily habit reset for the new date
  checkAndPerformDailyHabitReset(AppState);

  // 3. Ensure today's botanical flower plot exists in gardenData
  if (AppState && AppState.gardenData) {
    if (!AppState.gardenData[TODAY_DAY_NUM]) {
      AppState.gardenData[TODAY_DAY_NUM] = {
        specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
        tasks: 0,
        planned: 0,
        focus: 0,
        stage: 0
      };
    }
  }

  // 4. Sanitize focus to reflect 0 completed minutes and 0 sessions today
  if (AppState) {
    AppState.completedFocusSessionsToday = 0;
    if (AppState.gardenData && AppState.gardenData[TODAY_DAY_NUM]) {
      AppState.gardenData[TODAY_DAY_NUM].completedSessions = 0;
    }
    sanitizeFocusAndGrowthData(AppState);
    saveState();
  }

  // 5. Refresh all visible surfaces
  renderDashboard();
  renderTodaySlate();
  renderHabitLedger();
  renderProgressGarden();
  updateGlobalGrowthMetrics();

  showToast('🌅 Good morning! Daily slate and habit trackers have refreshed.');
  return true;
}

function initDailyRollover() {
  setInterval(checkDailyRollover, 30000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkDailyRollover();
    }
  });

  window.addEventListener('focus', () => {
    checkDailyRollover();
  });
}

function syncSoundControlsUI() {
  ensureSoundPrefs(AppState);
  const sp = AppState.soundPrefs;
  AudioEngine.applyPrefs(sp);

  // Sync Ambient controls (Modal + Deep Focus Popover)
  const ambEnabled = !sp.ambientMuted;
  const setToggleState = (id, isOn, onText = 'On', offText = 'Off') => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('is-on', isOn);
    btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    if (btn.classList.contains('sound-channel-state-btn')) {
      btn.innerText = isOn ? onText : offText;
    }
  };

  setToggleState('btn-ambient-state-pill', ambEnabled);
  setToggleState('modal-ambient-enabled', ambEnabled);
  setToggleState('btn-chime-quick-mute', sp.chimeEnabled);
  setToggleState('modal-chime-enabled', sp.chimeEnabled);
  setToggleState('btn-ui-sound-toggle', sp.interfaceEnabled);
  setToggleState('modal-interface-enabled', sp.interfaceEnabled);

  const ambVolEl = document.getElementById('sound-volume');
  const modalAmbVolEl = document.getElementById('modal-ambient-volume');
  const ambVolPctEl = document.getElementById('ambient-volume-pct');
  if (ambVolEl) ambVolEl.value = sp.ambientVolume;
  if (modalAmbVolEl) modalAmbVolEl.value = sp.ambientVolume;
  if (ambVolPctEl) {
    const pct = sp.ambientMuted ? 0 : Math.round((Number(sp.ambientVolume) || 0) * 100);
    ambVolPctEl.innerText = `${pct}%`;
  }

  const chimeVolEl = document.getElementById('chime-volume');
  const modalChimeVolEl = document.getElementById('modal-chime-volume');
  if (chimeVolEl) chimeVolEl.value = sp.chimeVolume;
  if (modalChimeVolEl) modalChimeVolEl.value = sp.chimeVolume;

  const uiVolEl = document.getElementById('ui-sound-volume');
  const modalUiVolEl = document.getElementById('modal-interface-volume');
  if (uiVolEl) uiVolEl.value = sp.interfaceVolume;
  if (modalUiVolEl) modalUiVolEl.value = sp.interfaceVolume;

  const ambVolIcon = document.getElementById('sound-volume-icon');
  if (ambVolIcon) {
    setUiIcon(ambVolIcon, (!ambEnabled || sp.ambientVolume === 0) ? 'volume-mute' : (sp.ambientVolume < 0.5 ? 'volume-low' : 'volume-high'));
  }
  const chimeVolIcon = document.getElementById('chime-volume-icon');
  if (chimeVolIcon) {
    setUiIcon(chimeVolIcon, (!sp.chimeEnabled || sp.chimeVolume === 0) ? 'volume-mute' : (sp.chimeVolume < 0.5 ? 'volume-low' : 'volume-high'));
  }
  const uiVolIcon = document.getElementById('ui-volume-icon');
  if (uiVolIcon) {
    setUiIcon(uiVolIcon, (!sp.interfaceEnabled || sp.interfaceVolume === 0) ? 'volume-mute' : (sp.interfaceVolume < 0.5 ? 'volume-low' : 'volume-high'));
  }

  const labelSound = document.getElementById('label-current-sound');
  const currentSoundName = document.getElementById('current-sound-name');
  const tabSoundIcon = document.getElementById('tab-sound-icon');
  const soundNames = {
    rain: 'Steady Rain',
    campfire: 'Campfire',
    forest: 'Forest Wind',
    library: 'Quiet Room',
    'brown-noise': 'Brown Noise',
    none: 'Mute'
  };
  const selectedSound = sp.ambientSound || 'rain';
  const activePillSound = sp.ambientMuted ? 'none' : selectedSound;

  document.querySelectorAll('.sound-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.sound === activePillSound);
  });

  if (sp.ambientMuted) {
    if (labelSound) labelSound.innerText = 'Muted';
    if (currentSoundName) currentSoundName.innerText = 'Muted';
    if (tabSoundIcon) setUiIcon(tabSoundIcon, 'volume-mute');
  } else {
    const displayName = soundNames[selectedSound] || 'Steady Rain';
    if (labelSound) labelSound.innerText = displayName;
    if (currentSoundName) currentSoundName.innerText = displayName;
    if (tabSoundIcon) setUiIcon(tabSoundIcon, 'volume-high');
  }
}

function updateSoundPref(patch) {
  ensureSoundPrefs(AppState);
  AppState.soundPrefs = { ...AppState.soundPrefs, ...patch };
  saveState();
  syncSoundControlsUI();
}

function initSoundDesignSystem() {
  ensureSoundPrefs(AppState);
  syncSoundControlsUI();

  // Satisfy browser autoplay policies cleanly: unlock Web Audio on first user interaction
  const unlockAudioOnce = () => {
    AudioEngine.unlockFromGesture();
  };
  document.addEventListener('pointerdown', unlockAudioOnce, { once: true, capture: true, passive: true });
  document.addEventListener('keydown', unlockAudioOnce, { once: true, capture: true, passive: true });

  // Interface sound toggles & sliders (Modal + Popover)
  ['btn-ui-sound-toggle', 'btn-ui-mute-icon', 'modal-interface-enabled'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      AudioEngine.unlockFromGesture();
      const next = !AppState.soundPrefs.interfaceEnabled;
      updateSoundPref({ interfaceEnabled: next });
      if (next) AudioEngine.playButtonTap();
    });
  });

  ['ui-sound-volume', 'modal-interface-volume'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', (e) => {
      AudioEngine.unlockFromGesture();
      const val = parseFloat(e.target.value);
      updateSoundPref({
        interfaceVolume: val,
        interfaceEnabled: val > 0 ? AppState.soundPrefs.interfaceEnabled : false
      });
    });
  });

  // Focus & Bloom chime toggles & sliders (Modal + Popover)
  ['btn-chime-quick-mute', 'btn-chime-mute-icon', 'modal-chime-enabled'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      AudioEngine.unlockFromGesture();
      const next = !AppState.soundPrefs.chimeEnabled;
      updateSoundPref({ chimeEnabled: next });
      if (next) AudioEngine.playBloomChime();
    });
  });

  ['chime-volume', 'modal-chime-volume'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', (e) => {
      AudioEngine.unlockFromGesture();
      const val = parseFloat(e.target.value);
      updateSoundPref({
        chimeVolume: val,
        chimeEnabled: val > 0 ? true : false
      });
    });
  });

  // Ambient sound toggle & volume sync (Modal + Popover)
  const modalAmbToggle = document.getElementById('modal-ambient-enabled');
  if (modalAmbToggle) {
    modalAmbToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      AudioEngine.unlockFromGesture();
      const nextMuted = !AppState.soundPrefs.ambientMuted;
      updateSoundPref({ ambientMuted: nextMuted });
      if (nextMuted) {
        AudioEngine.stopAll();
      } else {
        AudioEngine.playSoundscape(AppState.soundPrefs.ambientSound || 'rain');
      }
      syncSoundControlsUI();
    });
  }

  const ambStatePill = document.getElementById('btn-ambient-state-pill');
  if (ambStatePill) {
    ambStatePill.addEventListener('click', (e) => {
      e.stopPropagation();
      const muteBtn = document.getElementById('btn-sound-quick-mute');
      if (muteBtn) muteBtn.click();
    });
  }

  const modalAmbSlider = document.getElementById('modal-ambient-volume');
  if (modalAmbSlider) {
    modalAmbSlider.addEventListener('input', (e) => {
      AudioEngine.unlockFromGesture();
      const val = parseFloat(e.target.value);
      updateSoundPref({ ambientVolume: val, ambientMuted: val === 0 });
    });
  }

  // Unlock Web Audio cleanly on first user interaction; button clicks remain silent
  document.addEventListener('click', () => {
    AudioEngine.unlockFromGesture();
  });
}

function updateUserGreeting() {
  const name = AppState.userName || 'Shouryaa';
  const displayEl = document.getElementById('display-user-name');
  const navNameEl = document.getElementById('nav-user-name');
  const avatarEl = document.getElementById('user-avatar-initial');

  if (displayEl) displayEl.innerText = name;
  if (navNameEl) navNameEl.innerText = name;
  if (avatarEl) avatarEl.innerText = name.charAt(0).toUpperCase();
}

function initUserProfile() {
  const modal = document.getElementById('user-name-modal');
  const closeBtn = document.getElementById('btn-close-name-modal');
  const cancelBtn = document.getElementById('btn-cancel-name-modal');
  const form = document.getElementById('change-user-name-form');
  const input = document.getElementById('input-change-user-name');
  const triggerDash = document.getElementById('btn-edit-user-name');
  const displayClick = document.getElementById('display-user-name');
  const triggerSide = document.getElementById('btn-side-edit-name');
  const sideStripClick = document.getElementById('user-profile-strip');
  const chipBtns = document.querySelectorAll('.name-chip-btn');

  function openModal() {
    if (!modal) return;
    if (input) {
      input.value = AppState.userName || 'Shouryaa';
    }
    syncSoundControlsUI();
    modal.style.display = 'flex';
    AudioEngine.playButtonTap();
    setTimeout(() => {
      if (input) {
        input.focus();
        input.select();
      }
    }, 50);
  }

  function closeModal() {
    if (modal) modal.style.display = 'none';
  }

  if (triggerDash) triggerDash.addEventListener('click', openModal);
  if (displayClick) displayClick.addEventListener('click', openModal);
  if (triggerSide) {
    triggerSide.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal();
    });
  }
  if (sideStripClick) sideStripClick.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  chipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (input && btn.dataset.preset) {
        input.value = btn.dataset.preset;
        AudioEngine.playChalkScratch();
      }
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = input.value.trim();
      if (!newName) return;

      AppState.userName = newName;
      saveState();
      updateUserGreeting();
      syncSoundControlsUI();
      closeModal();
      AudioEngine.playButtonTap();
      emitDustParticles(form.getBoundingClientRect());
      showToast(`Welcome, ${newName}! Preferences saved ✨`);
    });
  }

  updateUserGreeting();
}

// --------------------------------------------------------------------------
// A. THEME SYSTEM
// --------------------------------------------------------------------------
function applyTheme(themeName) {
  ['theme-dark-slate', 'theme-vintage-green', 'theme-parchment-cream'].forEach(t => {
    document.body.classList.remove(t);
  });
  document.body.classList.add(themeName);
  if (typeof window.applyFocusBackground === 'function') {
    window.applyFocusBackground(AppState.focusBackground);
  }
}

function initTheme() {
  applyTheme(AppState.theme);

  const themeBtns = document.querySelectorAll('.theme-btn');
  themeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === AppState.theme);
    btn.addEventListener('click', () => {
      AppState.theme = btn.dataset.theme;
      applyTheme(AppState.theme);
      themeBtns.forEach(b => b.classList.toggle('active', b.dataset.theme === AppState.theme));
      saveState();
      showToast(`Switched board to ${btn.querySelector('.theme-name').innerText}`);
    });
  });
}

// --------------------------------------------------------------------------
// B. SIDEBAR & NAVIGATION
// --------------------------------------------------------------------------
function navigateToSurface(surfaceId, linkedTaskId = null) {
  if (surfaceId !== 'deep-focus') {
    dismissDeepFocusCelebration();
  }
  AppState.activeSurface = surfaceId;
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.surface-view');
  const pageTitle = document.getElementById('page-title');

  const titles = {
    'dashboard': 'Dashboard',
    'today-slate': "Today's Slate",
    'upcoming-tasks': 'Upcoming Tasks',
    'progress-garden': 'Progress Garden',
    'habit-ledger': 'Habit Ledger',
    'deep-focus': 'Deep Focus'
  };

  navItems.forEach(item => item.classList.toggle('active', item.dataset.surface === surfaceId));
  views.forEach(v => v.classList.toggle('active', v.id === `view-${surfaceId}`));
  document.body.classList.toggle('surface-deep-focus-active', surfaceId === 'deep-focus');
  if (pageTitle) pageTitle.innerText = titles[surfaceId] || "Dashboard";
  saveState();

  if (surfaceId === 'dashboard') renderDashboard();
  if (surfaceId === 'progress-garden') renderProgressGarden();
  if (surfaceId === 'habit-ledger') renderHabitLedger();

  if (surfaceId === 'deep-focus') {
    populateFocusTaskDropdown();
    if (typeof renderSidebarSummary === 'function') {
      renderSidebarSummary();
    }
    if (linkedTaskId) {
      openFocusSession(linkedTaskId);
    } else {
      const focusSelect = document.getElementById('focus-linked-task-select');
      if (focusSelect) {
        focusSelect.value = FocusTimer.currentTaskId || '';
      }
      if (typeof syncFocusTaskDropdownUI === 'function') syncFocusTaskDropdownUI();
      const titleDisplay = document.getElementById('focus-task-title-display');
      const badgeDisplay = document.getElementById('focus-task-badge');
      if (FocusTimer.currentTaskId && FocusTimer.currentTaskTitle) {
        if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('target')} Focusing on`;
        if (titleDisplay) titleDisplay.innerText = FocusTimer.currentTaskTitle;
      } else {
        if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('focus')} Mindful Session`;
        if (titleDisplay) titleDisplay.innerText = 'Free Mindful Focus';
      }
    }
  }

  if (window.FocusAtmosphereAnimator && typeof window.FocusAtmosphereAnimator.syncVisibility === 'function') {
    window.FocusAtmosphereAnimator.syncVisibility();
  }
  if (typeof window.syncFocusTimer === 'function' && FocusTimer.isRunning) {
    window.syncFocusTimer();
  } else if (typeof updateDisplay === 'function') {
    updateDisplay();
  }
}

function initBrandIdentity() {
  const wrap = document.getElementById('brand-avatar-wrap');
  if (wrap) {
    wrap.innerHTML = ChalkflowBrand.renderPrimaryLogoSVG(208, 48);
    wrap.title = "Chalkflow • Mindful Productivity (Click for chalk dust)";
    wrap.addEventListener('click', () => {
      AudioEngine.playChalkScratch();
      emitDustParticles(wrap.getBoundingClientRect());
      showToast("🌱 Chalkflow: Mindful productivity, one stroke at a time!");
    });
  }

  const focusBrandAvatar = document.getElementById('focus-brand-avatar');
  if (focusBrandAvatar) {
    focusBrandAvatar.innerHTML = ChalkflowBrand.renderSproutIconSVG(30);
  }
}

function setMobileNavOpen(isOpen) {
  const open = Boolean(isOpen);
  document.body.classList.toggle('mobile-nav-open', open);
  ['btn-mobile-nav-toggle', 'btn-focus-mobile-nav-toggle'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      setMobileNavOpen(false);
      navigateToSurface(btn.dataset.surface);
    });
  });

  ['btn-mobile-nav-toggle', 'btn-focus-mobile-nav-toggle'].forEach(id => {
    const toggleBtn = document.getElementById(id);
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        setMobileNavOpen(!document.body.classList.contains('mobile-nav-open'));
      });
    }
  });

  const backdrop = document.getElementById('mobile-nav-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', () => setMobileNavOpen(false));
  }

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.innerWidth <= 860) setMobileNavOpen(false);
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && document.body.classList.contains('mobile-nav-open')) {
      setMobileNavOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('mobile-nav-open')) {
      setMobileNavOpen(false);
    }
  });

  navigateToSurface(AppState.activeSurface || 'dashboard');
}

// --------------------------------------------------------------------------
// C. DASHBOARD CONTROLLER (PROGRESS RINGS, BOXES & COLLECTED SPECIES)
// --------------------------------------------------------------------------
const CALM_SUPPORTIVE_MESSAGES = [
  "One thing at a time. The rest can wait.",
  "Quiet progress is still genuine progress.",
  "Breathe easy. Growth doesn't need to be rushed.",
  "Focus on what is right in front of you.",
  "Small, steady steps carry the day.",
  "Allow yourself space to pause today.",
  "Root yourself in the present moment.",
  "Patience nurtures what effort begins."
];

let currentSupportiveQuoteIndex = 0;

function updateDashboardSupportiveQuote() {
  const quoteEl = document.getElementById('dash-supportive-quote');
  if (quoteEl) {
    quoteEl.innerText = `"${CALM_SUPPORTIVE_MESSAGES[currentSupportiveQuoteIndex % CALM_SUPPORTIVE_MESSAGES.length]}"`;
  }
}

function cycleDashboardSupportiveQuote() {
  currentSupportiveQuoteIndex = (currentSupportiveQuoteIndex + 1) % CALM_SUPPORTIVE_MESSAGES.length;
  updateDashboardSupportiveQuote();
}

const BreatherController = {
  isOpen: false,
  isPaused: false,
  remainingSeconds: 60,
  timerId: null,
  cycleIntervalId: null,
  phase: 'inhale',

  init() {
    const openBtn = document.getElementById('btn-open-breather');
    const closeBtn = document.getElementById('btn-close-breather-modal');
    const pauseBtn = document.getElementById('btn-breather-pause');
    const doneBtn = document.getElementById('btn-breather-done');
    const cycleQuoteBtn = document.getElementById('btn-cycle-quote');

    if (openBtn) openBtn.addEventListener('click', () => this.open());
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    if (pauseBtn) pauseBtn.addEventListener('click', () => this.togglePause());
    if (doneBtn) doneBtn.addEventListener('click', () => this.close());
    if (cycleQuoteBtn) cycleQuoteBtn.addEventListener('click', () => cycleDashboardSupportiveQuote());

    const modal = document.getElementById('breather-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.close();
      });
    }
  },

  open() {
    this.isOpen = true;
    this.isPaused = false;
    this.remainingSeconds = 60;
    this.phase = 'inhale';

    const modal = document.getElementById('breather-modal');
    if (modal) modal.style.display = 'flex';

    const circle = document.getElementById('breather-circle');
    const prompt = document.getElementById('breather-prompt');
    const timerDisplay = document.getElementById('breather-timer-display');
    const pauseBtn = document.getElementById('btn-breather-pause');

    if (circle) {
      circle.className = 'breather-circle-glow inhale';
    }
    if (prompt) prompt.innerText = 'Breathe in gently...';
    if (timerDisplay) timerDisplay.innerText = '60s';
    if (pauseBtn) pauseBtn.innerHTML = `${uiIcon('pause')} Pause`;

    this.startTimers();
  },

  close() {
    this.isOpen = false;
    this.isPaused = false;
    this.clearTimers();
    const modal = document.getElementById('breather-modal');
    if (modal) modal.style.display = 'none';
  },

  togglePause() {
    if (!this.isOpen) return;
    this.isPaused = !this.isPaused;
    const pauseBtn = document.getElementById('btn-breather-pause');
    const prompt = document.getElementById('breather-prompt');

    if (this.isPaused) {
      if (pauseBtn) pauseBtn.innerHTML = `${uiIcon('play')} Resume`;
      if (prompt) prompt.innerText = 'Paused. Take your time...';
    } else {
      if (pauseBtn) pauseBtn.innerHTML = `${uiIcon('pause')} Pause`;
      if (prompt) prompt.innerText = this.phase === 'inhale' ? 'Breathe in gently...' : 'Breathe out gently...';
    }
  },

  startTimers() {
    this.clearTimers();

    this.timerId = setInterval(() => {
      if (!this.isOpen || this.isPaused) return;
      this.remainingSeconds--;
      const timerDisplay = document.getElementById('breather-timer-display');
      if (timerDisplay) timerDisplay.innerText = `${this.remainingSeconds}s`;

      if (this.remainingSeconds <= 0) {
        this.onComplete();
      }
    }, 1000);

    this.cycleIntervalId = setInterval(() => {
      if (!this.isOpen || this.isPaused) return;
      this.phase = this.phase === 'inhale' ? 'exhale' : 'inhale';
      const circle = document.getElementById('breather-circle');
      const prompt = document.getElementById('breather-prompt');

      if (circle) {
        circle.className = `breather-circle-glow ${this.phase}`;
      }
      if (prompt) {
        prompt.innerText = this.phase === 'inhale' ? 'Breathe in gently...' : 'Breathe out gently...';
      }
    }, 4500);
  },

  clearTimers() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.cycleIntervalId) {
      clearInterval(this.cycleIntervalId);
      this.cycleIntervalId = null;
    }
  },

  onComplete() {
    this.clearTimers();
    const prompt = document.getElementById('breather-prompt');
    const timerDisplay = document.getElementById('breather-timer-display');
    const circle = document.getElementById('breather-circle');

    if (prompt) prompt.innerText = 'Peaceful pause complete ✨';
    if (timerDisplay) timerDisplay.innerText = '0s';
    if (circle) circle.className = 'breather-circle-glow';

    showToast('Take this calm with you into your day. 🌿');
    setTimeout(() => {
      if (this.isOpen) this.close();
    }, 2000);
  }
};

function initDashboard() {
  BreatherController.init();
  updateDashboardSupportiveQuote();
  // Navigation links within dashboard boxes
  document.querySelectorAll('.dash-nav-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSurface = btn.dataset.goto;
      if (targetSurface) {
        navigateToSurface(targetSurface);
      }
    });
  });

  // Rename Today's Star Flower directly from Dashboard Big Box 2
  const renameTodayBtn = document.getElementById('btn-rename-today-flower');
  const renameTodayTitle = document.getElementById('dash-today-specimen-name');
  const renameTodayBox = document.getElementById('dash-rename-today-box');
  const renameTodayInput = document.getElementById('input-dash-rename-flower');
  const saveTodayBtn = document.getElementById('btn-save-dash-flower-name');
  const cancelTodayBtn = document.getElementById('btn-cancel-dash-flower-name');

  const toggleTodayRename = () => {
    if (!renameTodayBox) return;
    const isVisible = renameTodayBox.style.display !== 'none';
    if (isVisible) {
      renameTodayBox.style.display = 'none';
    } else {
      renameTodayBox.style.display = 'flex';
      const current = AppState.gardenData[TODAY_DAY_NUM]?.specimen || 'Sunburst Dahlia';
      if (renameTodayInput) {
        renameTodayInput.value = current;
        renameTodayInput.focus();
        renameTodayInput.select();
      }
    }
  };

  if (renameTodayBtn) renameTodayBtn.addEventListener('click', toggleTodayRename);
  if (renameTodayTitle) renameTodayTitle.addEventListener('click', toggleTodayRename);
  if (cancelTodayBtn) cancelTodayBtn.addEventListener('click', () => {
    if (renameTodayBox) renameTodayBox.style.display = 'none';
  });

  const saveTodayRename = () => {
    if (!renameTodayInput) return;
    const newName = renameTodayInput.value.trim();
    if (newName) {
      if (!AppState.gardenData[TODAY_DAY_NUM]) {
        AppState.gardenData[TODAY_DAY_NUM] = { specimen: newName, tasks: 0, planned: 0, focus: 0, stage: 0 };
      }
      AppState.gardenData[TODAY_DAY_NUM].specimen = newName;
      saveState();
      AudioEngine.playChalkScratch();
      if (saveTodayBtn) emitDustParticles(saveTodayBtn.getBoundingClientRect());
      showToast(`🌸 Renamed today's star flower to "${newName}"!`);
      if (renameTodayBox) renameTodayBox.style.display = 'none';
      renderDashboard();
      renderProgressGarden();
    }
  };

  if (saveTodayBtn) saveTodayBtn.addEventListener('click', saveTodayRename);
  if (renameTodayInput) {
    renameTodayInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveTodayRename();
      } else if (e.key === 'Escape') {
        if (renameTodayBox) renameTodayBox.style.display = 'none';
      }
    });
  }

  // Dashboard Quick Task Entry (uses existing Today's Slate task pipeline)
  const dashQuickForm = document.getElementById('dash-quick-add-form');
  if (dashQuickForm) {
    dashQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('dash-task-title-input');
      const title = titleInput ? titleInput.value.trim() : '';
      if (!title) return;

      const priorityEl = dashQuickForm.querySelector('input[name="dash-task-priority"]:checked');
      const priority = priorityEl ? priorityEl.value : 'HIGH';
      const categoryEl = document.getElementById('dash-task-category-select');
      const category = categoryEl ? categoryEl.value : 'ACADEMIC';
      const estEl = document.getElementById('dash-task-est-time');
      const estTime = estEl ? parseInt(estEl.value, 10) || 30 : 30;

      createTodayTask({ title, priority, category, estTime });
      dashQuickForm.reset();
    });
  }

  // Dashboard "Start Free Focus" action for unanchored mindful focus
  const freeFocusBtn = document.getElementById('btn-dash-free-focus');
  if (freeFocusBtn) {
    freeFocusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openFocusSession(null);
    });
  }

  renderDashboard();
}

function createTodayTask({ title, priority = 'HIGH', category = 'ACADEMIC', estTime = 30 }) {
  const newTask = {
    id: `task-${Date.now()}`,
    title,
    priority,
    category,
    estTime,
    targetDate: TODAY_DATE,
    status: 'TODO',
    isCarriedOver: false,
    subtasks: [],
    isExpanded: false
  };

  AppState.tasks.unshift(newTask);
  saveState();
  updateGlobalGrowthMetrics();
  renderTodaySlate();
  renderDashboard();
  renderSidebarSummary();
  AudioEngine.playChalkScratch();
  showToast('Pinned task to Today\'s Slate');
  return newTask;
}

function renderDashboard() {
  const dashView = document.getElementById('view-dashboard');
  if (!dashView) return;

  updateUserGreeting();
  updateDashboardSupportiveQuote();

  const circumference = 213.63; // 2 * Math.PI * 34 for r=34

  // 1. TOP METRICS: TASKS PROGRESS RING
  const todayTasks = getScheduledTasksForDate(TODAY_DATE);
  const dayGarden = AppState.gardenData[TODAY_DAY_NUM] || {};
  const erasedCount = dayGarden.erasedTasksCount || 0;
  const completedTasks = todayTasks.filter(t => t.status === 'COMPLETED').length + erasedCount;
  const totalTasks = todayTasks.length + erasedCount;
  const tasksPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const tasksCircle = document.getElementById('ring-tasks-circle');
  const tasksPercentText = document.getElementById('ring-tasks-percent');
  const dashTasksRatio = document.getElementById('dash-tasks-ratio');
  const dashTasksSub = document.getElementById('dash-tasks-sub');

  if (tasksCircle) {
    tasksCircle.style.strokeDashoffset = circumference * (1 - tasksPercent / 100);
  }
  if (tasksPercentText) tasksPercentText.innerText = `${tasksPercent}%`;
  if (dashTasksRatio) dashTasksRatio.innerText = `${completedTasks} / ${totalTasks} Tasks`;
  if (dashTasksSub) {
    const remaining = totalTasks - completedTasks;
    dashTasksSub.innerText = remaining === 0 && totalTasks > 0 ? 'All slate tasks completed!' : `${remaining} task${remaining !== 1 ? 's' : ''} remaining today`;
  }

  // 2. TOP METRICS: HABITS PROGRESS RING
  const todayHabitStats = getHabitCompletionForDate(TODAY_DATE);
  const completedHabits = todayHabitStats.fullyMetCount;
  const totalHabits = todayHabitStats.totalScheduled;
  const habitsPercent = todayHabitStats.percentage;

  const habitsCircle = document.getElementById('ring-habits-circle');
  const habitsPercentText = document.getElementById('ring-habits-percent');
  const dashHabitsRatio = document.getElementById('dash-habits-ratio');
  const dashHabitsSub = document.getElementById('dash-habits-sub');

  if (habitsCircle) {
    habitsCircle.style.strokeDashoffset = circumference * (1 - habitsPercent / 100);
  }
  if (habitsPercentText) habitsPercentText.innerText = `${habitsPercent}%`;
  if (dashHabitsRatio) {
    dashHabitsRatio.innerText = (totalHabits === 0 && todayHabitStats.isScheduledRestDay)
      ? 'Rest Day'
      : `${completedHabits} / ${totalHabits} Habits Met`;
  }
  if (dashHabitsSub) {
    if (totalHabits === 0 && todayHabitStats.isScheduledRestDay) {
      dashHabitsSub.innerText = `${todayHabitStats.totalRest} habit${todayHabitStats.totalRest === 1 ? '' : 's'} resting today`;
    } else if (totalHabits === 0) {
      dashHabitsSub.innerText = 'No habits active — plant one in Habit Ledger!';
    } else {
      const restSuffix = todayHabitStats.totalRest > 0 ? ` · ${todayHabitStats.totalRest} resting` : '';
      dashHabitsSub.innerText = `${completedHabits} of ${totalHabits} scheduled goals met${restSuffix}`;
    }
  }

  // 3. TOP METRICS: FOCUS TIMED PROGRESS RING
  const focusGoal = 60; // 60 mins daily mindful focus target
  const currentFocus = AppState.focusTimeLoggedToday || 0;
  const focusPercent = Math.min(100, Math.round((currentFocus / focusGoal) * 100));

  const focusCircle = document.getElementById('ring-focus-circle');
  const focusPercentText = document.getElementById('ring-focus-percent');
  const dashFocusRatio = document.getElementById('dash-focus-ratio');
  const dashFocusSub = document.getElementById('dash-focus-sub');

  if (focusCircle) {
    focusCircle.style.strokeDashoffset = circumference * (1 - focusPercent / 100);
  }
  if (focusPercentText) focusPercentText.innerText = `${focusPercent}%`;
  if (dashFocusRatio) dashFocusRatio.innerText = `${currentFocus} / ${focusGoal}m`;
  if (dashFocusSub) {
    if (currentFocus >= focusGoal) {
      dashFocusSub.innerText = 'Daily 60m target reached!';
    } else {
      dashFocusSub.innerText = `${focusGoal - currentFocus}m left to 60m target`;
    }
  }

  // Clearly distinguish the 45-minute Full Bloom focus requirement from the 60-minute target
  const bloomBadge = document.getElementById('dash-focus-bloom-badge');
  const bloomFocusRequirement = 45;
  if (bloomBadge) {
    if (currentFocus >= bloomFocusRequirement) {
      bloomBadge.className = 'metric-bloom-badge met';
      bloomBadge.innerHTML = `${uiIcon('check')} Bloom Met`;
      bloomBadge.title = `Full Bloom 45-minute focus condition met (${currentFocus}m recorded)`;
    } else {
      bloomBadge.className = 'metric-bloom-badge';
      bloomBadge.innerHTML = `${uiIcon('sprout')} ${currentFocus}/${bloomFocusRequirement}m Bloom`;
      bloomBadge.title = `${bloomFocusRequirement - currentFocus}m more focus needed today for Full Bloom`;
    }
  }

  // 4. MIDDLE ROW: BIG BOX 1 - TODAY'S TASKS ALL TOGETHER
  const taskStream = document.getElementById('dash-tasks-stream');
  const todayBadge = document.getElementById('dash-today-count-badge');
  if (todayBadge) todayBadge.innerText = `${todayTasks.length} task${todayTasks.length !== 1 ? 's' : ''}`;

  if (taskStream) {
    taskStream.innerHTML = '';
    if (todayTasks.length === 0) {
      taskStream.innerHTML = `
        <div class="dash-task-empty">
          <div class="dash-empty-seed">${ChalkBotanicals.renderRestingSeed(44)}</div>
          <h4 class="chalk-font dash-empty-title">Your slate is clear today</h4>
          <p class="dash-empty-sub">Use quick entry above or focus freely on what matters.</p>
        </div>
      `;
    } else {
      const priorityWeights = { HIGH: 3, MEDIUM: 2, LOW: 1 };
      const sortedTodayTasks = [...todayTasks].sort((a, b) => {
        if (a.status !== b.status) return a.status === 'COMPLETED' ? 1 : -1;
        return (priorityWeights[b.priority] || 0) - (priorityWeights[a.priority] || 0);
      });

      sortedTodayTasks.forEach(task => {
        const item = document.createElement('div');
        const isDone = task.status === 'COMPLETED';
        const priorityClass = task.priority === 'HIGH' ? 'priority-high' : (task.priority === 'MEDIUM' ? 'priority-medium' : 'priority-low');
        const priorityDotClass = task.priority === 'HIGH' ? 'high' : (task.priority === 'MEDIUM' ? 'medium' : 'low');

        item.className = `dash-task-item ${priorityClass} ${isDone ? 'is-completed' : ''}`;

        const subtaskCount = task.subtasks ? task.subtasks.length : 0;
        const subtasksDone = task.subtasks ? task.subtasks.filter(s => s.completed).length : 0;
        const subtaskPill = subtaskCount > 0 ? `<span class="dash-task-pill">(${subtasksDone}/${subtaskCount})</span>` : '';
        const timePill = task.estTime ? `<span class="dash-task-pill">${uiIcon('clock')} ${task.estTime}m</span>` : '';
        const focusBtnHtml = !isDone ? `<button type="button" class="dash-task-focus-btn" title="Focus on this task" aria-label="Focus on ${task.title}">${uiIcon('play')}</button>` : '';

        item.innerHTML = `
          <div class="dash-task-check" title="Toggle completion">
            <span class="custom-chalk-checkbox ${isDone ? 'checked' : ''}">
              ${isDone ? uiIcon('check') : ''}
            </span>
          </div>
          <div class="dash-task-body">
            <span class="dash-priority-dot"><span class="priority-dot ${priorityDotClass}" aria-hidden="true"></span></span>
            <span class="dash-task-text" title="${task.title}">${task.title}</span>
            ${subtaskPill}
            ${timePill}
            ${focusBtnHtml}
          </div>
        `;

        const checkBtn = item.querySelector('.dash-task-check');
        checkBtn.addEventListener('click', () => {
          task.status = task.status === 'COMPLETED' ? 'TODO' : 'COMPLETED';
          if (task.status === 'COMPLETED') {
            AudioEngine.playPencilTick();
            emitDustParticles(checkBtn.getBoundingClientRect());
            showToast('Marked task complete! 🌱');
          } else {
            AudioEngine.playButtonTap();
            showToast('Reopened task to slate');
          }
          saveState();
          updateGlobalGrowthMetrics();
          renderTodaySlate();
          renderDashboard();
          renderSidebarSummary();
        });

        const focusBtn = item.querySelector('.dash-task-focus-btn');
        if (focusBtn) {
          focusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openFocusSession(task.id);
          });
        }

        taskStream.appendChild(item);
      });
    }
  }

  // 5. MIDDLE ROW: BIG BOX 2 - DAILY GROWTH PROGRESS
  const todayGardenData = AppState.gardenData[TODAY_DAY_NUM] || { specimen: 'Sunburst Dahlia', tasks: completedTasks, planned: totalTasks, focus: currentFocus, stage: 0 };
  const currentStage = todayGardenData.stage || 0;
  const specimenName = todayGardenData.specimen || 'Sunburst Dahlia';

  const stageNames = ['Resting Seed', 'The Sprout', 'Branching Stem', 'Swelling Bud', 'Full Bloom'];
  const stageQuotes = [
    '"Growth happens below the soil too. Ground yourself with your first task today."',
    '"A quiet shoot breaks the earth. Momentum begins with a single mindful action."',
    '"Stems and leaves expand into the light. Your rhythm is finding steady strength."',
    '"A budding blossom forms with patience. Full bloom is just a step away."',
    '"Radiant full bloom achieved today! Mindful consistency bore beautiful fruit."'
  ];

  const stagePill = document.getElementById('dash-growth-stage-pill');
  const flowerVisual = document.getElementById('dash-today-flower-visual');
  const specimenTitle = document.getElementById('dash-today-specimen-name');
  const quoteEl = document.getElementById('dash-growth-quote');

  const animClass = (activeStageEvolutionDay === TODAY_DAY_NUM && activeStageEvolutionClass) ? activeStageEvolutionClass : '';
  if (stagePill) stagePill.innerText = stageNames[currentStage];
  if (flowerVisual) flowerVisual.innerHTML = ChalkBotanicals.getBotanicalSVG(currentStage, 196, TODAY_DAY_NUM, animClass, specimenName);
  if (specimenTitle) specimenTitle.innerText = specimenName;
  if (quoteEl) quoteEl.innerText = stageQuotes[currentStage];

  const bloomHintEl = document.getElementById('dash-bloom-hint');
  if (bloomHintEl) {
    if (currentStage === 4) {
      bloomHintEl.innerHTML = `<span style="color:var(--chalk-amber); font-weight:600; display:inline-flex; align-items:center; gap:6px;">${uiIcon('sparkles')} Your flower is in full bloom!</span>`;
    } else {
      const tasksNeeded = Math.max(0, totalTasks - completedTasks);
      const focusNeeded = Math.max(0, 45 - currentFocus);

      let hintText = '';
      if (totalTasks === 0) {
        hintText = `Add tasks to your slate and record 45 minutes of focus to bloom.`;
      } else if (tasksNeeded > 0 && focusNeeded > 0) {
        hintText = `${tasksNeeded} task${tasksNeeded !== 1 ? 's' : ''} and ${focusNeeded} minutes of focus to bloom.`;
      } else if (tasksNeeded > 0 && focusNeeded === 0) {
        hintText = `Focus goal reached! Finish your remaining ${tasksNeeded} task${tasksNeeded !== 1 ? 's' : ''} to bloom.`;
      } else if (tasksNeeded === 0 && focusNeeded > 0) {
        hintText = `All tasks done! Just ${focusNeeded} minute${focusNeeded !== 1 ? 's' : ''} of focus left.`;
      } else {
        hintText = `Add tasks to your slate and record 45 minutes of focus to bloom.`;
      }
      bloomHintEl.innerText = hintText;
    }
  }

  const stepperSteps = document.querySelectorAll('.dash-stages-stepper .stepper-step');
  stepperSteps.forEach(step => {
    const stepIdx = parseInt(step.dataset.step, 10);
    step.classList.remove('active', 'completed');
    if (stepIdx === currentStage) {
      step.classList.add('active');
    } else if (stepIdx < currentStage) {
      step.classList.add('completed');
    }
  });

  // 6. BOTTOM ROW: BIG BOX 3 - COLLECTED BOTANICALS & SPECIES SHOWCASE
  const collectionGrid = document.getElementById('dash-collected-plants-grid');
  const countBadge = document.getElementById('dash-collected-count-badge');

  if (collectionGrid) {
    collectionGrid.innerHTML = '';

    const bloomedDays = [];
    for (let d = 1; d <= 31; d++) {
      if (AppState.gardenData[d] && AppState.gardenData[d].stage === 4) {
        if (d <= TODAY_DAY_NUM || AppState.gardenData[d].isImported) {
          bloomedDays.push(d);
        }
      }
    }
    if (currentStage === 4 && !bloomedDays.includes(TODAY_DAY_NUM)) {
      bloomedDays.push(TODAY_DAY_NUM);
    }

    const collectedSpecies = bloomedDays.map(d => {
      const g = AppState.gardenData[d] || {};
      return {
        day: d,
        name: g.specimen || (typeof BOTANICAL_SPECIMENS_OCTOBER !== 'undefined' ? BOTANICAL_SPECIMENS_OCTOBER[d - 1] : 'Wild Botanical'),
        focus: g.focus || 90,
        tasks: g.tasks || 5
      };
    });

    if (countBadge) countBadge.innerText = `${collectedSpecies.length} harvested`;

    if (collectedSpecies.length === 0) {
      collectionGrid.innerHTML = `
        <div class="dash-plants-empty-banner">
          <div class="empty-banner-icon">${uiIcon('sprout')}</div>
          <div class="empty-banner-content">
            <h5 class="empty-banner-title chalk-font">Your Herbarium Awaits</h5>
            <p class="empty-banner-sub">Complete all daily slate tasks and at least 45 minutes of Deep Focus today to bloom and harvest your first botanical specimen.</p>
          </div>
        </div>
      `;
    } else {
      collectedSpecies.forEach((plant, idx) => {
        const card = document.createElement('div');
        card.className = 'dash-plant-card';
        card.style.cursor = 'pointer';
        card.title = `Click to inspect or rename ${plant.name}`;
        const plateNum = String(idx + 1).padStart(2, '0');
        const shortMonth = (CurrentDateInfo?.monthName || 'Nov').slice(0, 3);
        card.innerHTML = `
          <div class="herbarium-plate-header">
            <span>Plate ${plateNum}</span>
            <span>${shortMonth} ${plant.day}</span>
          </div>
          <div class="dash-plant-svg-wrap">
            ${ChalkBotanicals.getBotanicalSVG(4, 88, plant.day, '', plant.name)}
          </div>
          <div class="dash-plant-name">${plant.name}</div>
          <div class="dash-plant-meta">${plant.tasks} task${plant.tasks === 1 ? '' : 's'} · ${plant.focus}m focus</div>
        `;
        card.addEventListener('click', () => {
          const g = AppState.gardenData[plant.day] || { stage: 4, specimen: plant.name, tasks: plant.tasks, focus: plant.focus };
          openGardenDayModal(plant.day, g, 'Full Bloom');
        });
        collectionGrid.appendChild(card);
      });
    }
  }
}

// --------------------------------------------------------------------------
// D. TODAY'S SLATE (STRICT PRIORITY STREAM: RED -> YELLOW -> GREEN)
// --------------------------------------------------------------------------
let lastDeletedTaskState = null;
let upcomingWeekOffset = 0;

function formatCategoryDisplay(cat) {
  if (!cat) return 'Focus';
  const map = { ACADEMIC: 'Focus', CREATIVE: 'Creative', WELLNESS: 'Wellness' };
  return map[cat.toUpperCase()] || (cat.charAt(0).toUpperCase() + cat.slice(1).toLowerCase());
}

function formatPriorityDisplay(priority) {
  if (!priority) return 'Medium';
  return priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase();
}

function syncUndoDeleteButtons() {
  const show = Boolean(lastDeletedTaskState && lastDeletedTaskState.task);
  ['btn-undo-delete-today', 'btn-undo-delete-upcoming'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.style.display = show ? 'inline-flex' : 'none';
  });
}

function restoreLastDeletedTask() {
  if (!lastDeletedTaskState || !lastDeletedTaskState.task) return;
  const { task, index } = lastDeletedTaskState;
  lastDeletedTaskState = null;

  const insertAt = Math.min(Math.max(0, index), AppState.tasks.length);
  AppState.tasks.splice(insertAt, 0, task);

  AudioEngine.playChalkScratch();
  saveState();
  updateGlobalGrowthMetrics();
  renderTodaySlate();
  renderUpcomingTasks();
  renderDashboard();
  renderSidebarSummary();
  syncUndoDeleteButtons();
  showToast(`Restored "${task.title}"`);
}

function deleteTaskWithUndo(taskId) {
  const index = (AppState.tasks || []).findIndex(t => t && t.id === taskId);
  if (index === -1) return;
  const task = AppState.tasks[index];
  lastDeletedTaskState = {
    task: JSON.parse(JSON.stringify(task)),
    index
  };

  AppState.tasks.splice(index, 1);
  AudioEngine.playFeltEraserSweep();
  saveState();
  updateGlobalGrowthMetrics();
  renderTodaySlate();
  renderUpcomingTasks();
  renderDashboard();
  renderSidebarSummary();
  syncUndoDeleteButtons();
  showToast(`Deleted "${task.title}"`, {
    onUndo: restoreLastDeletedTask,
    duration: 6000
  });
}

function initQuickOptionsToggle({ btnId, rowId, summaryId, formId, getSummary }) {
  const btn = document.getElementById(btnId);
  const row = document.getElementById(rowId);
  const summaryEl = document.getElementById(summaryId);
  const form = document.getElementById(formId);

  const refreshSummary = () => {
    if (summaryEl && typeof getSummary === 'function') {
      summaryEl.innerText = getSummary();
    }
  };

  if (btn && row) {
    btn.addEventListener('click', () => {
      const isHidden = row.style.display === 'none' || !row.style.display;
      row.style.display = isHidden ? 'flex' : 'none';
      btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      btn.classList.toggle('is-open', isHidden);
    });
  }

  if (form) {
    form.addEventListener('change', refreshSummary);
    form.addEventListener('input', refreshSummary);
    form.addEventListener('reset', () => {
      setTimeout(refreshSummary, 0);
    });
  }

  refreshSummary();
}

function initTodaySlate() {
  const form = document.getElementById('today-add-form');
  const eraseCompletedBtn = document.getElementById('btn-erase-completed');
  const undoEraseBtn = document.getElementById('btn-undo-erase');
  const undoCountSpan = document.getElementById('undo-erase-count');

  initQuickOptionsToggle({
    btnId: 'btn-slate-options-toggle',
    rowId: 'slate-options-row',
    summaryId: 'slate-options-summary',
    formId: 'today-add-form',
    getSummary: () => {
      const pri = document.querySelector('input[name="task-priority"]:checked')?.value || 'HIGH';
      const cat = document.getElementById('task-category-select')?.value || 'ACADEMIC';
      const est = document.getElementById('task-est-time')?.value || '30';
      return `${formatPriorityDisplay(pri)} • ${formatCategoryDisplay(cat)} • ${est}m`;
    }
  });

  const undoDeleteTodayBtn = document.getElementById('btn-undo-delete-today');
  if (undoDeleteTodayBtn) {
    undoDeleteTodayBtn.addEventListener('click', restoreLastDeletedTask);
  }

  const completedCollapseBtn = document.getElementById('btn-toggle-completed-collapse');
  if (completedCollapseBtn) {
    completedCollapseBtn.addEventListener('click', () => {
      AppState.completedCollapsed = !AppState.completedCollapsed;
      saveState();
      renderTodaySlate();
    });
  }

  function updateUndoButtonVisibility() {
    const list = AppState.recentlyErasedTasks || [];
    if (undoEraseBtn) {
      if (list.length > 0) {
        undoEraseBtn.style.display = 'inline-flex';
        if (undoCountSpan) undoCountSpan.innerText = list.length;
      } else {
        undoEraseBtn.style.display = 'none';
      }
    }
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('task-title-input').value.trim();
      if (!title) return;
      const priority = document.querySelector('input[name="task-priority"]:checked').value;
      const category = document.getElementById('task-category-select').value;
      const estTime = parseInt(document.getElementById('task-est-time').value, 10);

      createTodayTask({ title, priority, category, estTime });
      form.reset();
    });
  }

  if (eraseCompletedBtn) {
    eraseCompletedBtn.addEventListener('click', () => {
      const completedToday = AppState.tasks.filter(t => t.status === 'COMPLETED' && t.targetDate === TODAY_DATE);
      if (completedToday.length === 0) {
        showToast('No completed tasks to erase.');
        return;
      }

      AudioEngine.playFeltEraserSweep();
      emitDustParticles(eraseCompletedBtn.getBoundingClientRect());

      // Save to undo buffer
      AppState.recentlyErasedTasks = completedToday.map(t => ({ ...t }));

      // Preserve completed tasks count in Progress Garden
      if (!AppState.gardenData[TODAY_DAY_NUM]) {
        AppState.gardenData[TODAY_DAY_NUM] = {
          specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
          tasks: 0,
          planned: 0,
          focus: 0,
          stage: 0
        };
      }
      AppState.gardenData[TODAY_DAY_NUM].erasedTasksCount = (AppState.gardenData[TODAY_DAY_NUM].erasedTasksCount || 0) + completedToday.length;

      // Filter out completed tasks from the active slate
      AppState.tasks = AppState.tasks.filter(t => !(t.status === 'COMPLETED' && t.targetDate === TODAY_DATE));
      saveState();
      updateGlobalGrowthMetrics();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
      updateUndoButtonVisibility();
      showToast(`Erased ${completedToday.length} completed task${completedToday.length > 1 ? 's' : ''} into resting soil ✨ (Undo available)`);
    });
  }

  if (undoEraseBtn) {
    undoEraseBtn.addEventListener('click', () => {
      const toRestore = AppState.recentlyErasedTasks || [];
      if (toRestore.length === 0) return;

      AudioEngine.playChalkScratch();
      emitDustParticles(undoEraseBtn.getBoundingClientRect());

      // Restore tasks back into AppState.tasks
      AppState.tasks = [...toRestore, ...AppState.tasks];

      // Deduct from gardenData erasedTasksCount so active + erased remains identical (saved garden progress unaffected)
      if (AppState.gardenData[TODAY_DAY_NUM]) {
        AppState.gardenData[TODAY_DAY_NUM].erasedTasksCount = Math.max(
          0,
          (AppState.gardenData[TODAY_DAY_NUM].erasedTasksCount || 0) - toRestore.length
        );
      }

      const count = toRestore.length;
      AppState.recentlyErasedTasks = [];
      saveState();
      updateGlobalGrowthMetrics();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
      updateUndoButtonVisibility();
      showToast(`Restored ${count} task${count > 1 ? 's' : ''} to Today's Slate ✨`);
    });
  }

  updateUndoButtonVisibility();
  syncUndoDeleteButtons();
  renderTodaySlate();
}

let currentSlateSuggestionIndex = 0;

function renderSlateNextSuggestion(todayTasks) {
  const suggestionCard = document.getElementById('slate-next-suggestion-card');
  const titleEl = document.getElementById('suggestion-task-title');
  const metaTimeEl = document.getElementById('suggestion-meta-time');
  const metaStepsEl = document.getElementById('suggestion-meta-steps');
  const metaPriorityEl = document.getElementById('suggestion-meta-priority');
  const focusBtn = document.getElementById('btn-suggestion-focus');
  const cycleBtn = document.getElementById('btn-suggestion-cycle');
  const totalCountSpan = document.getElementById('slate-total-count');

  if (totalCountSpan) totalCountSpan.innerText = todayTasks.length;

  if (!suggestionCard || !titleEl) return;

  const uncompletedTasks = todayTasks.filter(t => t.status !== 'COMPLETED');

  if (uncompletedTasks.length > 0) {
    const priorityWeight = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
    const sorted = [...uncompletedTasks].sort((a, b) => (priorityWeight[a.priority] || 2) - (priorityWeight[b.priority] || 2));
    const task = sorted[currentSlateSuggestionIndex % sorted.length];

    suggestionCard.style.display = 'flex';
    titleEl.innerText = task.title;
    titleEl.title = task.title;

    if (metaTimeEl) metaTimeEl.innerHTML = `${uiIcon('clock')} ${task.estTime || 30} min`;
    const stepCount = task.subtasks && task.subtasks.length > 0 ? task.subtasks.length : 1;
    if (metaStepsEl) metaStepsEl.innerText = `${stepCount} step${stepCount !== 1 ? 's' : ''}`;
    if (metaPriorityEl) metaPriorityEl.innerText = `${task.priority.charAt(0) + task.priority.slice(1).toLowerCase()} priority`;

    if (focusBtn) {
      focusBtn.innerHTML = `${uiIcon('play')} Start Focusing`;
      focusBtn.onclick = () => openFocusSession(task.id);
    }

    if (cycleBtn) {
      cycleBtn.style.display = sorted.length > 1 ? 'inline-flex' : 'none';
      cycleBtn.onclick = () => {
        currentSlateSuggestionIndex = (currentSlateSuggestionIndex + 1) % sorted.length;
        renderSlateNextSuggestion(todayTasks);
      };
    }
  } else if (todayTasks.length > 0) {
    suggestionCard.style.display = 'flex';
    titleEl.innerText = 'All planned tasks are complete today!';
    if (metaTimeEl) metaTimeEl.innerHTML = `${uiIcon('sparkles')} Full bloom rhythm`;
    if (metaStepsEl) metaStepsEl.innerText = `${todayTasks.length} tasks finished`;
    if (metaPriorityEl) metaPriorityEl.innerText = 'Peace of mind';
    if (focusBtn) {
      focusBtn.innerHTML = `${uiIcon('play')} Free Focus Session`;
      focusBtn.onclick = () => openFocusSession(null);
    }
    if (cycleBtn) cycleBtn.style.display = 'none';
  } else {
    suggestionCard.style.display = 'flex';
    titleEl.innerText = 'Your slate is quiet and clear';
    if (metaTimeEl) metaTimeEl.innerHTML = `${uiIcon('sprout')} Ready for today`;
    if (metaStepsEl) metaStepsEl.innerText = `0 tasks`;
    if (metaPriorityEl) metaPriorityEl.innerText = `Gentle pace`;
    if (focusBtn) {
      focusBtn.innerHTML = `${uiIcon('play')} Start Free Focus`;
      focusBtn.onclick = () => openFocusSession(null);
    }
    if (cycleBtn) cycleBtn.style.display = 'none';
  }
}

function renderTodaySlate() {
  const taskList = document.getElementById('unified-today-task-list');
  const completedSection = document.getElementById('slate-completed-section');
  const completedList = document.getElementById('slate-completed-task-list');
  const completedCountEl = document.getElementById('slate-completed-count');
  const completedCollapseBtn = document.getElementById('btn-toggle-completed-collapse');
  const completedIcon = document.getElementById('completed-collapse-icon');
  const badge = document.getElementById('today-pending-badge');
  const undoBtn = document.getElementById('btn-undo-erase');
  const undoCountSpan = document.getElementById('undo-erase-count');

  if (undoBtn) {
    const list = AppState.recentlyErasedTasks || [];
    if (list.length > 0) {
      undoBtn.style.display = 'inline-flex';
      if (undoCountSpan) undoCountSpan.innerText = list.length;
    } else {
      undoBtn.style.display = 'none';
    }
  }
  syncUndoDeleteButtons();

  if (!taskList) return;
  taskList.innerHTML = '';
  if (completedList) completedList.innerHTML = '';

  const todayTasks = AppState.tasks.filter(t => t.targetDate === TODAY_DATE);
  const pendingTasks = todayTasks.filter(t => t.status !== 'COMPLETED');
  const completedTasks = todayTasks.filter(t => t.status === 'COMPLETED');
  if (badge) badge.innerText = pendingTasks.length;
  renderSlateNextSuggestion(todayTasks);

  if (todayTasks.length === 0) {
    if (completedSection) completedSection.style.display = 'none';
    taskList.innerHTML = `
      <div class="slate-empty-state-card chalk-card">
        <div class="slate-empty-seed-wrap">${ChalkBotanicals.renderRestingSeed(52)}</div>
        <h4 class="chalk-font slate-empty-title">A Clean Slate</h4>
        <p class="slate-empty-desc">Add a task above or enjoy this quiet moment of rest.</p>
      </div>
    `;
    populateFocusTaskDropdown();
    return;
  }

  // Automatic Priority Sorting: High -> Medium -> Low
  const priorityWeight = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
  const sortByPriority = (a, b) => (priorityWeight[a.priority] || 2) - (priorityWeight[b.priority] || 2);

  if (pendingTasks.length === 0) {
    taskList.innerHTML = `<div class="slate-all-done-note">All tasks for today are completed — expand below to review or add another above.</div>`;
  } else {
    [...pendingTasks].sort(sortByPriority).forEach(t => {
      taskList.appendChild(createTaskCardElement(t));
    });
  }

  if (completedSection && completedList) {
    if (completedTasks.length === 0) {
      completedSection.style.display = 'none';
    } else {
      completedSection.style.display = 'block';
      if (completedCountEl) completedCountEl.innerText = completedTasks.length;
      const isCollapsed = Boolean(AppState.completedCollapsed);
      completedList.style.display = isCollapsed ? 'none' : 'flex';
      if (completedCollapseBtn) completedCollapseBtn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
      setUiIcon(completedIcon, isCollapsed ? 'chevron-right' : 'chevron-down');

      [...completedTasks].sort(sortByPriority).forEach(t => {
        completedList.appendChild(createTaskCardElement(t));
      });
    }
  }

  populateFocusTaskDropdown();
}

function createTaskCardElement(task) {
  const card = document.createElement('div');
  const isDone = task.status === 'COMPLETED';
  card.className = `task-card ${isDone ? 'completed' : ''}`;
  card.id = `card-${task.id}`;

  const priorityDotClass = task.priority === 'HIGH' ? 'high' : (task.priority === 'MEDIUM' ? 'medium' : 'low');
  const carriedBadge = task.isCarriedOver ? `<span class="carried-mini-indicator" title="Carried over from yesterday">↪ Carried</span>` : '';
  const estPill = task.estTime ? `<span class="meta-pill">${uiIcon('clock')} ${task.estTime}m</span>` : '';
  const catPill = `<span class="meta-pill">${uiIcon('tag')} ${formatCategoryDisplay(task.category)}</span>`;
  
  const subtasksCount = task.subtasks ? task.subtasks.length : 0;
  const subtasksCompleted = task.subtasks ? task.subtasks.filter(s => s.completed).length : 0;

  // Subtasks Drawer (collapsed by default unless task.isExpanded is true)
  let subtasksDrawerHTML = '';
  if (task.isExpanded) {
    const itemsHTML = (task.subtasks || []).map(sub => `
      <div class="nested-subtask-item ${sub.completed ? 'completed' : ''}" data-task-id="${task.id}" data-sub-id="${sub.id}">
        <span class="custom-chalk-checkbox nested-checkbox">${sub.completed ? uiIcon('check') : ''}</span>
        <span class="subtask-text">${sub.title}</span>
        <button type="button" class="subtask-delete-btn" title="Delete micro-step" data-action="delete-subtask" data-task-id="${task.id}" data-sub-id="${sub.id}">
          ${uiIcon('close')}
        </button>
      </div>
    `).join('');

    subtasksDrawerHTML = `
      <div class="subtasks-drawer-inline">
        <div class="subtasks-list-container">
          ${itemsHTML || '<div class="subtasks-empty">No micro-steps yet. Add one below:</div>'}
        </div>
        <div class="inline-subtask-add-row">
          <input type="text" class="chalk-input subtask-mini-input" placeholder="+ Add a micro-step..." data-task-id="${task.id}">
          <button type="button" class="chalk-btn secondary-btn subtask-add-btn" data-action="add-subtask" data-task-id="${task.id}">Add</button>
        </div>
      </div>
    `;
  }

  card.innerHTML = `
    <div class="task-main-row">
      <!-- Checkbox -->
      <div class="task-checkbox-wrap" data-task-id="${task.id}" title="${isDone ? 'Mark uncompleted' : 'Mark completed'}">
        <div class="custom-chalk-checkbox">${isDone ? uiIcon('check') : ''}</div>
      </div>
      
      <!-- Interactive Task Body -->
      <div class="task-body-interactive">
        <div class="task-title-line">
          <span class="task-priority-dot" title="${task.priority} Priority"><span class="priority-dot ${priorityDotClass}" aria-hidden="true"></span></span>
          <span class="task-title">${task.title}</span>
          ${carriedBadge}
        </div>
        <div class="task-meta-row">
          ${estPill}
          ${catPill}
        </div>
      </div>

      <!-- Actions -->
      <div class="task-actions">
        <!-- Dedicated Steps Button (Collapsed by default, toggles drawer) -->
        <button class="subtasks-toggle-btn ${task.isExpanded ? 'expanded' : ''}" title="View & add micro-steps" data-subtasks-toggle="${task.id}">
          ${uiIcon('list-check')} Steps ${subtasksCount > 0 ? `<span class="steps-count">(${subtasksCompleted}/${subtasksCount})</span>` : ''}
        </button>

        <!-- Edit Button -->
        <button type="button" class="icon-action-btn edit-task-btn" title="Edit task details" data-edit-task="${task.id}" aria-label="Edit task">
          ${uiIcon('pen')}
        </button>

        <!-- Focus Button -->
        <button class="focus-task-btn" title="Start Deep Focus with this task" data-focus-task="${task.id}">
          ${uiIcon('focus')} Focus
        </button>

        <!-- Erase/Delete Button -->
        <button class="icon-action-btn delete-btn" title="Delete task (with Undo)" data-task-id="${task.id}" aria-label="Delete task">
          ${uiIcon('close')}
        </button>
      </div>
    </div>
    ${subtasksDrawerHTML}
  `;

  // Checkbox Handler
  const checkWrap = card.querySelector('.task-checkbox-wrap');
  checkWrap.addEventListener('click', (e) => {
    e.stopPropagation();
    task.status = task.status === 'COMPLETED' ? 'TODO' : 'COMPLETED';
    if (task.status === 'COMPLETED') {
      if (task.subtasks) {
        task.subtasks.forEach(s => s.completed = true);
      }
      AudioEngine.playPencilTick();
      emitDustParticles(checkWrap.getBoundingClientRect());
      showToast('Marked task complete! 🌱');
    } else {
      if (task.subtasks) {
        task.subtasks.forEach(s => s.completed = false);
      }
      AudioEngine.playButtonTap();
      showToast('Reopened task to slate');
    }
    saveState();
    updateGlobalGrowthMetrics();
    renderTodaySlate();
    renderDashboard();
    renderSidebarSummary();
  });

  // Dedicated Steps Button Handler (Expands on click, collapses on re-click)
  const stepsBtn = card.querySelector('[data-subtasks-toggle]');
  stepsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    task.isExpanded = !task.isExpanded;
    saveState();
    renderTodaySlate();
  });

  // Edit Task Button Handler
  const editBtn = card.querySelector('[data-edit-task]');
  if (editBtn) {
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditTaskModal(task.id);
    });
  }

  // Focus Button Handler
  const focusBtn = card.querySelector('[data-focus-task]');
  focusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openFocusSession(task.id);
  });

  // Subtask Checkbox Handlers
  card.querySelectorAll('.nested-subtask-item').forEach(subEl => {
    subEl.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="delete-subtask"]')) return;
      e.stopPropagation();
      const subId = subEl.dataset.subId;
      const targetSub = (task.subtasks || []).find(s => s.id === subId);
      if (targetSub) {
        targetSub.completed = !targetSub.completed;
        const allDone = task.subtasks.length > 0 && task.subtasks.every(s => s.completed);
        if (allDone) {
          task.status = 'COMPLETED';
          AudioEngine.playPencilTick();
          emitDustParticles(subEl.getBoundingClientRect());
        } else if (task.status === 'COMPLETED' && !targetSub.completed) {
          task.status = 'TODO';
          AudioEngine.playButtonTap();
        } else {
          AudioEngine[targetSub.completed ? 'playPencilTick' : 'playButtonTap']();
        }
        saveState();
        updateGlobalGrowthMetrics();
        renderTodaySlate();
        renderDashboard();
        renderSidebarSummary();
      }
    });
  });

  // Subtask Delete Handlers
  card.querySelectorAll('[data-action="delete-subtask"]').forEach(delBtn => {
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      AudioEngine.playFeltEraserSweep();
      const subId = delBtn.dataset.subId;
      task.subtasks = (task.subtasks || []).filter(s => s.id !== subId);
      if (task.subtasks.length > 0 && task.subtasks.every(s => s.completed)) {
        task.status = 'COMPLETED';
      }
      saveState();
      updateGlobalGrowthMetrics();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
    });
  });

  // Add Subtask Inline Handler
  const miniInput = card.querySelector('.subtask-mini-input');
  const addSubBtn = card.querySelector('[data-action="add-subtask"]');

  function handleAddSubtask() {
    if (!miniInput) return;
    const val = miniInput.value.trim();
    if (val) {
      if (!task.subtasks) task.subtasks = [];
      task.subtasks.push({ id: `sub-${Date.now()}`, title: val, completed: false });
      if (task.status === 'COMPLETED') {
        task.status = 'TODO';
      }
      AudioEngine.playChalkScratch();
      saveState();
      updateGlobalGrowthMetrics();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
    }
  }

  if (miniInput) {
    miniInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddSubtask();
      }
    });
  }
  if (addSubBtn) {
    addSubBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleAddSubtask();
    });
  }

  // Delete Card Handler (with Undo)
  card.querySelector('.delete-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTaskWithUndo(task.id);
  });

  return card;
}

// --------------------------------------------------------------------------
// D. UPCOMING TASKS & TASK EDITING CONTROLLER
// --------------------------------------------------------------------------
function openEditTaskModal(taskId) {
  const modal = document.getElementById('edit-task-modal');
  const task = AppState.tasks.find(t => t.id === taskId);
  if (!modal || !task) return;

  const idInput = document.getElementById('edit-task-id');
  const titleInput = document.getElementById('edit-task-title');
  const dateInput = document.getElementById('edit-task-date');
  const estTimeInput = document.getElementById('edit-task-est-time');
  const catSelect = document.getElementById('edit-task-category');

  if (idInput) idInput.value = task.id;
  if (titleInput) titleInput.value = task.title || '';
  if (dateInput) {
    dateInput.min = TODAY_DATE;
    dateInput.value = task.targetDate || TODAY_DATE;
  }
  if (estTimeInput) estTimeInput.value = task.estTime || 45;
  if (catSelect) catSelect.value = task.category || 'ACADEMIC';

  const priorityRadios = document.querySelectorAll('input[name="edit-task-priority"]');
  priorityRadios.forEach(r => {
    r.checked = r.value === (task.priority || 'MEDIUM');
  });

  modal.style.display = 'flex';
  if (titleInput) {
    titleInput.focus();
    titleInput.select();
  }
}

function createUpcomingTaskCardElement(task) {
  const card = document.createElement('div');
  const isDone = task.status === 'COMPLETED';
  card.className = `task-card upcoming-task-card ${isDone ? 'completed' : ''}`;
  card.id = `card-${task.id}`;

  const priorityDotClass = task.priority === 'HIGH' ? 'high' : (task.priority === 'MEDIUM' ? 'medium' : 'low');
  const estPill = task.estTime ? `<span class="meta-pill">${uiIcon('clock')} ${task.estTime}m</span>` : '';
  const catPill = `<span class="meta-pill">${uiIcon('tag')} ${formatCategoryDisplay(task.category)}</span>`;
  
  const subtasksCount = task.subtasks ? task.subtasks.length : 0;
  const subtasksCompleted = task.subtasks ? task.subtasks.filter(s => s.completed).length : 0;
  const subtasksPill = subtasksCount > 0
    ? `<span class="meta-pill" title="${subtasksCompleted}/${subtasksCount} steps completed">${uiIcon('list-check')} ${subtasksCompleted}/${subtasksCount} steps</span>`
    : '';

  const displayDateStr = formatShortDate(task.targetDate);

  card.innerHTML = `
    <div class="task-main-row">
      <!-- Interactive Task Body -->
      <div class="task-body-interactive">
        <div class="task-title-line">
          <span class="task-priority-dot" title="${task.priority} Priority"><span class="priority-dot ${priorityDotClass}" aria-hidden="true"></span></span>
          <span class="task-title">${task.title}</span>
        </div>
        <div class="task-meta-row">
          <!-- Quick Date Reschedule Pill (Opens native calendar on click) -->
          <label class="meta-pill date-picker-pill" title="Click to reschedule date">
            ${uiIcon('calendar')}
            <span class="date-picker-label">${displayDateStr}</span>
            <input type="date" class="task-date-inline-input" value="${task.targetDate}" min="${TODAY_DATE}" data-task-id="${task.id}">
          </label>
          ${estPill}
          ${catPill}
          ${subtasksPill}
        </div>
      </div>

      <!-- Action Controls -->
      <div class="task-actions upcoming-task-actions">
        <!-- Edit Button -->
        <button type="button" class="icon-action-btn edit-task-btn" title="Edit task details" data-edit-id="${task.id}" aria-label="Edit task">
          ${uiIcon('pen')}
        </button>
        <!-- Move to Today Button -->
        <button type="button" class="chalk-btn secondary-btn move-today-btn" title="Move to Today's Slate" data-move-id="${task.id}">
          ${uiIcon('arrow-down')} Today
        </button>
        <!-- Delete Button -->
        <button type="button" class="icon-action-btn delete-btn" title="Delete task (with Undo)" data-delete-id="${task.id}" aria-label="Delete task">
          ${uiIcon('close')}
        </button>
      </div>
    </div>
  `;

  // Inline Quick Date Picker Handler
  const datePicker = card.querySelector('.task-date-inline-input');
  if (datePicker) {
    datePicker.addEventListener('change', (e) => {
      const newDate = e.target.value;
      if (!newDate) return;
      task.targetDate = newDate;
      if (task.targetDate === TODAY_DATE) {
        task.isCarriedOver = false;
        showToast(`Moved "${task.title}" to Today's Slate 🌱`);
      } else {
        showToast(`Rescheduled to ${formatShortDate(newDate)} 📅`);
      }
      AudioEngine.playChalkScratch();
      saveState();
      updateGlobalGrowthMetrics();
      renderUpcomingTasks();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
    });
  }

  // Move to Today Handler
  const moveBtn = card.querySelector('[data-move-id]');
  if (moveBtn) {
    moveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      task.targetDate = TODAY_DATE;
      task.isCarriedOver = false;
      AudioEngine.playChalkScratch();
      emitDustParticles(moveBtn.getBoundingClientRect());
      saveState();
      updateGlobalGrowthMetrics();
      renderUpcomingTasks();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
      showToast(`Moved "${task.title}" to Today's Slate 🌱`);
    });
  }

  // Edit Task Modal Handler
  const editBtn = card.querySelector('[data-edit-id]');
  if (editBtn) {
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditTaskModal(task.id);
    });
  }

  // Delete Card Handler (with Undo)
  const deleteBtn = card.querySelector('[data-delete-id]');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTaskWithUndo(task.id);
    });
  }

  return card;
}

function initUpcomingTasks() {
  const form = document.getElementById('upcoming-add-form');
  const dateInput = document.getElementById('upcoming-date-input');
  if (dateInput) {
    dateInput.min = TOMORROW_DATE;
    if (!dateInput.value || dateInput.value < TOMORROW_DATE) {
      dateInput.value = TOMORROW_DATE;
    }
  }

  initQuickOptionsToggle({
    btnId: 'btn-upcoming-options-toggle',
    rowId: 'upcoming-options-row',
    summaryId: 'upcoming-options-summary',
    formId: 'upcoming-add-form',
    getSummary: () => {
      const pri = document.querySelector('input[name="upcoming-priority"]:checked')?.value || 'MEDIUM';
      const cat = document.getElementById('upcoming-category-select')?.value || 'ACADEMIC';
      const est = document.getElementById('upcoming-est-time')?.value || '45';
      return `${formatPriorityDisplay(pri)} • ${formatCategoryDisplay(cat)} • ${est}m`;
    }
  });

  const undoDeleteUpcomingBtn = document.getElementById('btn-undo-delete-upcoming');
  if (undoDeleteUpcomingBtn) {
    undoDeleteUpcomingBtn.addEventListener('click', restoreLastDeletedTask);
  }

  const listViewBtn = document.getElementById('btn-upcoming-view-list');
  const weekViewBtn = document.getElementById('btn-upcoming-view-week');
  if (listViewBtn) {
    listViewBtn.addEventListener('click', () => {
      AppState.upcomingViewMode = 'list';
      saveState();
      renderUpcomingTasks();
    });
  }
  if (weekViewBtn) {
    weekViewBtn.addEventListener('click', () => {
      AppState.upcomingViewMode = 'week';
      saveState();
      renderUpcomingTasks();
    });
  }

  const prevWeekBtn = document.getElementById('btn-week-prev');
  const nextWeekBtn = document.getElementById('btn-week-next');
  const todayWeekBtn = document.getElementById('btn-week-today');
  if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
      upcomingWeekOffset -= 1;
      renderUpcomingTasks();
    });
  }
  if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
      upcomingWeekOffset += 1;
      renderUpcomingTasks();
    });
  }
  if (todayWeekBtn) {
    todayWeekBtn.addEventListener('click', () => {
      upcomingWeekOffset = 0;
      renderUpcomingTasks();
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('upcoming-title-input').value.trim();
      const targetDate = document.getElementById('upcoming-date-input').value || TOMORROW_DATE;
      const priorityRadio = document.querySelector('input[name="upcoming-priority"]:checked');
      const priority = priorityRadio ? priorityRadio.value : 'MEDIUM';
      const category = document.getElementById('upcoming-category-select').value;
      const estTimeInput = document.getElementById('upcoming-est-time');
      const estTime = estTimeInput ? (parseInt(estTimeInput.value, 10) || 45) : 45;

      const newTask = {
        id: `task-${Date.now()}`,
        title,
        priority,
        category,
        estTime,
        targetDate,
        status: 'TODO',
        isCarriedOver: false,
        subtasks: [],
        isExpanded: false
      };

      AppState.tasks.push(newTask);
      saveState();
      updateGlobalGrowthMetrics();
      renderUpcomingTasks();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
      form.reset();
      if (dateInput) dateInput.value = TOMORROW_DATE;
      AudioEngine.playChalkScratch();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) emitDustParticles(submitBtn.getBoundingClientRect());
      showToast('Scheduled task in Future Planning Shelf');
    });
  }

  // Edit Task Modal Event Handlers
  const editModal = document.getElementById('edit-task-modal');
  const closeEditBtn = document.getElementById('btn-close-edit-task-modal');
  const cancelEditBtn = document.getElementById('btn-cancel-edit-task');
  const editForm = document.getElementById('edit-task-form');

  const closeEditModal = () => {
    if (editModal) editModal.style.display = 'none';
  };

  if (closeEditBtn) closeEditBtn.addEventListener('click', closeEditModal);
  if (cancelEditBtn) cancelEditBtn.addEventListener('click', closeEditModal);
  if (editModal) {
    editModal.addEventListener('click', (e) => {
      if (e.target === editModal) closeEditModal();
    });
  }

  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const taskId = document.getElementById('edit-task-id').value;
      const task = AppState.tasks.find(t => t.id === taskId);
      if (!task) return;

      const newTitle = document.getElementById('edit-task-title').value.trim();
      const newDate = document.getElementById('edit-task-date').value;
      const newEstTime = parseInt(document.getElementById('edit-task-est-time').value, 10) || 45;
      const chosenPriority = document.querySelector('input[name="edit-task-priority"]:checked');
      const newCategory = document.getElementById('edit-task-category').value;

      if (newTitle) task.title = newTitle;
      if (newDate) {
        task.targetDate = newDate;
        if (task.targetDate === TODAY_DATE) {
          task.isCarriedOver = false;
        }
      }
      task.estTime = newEstTime;
      if (chosenPriority) task.priority = chosenPriority.value;
      if (newCategory) task.category = newCategory;

      saveState();
      AudioEngine.playChalkScratch();
      const submitBtn = editForm.querySelector('button[type="submit"]');
      if (submitBtn) emitDustParticles(submitBtn.getBoundingClientRect());

      closeEditModal();
      updateGlobalGrowthMetrics();
      renderUpcomingTasks();
      renderTodaySlate();
      renderDashboard();
      renderSidebarSummary();
      showToast(`Updated "${task.title}"! ✏️`);
    });
  }

  // Keyboard shortcut: Escape to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editModal && editModal.style.display !== 'none') {
      closeEditModal();
    }
  });

  renderUpcomingTasks();
}

function getWeekDatesForOffset(offset = 0) {
  const parts = TODAY_DATE.split('-').map(n => parseInt(n, 10));
  const anchor = new Date(parts[0], parts[1] - 1, parts[2]);
  const dayOfWeek = anchor.getDay();
  const mondayDelta = dayOfWeek === 0 ? -6 : (1 - dayOfWeek);
  const monday = new Date(anchor);
  monday.setDate(anchor.getDate() + mondayDelta + (offset * 7));

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dayNum = String(d.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${dayNum}`;
    days.push({
      dateStr,
      weekdayShort: d.toLocaleDateString('en-US', { weekday: 'short' }),
      monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
      dayOfMonth: d.getDate(),
      year: y,
      isToday: dateStr === TODAY_DATE,
      isPast: dateStr < TODAY_DATE
    });
  }
  return days;
}

function renderUpcomingWeekCalendar(allTasks) {
  const calendarEl = document.getElementById('upcoming-week-calendar-view');
  const rangeLabel = document.getElementById('upcoming-week-range-label');
  const thisWeekBtn = document.getElementById('btn-week-today');
  if (!calendarEl) return;

  const days = getWeekDatesForOffset(upcomingWeekOffset);
  if (rangeLabel && days.length === 7) {
    const start = days[0];
    const end = days[6];
    const sameMonth = start.monthShort === end.monthShort;
    rangeLabel.innerText = sameMonth
      ? `${start.monthShort} ${start.dayOfMonth} – ${end.dayOfMonth}, ${end.year}`
      : `${start.monthShort} ${start.dayOfMonth} – ${end.monthShort} ${end.dayOfMonth}, ${end.year}`;
  }
  if (thisWeekBtn) {
    thisWeekBtn.disabled = upcomingWeekOffset === 0;
    thisWeekBtn.style.opacity = upcomingWeekOffset === 0 ? '0.55' : '1';
  }

  const priorityWeight = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
  calendarEl.innerHTML = '';

  days.forEach(day => {
    const dayTasks = allTasks
      .filter(t => t && t.targetDate === day.dateStr)
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === 'COMPLETED' ? 1 : -1;
        return (priorityWeight[a.priority] || 2) - (priorityWeight[b.priority] || 2);
      });

    const col = document.createElement('div');
    col.className = `week-day-col ${day.isToday ? 'is-today' : ''} ${day.isPast ? 'is-past' : ''}`;

    const addBtnHtml = day.dateStr >= TOMORROW_DATE
      ? `<button type="button" class="week-day-add-btn" title="Schedule on ${day.monthShort} ${day.dayOfMonth}" data-week-add-date="${day.dateStr}" aria-label="Schedule on ${day.monthShort} ${day.dayOfMonth}">${uiIcon('plus')}</button>`
      : '';

    col.innerHTML = `
      <div class="week-day-header">
        <div class="week-day-heading">
          <span class="week-day-name">${day.weekdayShort}</span>
          <span class="week-day-date">${day.monthShort} ${day.dayOfMonth}</span>
        </div>
        <div class="week-day-header-right">
          ${day.isToday ? '<span class="week-today-tag">Today</span>' : `<span class="week-day-count">${dayTasks.length}</span>`}
          ${addBtnHtml}
        </div>
      </div>
      <div class="week-day-tasks"></div>
    `;

    const addDayBtn = col.querySelector('[data-week-add-date]');
    if (addDayBtn) {
      addDayBtn.addEventListener('click', () => {
        const dateInput = document.getElementById('upcoming-date-input');
        const titleInput = document.getElementById('upcoming-title-input');
        if (dateInput) dateInput.value = day.dateStr;
        if (titleInput) titleInput.focus();
      });
    }

    const tasksWrap = col.querySelector('.week-day-tasks');
    if (dayTasks.length === 0) {
      tasksWrap.innerHTML = `<div class="week-day-empty">—</div>`;
    } else {
      dayTasks.forEach(t => {
        const isDone = t.status === 'COMPLETED';
        const priorityDotClass = t.priority === 'HIGH' ? 'high' : (t.priority === 'MEDIUM' ? 'medium' : 'low');
        const item = document.createElement('div');
        item.className = `week-task-card ${isDone ? 'is-completed' : ''}`;

        const moveTodayBtnHtml = t.targetDate > TODAY_DATE
          ? `<button type="button" class="week-task-action-btn" title="Move to Today's Slate" data-week-move="${t.id}" aria-label="Move to Today">${uiIcon('arrow-down')}</button>`
          : '';

        item.innerHTML = `
          <div class="week-task-top">
            <span class="priority-dot ${priorityDotClass}" title="${formatPriorityDisplay(t.priority)} Priority" aria-hidden="true"></span>
            <span class="week-task-title">${t.title}</span>
          </div>
          <div class="week-task-bottom">
            <span class="week-task-meta">${t.estTime ? `${t.estTime}m` : formatCategoryDisplay(t.category)}</span>
            <div class="week-task-actions">
              <button type="button" class="week-task-action-btn" title="Edit task" data-week-edit="${t.id}" aria-label="Edit task">${uiIcon('pen')}</button>
              ${moveTodayBtnHtml}
              <button type="button" class="week-task-action-btn delete-btn" title="Delete task (with Undo)" data-week-delete="${t.id}" aria-label="Delete task">${uiIcon('close')}</button>
            </div>
          </div>
        `;

        const editBtn = item.querySelector('[data-week-edit]');
        if (editBtn) {
          editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditTaskModal(t.id);
          });
        }

        const moveBtn = item.querySelector('[data-week-move]');
        if (moveBtn) {
          moveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            t.targetDate = TODAY_DATE;
            t.isCarriedOver = false;
            AudioEngine.playChalkScratch();
            saveState();
            updateGlobalGrowthMetrics();
            renderUpcomingTasks();
            renderTodaySlate();
            renderDashboard();
            renderSidebarSummary();
            showToast(`Moved "${t.title}" to Today's Slate 🌱`);
          });
        }

        const delBtn = item.querySelector('[data-week-delete]');
        if (delBtn) {
          delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTaskWithUndo(t.id);
          });
        }

        tasksWrap.appendChild(item);
      });
    }

    calendarEl.appendChild(col);
  });
}

function renderUpcomingTasks() {
  const listTomorrow = document.getElementById('list-tomorrow');
  const listThisWeek = document.getElementById('list-this-week');
  const listNextWeek = document.getElementById('list-next-week');
  const listLater = document.getElementById('list-later');
  const badge = document.getElementById('upcoming-badge');
  const weekCalendarEl = document.getElementById('upcoming-week-calendar-view');
  const weekNavEl = document.getElementById('upcoming-week-nav');
  const listViewBtn = document.getElementById('btn-upcoming-view-list');
  const weekViewBtn = document.getElementById('btn-upcoming-view-week');

  if (!listTomorrow || !listLater) return;

  const isWeekView = AppState.upcomingViewMode === 'week';
  if (listViewBtn) listViewBtn.classList.toggle('active', !isWeekView);
  if (weekViewBtn) weekViewBtn.classList.toggle('active', isWeekView);
  if (weekNavEl) weekNavEl.style.display = isWeekView ? 'flex' : 'none';
  syncUndoDeleteButtons();

  // Dynamic Column Subtitle Labels
  const labelTomorrow = document.getElementById('date-label-tomorrow');
  const labelThisWeek = document.getElementById('date-label-this-week');
  const labelNextWeek = document.getElementById('date-label-next-week');
  const labelLater = document.getElementById('date-label-later');

  const hasRemainingThisWeekDays = DAY_AFTER_TOMORROW_DATE <= THIS_WEEK_END_DATE;

  if (labelTomorrow) labelTomorrow.innerText = formatShortDate(TOMORROW_DATE);
  if (labelThisWeek) {
    if (DAY_AFTER_TOMORROW_DATE === THIS_WEEK_END_DATE) {
      labelThisWeek.innerText = formatShortDate(THIS_WEEK_END_DATE);
    } else {
      labelThisWeek.innerText = `${formatShortDate(DAY_AFTER_TOMORROW_DATE)} – ${formatShortDate(THIS_WEEK_END_DATE)}`;
    }
  }
  if (labelNextWeek) labelNextWeek.innerText = `${formatShortDate(NEXT_WEEK_START_DATE)} – ${formatShortDate(NEXT_WEEK_END_DATE)}`;
  if (labelLater) labelLater.innerText = `Beyond ${formatShortDate(NEXT_WEEK_END_DATE)}`;

  listTomorrow.innerHTML = '';
  if (listThisWeek) listThisWeek.innerHTML = '';
  if (listNextWeek) listNextWeek.innerHTML = '';
  listLater.innerHTML = '';

  const colTomorrow = document.getElementById('bucket-col-tomorrow');
  const colThisWeek = document.getElementById('bucket-col-this-week');
  const colNextWeek = document.getElementById('bucket-col-next-week');
  const colLater = document.getElementById('bucket-col-later');

  // Automatically hide "Later This Week" when no days remain in the current week (e.g. Saturday or Sunday)
  if (colThisWeek) {
    colThisWeek.style.display = hasRemainingThisWeekDays ? '' : 'none';
  }

  const seenIds = new Set();
  const upcomingTasks = (AppState.tasks || []).filter(t => {
    if (!t || typeof t !== 'object' || !t.id) return false;
    if (seenIds.has(t.id)) return false;
    seenIds.add(t.id);
    return t.targetDate > TODAY_DATE;
  });

  if (badge) badge.innerText = upcomingTasks.length;

  const unifiedEmpty = document.getElementById('upcoming-unified-empty-state');
  const bucketsGrid = document.querySelector('.upcoming-buckets-grid');
  if (isWeekView) {
    if (unifiedEmpty) unifiedEmpty.style.display = 'none';
    if (bucketsGrid) bucketsGrid.style.display = 'none';
    if (weekCalendarEl) {
      weekCalendarEl.style.display = 'grid';
      renderUpcomingWeekCalendar(AppState.tasks || []);
    }
    return;
  } else {
    if (weekCalendarEl) weekCalendarEl.style.display = 'none';
    if (upcomingTasks.length === 0) {
      if (unifiedEmpty) unifiedEmpty.style.display = 'flex';
      if (bucketsGrid) bucketsGrid.style.display = 'none';
    } else {
      if (unifiedEmpty) unifiedEmpty.style.display = 'none';
      if (bucketsGrid) bucketsGrid.style.display = 'grid';
    }
  }

  // Priority sorting weights: HIGH -> MEDIUM -> LOW, and chronologically by due date
  const priorityWeight = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
  const sortedUpcoming = [...upcomingTasks].sort((a, b) => {
    if (a.targetDate !== b.targetDate) return a.targetDate.localeCompare(b.targetDate);
    return (priorityWeight[a.priority] || 2) - (priorityWeight[b.priority] || 2);
  });

  let countTomorrow = 0, countThisWeek = 0, countNextWeek = 0, countLater = 0;

  sortedUpcoming.forEach(t => {
    const card = createUpcomingTaskCardElement(t);

    if (t.targetDate === TOMORROW_DATE) {
      listTomorrow.appendChild(card);
      countTomorrow++;
    } else if (hasRemainingThisWeekDays && t.targetDate >= DAY_AFTER_TOMORROW_DATE && t.targetDate <= THIS_WEEK_END_DATE) {
      if (listThisWeek) listThisWeek.appendChild(card);
      countThisWeek++;
    } else if (t.targetDate >= NEXT_WEEK_START_DATE && t.targetDate <= NEXT_WEEK_END_DATE) {
      if (listNextWeek) listNextWeek.appendChild(card);
      countNextWeek++;
    } else {
      listLater.appendChild(card);
      countLater++;
    }
  });

  // Peaceful chalkboard empty states and compact collapse
  if (countTomorrow === 0) {
    if (colTomorrow) colTomorrow.classList.add('is-empty');
    listTomorrow.innerHTML = '<div class="bucket-empty-state">No tasks scheduled</div>';
  } else {
    if (colTomorrow) colTomorrow.classList.remove('is-empty');
  }

  if (hasRemainingThisWeekDays && colThisWeek) {
    if (countThisWeek === 0) {
      colThisWeek.classList.add('is-empty');
      if (listThisWeek) listThisWeek.innerHTML = '<div class="bucket-empty-state">No tasks scheduled</div>';
    } else {
      colThisWeek.classList.remove('is-empty');
    }
  }

  if (colNextWeek) {
    if (countNextWeek === 0) {
      colNextWeek.classList.add('is-empty');
      if (listNextWeek) listNextWeek.innerHTML = '<div class="bucket-empty-state">No tasks scheduled</div>';
    } else {
      colNextWeek.classList.remove('is-empty');
    }
  }

  if (countLater === 0) {
    if (colLater) colLater.classList.add('is-empty');
    listLater.innerHTML = '<div class="bucket-empty-state">No tasks scheduled</div>';
  } else {
    if (colLater) colLater.classList.remove('is-empty');
  }

  const countTomEl = document.getElementById('count-tomorrow');
  const countWeekEl = document.getElementById('count-this-week');
  const countNextWeekEl = document.getElementById('count-next-week');
  const countLaterEl = document.getElementById('count-later');

  if (countTomEl) countTomEl.innerText = countTomorrow;
  if (countWeekEl) countWeekEl.innerText = countThisWeek;
  if (countNextWeekEl) countNextWeekEl.innerText = countNextWeek;
  if (countLaterEl) countLaterEl.innerText = countLater;
}

// --------------------------------------------------------------------------
// E. PROGRESS GARDEN (RICH WILDFLOWER MEADOW & JOURNAL)
// --------------------------------------------------------------------------
function initProgressGarden() {
  const modal = document.getElementById('garden-day-modal');
  const closeBtn = document.getElementById('btn-close-garden-modal');
  const dismissBtn = document.getElementById('btn-modal-dismiss');
  const renameBtn = document.getElementById('btn-rename-specimen');
  const speciesTitle = document.getElementById('modal-species-name');
  const renameBox = document.getElementById('modal-rename-box');
  const renameInput = document.getElementById('input-rename-flower');
  const saveBtn = document.getElementById('btn-save-flower-name');
  const cancelBtn = document.getElementById('btn-cancel-flower-name');

  if (closeBtn) closeBtn.addEventListener('click', () => modal.style.display = 'none');
  if (dismissBtn) dismissBtn.addEventListener('click', () => modal.style.display = 'none');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }

  const toggleModalRename = () => {
    if (!renameBox || !modal) return;
    const isVisible = renameBox.style.display !== 'none';
    if (isVisible) {
      renameBox.style.display = 'none';
    } else {
      renameBox.style.display = 'block';
      const day = parseInt(modal.dataset.currentDay, 10);
      const current = AppState.gardenData[day]?.specimen || (BOTANICAL_SPECIMENS_OCTOBER[day - 1] || 'Autumn Wildflower');
      if (renameInput) {
        renameInput.value = current;
        renameInput.focus();
        renameInput.select();
      }
    }
  };

  if (renameBtn) renameBtn.addEventListener('click', toggleModalRename);
  if (speciesTitle) speciesTitle.addEventListener('click', toggleModalRename);
  if (cancelBtn) cancelBtn.addEventListener('click', () => {
    if (renameBox) renameBox.style.display = 'none';
  });

  const saveModalRename = () => {
    if (!renameInput || !modal) return;
    const newName = renameInput.value.trim();
    const day = parseInt(modal.dataset.currentDay, 10);
    if (newName && day) {
      if (GardenView.isCurrentMonth) {
        if (!AppState.gardenData[day]) {
          AppState.gardenData[day] = { specimen: newName, tasks: 0, planned: 0, focus: 0, stage: 0 };
        }
        AppState.gardenData[day].specimen = newName;
      } else {
        if (!AppState.monthlyGardens[GardenView.monthKey]) {
          AppState.monthlyGardens[GardenView.monthKey] = {};
        }
        if (!AppState.monthlyGardens[GardenView.monthKey][day]) {
          AppState.monthlyGardens[GardenView.monthKey][day] = { specimen: newName, tasks: 0, planned: 0, focus: 0, stage: 0 };
        }
        AppState.monthlyGardens[GardenView.monthKey][day].specimen = newName;
      }
      saveState();
      AudioEngine.playChalkScratch();
      if (saveBtn) emitDustParticles(saveBtn.getBoundingClientRect());
      if (speciesTitle) speciesTitle.innerHTML = `${uiIcon('sprout')} ${newName}`;
      const modalFlowerVisual = document.getElementById('modal-flower-visual');
      if (modalFlowerVisual) {
        const curStage = GardenView.isCurrentMonth
          ? (AppState.gardenData[day]?.stage ?? 0)
          : (AppState.monthlyGardens?.[GardenView.monthKey]?.[day]?.stage ?? 0);
        modalFlowerVisual.innerHTML = ChalkBotanicals.getBotanicalSVG(curStage, 176, day, '', newName);
      }
      if (renameBox) renameBox.style.display = 'none';
      showToast(`Renamed Day ${day}'s flower to "${newName}"!`);
      renderProgressGarden();
      if (GardenView.isCurrentMonth) renderDashboard();
    }
  };

  if (saveBtn) saveBtn.addEventListener('click', saveModalRename);
  if (renameInput) {
    renameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveModalRename();
      } else if (e.key === 'Escape') {
        if (renameBox) renameBox.style.display = 'none';
      }
    });
  }

  // Meadow Landscape Navigation Scroll Buttons
  const scrollLeftBtn = document.getElementById('btn-meadow-scroll-left');
  const scrollRightBtn = document.getElementById('btn-meadow-scroll-right');
  const centerTodayBtn = document.getElementById('btn-meadow-center-today');
  const meadowViewport = document.getElementById('meadow-panorama-viewport');
  const sceneryWrap = document.getElementById('meadow-scenery-wrap');

  function updateMeadowScrollIndicators() {
    if (!meadowViewport) return;
    const scrollLeft = meadowViewport.scrollLeft;
    const maxScroll = meadowViewport.scrollWidth - meadowViewport.clientWidth;
    const canLeft = scrollLeft > 10;
    const canRight = scrollLeft < (maxScroll - 10);

    if (sceneryWrap) {
      sceneryWrap.classList.toggle('can-scroll-left', canLeft);
      sceneryWrap.classList.toggle('can-scroll-right', canRight);
    }
    if (scrollLeftBtn) {
      scrollLeftBtn.style.opacity = canLeft ? '1' : '0.4';
      scrollLeftBtn.style.cursor = canLeft ? 'pointer' : 'default';
    }
    if (scrollRightBtn) {
      scrollRightBtn.style.opacity = canRight ? '1' : '0.4';
      scrollRightBtn.style.cursor = canRight ? 'pointer' : 'default';
    }
  }

  if (meadowViewport) {
    meadowViewport.addEventListener('scroll', updateMeadowScrollIndicators, { passive: true });
    window.addEventListener('resize', updateMeadowScrollIndicators);

    // Mouse drag-to-scroll panning for desktop users without horizontal wheels
    let isDown = false;
    let startX = 0;
    let initialScroll = 0;

    meadowViewport.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDown = true;
      meadowViewport.dataset.hasDragged = 'false';
      startX = e.pageX - meadowViewport.offsetLeft;
      initialScroll = meadowViewport.scrollLeft;
      meadowViewport.classList.add('is-panning');
    });

    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        meadowViewport.classList.remove('is-panning');
        setTimeout(() => {
          if (meadowViewport) meadowViewport.dataset.hasDragged = 'false';
        }, 80);
      }
    });

    meadowViewport.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - meadowViewport.offsetLeft;
      const walk = (x - startX);
      if (Math.abs(walk) > 6) {
        meadowViewport.dataset.hasDragged = 'true';
      }
      meadowViewport.scrollLeft = initialScroll - walk;
    });
  }

  if (scrollLeftBtn) {
    scrollLeftBtn.addEventListener('click', () => {
      if (meadowViewport) {
        meadowViewport.scrollBy({ left: -330, behavior: 'smooth' });
        setTimeout(updateMeadowScrollIndicators, 350);
      }
    });
  }

  if (scrollRightBtn) {
    scrollRightBtn.addEventListener('click', () => {
      if (meadowViewport) {
        meadowViewport.scrollBy({ left: 330, behavior: 'smooth' });
        setTimeout(updateMeadowScrollIndicators, 350);
      }
    });
  }

  // Month Navigation Buttons
  const prevMonthBtn = document.getElementById('btn-garden-prev-month');
  const nextMonthBtn = document.getElementById('btn-garden-next-month');

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
      GardenView.month -= 1;
      if (GardenView.month < 1) {
        GardenView.month = 12;
        GardenView.year -= 1;
      }
      AudioEngine.playChalkScratch();
      renderProgressGarden();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
      if (GardenView.isCurrentMonth) {
        showToast('You are already viewing the active month.');
        return;
      }
      GardenView.month += 1;
      if (GardenView.month > 12) {
        GardenView.month = 1;
        GardenView.year += 1;
      }
      AudioEngine.playChalkScratch();
      renderProgressGarden();
    });
  }

  if (centerTodayBtn) {
    centerTodayBtn.addEventListener('click', () => {
      if (!GardenView.isCurrentMonth) {
        GardenView.year = CurrentDateInfo.year;
        GardenView.month = CurrentDateInfo.monthNum;
        renderProgressGarden();
      }
      if (meadowViewport) {
        const todayX = 65 + (TODAY_DAY_NUM - 1) * 110;
        const vpWidth = meadowViewport.clientWidth || 800;
        meadowViewport.scrollTo({ left: Math.max(0, todayX - (vpWidth / 2)), behavior: 'smooth' });
        AudioEngine.playChalkScratch();
        setTimeout(updateMeadowScrollIndicators, 350);
      }
    });
  }

  if (AppState.activeSurface === 'progress-garden') {
    renderProgressGarden();
  }
}

function renderProgressGarden() {
  const grid = document.getElementById('botanical-calendar-grid');
  const meadowViewport = document.getElementById('meadow-panorama-viewport');
  const bloomCountEl = document.getElementById('meadow-bloom-count');
  const totalFocusEl = document.getElementById('meadow-total-focus');
  const monthHeadingEl = document.getElementById('current-month-heading');
  const statusPillEl = document.getElementById('garden-month-status-pill');
  const nextMonthBtn = document.getElementById('btn-garden-next-month');

  if (monthHeadingEl) {
    monthHeadingEl.innerText = `${GardenView.monthName} ${GardenView.year} — Botanical Wildflower Meadow`;
  }

  if (statusPillEl) {
    if (GardenView.isCurrentMonth) {
      statusPillEl.className = 'month-status-pill active-pill';
      statusPillEl.innerText = 'Active Month';
    } else {
      statusPillEl.className = 'month-status-pill archived-pill';
      statusPillEl.innerText = 'Archived Garden';
    }
  }

  if (nextMonthBtn) {
    if (GardenView.isCurrentMonth) {
      nextMonthBtn.style.opacity = '0.35';
      nextMonthBtn.style.cursor = 'default';
      nextMonthBtn.title = 'Cannot navigate into future months';
    } else {
      nextMonthBtn.style.opacity = '1';
      nextMonthBtn.style.cursor = 'pointer';
      nextMonthBtn.title = 'Next Month';
    }
  }

  // 1. Render Handcrafted Vector Chalk Botanical Meadow Panorama across Full Month
  if (meadowViewport) {
    ChalkMeadowPanorama.renderMeadow(meadowViewport);
    // Smoothly scroll and center landscape on Today's plot (or start for archived months)
    setTimeout(() => {
      if (GardenView.isCurrentMonth) {
        const todayX = 65 + (TODAY_DAY_NUM - 1) * 110;
        const vpWidth = meadowViewport.clientWidth || 800;
        meadowViewport.scrollTo({ left: Math.max(0, todayX - (vpWidth / 2)), behavior: 'smooth' });
      } else {
        meadowViewport.scrollTo({ left: 0, behavior: 'smooth' });
      }
      const sceneryWrap = document.getElementById('meadow-scenery-wrap');
      const leftBtn = document.getElementById('btn-meadow-scroll-left');
      const rightBtn = document.getElementById('btn-meadow-scroll-right');
      if (sceneryWrap) {
        const canLeft = meadowViewport.scrollLeft > 10;
        const canRight = meadowViewport.scrollLeft < (meadowViewport.scrollWidth - meadowViewport.clientWidth - 10);
        sceneryWrap.classList.toggle('can-scroll-left', canLeft);
        sceneryWrap.classList.toggle('can-scroll-right', canRight);
        if (leftBtn) {
          leftBtn.style.opacity = canLeft ? '1' : '0.4';
          leftBtn.style.cursor = canLeft ? 'pointer' : 'default';
        }
        if (rightBtn) {
          rightBtn.style.opacity = canRight ? '1' : '0.4';
          rightBtn.style.cursor = canRight ? 'pointer' : 'default';
        }
      }
    }, 60);
  }

  // 2. Illustrated Nature Journal Grid + Curated Herbarium Showcase
  const herbariumGrid = document.getElementById('garden-herbarium-grid');
  const herbariumCountEl = document.getElementById('garden-herbarium-count');
  const harvestedPlates = [];

  if (grid) {
    grid.innerHTML = '';
    let fullBlooms = 0;
    let totalFocusMinutes = 0;
    const totalDays = GardenView ? GardenView.daysInMonth : (CurrentDateInfo ? CurrentDateInfo.daysInMonth : 30);
    const monthGarden = getGardenDataForMonth(GardenView ? GardenView.monthKey : CurrentDateInfo.monthKey);

    for (let day = 1; day <= totalDays; day++) {
      const isToday = GardenView.isCurrentMonth && day === TODAY_DAY_NUM;
      const isFuture = GardenView.isCurrentMonth && day > TODAY_DAY_NUM;
      let dayData = monthGarden[day];
      if (!dayData) {
        dayData = {
          specimen: BOTANICAL_SPECIMENS[day - 1] || 'Autumn Wildflower',
          tasks: 0,
          planned: 0,
          focus: 0,
          stage: 0
        };
      } else if (isFuture && !dayData.isImported) {
        // Enforce stage 0 resting seed placeholder for future dates
        dayData = { ...dayData, stage: 0, tasks: 0, focus: 0 };
      }

      // Only count blooms and focus from past days and today (or legitimate imports)
      if (dayData.stage === 4) {
        fullBlooms++;
        if (!isFuture || dayData.isImported) {
          harvestedPlates.push({
            day,
            specimen: dayData.specimen,
            tasks: dayData.tasks || 0,
            focus: dayData.focus || 0,
            data: dayData
          });
        }
      }
      if (!isFuture || dayData.isImported) totalFocusMinutes += (dayData.focus || 0);

      const stageNamesShort = ['Rest', 'Sprout', 'Stem', 'Bud', 'Bloom'];
      const currentStage = dayData ? (dayData.stage ?? 0) : 0;
      const isBloom = currentStage === 4;
      const isRestDay = !isFuture && !isToday && currentStage === 0;
      const stageTagText = isBloom ? 'Bloom' : (isToday ? 'Today' : (isFuture ? 'Upcoming' : (stageNamesShort[currentStage] || 'Rest')));
      const effortSummary = isFuture
        ? 'Upcoming plot'
        : (currentStage === 0 && (dayData.tasks || 0) === 0 && (dayData.focus || 0) === 0
          ? 'Quiet rest'
          : `${dayData.tasks || 0} task${(dayData.tasks || 0) === 1 ? '' : 's'} · ${dayData.focus || 0}m`);

      const tile = document.createElement('div');
      tile.className = `calendar-day-tile ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future-tile' : ''} ${isBloom ? 'is-bloom' : ''} ${isRestDay ? 'is-rest-day' : ''}`;
      tile.dataset.day = day;
      tile.title = `Day ${day}: ${dayData.specimen} (${isFuture ? 'Upcoming Plot - Resting Seed' : (GROWTH_STAGE_NAMES[currentStage] || 'Resting Seed')})`;
      tile.innerHTML = `
        <div class="tile-top">
          <span class="day-num">${day < 10 ? '0' + day : day}</span>
          <span class="stage-tag stage-${currentStage} ${isToday ? 'today-tag' : ''} ${isFuture ? 'future-tag' : ''}">${stageTagText}</span>
        </div>
        <div class="tile-artwork-svg">${ChalkBotanicals.getBotanicalSVG(currentStage, 66, day, '', dayData.specimen)}</div>
        <div class="tile-footer-meta">
          <div class="tile-bottom" title="${dayData.specimen}">${dayData.specimen}</div>
          <div class="tile-effort-meta">${effortSummary}</div>
        </div>
      `;

      tile.addEventListener('click', () => {
        AudioEngine.playChalkScratch();
        emitDustParticles(tile.getBoundingClientRect());
        openGardenDayModal(day, dayData, GROWTH_STAGE_NAMES[currentStage]);
      });

      grid.appendChild(tile);
    }

    if (bloomCountEl) bloomCountEl.innerText = `${fullBlooms}/${totalDays}`;
    if (totalFocusEl) {
      const hrs = Math.floor(totalFocusMinutes / 60);
      const mins = totalFocusMinutes % 60;
      totalFocusEl.innerText = `${hrs}h ${mins}m`;
    }
  }

  if (herbariumGrid) {
    herbariumGrid.innerHTML = '';
    const shortMonth = (GardenView?.monthName || 'Month').slice(0, 3);
    if (herbariumCountEl) {
      herbariumCountEl.innerText = harvestedPlates.length === 0
        ? `Complete all daily tasks and 45m focus to press your first ${GardenView?.monthName || 'month'} specimen`
        : `${harvestedPlates.length} pressed specimen plate${harvestedPlates.length === 1 ? '' : 's'} from ${GardenView?.monthName || ''} ${GardenView?.year || ''}`;
    }
    if (harvestedPlates.length === 0) {
      herbariumGrid.innerHTML = `<div class="herbarium-empty-state">No pressed full-bloom specimens yet for ${GardenView?.monthName || 'this month'}. Your field plates will gather here peacefully as you reach Full Bloom.</div>`;
    } else {
      harvestedPlates.forEach((item, idx) => {
        const plateNum = String(idx + 1).padStart(2, '0');
        const card = document.createElement('div');
        card.className = 'dash-plant-card';
        card.style.cursor = 'pointer';
        card.title = `Click to inspect or rename ${item.specimen}`;
        card.innerHTML = `
          <div class="herbarium-plate-header">
            <span>Plate ${plateNum}</span>
            <span>${shortMonth} ${item.day}</span>
          </div>
          <div class="dash-plant-svg-wrap">
            ${ChalkBotanicals.getBotanicalSVG(4, 88, item.day, '', item.specimen)}
          </div>
          <div class="dash-plant-name">${item.specimen}</div>
          <div class="dash-plant-meta">${item.tasks} task${item.tasks === 1 ? '' : 's'} · ${item.focus}m focus</div>
        `;
        card.addEventListener('click', () => {
          AudioEngine.playChalkScratch();
          openGardenDayModal(item.day, item.data, 'Full Bloom');
        });
        herbariumGrid.appendChild(card);
      });
    }
  }
}

function openGardenDayModal(day, dayData, stageName = null) {
  const modal = document.getElementById('garden-day-modal');
  if (!modal) return;

  modal.dataset.currentDay = day;
  const renameBox = document.getElementById('modal-rename-box');
  if (renameBox) renameBox.style.display = 'none';

  const isToday = GardenView.isCurrentMonth && day === TODAY_DAY_NUM;
  const isFuture = GardenView.isCurrentMonth && day > TODAY_DAY_NUM && !dayData?.isImported;

  const currentStage = isFuture ? 0 : (dayData ? (dayData.stage ?? 0) : 0);
  const currentStageName = isFuture ? 'Resting Seed (Upcoming Plot)' : (stageName || GROWTH_STAGE_NAMES[currentStage] || 'Resting Seed');
  const specimenName = dayData?.specimen || (BOTANICAL_SPECIMENS[day - 1] || 'Autumn Wildflower');
  const tasksRatio = isFuture ? '0 / 0 tasks' : `${dayData?.tasks ?? 0} / ${dayData?.planned || dayData?.tasks || 5} tasks`;
  const focusTime = isFuture ? '0 mins' : `${dayData?.focus ?? 0} mins`;

  // Calculate habit completions for this day (tracked independently by Habit Ledger)
  const modalDateStr = `${GardenView.year}-${String(GardenView.month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const modalHabitStats = getHabitCompletionForDate(modalDateStr);
  const habitsRatio = isFuture
    ? `0 / ${modalHabitStats.totalScheduled || (AppState.habits || []).length} habits`
    : `${modalHabitStats.fullyMetCount} / ${modalHabitStats.totalScheduled} habits (${modalHabitStats.percentage}%)`;

  const speciesNameEl = document.getElementById('modal-species-name');
  const dateTitleEl = document.getElementById('modal-date-title');
  const flowerVisualEl = document.getElementById('modal-flower-visual');
  const growthStageEl = document.getElementById('modal-growth-stage');
  const tasksRatioEl = document.getElementById('modal-tasks-ratio');
  const habitsRatioEl = document.getElementById('modal-habits-ratio');
  const focusTimeEl = document.getElementById('modal-focus-time');
  const quoteEl = document.getElementById('modal-encouragement-quote');

  if (speciesNameEl) speciesNameEl.innerHTML = `${uiIcon('sprout')} ${specimenName}`;
  if (dateTitleEl) dateTitleEl.innerText = `${GardenView.monthName} ${day}, ${GardenView.year}`;
  if (flowerVisualEl) flowerVisualEl.innerHTML = ChalkBotanicals.getBotanicalSVG(currentStage, 176, day, '', specimenName);
  if (growthStageEl) growthStageEl.innerText = currentStageName;
  if (tasksRatioEl) tasksRatioEl.innerText = tasksRatio;
  if (habitsRatioEl) habitsRatioEl.innerText = habitsRatio;
  if (focusTimeEl) focusTimeEl.innerText = focusTime;

  if (quoteEl) {
    if (isFuture) {
      quoteEl.innerText = '"An upcoming plot waiting for tomorrow\'s sunlight. Plant your intentions when the day arrives."';
    } else if (currentStage === 0) {
      quoteEl.innerText = '"A quiet day of rest. Growth happens below the soil, too."';
    } else if (currentStage === 4) {
      quoteEl.innerText = '"Full bloom dedication. Your hard work is permanently captured in your daily rhythm."';
    } else {
      quoteEl.innerText = '"Steady momentum rooted in patience. Every habit and sprout strengthens your growth."';
    }
  }

  modal.style.display = 'flex';
}

// --------------------------------------------------------------------------
// F. HABIT LEDGER CONTROLLER & INTERACTIVE LINE GRAPH
// --------------------------------------------------------------------------
let currentHabitGraphRange = 'weekly';

function checkAndPerformDailyHabitReset(state, force = false) {
  if (!state) return false;
  if (!Array.isArray(state.habits)) state.habits = [];
  if (!state.habitHistory) state.habitHistory = {};

  const currentToday = (typeof getLocalDateInfo === 'function') ? getLocalDateInfo().dateStr : TODAY_DATE;

  // Manual or forced reset: reset all active habits to 0 for today
  if (force) {
    state.lastHabitDate = currentToday;
    if (!state.habitHistory[currentToday]) {
      state.habitHistory[currentToday] = {};
    }
    state.habits.forEach(h => {
      h.current = 0;
      state.habitHistory[currentToday][h.id] = 0;
    });
    return true;
  }

  // Migration / upgrade to daily habit reset version 2:
  // If user has old state that has not been initialized with daily zero reset, reset today to 0 once
  if (!state.habitResetVersion || state.habitResetVersion < 2) {
    state.habitResetVersion = 2;
    state.lastHabitDate = currentToday;
    state.habitHistory[currentToday] = {};
    (state.habits || []).forEach(h => {
      h.current = 0;
      state.habitHistory[currentToday][h.id] = 0;
    });
    return true;
  }

  const lastRecordedDate = state.lastHabitDate;

  // Case 1: First time running with lastHabitDate tracking (or state has no lastHabitDate yet)
  if (!lastRecordedDate) {
    state.lastHabitDate = currentToday;
    if (!state.habitHistory[currentToday]) {
      // First load today: initialize fresh with 0 progress for today
      state.habitHistory[currentToday] = {};
      state.habits.forEach(h => {
        h.current = 0;
        state.habitHistory[currentToday][h.id] = 0;
      });
      return true;
    } else {
      // Habit history exists for today; sync live habit values
      state.habits.forEach(h => {
        if (state.habitHistory[currentToday][h.id] !== undefined) {
          h.current = state.habitHistory[currentToday][h.id];
        } else {
          h.current = 0;
          state.habitHistory[currentToday][h.id] = 0;
        }
      });
      return false;
    }
  }

  // Case 2: New calendar day detected!
  if (lastRecordedDate !== currentToday) {
    // 1. Archive prior day's live values into history so past graphs & stats are preserved
    if (!state.habitHistory[lastRecordedDate]) {
      state.habitHistory[lastRecordedDate] = {};
    }
    state.habits.forEach(h => {
      if (state.habitHistory[lastRecordedDate][h.id] === undefined) {
        state.habitHistory[lastRecordedDate][h.id] = h.current !== undefined ? h.current : 0;
      }
    });

    // 2. Roll over to new date and reset active habits to 0
    state.lastHabitDate = currentToday;
    if (!state.habitHistory[currentToday]) {
      state.habitHistory[currentToday] = {};
      state.habits.forEach(h => {
        h.current = 0;
        state.habitHistory[currentToday][h.id] = 0;
      });
    } else {
      state.habits.forEach(h => {
        if (state.habitHistory[currentToday][h.id] !== undefined) {
          h.current = state.habitHistory[currentToday][h.id];
        } else {
          h.current = 0;
          state.habitHistory[currentToday][h.id] = 0;
        }
      });
    }
    return true;
  }

  // Case 3: Same day - maintain synchronization
  if (!state.habitHistory[currentToday]) {
    state.habitHistory[currentToday] = {};
  }
  state.habits.forEach(h => {
    if (state.habitHistory[currentToday][h.id] !== undefined) {
      if (h.current === undefined) {
        h.current = state.habitHistory[currentToday][h.id];
      }
    } else {
      state.habitHistory[currentToday][h.id] = h.current !== undefined ? h.current : 0;
    }
  });

  return false;
}

function ensureHabitHistoryInitialized(state) {
  checkAndPerformDailyHabitReset(state);
  if (!state.habitHistory) state.habitHistory = {};

  // Guarantee Today is always recorded with live current values
  if (!state.habitHistory[TODAY_DATE]) {
    state.habitHistory[TODAY_DATE] = {};
  }
  (state.habits || []).forEach(h => {
    state.habitHistory[TODAY_DATE][h.id] = h.current !== undefined ? h.current : 0;
  });

  // Seed / backfill past days for up to 31 days if not present
  const habits = state.habits || [];
  for (let offset = 1; offset <= 31; offset++) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    if (!state.habitHistory[dateStr]) {
      state.habitHistory[dateStr] = {};
      habits.forEach((h, hIdx) => {
        // Do not seed history for habits created on or after dateStr
        if (h.createdAt && h.createdAt > dateStr) return;
        // Natural distribution matching habit completions
        const seedVal = (d.getDate() * 13 + hIdx * 7 + offset * 5) % 10;
        if (seedVal >= 2) {
          state.habitHistory[dateStr][h.id] = h.target || 1;
        } else if (seedVal === 1 && h.type === 'COUNTER') {
          // Partial progress day (e.g. 2 of 4 litres)
          state.habitHistory[dateStr][h.id] = Math.max(1, Math.floor((h.target || 4) * 0.5));
        } else {
          // Missed day
          state.habitHistory[dateStr][h.id] = 0;
        }
      });
    }
  }
}

function parseLocalDateStr(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return new Date();
  const [y, m, d] = dateStr.split('-').map(n => parseInt(n, 10));
  return new Date(y || 2026, (m || 1) - 1, d || 1);
}

function formatLocalDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getHabitValueForDate(habit, dateStr) {
  const record = (AppState.habitHistory && AppState.habitHistory[dateStr]) || {};
  if (dateStr === TODAY_DATE) {
    return habit.current !== undefined ? habit.current : (record[habit.id] !== undefined ? record[habit.id] : 0);
  }
  return record[habit.id] !== undefined ? record[habit.id] : 0;
}

function getWeekDatesForDate(dateStr = TODAY_DATE) {
  const base = parseLocalDateStr(dateStr);
  const dow = base.getDay(); // 0=Sun..6=Sat
  const diffToMon = dow === 0 ? -6 : (1 - dow);
  const mon = new Date(base);
  mon.setDate(base.getDate() + diffToMon);
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(mon);
    d.setDate(mon.getDate() + i);
    dates.push(formatLocalDateStr(d));
  }
  return dates;
}

function getHabitWeeklyProgress(habit, dateStr = TODAY_DATE) {
  const weekDates = getWeekDatesForDate(dateStr);
  const target = habit.target || (habit.type === 'COUNTER' ? 4 : 1);
  const weeklyTarget = Math.max(1, Math.min(7, parseInt(habit.weeklyTarget, 10) || 3));
  let doneCount = 0;
  let otherDaysDone = 0;
  weekDates.forEach(wDate => {
    if (wDate > TODAY_DATE) return;
    if (habit.createdAt && habit.createdAt > wDate) return;
    const val = getHabitValueForDate(habit, wDate);
    if (val >= target) {
      doneCount++;
      if (wDate !== dateStr) otherDaysDone++;
    }
  });
  return {
    doneCount,
    otherDaysDone,
    weeklyTarget,
    weekDates,
    metWeeklyGoal: doneCount >= weeklyTarget,
    metWithoutThisDay: otherDaysDone >= weeklyTarget
  };
}

function getHabitScheduleStatus(habit, dateStr = TODAY_DATE) {
  if (habit.createdAt && habit.createdAt > dateStr) {
    return { scheduled: false, isRestDay: false, reason: 'not_created' };
  }
  const freq = habit.frequency || 'daily';
  const dow = parseLocalDateStr(dateStr).getDay();

  if (freq === 'weekdays') {
    const isWeekday = dow >= 1 && dow <= 5;
    return isWeekday
      ? { scheduled: true, isRestDay: false, reason: 'weekday' }
      : { scheduled: false, isRestDay: true, reason: 'weekend_rest' };
  }

  if (freq === 'custom') {
    const allowed = Array.isArray(habit.scheduledDays) && habit.scheduledDays.length > 0
      ? habit.scheduledDays.map(Number)
      : [0, 1, 2, 3, 4, 5, 6];
    return allowed.includes(dow)
      ? { scheduled: true, isRestDay: false, reason: 'custom_day' }
      : { scheduled: false, isRestDay: true, reason: 'custom_rest' };
  }

  if (freq === 'weekly_target') {
    const val = getHabitValueForDate(habit, dateStr);
    const weekly = getHabitWeeklyProgress(habit, dateStr);
    if (val > 0 || !weekly.metWithoutThisDay) {
      return { scheduled: true, isRestDay: false, reason: 'weekly_target' };
    }
    return { scheduled: false, isRestDay: true, reason: 'weekly_target_met' };
  }

  return { scheduled: true, isRestDay: false, reason: 'daily' };
}

function formatHabitScheduleLabel(habit) {
  const freq = habit.frequency || 'daily';
  if (freq === 'weekdays') return 'Weekdays (Sat–Sun Rest)';
  if (freq === 'weekly_target') {
    const wt = Math.max(1, Math.min(7, parseInt(habit.weeklyTarget, 10) || 3));
    return `${wt}× / week (Flexible)`;
  }
  if (freq === 'custom') {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days = (habit.scheduledDays || [1, 2, 3, 4, 5]).map(Number).sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
    if (days.length === 7) return 'Daily';
    return `${days.map(d => dayNames[d]).join(', ')}`;
  }
  return 'Daily';
}

function getNextScheduledDayLabel(habit, fromDateStr = TODAY_DATE) {
  const base = parseLocalDateStr(fromDateStr);
  for (let offset = 1; offset <= 7; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const dStr = formatLocalDateStr(d);
    if (getHabitScheduleStatus(habit, dStr).scheduled) {
      return offset === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    }
  }
  return 'Soon';
}

function getHabitCompletionForDate(dateStr) {
  const habits = AppState.habits || [];
  // Habits scheduled on this date (respecting createdAt, weekdays, custom rest days, weekly targets)
  const activeHabits = habits.filter(h => {
    if (h.createdAt && h.createdAt > dateStr) return false;
    return getHabitScheduleStatus(h, dateStr).scheduled;
  });
  const anyCreatedHabits = habits.filter(h => !h.createdAt || h.createdAt <= dateStr);
  const totalScheduled = activeHabits.length;
  const totalRest = Math.max(0, anyCreatedHabits.length - totalScheduled);

  if (totalScheduled === 0) {
    return {
      dateStr,
      totalScheduled: 0,
      totalRest,
      fullyMetCount: 0,
      completedCount: 0,
      percentage: totalRest > 0 ? 100 : 0,
      isScheduledRestDay: totalRest > 0
    };
  }

  let fullyMetCount = 0;
  let sumPercentages = 0;

  activeHabits.forEach(h => {
    const val = getHabitValueForDate(h, dateStr);
    const target = h.target || (h.type === 'COUNTER' ? 4 : 1);

    if (val >= target) {
      fullyMetCount++;
    }

    let habitPct = 0;
    if (h.type === 'COUNTER') {
      habitPct = target > 0 ? Math.min(100, Math.max(0, (val / target) * 100)) : 0;
    } else {
      habitPct = val >= 1 ? 100 : 0;
    }
    sumPercentages += habitPct;
  });

  const percentage = Math.round(sumPercentages / totalScheduled);

  return {
    dateStr,
    totalScheduled,
    totalRest,
    fullyMetCount,
    completedCount: fullyMetCount,
    percentage: Math.min(100, Math.max(0, percentage)),
    isScheduledRestDay: false
  };
}

function getHabitMonthlyStats(habit) {
  const currentYear = CurrentDateInfo ? CurrentDateInfo.year : new Date().getFullYear();
  const currentMonth = CurrentDateInfo ? CurrentDateInfo.monthNum : (new Date().getMonth() + 1);
  const currentMonthPrefix = `${currentYear}-${String(currentMonth).padStart(2, '0')}`;

  let startDay = 1;
  if (habit.createdAt && habit.createdAt.startsWith(currentMonthPrefix)) {
    const parts = habit.createdAt.split('-');
    startDay = Math.max(1, Math.min(TODAY_DAY_NUM, parseInt(parts[2], 10) || 1));
  } else if (habit.createdAt && habit.createdAt > TODAY_DATE) {
    return { daysReached: 0, daysScheduled: 0, rate: 0 };
  }

  const target = habit.target || (habit.type === 'COUNTER' ? 4 : 1);
  let daysReached = 0;
  let daysScheduled = 0;

  for (let d = startDay; d <= TODAY_DAY_NUM; d++) {
    const dStr = `${currentMonthPrefix}-${String(d).padStart(2, '0')}`;
    const sched = getHabitScheduleStatus(habit, dStr);
    const val = getHabitValueForDate(habit, dStr);
    if (sched.scheduled) {
      daysScheduled++;
      if (val >= target) {
        daysReached++;
      }
    } else if (val >= target) {
      // Bonus completion on a scheduled rest day counts positively without penalizing if missed
      daysReached++;
      daysScheduled++;
    }
  }

  const safeScheduled = Math.max(0, daysScheduled);
  const rate = safeScheduled > 0 ? Math.round((daysReached / safeScheduled) * 100) : 100;
  return { daysReached, daysScheduled: safeScheduled, rate };
}

function getHabitStep(habit) {
  if (habit.type !== 'COUNTER') return 1;
  const unit = (habit.unit || '').trim().toLowerCase();
  const name = (habit.name || '').trim().toLowerCase();

  // Water / hydration (0.5 L step)
  if (unit === 'l' || unit === 'liter' || unit === 'liters' || unit === 'litre' || unit === 'litres' || name.includes('water') || name.includes('hydrat')) {
    return 0.5;
  }
  // Minutes / duration (5 mins step)
  if (unit === 'm' || unit === 'min' || unit === 'mins' || unit === 'minute' || unit === 'minutes') {
    return 5;
  }
  // Hours (0.5 hr step)
  if (unit === 'h' || unit === 'hr' || unit === 'hrs' || unit === 'hour' || unit === 'hours') {
    return 0.5;
  }
  // Distance (0.5 km/mi step)
  if (unit === 'km' || unit === 'mi' || unit === 'miles') {
    return 0.5;
  }
  // Discrete items (default 1 step)
  return 1;
}

function formatHabitAmount(val) {
  if (val === undefined || val === null || isNaN(val)) return '0';
  const rounded = Math.round(Number(val) * 100) / 100;
  if (Number.isInteger(rounded)) {
    return rounded.toString();
  }
  return parseFloat(rounded.toFixed(2)).toString();
}

function getHabitDisplayUnit(habit) {
  const u = (habit?.unit || '').trim();
  if (!u) return '';
  const lower = u.toLowerCase();
  if (lower === 'm' || lower === 'min' || lower === 'mins' || lower === 'minute' || lower === 'minutes') {
    return 'min';
  }
  if (lower === 'l' || lower === 'liter' || lower === 'liters' || lower === 'litre' || lower === 'litres') {
    return 'L';
  }
  if (lower === 'h' || lower === 'hr' || lower === 'hrs' || lower === 'hour' || lower === 'hours') {
    return 'hr';
  }
  return u;
}

function renderHabitConsistencyGraph() {
  const container = document.getElementById('habit-graph-viewport');
  if (!container) return;

  const habits = AppState.habits || [];
  if (habits.length === 0) {
    container.innerHTML = `
      <div class="habit-graph-empty-state">
        <h4 class="chalk-font habit-empty-title">Habit Consistency</h4>
        <p class="habit-empty-subtext">Small routines begin with one step. Create a habit below to chart your consistency.</p>
        <button type="button" class="chalk-btn primary-btn btn-plant-first-habit" id="btn-plant-first-habit-graph" style="margin-top: 6px; padding: 0 18px; min-height: 40px; height: 40px; font-size: 14px;">
          ${uiIcon('plus')} Create Habit
        </button>
      </div>
    `;
    const plantBtn = container.querySelector('#btn-plant-first-habit-graph');
    if (plantBtn) {
      plantBtn.addEventListener('click', () => {
        const addModal = document.getElementById('add-habit-modal');
        if (addModal) addModal.style.display = 'flex';
      });
    }
    updateHabitGraphInspection({
      isToday: true,
      fullDate: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      stats: { totalScheduled: 0, fullyMetCount: 0, percentage: 0 }
    });
    return;
  }

  const isWeekly = currentHabitGraphRange === 'weekly';
  const days = [];

  if (isWeekly) {
    // Last 7 days up to today
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const dayOfWeek = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();
      const isToday = i === 0 || dateStr === TODAY_DATE;
      const stats = getHabitCompletionForDate(dateStr);
      days.push({
        dateStr,
        dayNum,
        dayOfWeek,
        isToday,
        isFuture: false,
        label: isToday ? '★ Today' : `${dayOfWeek} ${dayNum}`,
        fullDate: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        stats
      });
    }
  } else {
    // Current month view: all days of month
    const daysInMonth = CurrentDateInfo ? CurrentDateInfo.daysInMonth : 30;
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${CurrentDateInfo.year}-${String(CurrentDateInfo.monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = day === TODAY_DAY_NUM || dateStr === TODAY_DATE;
      const isFuture = day > TODAY_DAY_NUM;
      const stats = isFuture ? { percentage: 0, completedCount: 0, fullyMetCount: 0, totalScheduled: habits.length } : getHabitCompletionForDate(dateStr);
      const d = new Date(CurrentDateInfo.year, CurrentDateInfo.monthNum - 1, day);
      days.push({
        dateStr,
        dayNum: day,
        isToday,
        isFuture,
        label: isToday ? '★ Today' : `D${day}`,
        fullDate: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        stats
      });
    }
  }

  // Update inspection bar to default (Today)
  const todayEntry = days.find(d => d.isToday) || days[days.length - 1];
  updateHabitGraphInspection(todayEntry);

  const measuredWidth = container.clientWidth || container.parentElement?.clientWidth || 860;
  const svgWidth = Math.max(measuredWidth, 680);
  const svgHeight = 310;
  const padLeft = 66;
  const padRight = 52;
  const padTop = 30;
  const padBottom = 48;
  const graphW = Math.max(10, svgWidth - padLeft - padRight);
  const graphH = Math.max(10, svgHeight - padTop - padBottom);

  // Generate subtle horizontal grid lines & enlarged readable percentage labels
  let gridLinesSVG = '';
  [100, 75, 50, 25, 0].forEach(p => {
    const y = padTop + graphH * (1 - p / 100);
    gridLinesSVG += `
      <line x1="${padLeft}" y1="${y}" x2="${svgWidth - padRight}" y2="${y}" stroke="var(--border-chalk)" stroke-width="1" stroke-dasharray="3,3" opacity="0.45" />
      <text x="${padLeft - 12}" y="${y + 5}" font-family="'Inter', sans-serif" font-size="14.5" font-weight="500" fill="var(--text-muted)" text-anchor="end">${p}%</text>
    `;
  });

  // Calculate coordinates for plotted days
  const numDays = days.length;
  const points = [];

  days.forEach((d, idx) => {
    const x = numDays > 1 ? padLeft + (idx / (numDays - 1)) * graphW : padLeft + graphW / 2;
    const y = padTop + graphH * (1 - (d.stats.percentage || 0) / 100);
    d.x = x;
    d.y = y;
    if (!d.isFuture) {
      points.push({ x, y, day: d });
    }
  });

  // Generate smooth cubic bezier line path
  let pathD = '';
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX = (p0.x + p1.x) / 2;
      pathD += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
  }

  // Generate area fill path underneath line
  let areaSVG = '';
  if (points.length > 1) {
    const lastPt = points[points.length - 1];
    const firstPt = points[0];
    const groundY = padTop + graphH;
    const areaD = `${pathD} L ${lastPt.x} ${groundY} L ${firstPt.x} ${groundY} Z`;
    areaSVG = `<path d="${areaD}" fill="url(#habitMintGrad)" />`;
  }

  // Generate enlarged X-axis labels with generous bottom room so nothing clips
  let xLabelsSVG = '';
  days.forEach(d => {
    let showLabel = false;
    if (isWeekly) {
      showLabel = true;
    } else {
      const todayDay = days.find(item => item.isToday)?.dayNum;
      const isNearToday = typeof todayDay === 'number' && !d.isToday && Math.abs(d.dayNum - todayDay) <= 1;
      const isNearEnd = d.dayNum !== numDays && d.dayNum >= numDays - 1;
      const isNearStart = d.dayNum !== 1 && d.dayNum <= 2;
      showLabel = d.isToday || (!isNearToday && !isNearEnd && !isNearStart && (d.dayNum === 1 || d.dayNum === numDays || d.dayNum % 5 === 0));
    }

    if (showLabel) {
      const labelFill = d.isToday ? 'var(--chalk-amber)' : (d.isFuture ? 'var(--text-muted)' : 'var(--text-primary)');
      const labelWeight = d.isToday ? '700' : '600';
      xLabelsSVG += `
        <text x="${d.x}" y="${padTop + graphH + 26}" font-family="'Inter', sans-serif" font-size="${isWeekly ? 14.5 : 13.5}" fill="${labelFill}" font-weight="${labelWeight}" text-anchor="middle" opacity="${d.isFuture ? 0.52 : 0.96}">${d.label}</text>
      `;
    } else {
      xLabelsSVG += `
        <line x1="${d.x}" y1="${padTop + graphH}" x2="${d.x}" y2="${padTop + graphH + 6}" stroke="var(--border-chalk)" stroke-width="1" opacity="0.35" />
      `;
    }
  });

  // Future line continuation for monthly view
  let futurePathSVG = '';
  if (!isWeekly && points.length < days.length && points.length > 0) {
    const todayPt = points[points.length - 1];
    const lastDayPt = days[days.length - 1];
    futurePathSVG = `
      <line x1="${todayPt.x}" y1="${todayPt.y}" x2="${lastDayPt.x}" y2="${padTop + graphH}" stroke="var(--border-chalk)" stroke-width="1.3" stroke-dasharray="3,3" opacity="0.35" />
    `;
  }

  // Data point markers
  let pointsSVG = '';
  points.forEach((pt, ptIdx) => {
    const d = pt.day;
    const isToday = d.isToday;
    const halo = isToday ? `
      <circle cx="${pt.x}" cy="${pt.y}" r="10" fill="none" stroke="var(--chalk-amber)" stroke-width="1.5" stroke-dasharray="3,2" opacity="0.85" />
    ` : '';

    pointsSVG += `
      <g class="graph-point-group ${isToday ? 'is-today' : ''}" data-idx="${ptIdx}" style="cursor: pointer;" tabindex="0" role="button" aria-label="${d.fullDate}: ${d.stats.fullyMetCount || 0} of ${d.stats.totalScheduled || 0} daily goals met (${d.stats.percentage || 0}%)">
        <circle cx="${pt.x}" cy="${pt.y}" r="18" fill="transparent" class="graph-point-hitbox" />
        ${halo}
        <circle cx="${pt.x}" cy="${pt.y}" r="${isToday ? 6.5 : 5.4}"
                class="graph-point-circle ${isToday ? 'is-today' : ''}"
                fill="${isToday ? 'var(--chalk-amber)' : 'var(--bg-surface-elevated)'}"
                stroke="${isToday ? 'var(--chalk-amber)' : 'var(--chalk-mint)'}"
                stroke-width="2.4" />
      </g>
    `;
  });

  container.innerHTML = `
    <svg class="habit-svg-canvas" viewBox="0 0 ${svgWidth} ${svgHeight}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:auto; display:block; overflow:visible;">
      <defs>
        <linearGradient id="habitMintGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--chalk-mint)" stop-opacity="0.25" />
          <stop offset="100%" stop-color="var(--chalk-mint)" stop-opacity="0.0" />
        </linearGradient>
      </defs>

      <!-- Subtle Grid Lines -->
      ${gridLinesSVG}

      <!-- Shaded Area Underneath Curve -->
      ${areaSVG}

      <!-- Future Dotted Guide Line -->
      ${futurePathSVG}

      <!-- Soft Mint-Green Consistency Line -->
      <path class="habit-graph-line" d="${pathD}" fill="none" stroke="var(--chalk-mint)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- X-Axis Day Labels & Ticks -->
      ${xLabelsSVG}

      <!-- Active Cursor Guideline (Dynamic) -->
      <line id="graph-cursor-guide" x1="0" y1="${padTop}" x2="0" y2="${padTop + graphH}" stroke="var(--chalk-mint)" stroke-width="1.2" stroke-dasharray="3,3" opacity="0" />

      <!-- Interactive Data Points -->
      ${pointsSVG}
    </svg>
  `;

  // Attach hover & click listeners to data points
  const pointGroups = container.querySelectorAll('.graph-point-group');
  const cursorGuide = container.querySelector('#graph-cursor-guide');

  pointGroups.forEach(grp => {
    const idx = parseInt(grp.dataset.idx, 10);
    const pt = points[idx];
    if (!pt) return;

    const handleInspect = () => {
      pointGroups.forEach(g => g.classList.remove('is-hovered'));
      grp.classList.add('is-hovered');
      if (cursorGuide) {
        cursorGuide.setAttribute('x1', pt.x);
        cursorGuide.setAttribute('x2', pt.x);
        cursorGuide.style.opacity = '0.55';
      }
      updateHabitGraphInspection(pt.day);
    };

    grp.addEventListener('mouseenter', handleInspect);
    grp.addEventListener('focus', handleInspect);
    grp.addEventListener('click', () => {
      AudioEngine.playChalkScratch();
      emitDustParticles(grp.getBoundingClientRect());
      handleInspect();
    });
    grp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        AudioEngine.playChalkScratch();
        handleInspect();
      }
    });
  });

  container.addEventListener('mouseleave', () => {
    pointGroups.forEach(g => g.classList.remove('is-hovered'));
    if (cursorGuide) cursorGuide.style.opacity = '0';
    updateHabitGraphInspection(todayEntry);
  });
}

function updateHabitGraphInspection(dayEntry) {
  if (!dayEntry) return;
  const dateEl = document.getElementById('graph-inspect-date');
  const habitsEl = document.getElementById('graph-inspect-habits');
  const pctEl = document.getElementById('graph-inspect-pct');

  if (dateEl) {
    dateEl.innerText = dayEntry.isToday ? `★ Today (${dayEntry.fullDate})` : dayEntry.fullDate;
  }
  if (habitsEl) {
    if (!dayEntry.stats || dayEntry.stats.totalScheduled === 0) {
      habitsEl.innerText = dayEntry.stats?.isScheduledRestDay
        ? `Scheduled rest day (${dayEntry.stats.totalRest} resting)`
        : 'No habits scheduled';
    } else {
      const restNote = dayEntry.stats.totalRest > 0 ? ` · ${dayEntry.stats.totalRest} resting` : '';
      habitsEl.innerText = `${dayEntry.stats.fullyMetCount || 0} of ${dayEntry.stats.totalScheduled} scheduled goals met${restNote}`;
    }
  }
  if (pctEl) {
    const pct = dayEntry.stats ? (dayEntry.stats.percentage || 0) : 0;
    pctEl.innerText = `${pct}% consistency`;
    if (pct === 100) {
      pctEl.style.color = 'var(--chalk-mint)';
      pctEl.style.borderColor = 'var(--chalk-mint)';
      pctEl.style.background = 'rgba(6, 214, 160, 0.18)';
    } else if (pct >= 50) {
      pctEl.style.color = 'var(--chalk-amber)';
      pctEl.style.borderColor = 'var(--chalk-amber)';
      pctEl.style.background = 'rgba(255, 209, 102, 0.18)';
    } else {
      pctEl.style.color = 'var(--text-muted)';
      pctEl.style.borderColor = 'var(--border-chalk)';
      pctEl.style.background = 'transparent';
    }
  }
}

function syncHabitFrequencyUI(prefix, frequency, scheduledDays, weeklyTarget) {
  const freqSelect = document.getElementById(`${prefix}-habit-frequency`);
  const wtGroup = document.getElementById(`${prefix}-habit-weekly-target-group`);
  const wtInput = document.getElementById(`${prefix}-habit-weekly-target`);
  const daysGroup = document.getElementById(`${prefix}-habit-days-group`);
  const picker = document.getElementById(`${prefix}-habit-days-picker`);

  const activeFreq = frequency || 'daily';
  if (freqSelect) freqSelect.value = activeFreq;
  if (wtGroup) wtGroup.style.display = activeFreq === 'weekly_target' ? 'block' : 'none';
  if (wtInput && weeklyTarget !== undefined) wtInput.value = weeklyTarget;
  if (daysGroup) daysGroup.style.display = activeFreq === 'custom' ? 'block' : 'none';
  if (picker && Array.isArray(scheduledDays)) {
    const allowedSet = new Set(scheduledDays.map(Number));
    picker.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.checked = allowedSet.has(parseInt(cb.value, 10));
    });
  }
}

function readHabitFrequencyFromModal(prefix) {
  const frequency = document.getElementById(`${prefix}-habit-frequency`)?.value || 'daily';
  const weeklyTarget = Math.max(1, Math.min(6, parseInt(document.getElementById(`${prefix}-habit-weekly-target`)?.value, 10) || 3));
  let scheduledDays = [0, 1, 2, 3, 4, 5, 6];
  if (frequency === 'weekdays') {
    scheduledDays = [1, 2, 3, 4, 5];
  } else if (frequency === 'custom') {
    const picker = document.getElementById(`${prefix}-habit-days-picker`);
    if (picker) {
      scheduledDays = Array.from(picker.querySelectorAll('input[type="checkbox"]:checked')).map(cb => parseInt(cb.value, 10));
      if (scheduledDays.length === 0) scheduledDays = [1, 2, 3, 4, 5];
    }
  }
  return { frequency, scheduledDays, weeklyTarget };
}

function renderWeeklyHabitGrid() {
  const panel = document.getElementById('habit-weekly-grid-panel');
  const toggleBtn = document.getElementById('btn-toggle-weekly-grid');
  if (!panel) return;

  const isVisible = !!AppState.showWeeklyHabitGrid;
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', isVisible);
    toggleBtn.setAttribute('aria-pressed', isVisible ? 'true' : 'false');
  }
  if (!isVisible) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  const habits = AppState.habits || [];
  if (habits.length === 0) {
    panel.innerHTML = `<div class="weekly-grid-empty">Create a habit routine below to populate your weekly journal grid.</div>`;
    return;
  }

  const weekDates = getWeekDatesForDate(TODAY_DATE);
  const colHeaders = weekDates.map(dStr => {
    const d = parseLocalDateStr(dStr);
    const shortDay = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNum = d.getDate();
    const isToday = dStr === TODAY_DATE;
    const isFuture = dStr > TODAY_DATE;
    return `
      <th class="weekly-grid-th ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}">
        <span class="wg-day-name">${shortDay}</span>
        <span class="wg-day-num">${isToday ? 'Today' : dayNum}</span>
      </th>
    `;
  }).join('');

  const rowsHTML = habits.map(h => {
    const target = h.target || (h.type === 'COUNTER' ? 4 : 1);
    const unit = getHabitDisplayUnit(h);
    const freqLabel = formatHabitScheduleLabel(h);
    let weekMet = 0;

    const cells = weekDates.map(dStr => {
      const isToday = dStr === TODAY_DATE;
      const isFuture = dStr > TODAY_DATE;
      const sched = getHabitScheduleStatus(h, dStr);
      const val = isFuture ? 0 : getHabitValueForDate(h, dStr);
      if (!isFuture && val >= target) weekMet++;

      let stateClass = 'cell-pending';
      let symbol = '○';
      let titleText = `${dStr}: Pending`;

      if (isFuture) {
        if (!sched.scheduled) {
          stateClass = 'cell-rest is-future';
          symbol = '—';
          titleText = `${dStr}: Scheduled Rest Day`;
        } else {
          stateClass = 'cell-future';
          symbol = '·';
          titleText = `${dStr}: Upcoming scheduled day`;
        }
      } else if (!sched.scheduled && val === 0) {
        stateClass = 'cell-rest';
        symbol = '—';
        titleText = `${dStr}: Scheduled Rest Day`;
      } else if (val >= target) {
        stateClass = 'cell-done';
        symbol = h.type === 'COUNTER' ? `${formatHabitAmount(val)}${unit ? unit : ''}` : '✓';
        titleText = `${dStr}: Completed (${formatHabitAmount(val)} / ${formatHabitAmount(target)}${unit ? ' ' + unit : ''})`;
      } else if (val > 0) {
        stateClass = 'cell-partial';
        symbol = `${formatHabitAmount(val)}`;
        titleText = `${dStr}: Partial (${formatHabitAmount(val)} / ${formatHabitAmount(target)}${unit ? ' ' + unit : ''})`;
      }

      const clickableAttr = isToday ? `data-habit-id="${h.id}" data-date="${dStr}" role="button" tabindex="0"` : '';
      return `
        <td class="weekly-grid-td ${isToday ? 'is-today-col' : ''}">
          <span class="weekly-grid-cell ${stateClass} ${isToday ? 'is-interactive' : ''}" ${clickableAttr} title="${titleText}">${symbol}</span>
        </td>
      `;
    }).join('');

    const weeklyQuotaLabel = h.frequency === 'weekly_target'
      ? `${weekMet}/${h.weeklyTarget || 3}`
      : `${weekMet}/7d`;

    return `
      <tr class="weekly-grid-row">
        <td class="weekly-grid-habit-cell">
          <span class="wg-habit-icon">${h.icon || '🌱'}</span>
          <div class="wg-habit-meta">
            <span class="wg-habit-name">${h.name}</span>
            <span class="wg-habit-freq">${freqLabel} · ${weeklyQuotaLabel}</span>
          </div>
        </td>
        ${cells}
      </tr>
    `;
  }).join('');

  panel.innerHTML = `
    <div class="weekly-grid-header">
      <div>
        <h5 class="chalk-font weekly-grid-title">This Week's Habit Matrix</h5>
        <span class="weekly-grid-sub">Click today's cells to log directly • Hover any cell for details</span>
      </div>
      <div class="weekly-grid-key">
        <span class="wg-key-item"><i class="wg-dot done"></i>Met</span>
        <span class="wg-key-item"><i class="wg-dot partial"></i>Partial</span>
        <span class="wg-key-item"><i class="wg-dot pending"></i>Pending</span>
        <span class="wg-key-item"><i class="wg-dot rest"></i>Rest</span>
      </div>
    </div>
    <div class="weekly-grid-scroll">
      <table class="weekly-grid-table">
        <thead>
          <tr>
            <th class="weekly-grid-habit-th">Habit Routine</th>
            ${colHeaders}
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
    </div>
  `;

  // Allow clicking Today's cells inside the weekly grid to log progress cleanly
  panel.querySelectorAll('.weekly-grid-cell.is-interactive').forEach(cell => {
    const triggerLog = () => {
      const hId = cell.dataset.habitId;
      const habit = (AppState.habits || []).find(item => item.id === hId);
      if (!habit) return;
      AudioEngine[habit.type === 'COUNTER' || habit.current === 0 ? 'playPencilTick' : 'playButtonTap']();
      emitDustParticles(cell.getBoundingClientRect());
      if (habit.type === 'COUNTER') {
        const step = getHabitStep(habit);
        const curr = habit.current || 0;
        habit.current = Math.round((curr + step) * 100) / 100;
      } else {
        habit.current = (habit.current || 0) >= 1 ? 0 : 1;
      }
      if (!AppState.habitHistory) AppState.habitHistory = {};
      if (!AppState.habitHistory[TODAY_DATE]) AppState.habitHistory[TODAY_DATE] = {};
      AppState.habitHistory[TODAY_DATE][habit.id] = habit.current;
      saveState();
      renderHabitLedger();
      renderDashboard();
    };
    cell.addEventListener('click', triggerLog);
    cell.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerLog();
      }
    });
  });
}

function initHabitLedger() {
  ensureHabitHistoryInitialized(AppState);

  const addModal = document.getElementById('add-habit-modal');
  const openAddModalBtn = document.getElementById('btn-add-habit-modal');
  const closeAddModalBtn = document.getElementById('btn-close-habit-modal');
  const cancelAddModalBtn = document.getElementById('btn-cancel-habit');
  const addForm = document.getElementById('new-habit-form');

  const editModal = document.getElementById('edit-habit-modal');
  const closeEditModalBtn = document.getElementById('btn-close-edit-habit-modal');
  const cancelEditModalBtn = document.getElementById('btn-cancel-edit-habit');
  const editForm = document.getElementById('edit-habit-form');
  const deleteHabitBtn = document.getElementById('btn-delete-habit');

  const btnWeekly = document.getElementById('btn-graph-weekly');
  const btnMonthly = document.getElementById('btn-graph-monthly');
  const btnToggleGrid = document.getElementById('btn-toggle-weekly-grid');

  if (btnToggleGrid) {
    btnToggleGrid.addEventListener('click', () => {
      AudioEngine.playButtonTap();
      AppState.showWeeklyHabitGrid = !AppState.showWeeklyHabitGrid;
      saveState();
      renderWeeklyHabitGrid();
    });
  }

  // Toggle Weekly / Monthly
  if (btnWeekly && btnMonthly) {
    btnWeekly.addEventListener('click', () => {
      AudioEngine.playButtonTap();
      currentHabitGraphRange = 'weekly';
      btnWeekly.classList.add('active');
      btnMonthly.classList.remove('active');
      renderHabitConsistencyGraph();
    });

    btnMonthly.addEventListener('click', () => {
      AudioEngine.playButtonTap();
      currentHabitGraphRange = 'monthly';
      btnMonthly.classList.add('active');
      btnWeekly.classList.remove('active');
      renderHabitConsistencyGraph();
    });
  }

  // Type change toggles target & unit fields in add & edit modals
  const newTypeSelect = document.getElementById('new-habit-type');
  if (newTypeSelect) {
    newTypeSelect.addEventListener('change', () => {
      const targetGrp = document.getElementById('habit-target-group');
      const unitGrp = document.getElementById('habit-unit-group');
      const isCounter = newTypeSelect.value === 'COUNTER';
      if (targetGrp) targetGrp.style.display = isCounter ? 'block' : 'none';
      if (unitGrp) unitGrp.style.display = isCounter ? 'block' : 'none';
    });
  }

  const editTypeSelect = document.getElementById('edit-habit-type');
  if (editTypeSelect) {
    editTypeSelect.addEventListener('change', () => {
      const targetGrp = document.getElementById('edit-habit-target-group');
      const unitGrp = document.getElementById('edit-habit-unit-group');
      const isCounter = editTypeSelect.value === 'COUNTER';
      if (targetGrp) targetGrp.style.display = isCounter ? 'block' : 'none';
      if (unitGrp) unitGrp.style.display = isCounter ? 'block' : 'none';
    });
  }

  // Frequency change toggles weekly target & day picker in add & edit modals
  const newFreqSelect = document.getElementById('new-habit-frequency');
  if (newFreqSelect) {
    newFreqSelect.addEventListener('change', () => {
      syncHabitFrequencyUI('new', newFreqSelect.value);
    });
  }
  const editFreqSelect = document.getElementById('edit-habit-frequency');
  if (editFreqSelect) {
    editFreqSelect.addEventListener('change', () => {
      syncHabitFrequencyUI('edit', editFreqSelect.value);
    });
  }

  // Add Habit Modal Handlers
  if (openAddModalBtn && addModal) {
    openAddModalBtn.addEventListener('click', () => {
      syncHabitFrequencyUI('new', 'daily', [1, 2, 3, 4, 5], 3);
      addModal.style.display = 'flex';
    });
  }
  if (closeAddModalBtn && addModal) closeAddModalBtn.addEventListener('click', () => addModal.style.display = 'none');
  if (cancelAddModalBtn && addModal) cancelAddModalBtn.addEventListener('click', () => addModal.style.display = 'none');

  // Add Habit Form Submit
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-habit-name').value.trim();
      const type = document.getElementById('new-habit-type').value;
      const target = type === 'COUNTER' ? (parseFloat(document.getElementById('new-habit-target').value) || 4) : 1;
      const customUnit = (document.getElementById('new-habit-unit')?.value || '').trim();
      const icon = document.getElementById('new-habit-icon').value;
      const { frequency, scheduledDays, weeklyTarget } = readHabitFrequencyFromModal('new');

      let unit = '';
      if (type === 'COUNTER') {
        if (customUnit) {
          unit = customUnit;
        } else if (name.toLowerCase().includes('water')) {
          unit = 'L';
        } else if (name.toLowerCase().includes('min') || name.toLowerCase().includes('reading')) {
          unit = 'm';
        } else {
          unit = 'pts';
        }
      }

      const newHabit = {
        id: `h-${Date.now()}`,
        name,
        icon,
        type,
        current: 0,
        target,
        unit,
        frequency,
        scheduledDays,
        weeklyTarget,
        createdAt: TODAY_DATE,
        completions: 0
      };

      AppState.habits.push(newHabit);
      if (!AppState.habitHistory) AppState.habitHistory = {};
      if (!AppState.habitHistory[TODAY_DATE]) AppState.habitHistory[TODAY_DATE] = {};
      AppState.habitHistory[TODAY_DATE][newHabit.id] = 0;

      saveState();
      renderHabitLedger();
      renderDashboard();
      addModal.style.display = 'none';
      addForm.reset();
      syncHabitFrequencyUI('new', 'daily', [1, 2, 3, 4, 5], 3);
      showToast('Planted new habit routine 🌱');
    });
  }

  // Edit Habit Modal Handlers
  if (closeEditModalBtn && editModal) closeEditModalBtn.addEventListener('click', () => editModal.style.display = 'none');
  if (cancelEditModalBtn && editModal) cancelEditModalBtn.addEventListener('click', () => editModal.style.display = 'none');

  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const habitId = document.getElementById('edit-habit-id').value;
      const h = (AppState.habits || []).find(item => item.id === habitId);
      if (!h) return;

      const name = document.getElementById('edit-habit-name').value.trim();
      const type = document.getElementById('edit-habit-type').value;
      const target = type === 'COUNTER' ? (parseFloat(document.getElementById('edit-habit-target').value) || 4) : 1;
      const unit = (document.getElementById('edit-habit-unit')?.value || '').trim();
      const icon = document.getElementById('edit-habit-icon').value;
      const { frequency, scheduledDays, weeklyTarget } = readHabitFrequencyFromModal('edit');

      h.name = name;
      h.type = type;
      h.target = target;
      h.unit = type === 'COUNTER' ? unit : '';
      h.icon = icon;
      h.frequency = frequency;
      h.scheduledDays = scheduledDays;
      h.weeklyTarget = weeklyTarget;

      saveState();
      renderHabitLedger();
      renderDashboard();
      if (editModal) editModal.style.display = 'none';
      showToast(`✏️ Updated "${h.name}"!`);
    });
  }

  if (deleteHabitBtn) {
    deleteHabitBtn.addEventListener('click', () => {
      const habitId = document.getElementById('edit-habit-id').value;
      const h = (AppState.habits || []).find(item => item.id === habitId);
      if (!h) return;

      if (confirm(`Are you sure you want to delete the habit "${h.name}"?`)) {
        AudioEngine.playFeltEraserSweep();
        AppState.habits = AppState.habits.filter(item => item.id !== habitId);
        saveState();
        renderHabitLedger();
        renderDashboard();
        if (editModal) editModal.style.display = 'none';
        showToast(`Deleted habit "${h.name}"`);
      }
    });
  }

  // Dynamic resize observer so the graph recalculates dimensions whenever its container resizes
  const graphContainer = document.getElementById('habit-graph-viewport');
  if (graphContainer && window.ResizeObserver) {
    let resizeTimer = null;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderHabitConsistencyGraph();
      }, 60);
    });
    ro.observe(graphContainer);
  } else {
    window.addEventListener('resize', () => {
      renderHabitConsistencyGraph();
    });
  }

  renderHabitLedger();
}

function openEditHabitModal(habit) {
  const modal = document.getElementById('edit-habit-modal');
  if (!modal) return;

  document.getElementById('edit-habit-id').value = habit.id;
  document.getElementById('edit-habit-name').value = habit.name;
  document.getElementById('edit-habit-type').value = habit.type;
  document.getElementById('edit-habit-target').value = habit.target || 4;
  document.getElementById('edit-habit-unit').value = habit.unit || '';
  document.getElementById('edit-habit-icon').value = habit.icon || '💧';

  const targetGroup = document.getElementById('edit-habit-target-group');
  const unitGroup = document.getElementById('edit-habit-unit-group');
  if (targetGroup && unitGroup) {
    const isCounter = habit.type === 'COUNTER';
    targetGroup.style.display = isCounter ? 'block' : 'none';
    unitGroup.style.display = isCounter ? 'block' : 'none';
  }

  syncHabitFrequencyUI(
    'edit',
    habit.frequency || 'daily',
    habit.scheduledDays || [1, 2, 3, 4, 5],
    habit.weeklyTarget || 3
  );

  modal.style.display = 'flex';
}

function renderHabitLedger() {
  checkAndPerformDailyHabitReset(AppState);
  const container = document.getElementById('habit-items-list');
  const progressBar = document.getElementById('habit-progress-bar');
  const progressText = document.getElementById('habit-progress-text');

  // Synchronize today's habit history record
  if (!AppState.habitHistory) AppState.habitHistory = {};
  if (!AppState.habitHistory[TODAY_DATE]) AppState.habitHistory[TODAY_DATE] = {};
  (AppState.habits || []).forEach(h => {
    AppState.habitHistory[TODAY_DATE][h.id] = h.current !== undefined ? h.current : 0;
  });

  // 1. Render the Habit Consistency Line Graph + Optional Weekly Habit Grid
  renderHabitConsistencyGraph();
  if (document.getElementById('habit-graph-viewport')?.clientWidth === 0) {
    requestAnimationFrame(() => renderHabitConsistencyGraph());
  }
  renderWeeklyHabitGrid();

  if (!container) return;
  container.innerHTML = '';

  const habits = AppState.habits || [];
  const legendPending = document.getElementById('habit-legend-pending');
  const legendCompleted = document.getElementById('habit-legend-completed');
  const legendUnscheduled = document.getElementById('habit-legend-unscheduled');
  const statTodayEl = document.getElementById('habit-stat-today');
  const statStreakEl = document.getElementById('habit-stat-streak');
  const statRestEl = document.getElementById('habit-stat-rest');

  if (habits.length === 0) {
    if (legendPending) legendPending.innerText = 'Pending: 0';
    if (legendCompleted) legendCompleted.innerText = 'Completed: 0';
    if (legendUnscheduled) legendUnscheduled.innerText = 'Unscheduled: 0';
    if (statTodayEl) statTodayEl.innerText = '0 / 0 today';
    if (statStreakEl) statStreakEl.innerText = '0d streak';
    if (statRestEl) statRestEl.style.display = 'none';

    container.innerHTML = `
      <div class="habit-list-empty-state">
        <span class="habit-empty-sprout">${uiIcon('sprout')}</span>
        <p class="chalk-font habit-empty-msg">Small routines begin with one step</p>
        <span class="habit-empty-hint">Track daily hydration, reading, mindfulness or flexible weekly routines.</span>
        <button type="button" class="chalk-btn primary-btn btn-plant-first-habit" id="btn-plant-first-habit-list">
          ${uiIcon('plus')} Create Habit
        </button>
      </div>
    `;
    const plantBtn = container.querySelector('#btn-plant-first-habit-list');
    if (plantBtn) {
      plantBtn.addEventListener('click', () => {
        const addModal = document.getElementById('add-habit-modal');
        if (addModal) {
          syncHabitFrequencyUI('new', 'daily', [1, 2, 3, 4, 5], 3);
          addModal.style.display = 'flex';
        }
      });
    }
    if (progressBar) progressBar.style.width = '0%';
    const rhythmCircle = document.getElementById('ring-rhythm-circle');
    const rhythmPctBadge = document.getElementById('rhythm-percentage');
    if (rhythmCircle) {
      const r = (rhythmCircle.r && rhythmCircle.r.baseVal) ? rhythmCircle.r.baseVal.value : 28;
      const circum = 2 * Math.PI * r;
      rhythmCircle.style.strokeDasharray = `${circum}`;
      rhythmCircle.style.strokeDashoffset = `${circum}`;
    }
    if (rhythmPctBadge) rhythmPctBadge.innerText = '0%';
    if (progressText) progressText.innerText = 'No habits active yet';
    return;
  }

  // Classify habits cleanly: pending -> completed -> unscheduled (scheduled rest)
  const classified = habits.map(h => {
    const sched = getHabitScheduleStatus(h, TODAY_DATE);
    const target = h.target || (h.type === 'COUNTER' ? 4 : 1);
    const current = h.current !== undefined ? h.current : 0;
    const isComplete = current >= target;
    let statusBucket = 'pending';
    if (!sched.scheduled && !isComplete) {
      statusBucket = 'unscheduled';
    } else if (isComplete) {
      statusBucket = 'completed';
    }
    return { habit: h, sched, isComplete, statusBucket };
  });

  const pendingList = classified.filter(c => c.statusBucket === 'pending');
  const completedList = classified.filter(c => c.statusBucket === 'completed');
  const unscheduledList = classified.filter(c => c.statusBucket === 'unscheduled');

  if (legendPending) legendPending.innerText = `Pending: ${pendingList.length}`;
  if (legendCompleted) legendCompleted.innerText = `Completed: ${completedList.length}`;
  if (legendUnscheduled) legendUnscheduled.innerText = `Unscheduled: ${unscheduledList.length}`;

  const renderHabitCard = ({ habit: h, sched, isComplete, statusBucket }) => {
    const { daysReached, daysScheduled, rate } = getHabitMonthlyStats(h);
    h.completions = daysReached;

    const card = document.createElement('div');
    card.className = `habit-card is-${statusBucket}`;
    card.dataset.habitId = h.id;

    const isMeasurable = h.type === 'COUNTER';
    const displayUnit = getHabitDisplayUnit(h);
    const unitSuffix = displayUnit ? ` ${displayUnit}` : '';
    const freqLabel = formatHabitScheduleLabel(h);

    let weeklySegmentHTML = '';
    if (h.frequency === 'weekly_target') {
      const wp = getHabitWeeklyProgress(h, TODAY_DATE);
      const dots = Array.from({ length: wp.weeklyTarget }, (_, idx) =>
        `<span class="wg-target-dot ${idx < wp.doneCount ? 'filled' : ''}"></span>`
      ).join('');
      weeklySegmentHTML = `
        <span class="habit-weekly-quota-pill ${wp.metWeeklyGoal ? 'is-met' : ''}" title="${wp.doneCount} of ${wp.weeklyTarget} days completed this week">
          ${dots} <span>${wp.doneCount}/${wp.weeklyTarget} this wk</span>
        </span>
      `;
    }

    let statusPillHTML = '';
    if (statusBucket === 'unscheduled') {
      const nextDay = getNextScheduledDayLabel(h, TODAY_DATE);
      statusPillHTML = `<span class="habit-state-pill is-unscheduled">Rest Day · Next: ${nextDay}</span>`;
    } else if (statusBucket === 'completed') {
      const target = h.target || 1;
      const current = h.current || 0;
      if (isMeasurable && current > target) {
        const exceededBy = formatHabitAmount(Math.round((current - target) * 100) / 100);
        statusPillHTML = `<span class="habit-state-pill is-exceeded">${uiIcon('star')} Exceeded (+${exceededBy}${unitSuffix})</span>`;
      } else {
        statusPillHTML = `<span class="habit-state-pill is-completed">${uiIcon('check')} Completed</span>`;
      }
    } else {
      statusPillHTML = `<span class="habit-state-pill is-pending">Pending</span>`;
    }

    let controlHTML = '';
    let progressBarHTML = '';

    if (isMeasurable) {
      const target = h.target || 4;
      const current = h.current !== undefined ? h.current : 0;
      const step = getHabitStep(h);
      const isExceeded = current > target;
      const pct = target > 0 ? Math.round((current / target) * 100) : 0;
      const progressPercent = Math.min(100, Math.max(0, pct));
      const remaining = Math.max(0, Math.round((target - current) * 100) / 100);

      let quantNote = '';
      if (statusBucket === 'unscheduled' && current === 0) {
        quantNote = 'Optional rest day';
      } else if (isExceeded) {
        quantNote = `${pct}% (+${formatHabitAmount(Math.round((current - target) * 100) / 100)}${unitSuffix} extra)`;
      } else if (isComplete) {
        quantNote = `100% · Target met`;
      } else {
        quantNote = `${pct}% · ${formatHabitAmount(remaining)}${unitSuffix} left`;
      }

      controlHTML = `
        <div class="habit-action-controls">
          <div class="habit-stepper-wrap ${statusBucket === 'unscheduled' ? 'is-muted' : ''}">
            <button type="button" class="habit-step-btn btn-habit-minus" data-habit-id="${h.id}" title="Decrease progress by ${formatHabitAmount(step)}${unitSuffix}" ${current <= 0 ? 'disabled' : ''}>
              ${uiIcon('minus')}
            </button>
            <div class="habit-amount-display">
              <span class="amount-val">${formatHabitAmount(current)}</span><span class="amount-target"> / ${formatHabitAmount(target)}${unitSuffix}</span>
            </div>
            <button type="button" class="habit-step-btn btn-habit-plus" data-habit-id="${h.id}" title="${statusBucket === 'unscheduled' ? 'Log optional rest-day progress' : 'Increase progress by ' + formatHabitAmount(step) + unitSuffix}">
              ${uiIcon('plus')}
            </button>
          </div>
        </div>
      `;

      progressBarHTML = `
        <div class="habit-card-bar-wrap" title="${formatHabitAmount(current)} / ${formatHabitAmount(target)}${unitSuffix} (${pct}%)">
          <div class="habit-card-bar-track">
            <div class="habit-card-bar-fill ${isExceeded ? 'is-exceeded' : (isComplete ? 'is-complete' : '')}" style="width: ${progressPercent}%;"></div>
          </div>
          <span class="habit-quant-readout">${quantNote}</span>
        </div>
      `;
    } else {
      const isChecked = (h.current || 0) >= 1;
      const checkLabel = isChecked
        ? 'Completed'
        : (statusBucket === 'unscheduled' ? 'Rest · Log Extra' : 'Mark Done');
      controlHTML = `
        <div class="habit-action-controls">
          <button type="button" class="habit-chalk-checkbox ${isChecked ? 'is-checked' : ''} ${statusBucket === 'unscheduled' ? 'is-rest-btn' : ''}" data-habit-id="${h.id}" title="${isChecked ? 'Undo check-in (Mark incomplete)' : 'Mark complete for today'}">
            <div class="chalk-check-box">
              ${isChecked ? uiIcon('check') : ''}
            </div>
            <span class="chalk-check-label">${checkLabel}</span>
          </button>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="habit-card-main">
        <div class="habit-info-left">
          <span class="habit-icon">${h.icon || '🌱'}</span>
          <div class="habit-text-wrap">
            <div class="habit-title-row">
              <span class="habit-name">${h.name}</span>
              ${statusPillHTML}
              ${weeklySegmentHTML}
              <button type="button" class="chalk-icon-btn btn-edit-habit" data-habit-id="${h.id}" title="Edit habit details &amp; schedule">
                ${uiIcon('pen')}
              </button>
            </div>
            <div class="habit-tally">
              <span class="habit-tally-strong">${daysReached}/${daysScheduled}</span> scheduled days (${rate}%) • ${freqLabel}${isMeasurable ? ` • Goal: ${formatHabitAmount(h.target)}${unitSuffix}` : ''}
            </div>
          </div>
        </div>
        ${controlHTML}
      </div>
      ${progressBarHTML}
    `;

    // Edit habit click listener
    const editBtn = card.querySelector('.btn-edit-habit');
    if (editBtn) {
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openEditHabitModal(h);
      });
    }

    // Stepper minus listener
    const minusBtn = card.querySelector('.btn-habit-minus');
    if (minusBtn) {
      minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.playButtonTap();
        emitDustParticles(minusBtn.getBoundingClientRect());
        const step = getHabitStep(h);
        const curr = h.current !== undefined ? h.current : 0;
        if (curr > 0) {
          h.current = Math.max(0, Math.round((curr - step) * 100) / 100);
          AppState.habitHistory[TODAY_DATE][h.id] = h.current;
          saveState();
          renderHabitLedger();
          renderDashboard();
          showToast(`Recorded ${formatHabitAmount(h.current)} / ${formatHabitAmount(h.target)}${unitSuffix} for ${h.name}`);
        }
      });
    }

    // Stepper plus listener
    const plusBtn = card.querySelector('.btn-habit-plus');
    if (plusBtn) {
      plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.playPencilTick();
        emitDustParticles(plusBtn.getBoundingClientRect());
        const step = getHabitStep(h);
        const curr = h.current !== undefined ? h.current : 0;
        h.current = Math.round((curr + step) * 100) / 100;
        AppState.habitHistory[TODAY_DATE][h.id] = h.current;
        saveState();
        renderHabitLedger();
        renderDashboard();
        if (h.current > h.target) {
          showToast(`🌟 ${h.name}: ${formatHabitAmount(h.current)} / ${formatHabitAmount(h.target)}${unitSuffix} (Target exceeded!)`);
        } else if (h.current === h.target) {
          showToast(`🎉 ${h.name} target reached for today!`);
        } else {
          showToast(`Recorded +${formatHabitAmount(step)}${unitSuffix} for ${h.name}`);
        }
      });
    }

    // Checkbox click listener
    const checkboxBtn = card.querySelector('.habit-chalk-checkbox');
    if (checkboxBtn) {
      checkboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        emitDustParticles(checkboxBtn.getBoundingClientRect());
        h.current = (h.current >= 1) ? 0 : 1;
        AudioEngine[h.current >= 1 ? 'playPencilTick' : 'playButtonTap']();
        AppState.habitHistory[TODAY_DATE][h.id] = h.current;
        saveState();
        renderHabitLedger();
        renderDashboard();
        showToast(h.current >= 1 ? `✓ Checked off "${h.name}" for today!` : `Marked "${h.name}" pending`);
      });
    }

    return card;
  };

  const orderedGroups = [
    { key: 'pending', label: `Pending Today (${pendingList.length})`, items: pendingList },
    { key: 'completed', label: `Completed Today (${completedList.length})`, items: completedList },
    { key: 'unscheduled', label: `Scheduled Rest / Unscheduled (${unscheduledList.length})`, items: unscheduledList }
  ];

  orderedGroups.forEach(group => {
    if (group.items.length === 0) return;
    const sectionHeader = document.createElement('div');
    sectionHeader.className = `habit-group-label is-${group.key}`;
    sectionHeader.innerText = group.label;
    container.appendChild(sectionHeader);
    group.items.forEach(entry => {
      container.appendChild(renderHabitCard(entry));
    });
  });

  // Update top monthly habit summary meter & quantitative chips
  let sumMonthPercent = 0;
  let sumMonthMet = 0;
  let sumMonthScheduled = 0;
  const elapsedDays = Math.max(1, TODAY_DAY_NUM);
  for (let d = 1; d <= elapsedDays; d++) {
    const dStr = `${CurrentDateInfo.year}-${String(CurrentDateInfo.monthNum).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dStats = getHabitCompletionForDate(dStr);
    sumMonthPercent += dStats.percentage;
    sumMonthMet += dStats.fullyMetCount;
    sumMonthScheduled += dStats.totalScheduled;
  }
  const avgMonthConsistency = Math.round(sumMonthPercent / elapsedDays);

  // Active full-goal streak (counting consecutive days ending Today or Yesterday with >= 75% scheduled consistency)
  let streakDays = 0;
  for (let offset = 0; offset < 31; offset++) {
    const d = parseLocalDateStr(TODAY_DATE);
    d.setDate(d.getDate() - offset);
    const dStr = formatLocalDateStr(d);
    const s = getHabitCompletionForDate(dStr);
    if (s.totalScheduled === 0 && s.isScheduledRestDay) {
      // Scheduled rest day does not break a streak
      continue;
    }
    if (s.percentage >= 75) {
      streakDays++;
    } else if (offset === 0) {
      // Today still in progress doesn't erase streak earned through yesterday
      continue;
    } else {
      break;
    }
  }

  const todayStats = getHabitCompletionForDate(TODAY_DATE);
  if (statTodayEl) {
    statTodayEl.innerText = todayStats.totalScheduled > 0
      ? `${todayStats.fullyMetCount} / ${todayStats.totalScheduled} met today (${todayStats.percentage}%)`
      : 'Scheduled rest day today';
  }
  if (statStreakEl) statStreakEl.innerText = `${streakDays}d active streak`;
  if (statRestEl) {
    if (unscheduledList.length > 0) {
      statRestEl.style.display = 'inline-flex';
      statRestEl.innerText = `${unscheduledList.length} resting today`;
    } else {
      statRestEl.style.display = 'none';
    }
  }

  if (progressBar) progressBar.style.width = `${avgMonthConsistency}%`;
  if (progressText) {
    progressText.innerText = `You've met ${sumMonthMet} of ${sumMonthScheduled} scheduled habit goals this month.`;
  }

  const rhythmCircle = document.getElementById('ring-rhythm-circle');
  const rhythmPctBadge = document.getElementById('rhythm-percentage');

  if (rhythmCircle) {
    const r = (rhythmCircle.r && rhythmCircle.r.baseVal) ? rhythmCircle.r.baseVal.value : 28;
    const circum = 2 * Math.PI * r;
    rhythmCircle.style.strokeDasharray = `${circum}`;
    rhythmCircle.style.strokeDashoffset = `${circum * (1 - avgMonthConsistency / 100)}`;
  }
  if (rhythmPctBadge) rhythmPctBadge.innerText = `${avgMonthConsistency}%`;
}

// --------------------------------------------------------------------------
// G. DEEP FOCUS & WORKFLOW INTEGRATION
// --------------------------------------------------------------------------
let FocusTimer = {
  mode: 'FOCUS',
  durationSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  elapsedSeconds: 0,
  creditedMinutes: 0,
  isRunning: false,
  intervalId: null,
  lastTickTimestamp: null,
  currentTaskId: null,
  currentTaskTitle: '',
  returnSurface: 'today-slate',
  returnTaskId: null
};

function creditFocusMinutes(mins, taskId, taskTitle) {
  if (!mins || mins <= 0) return;
  AppState.focusTimeLoggedToday = (AppState.focusTimeLoggedToday || 0) + mins;

  if (!AppState.gardenData[TODAY_DAY_NUM]) {
    AppState.gardenData[TODAY_DAY_NUM] = {
      specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
      tasks: 0,
      planned: 0,
      focus: 0,
      stage: 0
    };
  }
  AppState.gardenData[TODAY_DAY_NUM].focus = AppState.focusTimeLoggedToday;
  if (!AppState.monthlyGardens) AppState.monthlyGardens = {};
  AppState.monthlyGardens[CurrentDateInfo.monthKey] = AppState.gardenData;

  if (!Array.isArray(AppState.focusSessions)) AppState.focusSessions = [];
  AppState.focusSessions.push({
    id: 'fs-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
    date: TODAY_DATE,
    timestamp: new Date().toISOString(),
    durationMins: mins,
    taskId: taskId || null,
    taskTitle: taskTitle || (FocusTimer.mode === 'FOCUS' ? 'Free Mindful Focus' : 'Gentle Rest'),
    mode: FocusTimer.mode
  });

  saveState();
  updateGlobalGrowthMetrics();
  if (typeof renderSidebarSummary === 'function') {
    renderSidebarSummary();
  }
}

const CALMING_FOCUS_MESSAGES = [
  "Just this moment.",
  "One thing at a time.",
  "A little space to focus."
];
let calmingMsgIndex = 0;

function syncCalmingFocusMessage(forceNew = false) {
  const whisperEl = document.getElementById('focus-calming-whisper');
  if (!whisperEl) return;
  if (FocusTimer.isRunning) return; // Do not rotate messages while a session is running
  if (forceNew) {
    calmingMsgIndex = (calmingMsgIndex + 1) % CALMING_FOCUS_MESSAGES.length;
  }
  whisperEl.innerText = CALMING_FOCUS_MESSAGES[calmingMsgIndex];
}

function openFocusSession(taskId = null) {
  FocusTimer.currentTaskId = taskId;
  FocusTimer.returnSurface = (AppState.activeSurface === 'deep-focus' || !AppState.activeSurface) ? 'today-slate' : AppState.activeSurface;

  const titleDisplay = document.getElementById('focus-task-title-display');
  const badgeDisplay = document.getElementById('focus-task-badge');
  const returnBtnLabel = document.getElementById('btn-focus-return-label');
  const selectEl = document.getElementById('focus-linked-task-select');

  if (taskId) {
    const task = AppState.tasks.find(t => t.id === taskId);
    FocusTimer.currentTaskTitle = task ? task.title : 'Selected Task';
    FocusTimer.returnTaskId = taskId;
    if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('target')} Focusing on`;
    if (titleDisplay) titleDisplay.innerText = FocusTimer.currentTaskTitle;
    if (returnBtnLabel) returnBtnLabel.innerText = 'Return to Slate';
    if (selectEl) selectEl.value = taskId;
    if (typeof syncFocusTaskDropdownUI === 'function') syncFocusTaskDropdownUI();
  } else {
    FocusTimer.currentTaskTitle = 'Free Mindful Focus';
    FocusTimer.returnTaskId = null;
    if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('focus')} Mindful Session`;
    if (titleDisplay) titleDisplay.innerText = 'Free Mindful Focus';
    if (returnBtnLabel) returnBtnLabel.innerText = FocusTimer.returnSurface === 'dashboard' ? 'Return to Dashboard' : 'Return to Slate';
    if (selectEl) selectEl.value = '';
    if (typeof syncFocusTaskDropdownUI === 'function') syncFocusTaskDropdownUI();
  }

  // If timer is not currently running, reset elapsed and set ready
  if (!FocusTimer.isRunning) {
    syncCalmingFocusMessage(false);
    FocusTimer.elapsedSeconds = 0;
    FocusTimer.creditedMinutes = 0;
    const mins = Math.floor(FocusTimer.durationSeconds / 60) || 25;
    FocusTimer.durationSeconds = mins * 60;
    FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
    const statusLabel = document.getElementById('timer-status-label');
    if (statusLabel) statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Gentle Rest & Recharge' : 'Ready to focus';
    updateDisplay();
  }

  if (typeof renderSidebarSummary === 'function') {
    renderSidebarSummary();
  }
  navigateToSurface('deep-focus');
}

/**
 * Synchronizes `#timer-display` readout and the 60-dash botanical dial ring
 * with the current `FocusTimer` remaining/duration state.
 */
function updateDisplay() {
  const display = document.getElementById('timer-display');
  const mins = Math.floor(FocusTimer.remainingSeconds / 60);
  const secs = FocusTimer.remainingSeconds % 60;
  const minsStr = mins < 10 ? '0' + mins : String(mins);
  const secsStr = secs < 10 ? '0' + secs : String(secs);

  // 1. Update text readout (used by Botanical Dash & accessibility)
  if (display) display.innerText = `${minsStr}:${secsStr}`;

  // 2. Update Botanical Dash Segmented Circular Ring
  const progress = FocusTimer.durationSeconds > 0
    ? (FocusTimer.durationSeconds - FocusTimer.remainingSeconds) / FocusTimer.durationSeconds
    : 0;

  const activeFloat = progress * 60;
  const fullActive = Math.floor(activeFloat);
  const fracLeading = activeFloat - fullActive;

  for (let i = 0; i < 60; i++) {
    const dash = document.getElementById(`timer-dash-${i}`);
    if (!dash) continue;

    if (progress > 0 && i < fullActive) {
      dash.setAttribute('class', `timer-dash active ${i === 0 ? 'dash-12' : ''}`);
      dash.style.opacity = '1';
    } else if (progress > 0 && i === fullActive) {
      dash.setAttribute('class', `timer-dash active leading ${i === 0 ? 'dash-12' : ''}`);
      dash.style.opacity = (0.35 + 0.65 * fracLeading).toFixed(2);
    } else {
      dash.setAttribute('class', `timer-dash inactive ${i === 0 ? 'dash-12' : ''}`);
      dash.style.opacity = (i === 0 && progress === 0) ? '1' : '';
    }
  }

  // 3. Synchronize Compact Sidebar Running Timer Indicator
  const sidebarPill = document.getElementById('sidebar-timer-pill');
  const sidebarText = document.getElementById('sidebar-timer-text');
  const liveDot = document.getElementById('focus-live-indicator');
  const hasActiveClock = FocusTimer.isRunning || (FocusTimer.elapsedSeconds > 0 && FocusTimer.remainingSeconds > 0);
  if (sidebarPill && sidebarText) {
    if (hasActiveClock) {
      sidebarText.innerText = `${minsStr}:${secsStr}`;
      sidebarPill.style.display = 'inline-flex';
      sidebarPill.classList.toggle('is-paused', !FocusTimer.isRunning);
      sidebarPill.classList.toggle('is-rest', FocusTimer.mode === 'REST');
      if (liveDot) liveDot.style.display = 'none';
    } else {
      sidebarPill.style.display = 'none';
      if (liveDot) liveDot.style.display = 'none';
    }
  } else if (liveDot) {
    liveDot.style.display = FocusTimer.isRunning ? 'inline-block' : 'none';
  }
}

function endFocusSession(shouldRedirect = false) {
  dismissDeepFocusCelebration();
  if (FocusTimer.intervalId) {
    clearInterval(FocusTimer.intervalId);
    FocusTimer.intervalId = null;
  }
  FocusTimer.isRunning = false;

  const toggleBtn = document.getElementById('btn-timer-toggle');
  const actionText = document.getElementById('timer-action-text');
  const iconState = document.getElementById('timer-icon-state');
  const liveDot = document.getElementById('focus-live-indicator');
  if (toggleBtn) toggleBtn.classList.remove('running');
  if (actionText) actionText.innerText = FocusTimer.mode === 'REST' ? 'Begin Break' : 'Begin Focus';
  setUiIcon(iconState, 'play');
  if (liveDot) liveDot.style.display = 'none';

  // Finalize any full earned minute accrued prior to ending
  if (FocusTimer.mode === 'FOCUS') {
    const totalEarnedMins = Math.floor(FocusTimer.elapsedSeconds / 60);
    const uncreditedMins = totalEarnedMins - FocusTimer.creditedMinutes;
    if (uncreditedMins > 0) {
      FocusTimer.creditedMinutes += uncreditedMins;
      creditFocusMinutes(uncreditedMins, FocusTimer.currentTaskId, FocusTimer.currentTaskTitle);
    }
  }

  const sessionMins = FocusTimer.creditedMinutes;
  if (sessionMins > 0) {
    showToast(`🌿 Recorded ${sessionMins}m of Deep Focus on "${FocusTimer.currentTaskTitle}". Progress saved!`);
  } else {
    showToast('Focus session ended. Ready for your next block.');
  }

  // Exit fullscreen / maximized cleanly (including native Fullscreen API)
  if (typeof window.exitDeepFocusFullscreen === 'function') {
    window.exitDeepFocusFullscreen(true);
  } else if (document.body.classList.contains('focus-maximized')) {
    document.body.classList.remove('focus-maximized');
    const maximizeIcon = document.getElementById('maximize-icon');
    const maximizeLabel = document.getElementById('maximize-label');
    setUiIcon(maximizeIcon, 'expand');
    if (maximizeLabel) maximizeLabel.innerText = 'Fullscreen';
  }
  document.body.classList.remove('focus-session-active');

  // Stop active ambient audio nodes cleanly without corrupting selected preset UI
  AudioEngine.stopAll();
  syncSoundControlsUI();

  // Reset session elapsed state cleanly to ready duration
  FocusTimer.elapsedSeconds = 0;
  FocusTimer.creditedMinutes = 0;
  FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
  const statusLabel = document.getElementById('timer-status-label');
  if (statusLabel) statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Gentle Rest & Recharge' : 'Ready to focus';
  updateDisplay();
  if (typeof renderSidebarSummary === 'function') {
    renderSidebarSummary();
  }

  if (shouldRedirect) {
    const targetSurface = FocusTimer.returnSurface || 'today-slate';
    navigateToSurface(targetSurface);

    if (FocusTimer.returnTaskId && targetSurface === 'today-slate') {
      setTimeout(() => {
        const taskCard = document.querySelector(`[data-task-id="${FocusTimer.returnTaskId}"]`);
        if (taskCard) {
          taskCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          taskCard.classList.add('task-card-highlighted');
          setTimeout(() => taskCard.classList.remove('task-card-highlighted'), 2000);
        }
      }, 150);
    }
  }
}

let celebrationDismissTimer = null;

function triggerDeepFocusCompletionCelebration() {
  const container = document.getElementById('focus-celebration-container');
  const clockContent = document.querySelector('.clock-time-content');
  if (!container) return;

  if (celebrationDismissTimer) {
    clearTimeout(celebrationDismissTimer);
    celebrationDismissTimer = null;
  }

  // Hide standard time readout
  if (clockContent) {
    clockContent.classList.add('celebration-active');
  }

  // Reset and activate celebration overlay
  container.classList.remove('is-celebrating');
  void container.offsetWidth; // trigger reflow for smooth re-animation
  container.classList.add('is-celebrating');

  // Auto-dismiss smoothly after 5.5 seconds and reset timer back to initial ready state
  celebrationDismissTimer = setTimeout(() => {
    dismissDeepFocusCelebration();
  }, 5500);

  // Allow clicking directly on celebration overlay to dismiss
  container.onclick = () => {
    dismissDeepFocusCelebration();
  };
}

function dismissDeepFocusCelebration() {
  const container = document.getElementById('focus-celebration-container');
  const clockContent = document.querySelector('.clock-time-content');
  if (celebrationDismissTimer) {
    clearTimeout(celebrationDismissTimer);
    celebrationDismissTimer = null;
  }
  if (container) {
    container.classList.remove('is-celebrating');
    container.onclick = null;
  }
  if (clockContent) {
    clockContent.classList.remove('celebration-active');
  }
  // If timer ended at 0, reset cleanly to ready duration
  if (FocusTimer.remainingSeconds <= 0 && !FocusTimer.isRunning) {
    FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
    FocusTimer.elapsedSeconds = 0;
    FocusTimer.creditedMinutes = 0;
    const statusLabel = document.getElementById('timer-status-label');
    if (statusLabel) {
      statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Gentle Rest & Recharge' : 'Ready to focus';
    }
    updateDisplay();
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateClockDashes() {
  const dashesGroup = document.getElementById('clock-dashes-group') || document.getElementById('clock-ticks-group');
  if (!dashesGroup) return;

  dashesGroup.innerHTML = '';
  const totalDashes = 60;
  const cx = 230;
  const cy = 230;
  const rOuter = 216;
  const rInner = 200;
  const rInner12 = 194; // slightly longer 12 o'clock mark

  for (let i = 0; i < totalDashes; i++) {
    const angleDeg = (i * 6) - 90;
    const angleRad = angleDeg * (Math.PI / 180);
    const rIn = (i === 0) ? rInner12 : rInner;

    const x1 = (cx + rIn * Math.cos(angleRad)).toFixed(2);
    const y1 = (cy + rIn * Math.sin(angleRad)).toFixed(2);
    const x2 = (cx + rOuter * Math.cos(angleRad)).toFixed(2);
    const y2 = (cy + rOuter * Math.sin(angleRad)).toFixed(2);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', `timer-dash inactive ${i === 0 ? 'dash-12' : ''}`);
    line.setAttribute('id', `timer-dash-${i}`);
    line.setAttribute('data-index', i);
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    dashesGroup.appendChild(line);
  }
}

function generateClockDialTicks() {
  generateClockDashes();
}

function renderSidebarSummary() {
  // 1. Focus Time Today
  const focusTimeEl = document.getElementById('sidebar-focus-minutes-display');
  if (focusTimeEl) {
    focusTimeEl.innerText = AppState.focusTimeLoggedToday || 0;
  }

  // 2. Today's Tasks
  const taskListEl = document.getElementById('sidebar-tasks-list');
  if (taskListEl) {
    const todayTasks = AppState.tasks.filter(t => t.targetDate === TODAY_DATE);
    if (todayTasks.length === 0) {
      taskListEl.innerHTML = '<div class="sidebar-empty-tasks">No tasks planned for today</div>';
    } else {
      taskListEl.innerHTML = todayTasks.map(t => {
        const isDone = t.status === 'COMPLETED';
        const isAnchored = (FocusTimer.currentTaskId === t.id);
        const safeTitle = escapeHtml(t.title);
        return `
          <div class="sidebar-task-item ${isDone ? 'completed' : ''} ${isAnchored ? 'active-anchor' : ''}" data-task-id="${t.id}">
            <button class="sidebar-task-check" title="${isDone ? 'Mark active' : 'Complete task'}" type="button">
              ${uiIcon(isDone ? 'circle-check' : 'circle')}
            </button>
            <button class="sidebar-task-play" title="Anchor focus to this task" type="button">
              ${uiIcon('play')}
            </button>
            <span class="sidebar-task-name" title="${safeTitle}">${safeTitle}</span>
          </div>
        `;
      }).join('');

      // Attach event listeners to sidebar tasks
      taskListEl.querySelectorAll('.sidebar-task-item').forEach(item => {
        const taskId = item.dataset.taskId;
        const checkBtn = item.querySelector('.sidebar-task-check');
        const playBtn = item.querySelector('.sidebar-task-play');
        const nameSpan = item.querySelector('.sidebar-task-name');

        if (checkBtn) {
          checkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetTask = AppState.tasks.find(t => t.id === taskId);
            if (!targetTask) return;
            targetTask.status = targetTask.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
            if (targetTask.status === 'COMPLETED') {
              AudioEngine.playChalkScratch();
            }
            saveState();
            updateGlobalGrowthMetrics();
            renderSidebarSummary();
            populateFocusTaskDropdown();
            if (typeof renderTodaySlate === 'function') renderTodaySlate();
            if (typeof renderDashboard === 'function') renderDashboard();
          });
        }

        const anchorToTask = () => {
          const targetTask = AppState.tasks.find(t => t.id === taskId);
          if (!targetTask) return;
          FocusTimer.currentTaskId = targetTask.id;
          FocusTimer.currentTaskTitle = targetTask.title;
          FocusTimer.returnTaskId = targetTask.id;
          const select = document.getElementById('focus-linked-task-select');
          if (select) select.value = targetTask.id;
          if (typeof syncFocusTaskDropdownUI === 'function') syncFocusTaskDropdownUI();
          const titleDisplay = document.getElementById('focus-task-title-display');
          if (titleDisplay) titleDisplay.innerText = targetTask.title;
          renderSidebarSummary();
          showToast(`Anchored focus to "${targetTask.title}"`);
        };

        if (playBtn) {
          playBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            anchorToTask();
          });
        }

        if (nameSpan) {
          nameSpan.addEventListener('click', () => {
            anchorToTask();
          });
        }
      });
    }
  }

  // 3. Today's Focus Records (Mini Bar Chart)
  const chartContainer = document.getElementById('sidebar-chart-container');
  if (chartContainer) {
    const sessions = (AppState.focusSessions || []).filter(s => s.date === TODAY_DATE && (s.mode === 'FOCUS' || !s.mode));
    
    let mins9am = 0;
    let mins12pm = 0;
    let mins3pm = 0;
    let mins6pm = 0;

    sessions.forEach(s => {
      const duration = Number(s.durationMins) || 0;
      if (s.timestamp) {
        const d = new Date(s.timestamp);
        const hour = d.getHours();
        if (hour < 11) {
          mins9am += duration;
        } else if (hour < 14) {
          mins12pm += duration;
        } else if (hour < 17) {
          mins3pm += duration;
        } else {
          mins6pm += duration;
        }
      } else {
        const nowHour = new Date().getHours();
        if (nowHour < 11) mins9am += duration;
        else if (nowHour < 14) mins12pm += duration;
        else if (nowHour < 17) mins3pm += duration;
        else mins6pm += duration;
      }
    });

    const maxVal = Math.max(60, mins9am, mins12pm, mins3pm, mins6pm);
    const h9 = Math.min(100, Math.round((mins9am / maxVal) * 100));
    const h12 = Math.min(100, Math.round((mins12pm / maxVal) * 100));
    const h3 = Math.min(100, Math.round((mins3pm / maxVal) * 100));
    const h6 = Math.min(100, Math.round((mins6pm / maxVal) * 100));

    chartContainer.innerHTML = `
      <div class="sidebar-barchart">
        <div class="chart-y-axis">
          <span>60m</span>
          <span>45m</span>
          <span>30m</span>
          <span>15m</span>
          <span>0m</span>
        </div>
        <div class="chart-bars-wrap">
          <div class="chart-gridlines">
            <div class="gridline"></div>
            <div class="gridline"></div>
            <div class="gridline"></div>
            <div class="gridline"></div>
            <div class="gridline baseline"></div>
          </div>
          <div class="chart-bars-columns">
            <div class="chart-col">
              <div class="chart-bar-track" title="9 AM: ${mins9am}m focus">
                <div class="chart-bar-fill" style="height: ${h9 > 0 ? h9 + '%' : '2px'}; opacity: ${h9 > 0 ? '1' : '0.3'};"></div>
              </div>
              <span class="chart-x-label">9 AM</span>
            </div>
            <div class="chart-col">
              <div class="chart-bar-track" title="12 PM: ${mins12pm}m focus">
                <div class="chart-bar-fill" style="height: ${h12 > 0 ? h12 + '%' : '2px'}; opacity: ${h12 > 0 ? '1' : '0.3'};"></div>
              </div>
              <span class="chart-x-label">12 PM</span>
            </div>
            <div class="chart-col">
              <div class="chart-bar-track" title="3 PM: ${mins3pm}m focus">
                <div class="chart-bar-fill" style="height: ${h3 > 0 ? h3 + '%' : '2px'}; opacity: ${h3 > 0 ? '1' : '0.3'};"></div>
              </div>
              <span class="chart-x-label">3 PM</span>
            </div>
            <div class="chart-col">
              <div class="chart-bar-track" title="6 PM: ${mins6pm}m focus">
                <div class="chart-bar-fill" style="height: ${h6 > 0 ? h6 + '%' : '2px'}; opacity: ${h6 > 0 ? '1' : '0.3'};"></div>
              </div>
              <span class="chart-x-label">6 PM</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

// ==========================================================================
function initDeepFocus() {
  const display = document.getElementById('timer-display');
  const toggleBtn = document.getElementById('btn-timer-toggle');
  const endBtn = document.getElementById('btn-timer-end');
  const returnBtn = document.getElementById('btn-focus-return');
  const resetBtn = document.getElementById('btn-timer-reset');
  const actionText = document.getElementById('timer-action-text');
  const iconState = document.getElementById('timer-icon-state');
  const liveDot = document.getElementById('focus-live-indicator');
  const statusLabel = document.getElementById('timer-status-label');

  const modeBtnFocus = document.getElementById('mode-btn-focus');
  const modeBtnRest = document.getElementById('mode-btn-rest');
  const maximizeBtn = document.getElementById('btn-focus-maximize');
  const maximizeIcon = document.getElementById('maximize-icon');
  const maximizeLabel = document.getElementById('maximize-label');

  // Session Preferences Popout Panel Handlers
  const prefBtn = document.getElementById('btn-focus-preferences');
  const prefPanel = document.getElementById('focus-preferences-panel');
  const prefBackdrop = document.getElementById('focus-preferences-backdrop');
  const closePrefBtn = document.getElementById('btn-close-preferences');
  const donePrefBtn = document.getElementById('btn-done-preferences');

  const openPreferences = () => {
    if (prefPanel) {
      prefPanel.classList.add('is-open');
      prefPanel.style.display = 'flex';
      prefPanel.style.pointerEvents = 'auto';
    }
    if (prefBackdrop) {
      prefBackdrop.classList.add('is-open');
      prefBackdrop.style.display = 'block';
      prefBackdrop.style.pointerEvents = 'auto';
    }
  };

  const closePreferences = () => {
    if (prefPanel) {
      prefPanel.classList.remove('is-open');
      prefPanel.style.display = 'none';
      prefPanel.style.pointerEvents = 'none';
    }
    if (prefBackdrop) {
      prefBackdrop.classList.remove('is-open');
      prefBackdrop.style.display = 'none';
      prefBackdrop.style.pointerEvents = 'none';
    }
  };

  if (prefBtn) prefBtn.addEventListener('click', openPreferences);
  if (closePrefBtn) closePrefBtn.addEventListener('click', closePreferences);
  if (donePrefBtn) donePrefBtn.addEventListener('click', closePreferences);
  if (prefBackdrop) prefBackdrop.addEventListener('click', closePreferences);

  // Focus To-Do Secondary Controls & Floating Popovers
  const tabBtnDuration = document.getElementById('tab-btn-duration');
  const tabBtnSound = document.getElementById('tab-btn-sound');
  const tabBtnSettings = document.getElementById('tab-btn-settings');
  const popoverDuration = document.getElementById('popover-duration');
  const popoverSound = document.getElementById('popover-sound');
  const popoverSettings = document.getElementById('popover-settings');
  const labelDuration = document.getElementById('label-current-duration');
  const labelSound = document.getElementById('label-current-sound');
  const tabSoundIcon = document.getElementById('tab-sound-icon');

  const closeAllFocusPopovers = () => {
    if (popoverDuration) popoverDuration.style.display = 'none';
    if (popoverSound) popoverSound.style.display = 'none';
    if (popoverSettings) popoverSettings.style.display = 'none';
    if (tabBtnDuration) {
      tabBtnDuration.classList.remove('active');
      tabBtnDuration.setAttribute('aria-expanded', 'false');
    }
    if (tabBtnSound) {
      tabBtnSound.classList.remove('active');
      tabBtnSound.setAttribute('aria-expanded', 'false');
    }
    if (tabBtnSettings) {
      tabBtnSettings.classList.remove('active');
      tabBtnSettings.setAttribute('aria-expanded', 'false');
    }
  };

  const toggleFocusPopover = (tabBtn, targetPopover) => {
    if (!targetPopover || !tabBtn) return;
    const isCurrentlyOpen = targetPopover.style.display === 'block';
    closeAllFocusPopovers();
    if (!isCurrentlyOpen) {
      targetPopover.style.display = 'block';
      tabBtn.classList.add('active');
      tabBtn.setAttribute('aria-expanded', 'true');
    }
  };

  if (tabBtnDuration) {
    tabBtnDuration.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFocusPopover(tabBtnDuration, popoverDuration);
    });
  }

  if (tabBtnSound) {
    tabBtnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFocusPopover(tabBtnSound, popoverSound);
    });
  }

  if (tabBtnSettings) {
    tabBtnSettings.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFocusPopover(tabBtnSettings, popoverSettings);
    });
  }

  // Deep Focus Realistic Background Image Environments (Classic Chalkboard uses native theme board)
  const FOCUS_BG_ASSETS = {
    'classic-chalkboard': null,
    'rainy-window': 'assets/backgrounds/rainy-window.jpg',
    'forest-retreat': 'assets/backgrounds/forest-retreat.jpg',
    'still-waters': 'assets/backgrounds/still-waters.jpg',
    'quiet-library': 'assets/backgrounds/quiet-library.jpg',
    'quiet-journal': 'assets/backgrounds/quiet-journal.jpg'
  };
  const VALID_FOCUS_BACKGROUNDS = Object.keys(FOCUS_BG_ASSETS);
  const focusPanelEl = document.getElementById('deep-focus-panel');
  const focusBgLayerA = document.getElementById('focus-bg-layer-a');
  const focusBgLayerB = document.getElementById('focus-bg-layer-b');
  const focusBgButtons = document.querySelectorAll('.focus-bg-option-btn');
  let activeBgLayer = 'a';
  let currentLoadedBgUrl = null;

  // Gently preload local atmosphere images for seamless transitions
  Object.values(FOCUS_BG_ASSETS).filter(Boolean).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  function getResolvedFocusBgUrl(bgKey) {
    return FOCUS_BG_ASSETS[bgKey] || null;
  }

  function applyFocusBackground(bgKey) {
    const safeBg = VALID_FOCUS_BACKGROUNDS.includes(bgKey) ? bgKey : 'classic-chalkboard';
    AppState.focusBackground = safeBg;
    if (focusPanelEl) focusPanelEl.setAttribute('data-focus-bg', safeBg);
    document.body.setAttribute('data-focus-bg', safeBg);

    const targetUrl = getResolvedFocusBgUrl(safeBg);
    if (!targetUrl) {
      if (focusBgLayerA) focusBgLayerA.classList.remove('is-active');
      if (focusBgLayerB) focusBgLayerB.classList.remove('is-active');
      currentLoadedBgUrl = null;
    } else if (focusBgLayerA && focusBgLayerB && targetUrl !== currentLoadedBgUrl) {
      const incoming = activeBgLayer === 'a' ? focusBgLayerB : focusBgLayerA;
      const outgoing = activeBgLayer === 'a' ? focusBgLayerA : focusBgLayerB;
      incoming.style.backgroundImage = `url('${targetUrl}')`;
      // Force layout flush so opacity crossfade always animates cleanly
      void incoming.offsetWidth;
      incoming.classList.add('is-active');
      outgoing.classList.remove('is-active');
      activeBgLayer = activeBgLayer === 'a' ? 'b' : 'a';
      currentLoadedBgUrl = targetUrl;
    } else if (focusBgLayerA && targetUrl) {
      focusBgLayerA.style.backgroundImage = `url('${targetUrl}')`;
      focusBgLayerA.classList.add('is-active');
      currentLoadedBgUrl = targetUrl;
    }

    focusBgButtons.forEach(btn => {
      const isSelected = btn.dataset.focusBg === safeBg;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  window.applyFocusBackground = applyFocusBackground;
  applyFocusBackground(AppState.focusBackground);

  focusBgButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyFocusBackground(btn.dataset.focusBg);
      if (window.FocusAtmosphereAnimator) {
        window.FocusAtmosphereAnimator.setScene(btn.dataset.focusBg);
      }
      saveState();
      AudioEngine.playButtonTap();
    });
  });

  // Lightweight, Distraction-Free Environmental Canvas Animations
  const VALID_MOTION_MODES = ['static', 'subtle', 'immersive'];
  const ANIMATED_SCENES = ['rainy-window', 'forest-retreat', 'still-waters', 'quiet-library'];
  const focusMotionButtons = document.querySelectorAll('.motion-pill');
  const ambientCanvas = document.getElementById('focus-ambient-canvas');
  const motionNoteEl = document.getElementById('focus-motion-note');

  const animator = (() => {
    let ctx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTs = 0;
    let clock = 0;
    let sceneKey = AppState.focusBackground || 'classic-chalkboard';
    let motionMode = VALID_MOTION_MODES.includes(AppState.focusAnimationMode) ? AppState.focusAnimationMode : 'subtle';
    const reducedQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : { matches: false };

    let rainDrops = [];
    let glassBeads = [];
    let fogBanks = [];
    let forestLeaves = [];
    let fernFronds = [];
    let forestSpores = [];
    let waterRipples = [];
    let dustMotes = [];

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function resize() {
      if (!ambientCanvas || !focusPanelEl) return;
      const rect = focusPanelEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      ambientCanvas.width = Math.floor(width * dpr);
      ambientCanvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    }

    function seedParticles() {
      const w = width || 1200;
      const h = height || 800;
      const immersive = motionMode === 'immersive';

      const trickleCount = immersive ? 24 : 14;
      rainDrops = Array.from({ length: trickleCount }, () => ({
        x: rand(0, w),
        y: rand(-h * 0.25, h),
        vy: rand(26, immersive ? 56 : 42),
        vx: rand(-2, 3),
        r: rand(2.1, immersive ? 4.1 : 3.4),
        trail: rand(36, immersive ? 88 : 64),
        alpha: rand(0.28, immersive ? 0.52 : 0.40),
        wobblePhase: rand(0, Math.PI * 2)
      }));

      const beadCount = immersive ? 56 : 32;
      glassBeads = Array.from({ length: beadCount }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(1.4, 2.9),
        vy: rand(2.5, immersive ? 7.5 : 5.2),
        alpha: rand(0.18, immersive ? 0.36 : 0.28),
        pulse: rand(0, Math.PI * 2)
      }));

      const fogCount = immersive ? 11 : 7;
      fogBanks = Array.from({ length: fogCount }, (_, i) => ({
        x: rand(0, w),
        y: rand(h * 0.38, h * 0.90),
        rx: rand(w * 0.22, w * 0.44),
        ry: rand(h * 0.08, h * 0.16),
        vx: (i % 2 === 0 ? 1 : -1) * rand(8, immersive ? 18 : 13),
        alpha: rand(0.055, immersive ? 0.125 : 0.088),
        phase: rand(0, Math.PI * 2)
      }));

      const leafCount = immersive ? 20 : 12;
      forestLeaves = Array.from({ length: leafCount }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(8, immersive ? 20 : 15),
        vy: rand(4, 11),
        size: rand(3.0, 5.8),
        angle: rand(0, Math.PI * 2),
        spin: rand(-0.75, 0.75),
        pitch: rand(0, Math.PI * 2),
        pitchSpeed: rand(1.0, 1.9),
        swayPhase: rand(0, Math.PI * 2),
        alpha: rand(0.20, immersive ? 0.36 : 0.28)
      }));

      // Anchored lower-edge woodland fern fronds swaying gently in breeze (camera stationary)
      fernFronds = [
        { side: 'left', xFrac: 0.03, yFrac: 1.02, lenFrac: 0.26, baseAngle: -0.95, amp: 0.055, speed: 0.55, phase: 0.2, alpha: 0.28 },
        { side: 'left', xFrac: 0.09, yFrac: 1.03, lenFrac: 0.21, baseAngle: -1.18, amp: 0.048, speed: 0.68, phase: 1.4, alpha: 0.24 },
        { side: 'left', xFrac: 0.16, yFrac: 1.02, lenFrac: 0.16, baseAngle: -1.32, amp: 0.042, speed: 0.62, phase: 2.6, alpha: 0.20 },
        { side: 'right', xFrac: 0.97, yFrac: 1.02, lenFrac: 0.27, baseAngle: -2.18, amp: 0.055, speed: 0.58, phase: 0.8, alpha: 0.28 },
        { side: 'right', xFrac: 0.90, yFrac: 1.03, lenFrac: 0.22, baseAngle: -1.96, amp: 0.048, speed: 0.71, phase: 2.1, alpha: 0.24 },
        { side: 'right', xFrac: 0.83, yFrac: 1.02, lenFrac: 0.17, baseAngle: -1.80, amp: 0.040, speed: 0.64, phase: 3.3, alpha: 0.20 }
      ];

      const sporeCount = immersive ? 56 : 34;
      forestSpores = Array.from({ length: sporeCount }, () => ({
        x: rand(w * 0.14, w * 0.86),
        y: rand(h * 0.12, h * 0.92),
        vx: rand(-3.5, 4.5),
        vy: rand(-7.5, -2.0),
        r: rand(1.1, immersive ? 2.5 : 2.1),
        alpha: rand(0.20, immersive ? 0.44 : 0.34),
        twinkle: rand(0, Math.PI * 2)
      }));

      const rippleCount = immersive ? 26 : 16;
      waterRipples = Array.from({ length: rippleCount }, (_, idx) => ({
        isReflectionBand: idx < (immersive ? 12 : 7),
        x: rand(w * 0.06, w * 0.94),
        y: rand(h * 0.51, h * 0.96),
        age: rand(0, 1),
        duration: rand(4.5, 8.2),
        maxRx: rand(32, immersive ? 92 : 68),
        bandWidth: rand(42, immersive ? 130 : 95),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.6, 1.4),
        alpha: rand(0.18, immersive ? 0.34 : 0.26)
      }));

      const dustCount = immersive ? 72 : 42;
      dustMotes = Array.from({ length: dustCount }, () => ({
        x: rand(w * 0.05, w * 0.88),
        y: rand(h * 0.08, h * 0.94),
        vx: rand(-4, 7),
        vy: rand(-8, -2.5),
        r: rand(1.1, immersive ? 2.7 : 2.2),
        alpha: rand(0.22, immersive ? 0.48 : 0.36),
        twinkle: rand(0, Math.PI * 2)
      }));
    }

    function clearCanvas() {
      if (!ctx || !ambientCanvas) return;
      ctx.clearRect(0, 0, width || ambientCanvas.width, height || ambientCanvas.height);
    }

    function drawRainyWindow(dt) {
      glassBeads.forEach(b => {
        b.y += b.vy * dt;
        b.pulse += dt * 1.1;
        if (b.y > height + 10) {
          b.y = -8;
          b.x = rand(0, width);
        }
        const a = b.alpha * (0.75 + 0.25 * Math.sin(b.pulse));
        ctx.fillStyle = `rgba(218, 236, 228, ${(a * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp lower water meniscus glint
        ctx.fillStyle = `rgba(255, 255, 255, ${(a * 1.15).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.22, b.y + b.r * 0.34, Math.max(0.6, b.r * 0.36), 0, Math.PI * 2);
        ctx.fill();
      });

      rainDrops.forEach(d => {
        d.wobblePhase += dt * 2.1;
        d.y += d.vy * dt;
        d.x += (d.vx + Math.sin(d.wobblePhase) * 5.2) * dt;
        if (d.y - d.trail > height + 24) {
          d.y = rand(-50, -10);
          d.x = rand(0, width);
        }
        const grad = ctx.createLinearGradient(d.x, d.y - d.trail, d.x, d.y);
        grad.addColorStop(0, 'rgba(225, 240, 232, 0)');
        grad.addColorStop(0.65, `rgba(225, 240, 232, ${(d.alpha * 0.36).toFixed(3)})`);
        grad.addColorStop(1, `rgba(240, 250, 245, ${(d.alpha * 0.78).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.1, d.r * 0.62);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(d.x - d.vx * 0.35, d.y - d.trail);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();

        // Soft dark refracted top edge + glassy pearl bead
        ctx.fillStyle = `rgba(18, 36, 28, ${(d.alpha * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y - d.r * 0.18, d.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(226, 244, 236, ${d.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 0.92, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, d.alpha * 1.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x - d.r * 0.25, d.y + d.r * 0.32, Math.max(0.7, d.r * 0.38), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawForestRetreat(dt) {
      const immersive = motionMode === 'immersive';
      const motionBoost = immersive ? 1.35 : 1.0;

      // 1. Drifting layered woodland fog along trail & tree canopy
      fogBanks.forEach(f => {
        f.x += f.vx * dt;
        f.phase += dt * 0.42;
        if (f.x - f.rx > width) f.x = -f.rx;
        if (f.x + f.rx < 0) f.x = width + f.rx;

        const a = f.alpha * (0.76 + 0.24 * Math.sin(f.phase));
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.scale(1, f.ry / f.rx);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, f.rx);
        grad.addColorStop(0, `rgba(214, 238, 212, ${a.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(192, 224, 194, ${(a * 0.52).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(180, 214, 184, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, f.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 2. Gentle foreground fern frond movement (stationary root, natural breeze sway)
      fernFronds.forEach(frond => {
        const baseX = width * frond.xFrac;
        const baseY = height * frond.yFrac;
        const len = Math.min(width, height) * frond.lenFrac;
        const sway = (Math.sin(clock * frond.speed + frond.phase) * 0.72 + Math.sin(clock * frond.speed * 1.7 + frond.phase) * 0.28) * frond.amp * motionBoost;
        const angle = frond.baseAngle + sway;
        const tipX = baseX + Math.cos(angle) * len;
        const tipY = baseY + Math.sin(angle) * len;
        const ctrlX = baseX + Math.cos(angle - sway * 0.4) * (len * 0.52);
        const ctrlY = baseY + Math.sin(angle - sway * 0.4) * (len * 0.52) - len * 0.08;

        ctx.save();
        ctx.strokeStyle = `rgba(22, 54, 28, ${(frond.alpha * 1.1).toFixed(3)})`;
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.stroke();

        const pairs = 11;
        for (let i = 2; i <= pairs; i++) {
          const t = i / (pairs + 1);
          const mt = 1 - t;
          const sx = mt * mt * baseX + 2 * mt * t * ctrlX + t * t * tipX;
          const sy = mt * mt * baseY + 2 * mt * t * ctrlY + t * t * tipY;
          const pinLen = len * 0.16 * (1 - t * 0.65);
          ctx.fillStyle = `rgba(34, 78, 38, ${frond.alpha.toFixed(3)})`;

          [-1, 1].forEach(dir => {
            const pAngle = angle + dir * 0.92 + sway * 0.45 * t;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(pAngle);
            ctx.beginPath();
            ctx.ellipse(pinLen * 0.5, 0, pinLen * 0.52, pinLen * 0.17, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        }
        ctx.restore();
      });

      // 3. Subtle sunlit floating natural forest pollen/mist particles
      forestSpores.forEach(p => {
        p.twinkle += dt * 1.35;
        p.x += (p.vx + Math.sin(p.twinkle * 0.8) * 3.2) * dt;
        p.y += p.vy * dt;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = rand(width * 0.14, width * 0.86);
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.twinkle));
        ctx.fillStyle = `rgba(224, 245, 198, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4. Soft drifting canopy leaves
      forestLeaves.forEach(l => {
        l.swayPhase += dt * 1.35;
        l.pitch += l.pitchSpeed * dt;
        l.x += (l.vx + Math.sin(l.swayPhase) * 12) * dt;
        l.y += (l.vy + Math.cos(l.swayPhase * 0.8) * 4.5) * dt;
        l.angle += l.spin * dt;
        if (l.x > width + 24) l.x = -18;
        if (l.y > height + 24) {
          l.y = -14;
          l.x = rand(0, width);
        }
        const tiltScale = 0.35 + 0.65 * Math.abs(Math.cos(l.pitch));
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);
        ctx.scale(1, tiltScale);
        ctx.fillStyle = `rgba(176, 224, 164, ${l.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, l.size, l.size * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    function drawStillWaters(dt) {
      // Gentle mountain-valley mist drifting slowly above the distant shoreline (feathered ellipse, zero hard edges)
      const immersive = motionMode === 'immersive';
      const mistA = (immersive ? 0.085 : 0.058) * (0.82 + 0.18 * Math.sin(clock * 0.45));
      const mistX = width * 0.5 + Math.sin(clock * 0.18) * (width * 0.12);
      const mistRx = width * 0.44;
      ctx.save();
      ctx.translate(mistX, height * 0.48);
      ctx.scale(1, 0.24);
      const mistGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, mistRx);
      mistGrad.addColorStop(0, `rgba(222, 236, 240, ${mistA.toFixed(3)})`);
      mistGrad.addColorStop(0.5, `rgba(222, 236, 240, ${(mistA * 0.45).toFixed(3)})`);
      mistGrad.addColorStop(1, 'rgba(222, 236, 240, 0)');
      ctx.fillStyle = mistGrad;
      ctx.beginPath();
      ctx.arc(0, 0, mistRx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Moving lake surface reflections & gentle expanding ripples (lower 50%)
      waterRipples.forEach(rp => {
        if (rp.isReflectionBand) {
          rp.phase += dt * rp.speed;
          const swayX = rp.x + Math.sin(rp.phase) * 18;
          const shimmerA = rp.alpha * 0.55 * (0.6 + 0.4 * Math.sin(rp.phase * 1.4));
          const bGrad = ctx.createLinearGradient(swayX - rp.bandWidth, rp.y, swayX + rp.bandWidth, rp.y);
          bGrad.addColorStop(0, 'rgba(210, 235, 242, 0)');
          bGrad.addColorStop(0.5, `rgba(218, 240, 245, ${shimmerA.toFixed(3)})`);
          bGrad.addColorStop(1, 'rgba(210, 235, 242, 0)');
          ctx.strokeStyle = bGrad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(swayX - rp.bandWidth, rp.y);
          ctx.lineTo(swayX + rp.bandWidth, rp.y);
          ctx.stroke();
          return;
        }

        rp.age += dt / rp.duration;
        if (rp.age >= 1) {
          rp.age = 0;
          rp.x = rand(width * 0.08, width * 0.92);
          rp.y = rand(height * 0.52, height * 0.95);
        }
        const progress = rp.age;
        const fade = Math.sin(progress * Math.PI);
        const rx = 10 + progress * rp.maxRx;
        const ry = rx * 0.16;
        ctx.strokeStyle = `rgba(218, 240, 246, ${(rp.alpha * fade).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (progress > 0.22) {
          const rx2 = rx * 0.65;
          const ry2 = rx2 * 0.16;
          ctx.strokeStyle = `rgba(218, 240, 246, ${(rp.alpha * 0.55 * fade).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rx2, ry2, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    }

    function drawQuietLibrary(dt) {
      const immersive = motionMode === 'immersive';
      // Feathered diagonal golden sunbeam (radial ellipse, zero hard edges) + subtle moving shadows
      const sway = Math.sin(clock * 0.55) * 0.015 + Math.cos(clock * 0.9) * 0.008;
      const beamAlpha = (immersive ? 0.11 : 0.075) + sway;
      ctx.save();
      ctx.translate(width * 0.30, height * 0.44);
      ctx.rotate(0.68);
      ctx.scale(1.0, 0.28);
      const beamRadius = Math.max(width, height) * 0.58;
      const beamGrad = ctx.createRadialGradient(0, 0, beamRadius * 0.05, 0, 0, beamRadius);
      beamGrad.addColorStop(0, `rgba(255, 212, 134, ${beamAlpha.toFixed(3)})`);
      beamGrad.addColorStop(0.45, `rgba(248, 192, 108, ${(beamAlpha * 0.52).toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(248, 192, 108, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.arc(0, 0, beamRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle drifting leaf/window mullion shadow band gliding slowly across the beam
      ctx.save();
      const shadowShift = Math.sin(clock * 0.32) * (width * 0.035);
      const shadowA = immersive ? 0.085 : 0.055;
      const sGrad = ctx.createRadialGradient(
        width * 0.34 + shadowShift,
        height * 0.44 + Math.cos(clock * 0.28) * 14,
        10,
        width * 0.34 + shadowShift,
        height * 0.44,
        width * 0.16
      );
      sGrad.addColorStop(0, `rgba(10, 7, 4, ${shadowA.toFixed(3)})`);
      sGrad.addColorStop(1, 'rgba(10, 7, 4, 0)');
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(width * 0.34 + shadowShift, height * 0.44, width * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Floating warm golden dust particles swirling gently through window light & book glow
      dustMotes.forEach(m => {
        m.twinkle += dt * 1.4;
        m.x += (m.vx + Math.sin(m.twinkle * 0.85) * 3.5) * dt;
        m.y += m.vy * dt;
        if (m.y < -8) {
          m.y = height + 8;
          m.x = rand(width * 0.05, width * 0.88);
        }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;
        const a = m.alpha * (0.58 + 0.42 * Math.sin(m.twinkle));
        ctx.fillStyle = `rgba(255, 224, 162, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step(ts) {
      rafId = null;
      if (!shouldRun()) {
        clearCanvas();
        return;
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      clock += dt;

      clearCanvas();
      if (ctx && width > 0 && height > 0) {
        if (sceneKey === 'rainy-window') drawRainyWindow(dt);
        else if (sceneKey === 'forest-retreat') drawForestRetreat(dt);
        else if (sceneKey === 'still-waters') drawStillWaters(dt);
        else if (sceneKey === 'quiet-library') drawQuietLibrary(dt);
      }

      rafId = window.requestAnimationFrame(step);
    }

    function shouldRun() {
      const deepView = document.getElementById('view-deep-focus');
      const isDeepActive = deepView ? deepView.classList.contains('active') : false;
      return Boolean(
        ambientCanvas &&
        ctx &&
        !document.hidden &&
        isDeepActive &&
        motionMode !== 'static' &&
        !reducedQuery.matches &&
        ANIMATED_SCENES.includes(sceneKey)
      );
    }

    function syncVisibility() {
      if (shouldRun()) {
        if (!width || !height) resize();
        if (rafId === null) {
          lastTs = 0;
          rafId = window.requestAnimationFrame(step);
        }
      } else {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        clearCanvas();
      }
      if (motionNoteEl) {
        if (reducedQuery.matches) {
          motionNoteEl.innerText = 'Paused automatically to match your device reduced-motion preference.';
        } else if (!ANIMATED_SCENES.includes(sceneKey)) {
          motionNoteEl.innerText = 'This background remains calmly static while keeping your motion setting.';
        } else {
          motionNoteEl.innerText = 'Gentle ambient motion pauses away from Deep Focus or when this tab is hidden.';
        }
      }
    }

    function setScene(nextScene) {
      sceneKey = nextScene || 'classic-chalkboard';
      clearCanvas();
      syncVisibility();
    }

    function setMotion(nextMode) {
      motionMode = VALID_MOTION_MODES.includes(nextMode) ? nextMode : 'subtle';
      seedParticles();
      syncVisibility();
    }

    function init() {
      resize();
      if (typeof ResizeObserver === 'function' && focusPanelEl) {
        const ro = new ResizeObserver(() => resize());
        ro.observe(focusPanelEl);
      } else {
        window.addEventListener('resize', resize);
      }
      document.addEventListener('visibilitychange', syncVisibility);
      if (typeof reducedQuery.addEventListener === 'function') {
        reducedQuery.addEventListener('change', syncVisibility);
      } else if (typeof reducedQuery.addListener === 'function') {
        reducedQuery.addListener(syncVisibility);
      }
      syncVisibility();
    }

    return {
      init,
      setScene,
      setMotion,
      syncVisibility,
      isRunning: () => rafId !== null
    };
  })();

  window.FocusAtmosphereAnimator = animator;

  function applyFocusMotionMode(mode) {
    const safeMode = VALID_MOTION_MODES.includes(mode) ? mode : 'subtle';
    AppState.focusAnimationMode = safeMode;
    if (focusPanelEl) focusPanelEl.setAttribute('data-focus-motion', safeMode);
    document.body.setAttribute('data-focus-motion', safeMode);
    focusMotionButtons.forEach(btn => {
      const isSelected = btn.dataset.focusMotion === safeMode;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
    animator.setMotion(safeMode);
  }

  applyFocusMotionMode(AppState.focusAnimationMode);
  animator.setScene(AppState.focusBackground);
  animator.init();

  focusMotionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyFocusMotionMode(btn.dataset.focusMotion);
      saveState();
      AudioEngine.playButtonTap();
    });
  });

  // Popover close buttons (x)
  document.querySelectorAll('.popover-close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllFocusPopovers();
    });
  });

  // Clicking inside popovers should not bubble out and trigger outside-close
  [popoverDuration, popoverSound, popoverSettings].forEach(p => {
    if (p) {
      p.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  });

  // Clicking outside closes all popovers
  document.addEventListener('click', (e) => {
    const controlBar = document.getElementById('focus-secondary-control-bar');
    if (controlBar && !controlBar.contains(e.target)) {
      closeAllFocusPopovers();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (prefPanel && prefPanel.style.display !== 'none') {
        closePreferences();
      }
      closeAllFocusPopovers();
      if (document.body.classList.contains('focus-maximized')) {
        exitDeepFocusFullscreen(false);
      }
    }
  });

  // Generate 60 precision clock dial ticks inside the centerpiece dial
  generateClockDialTicks();

  // True Browser Fullscreen API Helpers & Circular Timer Click Activation
  const dialWrapper = document.getElementById('botanical-dash-wrapper');

  function syncFullscreenButtonUI(isMax) {
    if (maximizeIcon) setUiIcon(maximizeIcon, isMax ? 'compress' : 'expand');
    if (maximizeLabel) maximizeLabel.innerText = isMax ? 'Exit Fullscreen' : 'Fullscreen';
  }

  function enterDeepFocusFullscreen() {
    if (document.body.classList.contains('focus-maximized')) return;
    document.body.classList.add('focus-maximized');
    closeAllFocusPopovers();
    setSidebarCollapsed(true);
    syncFullscreenButtonUI(true);

    const fsTarget = document.documentElement;
    try {
      if (fsTarget.requestFullscreen && !document.fullscreenElement) {
        Promise.resolve(fsTarget.requestFullscreen()).catch(() => {});
      } else if (fsTarget.webkitRequestFullscreen && !document.webkitFullscreenElement) {
        fsTarget.webkitRequestFullscreen();
      }
    } catch (err) {}

    if (typeof window.syncFocusTimer === 'function' && FocusTimer.isRunning) {
      window.syncFocusTimer();
    }
    showToast('Entering Distraction-Free Fullscreen Focus');
  }

  function exitDeepFocusFullscreen(silent = false) {
    const wasMax = document.body.classList.contains('focus-maximized');
    document.body.classList.remove('focus-maximized');
    syncFullscreenButtonUI(false);

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        Promise.resolve(document.exitFullscreen()).catch(() => {});
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (err) {}

    if (typeof window.syncFocusTimer === 'function' && FocusTimer.isRunning) {
      window.syncFocusTimer();
    }
    if (wasMax && !silent) {
      showToast('Exited Fullscreen Focus');
    }
  }

  window.enterDeepFocusFullscreen = enterDeepFocusFullscreen;
  window.exitDeepFocusFullscreen = exitDeepFocusFullscreen;

  const handleNativeFullscreenChange = () => {
    const nativeFsActive = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (!nativeFsActive && document.body.classList.contains('focus-maximized')) {
      exitDeepFocusFullscreen(false);
    } else if (nativeFsActive && !document.body.classList.contains('focus-maximized')) {
      document.body.classList.add('focus-maximized');
      setSidebarCollapsed(true);
      syncFullscreenButtonUI(true);
    }
    if (typeof window.syncFocusTimer === 'function' && FocusTimer.isRunning) {
      window.syncFocusTimer();
    }
  };
  document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);

  if (maximizeBtn) {
    maximizeBtn.addEventListener('click', () => {
      if (document.body.classList.contains('focus-maximized')) {
        exitDeepFocusFullscreen(false);
      } else {
        enterDeepFocusFullscreen();
      }
    });
  }

  if (dialWrapper) {
    dialWrapper.addEventListener('click', (e) => {
      if (e.target.closest('button, .focus-celebration-container.is-celebrating')) return;
      if (!document.body.classList.contains('focus-maximized')) {
        enterDeepFocusFullscreen();
      }
    });
    dialWrapper.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !document.body.classList.contains('focus-maximized')) {
        e.preventDefault();
        enterDeepFocusFullscreen();
      }
    });
  }

  // Return to previous task or dashboard
  if (returnBtn) {
    returnBtn.addEventListener('click', () => {
      endFocusSession(true);
    });
  }

  // End Session button stays cleanly on Deep Focus unless Return is explicitly clicked
  if (endBtn) {
    endBtn.addEventListener('click', () => {
      endFocusSession(false);
    });
  }

  function updateSessionActiveState() {
    const isActive = FocusTimer.isRunning || FocusTimer.elapsedSeconds > 0;
    document.body.classList.toggle('focus-session-active', isActive);
  }

  // Linked Task selector change handler + custom curved dropdown interactions
  const focusSelect = document.getElementById('focus-linked-task-select');
  const taskPillWrap = document.getElementById('focus-task-pill-selector');
  const taskTriggerBtn = document.getElementById('focus-task-dropdown-trigger');
  const taskMenu = document.getElementById('focus-task-dropdown-menu');

  function closeFocusTaskMenu() {
    if (taskMenu) taskMenu.style.display = 'none';
    if (taskTriggerBtn) taskTriggerBtn.setAttribute('aria-expanded', 'false');
  }

  if (taskTriggerBtn && taskMenu) {
    taskTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = taskMenu.style.display === 'flex';
      if (isOpen) {
        closeFocusTaskMenu();
      } else {
        populateFocusTaskDropdown();
        taskMenu.style.display = 'flex';
        taskTriggerBtn.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', (e) => {
      if (taskMenu.style.display === 'flex' && taskPillWrap && !taskPillWrap.contains(e.target)) {
        closeFocusTaskMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && taskMenu.style.display === 'flex') {
        closeFocusTaskMenu();
      }
    });
  }

  if (focusSelect) {
    focusSelect.addEventListener('change', () => {
      const selectedId = focusSelect.value;
      const titleDisplay = document.getElementById('focus-task-title-display');
      const badgeDisplay = document.getElementById('focus-task-badge');
      if (selectedId) {
        const task = AppState.tasks.find(t => t.id === selectedId);
        FocusTimer.currentTaskId = selectedId;
        FocusTimer.currentTaskTitle = task ? task.title : 'Selected Task';
        FocusTimer.returnTaskId = selectedId;
        if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('target')} Focusing on`;
        if (titleDisplay) titleDisplay.innerText = FocusTimer.currentTaskTitle;
        showToast(`Anchored focus to "${FocusTimer.currentTaskTitle}"`);
      } else {
        FocusTimer.currentTaskId = null;
        FocusTimer.currentTaskTitle = 'Free Mindful Focus';
        FocusTimer.returnTaskId = null;
        if (badgeDisplay) badgeDisplay.innerHTML = `${uiIcon('focus')} Mindful Session`;
        if (titleDisplay) titleDisplay.innerText = 'Free Mindful Focus';
        showToast('Switched to Free Mindful Focus');
      }
      syncFocusTaskDropdownUI();
      closeFocusTaskMenu();
      renderSidebarSummary();
    });
  }

  const breakDurationRow = document.getElementById('break-duration-options');
  const breakDurationChips = document.querySelectorAll('.break-duration-chip');
  const celebrationBreakBtn = document.getElementById('btn-start-optional-break');
  let selectedBreakMins = 5;

  if (modeBtnFocus && modeBtnRest) {
    modeBtnFocus.addEventListener('click', () => setFocusMode('FOCUS'));
    modeBtnRest.addEventListener('click', () => setFocusMode('REST'));
  }

  breakDurationChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const mins = parseInt(chip.dataset.breakMins, 10) || 5;
      selectedBreakMins = mins;
      breakDurationChips.forEach(c => c.classList.toggle('active', c === chip));
      if (FocusTimer.mode === 'REST') {
        if (FocusTimer.intervalId) {
          clearInterval(FocusTimer.intervalId);
          FocusTimer.intervalId = null;
        }
        FocusTimer.isRunning = false;
        if (toggleBtn) toggleBtn.classList.remove('running');
        if (actionText) actionText.innerText = 'Begin Break';
        setUiIcon(iconState, 'play');
        if (statusLabel) statusLabel.innerText = 'Gentle Rest & Recharge';
        setTimerDuration(mins);
        showToast(`Break duration set to ${mins} minutes ☕`);
      }
    });
  });

  if (celebrationBreakBtn) {
    celebrationBreakBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissDeepFocusCelebration();
      setFocusMode('REST');
      closeAllFocusPopovers();
    });
  }

  function setFocusMode(newMode) {
    if (FocusTimer.isRunning) {
      clearInterval(FocusTimer.intervalId);
      FocusTimer.intervalId = null;
      FocusTimer.isRunning = false;
      if (toggleBtn) toggleBtn.classList.remove('running');
      setUiIcon(iconState, 'play');
      if (liveDot) liveDot.style.display = 'none';
    }

    FocusTimer.mode = newMode;
    FocusTimer.elapsedSeconds = 0;
    FocusTimer.creditedMinutes = 0;
    document.body.classList.remove('focus-session-active');

    if (actionText) {
      actionText.innerText = newMode === 'REST' ? 'Begin Break' : 'Begin Focus';
    }

    if (newMode === 'REST') {
      document.body.classList.add('mode-gentle-rest');
      modeBtnRest.classList.add('active');
      modeBtnFocus.classList.remove('active');
      if (breakDurationRow) breakDurationRow.style.display = 'flex';
      if (statusLabel) statusLabel.innerText = 'Gentle Rest & Recharge';
      setTimerDuration(selectedBreakMins || 5);
      showToast(`Switched to ${selectedBreakMins || 5}-min Break Session ☕`);
    } else {
      document.body.classList.remove('mode-gentle-rest');
      modeBtnFocus.classList.add('active');
      modeBtnRest.classList.remove('active');
      if (breakDurationRow) breakDurationRow.style.display = 'none';
      if (statusLabel) statusLabel.innerText = 'Ready to focus';
      setTimerDuration(25);
      showToast('Switched to Deep Focus Mode 🎯');
    }
  }

  // Duration Segmented Pill Group (25 min | 45 min | 60 min | Custom)
  const durationBtns = document.querySelectorAll('.duration-pill-btn:not(#btn-duration-custom)');
  const customBtn = document.getElementById('btn-duration-custom');
  const customWrap = document.getElementById('custom-duration-input-wrap');
  const customInput = document.getElementById('input-custom-duration');
  const setCustomBtn = document.getElementById('btn-set-custom-duration');
  const cancelCustomBtn = document.getElementById('btn-cancel-custom-duration');

  durationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.duration-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (customWrap) customWrap.style.display = 'none';
      if (customBtn) customBtn.innerText = 'Custom';
      const mins = parseInt(btn.dataset.minutes, 10) || 25;
      setTimerDuration(mins);
      showToast(`Timer duration set to ${mins} minutes ⏱️`);
    });
  });

  if (customBtn) {
    customBtn.addEventListener('click', () => {
      document.querySelectorAll('.duration-pill-btn').forEach(b => b.classList.remove('active'));
      customBtn.classList.add('active');
      if (customWrap) {
        customWrap.style.display = 'flex';
        if (customInput) {
          customInput.value = Math.round(FocusTimer.durationSeconds / 60) || 25;
          customInput.focus();
          customInput.select();
        }
      }
    });
  }

  function applyCustomDuration() {
    if (!customInput) return;
    let val = parseInt(customInput.value, 10);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 180) val = 180;
    customInput.value = val;
    setTimerDuration(val);
    if (customWrap) customWrap.style.display = 'none';
    if (customBtn) {
      customBtn.classList.add('active');
      customBtn.innerText = `${val} min`;
    }
    showToast(`Custom timer set to ${val} minutes ⏱️`);
  }

  if (setCustomBtn) {
    setCustomBtn.addEventListener('click', applyCustomDuration);
  }

  // Quick Stepper Adjusters (+/- & numeric input)
  const btnMinus5 = document.getElementById('btn-time-minus-5');
  const btnMinus1 = document.getElementById('btn-time-minus-1');
  const btnPlus1 = document.getElementById('btn-time-plus-1');
  const btnPlus5 = document.getElementById('btn-time-plus-5');

  const adjustCustomMinutes = (delta) => {
    if (!customInput) return;
    let current = parseInt(customInput.value, 10) || 25;
    current = Math.max(1, Math.min(180, current + delta));
    customInput.value = current;
    if (!FocusTimer.isRunning) {
      setTimerDuration(current);
      if (customBtn) {
        document.querySelectorAll('.duration-pill-btn').forEach(b => b.classList.remove('active'));
        customBtn.classList.add('active');
        customBtn.innerText = `${current} min`;
      }
    }
  };

  if (btnMinus5) btnMinus5.addEventListener('click', () => adjustCustomMinutes(-5));
  if (btnMinus1) btnMinus1.addEventListener('click', () => adjustCustomMinutes(-1));
  if (btnPlus1) btnPlus1.addEventListener('click', () => adjustCustomMinutes(1));
  if (btnPlus5) btnPlus5.addEventListener('click', () => adjustCustomMinutes(5));

  if (customInput) {
    customInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCustomDuration();
      } else if (e.key === 'Escape') {
        if (customWrap) customWrap.style.display = 'none';
      }
    });
  }

  if (cancelCustomBtn) {
    cancelCustomBtn.addEventListener('click', () => {
      if (customWrap) customWrap.style.display = 'none';
    });
  }

  function setTimerDuration(mins) {
    dismissDeepFocusCelebration();
    FocusTimer.durationSeconds = mins * 60;
    FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
    FocusTimer.elapsedSeconds = 0;
    FocusTimer.creditedMinutes = 0;
    if (labelDuration) {
      labelDuration.innerText = `${mins} min`;
    }
    updateSessionActiveState();
    updateDisplay();
  }

  // Collapsible Right Sidebar Controls
  const sidebar = document.getElementById('focus-right-sidebar');
  const sidebarTabBtn = document.getElementById('btn-toggle-focus-sidebar');
  const headerSidebarBtn = document.getElementById('btn-header-toggle-sidebar');
  const sidebarChevron = document.getElementById('sidebar-tab-chevron');

  function setSidebarCollapsed(collapsed) {
    if (!sidebar) return;
    sidebar.classList.toggle('collapsed', collapsed);
    setUiIcon(sidebarChevron, collapsed ? 'chevron-left' : 'chevron-right');
    if (headerSidebarBtn) {
      headerSidebarBtn.classList.toggle('active', !collapsed);
    }
    if (!collapsed) {
      renderSidebarSummary();
    }
  }

  if (sidebarTabBtn) {
    sidebarTabBtn.addEventListener('click', () => {
      const isCollapsed = sidebar.classList.contains('collapsed');
      setSidebarCollapsed(!isCollapsed);
    });
  }

  if (headerSidebarBtn) {
    headerSidebarBtn.addEventListener('click', () => {
      const isCollapsed = sidebar.classList.contains('collapsed');
      setSidebarCollapsed(!isCollapsed);
    });
  }

  function syncFocusTimer() {
    if (!FocusTimer.isRunning || !FocusTimer.lastTickTimestamp) return;
    const now = Date.now();
    const rawStepSec = Math.floor((now - FocusTimer.lastTickTimestamp) / 1000);
    if (rawStepSec < 1) return;

    // Advance strictly on exact 1-second boundaries to eliminate interval drift
    FocusTimer.lastTickTimestamp += rawStepSec * 1000;
    const deltaSec = Math.min(rawStepSec, FocusTimer.remainingSeconds);
    FocusTimer.remainingSeconds -= deltaSec;
    FocusTimer.elapsedSeconds += deltaSec;

    // Accurate elapsed minute accumulation:
    // Every full 60 seconds accrued in FOCUS mode earns 1 real minute
    if (FocusTimer.mode === 'FOCUS') {
      const totalEarnedMins = Math.floor(FocusTimer.elapsedSeconds / 60);
      const uncreditedMins = totalEarnedMins - FocusTimer.creditedMinutes;
      if (uncreditedMins > 0) {
        FocusTimer.creditedMinutes += uncreditedMins;
        creditFocusMinutes(uncreditedMins, FocusTimer.currentTaskId, FocusTimer.currentTaskTitle);
      }
    }

    updateDisplay();

    if (FocusTimer.remainingSeconds <= 0) {
      clearInterval(FocusTimer.intervalId);
      FocusTimer.intervalId = null;
      FocusTimer.isRunning = false;
      if (toggleBtn) toggleBtn.classList.remove('running');
      if (actionText) actionText.innerText = FocusTimer.mode === 'REST' ? 'Begin Break' : 'Begin Focus';
      setUiIcon(iconState, 'play');
      if (liveDot) liveDot.style.display = 'none';
      if (statusLabel) statusLabel.innerText = 'Session complete!';
      document.body.classList.remove('focus-session-active');
      syncCalmingFocusMessage(true);

      // Play focus completion chime if enabled (regardless of active page)
      AudioEngine.playFocusCompleteChime();

      const isOnDeepFocus = (AppState.activeSurface === 'deep-focus') &&
        Boolean(document.getElementById('view-deep-focus')?.classList.contains('active'));

      if (FocusTimer.mode === 'FOCUS') {
        // Save completed focus time & update botanical growth regardless of active page
        const totalEarnedMins = Math.floor(FocusTimer.elapsedSeconds / 60);
        const uncreditedMins = totalEarnedMins - FocusTimer.creditedMinutes;
        if (uncreditedMins > 0) {
          FocusTimer.creditedMinutes += uncreditedMins;
          creditFocusMinutes(uncreditedMins, FocusTimer.currentTaskId, FocusTimer.currentTaskTitle);
        }

        AppState.completedFocusSessionsToday = (AppState.completedFocusSessionsToday || 0) + 1;
        if (!AppState.gardenData[TODAY_DAY_NUM]) {
          AppState.gardenData[TODAY_DAY_NUM] = {
            specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia',
            tasks: 0,
            planned: 0,
            focus: 0,
            stage: 0
          };
        }
        AppState.gardenData[TODAY_DAY_NUM].completedSessions = AppState.completedFocusSessionsToday;
        saveState();
        updateGlobalGrowthMetrics();
        if (typeof renderSidebarSummary === 'function') renderSidebarSummary();

        if (isOnDeepFocus) {
          triggerDeepFocusCompletionCelebration();
          showToast(`🌸 Focus complete! ${FocusTimer.creditedMinutes}m credited to today's garden flower.`);
        } else {
          // Do not redirect or queue missed completion animation; reset timer cleanly & show subtle toast
          FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
          FocusTimer.elapsedSeconds = 0;
          const savedMins = FocusTimer.creditedMinutes;
          FocusTimer.creditedMinutes = 0;
          updateDisplay();
          showToast(`🌸 Deep Focus finished (${savedMins}m saved to your garden).`, { duration: 4200 });
        }
      } else {
        if (isOnDeepFocus) {
          showToast('🌱 Break session complete. Ready when you are!');
        } else {
          FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
          FocusTimer.elapsedSeconds = 0;
          FocusTimer.creditedMinutes = 0;
          updateDisplay();
          showToast('🌱 Break finished.', { duration: 3500 });
        }
      }
    }
  }

  window.syncFocusTimer = syncFocusTimer;
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && FocusTimer.isRunning) {
      syncFocusTimer();
    }
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (FocusTimer.isRunning) {
        // Sync partial boundary & pause timer accurately
        syncFocusTimer();
        clearInterval(FocusTimer.intervalId);
        FocusTimer.intervalId = null;
        FocusTimer.isRunning = false;
        toggleBtn.classList.remove('running');
        actionText.innerText = 'Resume';
        setUiIcon(iconState, 'play');
        if (statusLabel) statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Break paused' : 'Session paused';
        updateSessionActiveState();
        updateDisplay();
      } else {
        // Start or resume timer
        dismissDeepFocusCelebration();
        if (FocusTimer.remainingSeconds <= 0) {
          FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
          FocusTimer.elapsedSeconds = 0;
          FocusTimer.creditedMinutes = 0;
        }
        AudioEngine.playFocusStartSound();
        FocusTimer.isRunning = true;
        FocusTimer.lastTickTimestamp = Date.now();
        toggleBtn.classList.add('running');
        actionText.innerText = 'Pause';
        setUiIcon(iconState, 'pause');
        if (statusLabel) statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Resting & recharging...' : 'Focus in progress';
        closeAllFocusPopovers();

        // Hide right drawer by default when session is running to keep timer centered
        setSidebarCollapsed(true);
        updateSessionActiveState();
        updateDisplay();

        if (FocusTimer.intervalId) clearInterval(FocusTimer.intervalId);
        FocusTimer.intervalId = setInterval(syncFocusTimer, 500);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      dismissDeepFocusCelebration();
      clearInterval(FocusTimer.intervalId);
      FocusTimer.intervalId = null;
      FocusTimer.isRunning = false;
      FocusTimer.remainingSeconds = FocusTimer.durationSeconds;
      FocusTimer.elapsedSeconds = 0;
      FocusTimer.creditedMinutes = 0;
      if (toggleBtn) toggleBtn.classList.remove('running');
      if (actionText) actionText.innerText = FocusTimer.mode === 'REST' ? 'Begin Break' : 'Begin Focus';
      setUiIcon(iconState, 'play');
      if (liveDot) liveDot.style.display = 'none';
      if (statusLabel) statusLabel.innerText = FocusTimer.mode === 'REST' ? 'Gentle Rest & Recharge' : 'Ready to focus';
      document.body.classList.remove('focus-session-active');
      closeAllFocusPopovers();
      syncCalmingFocusMessage(true);
      updateDisplay();
    });
  }

  // Ambient Audio Controls & Expandable Drawer
  const soundDrawerBtn = document.getElementById('btn-toggle-sound-drawer');
  const soundBar = document.getElementById('focus-soundscapes-bar');
  const currentSoundName = document.getElementById('current-sound-name');
  const quickMuteBtn = document.getElementById('btn-sound-quick-mute');
  const volumeIcon = document.getElementById('sound-volume-icon');
  const soundPills = document.querySelectorAll('.sound-pill');
  const volumeSlider = document.getElementById('sound-volume');

  if (soundDrawerBtn && soundBar) {
    soundDrawerBtn.addEventListener('click', () => {
      const isOpen = soundBar.classList.toggle('drawer-open');
      soundDrawerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  let prevSoundType = (AppState.soundPrefs?.ambientSound && AppState.soundPrefs.ambientSound !== 'none') ? AppState.soundPrefs.ambientSound : 'rain';
  let prevSoundName = 'Steady Rain';
  const soundLabelMap = {
    rain: 'Steady Rain',
    campfire: 'Campfire',
    forest: 'Forest Wind',
    library: 'Quiet Room',
    'brown-noise': 'Brown Noise'
  };

  soundPills.forEach(pill => {
    if (pill.dataset.sound === prevSoundType) {
      const sNameEl = pill.querySelector('.s-name');
      if (sNameEl) prevSoundName = sNameEl.innerText;
    }

    pill.addEventListener('click', () => {
      AudioEngine.unlockFromGesture();
      const soundType = pill.dataset.sound;
      const sNameEl = pill.querySelector('.s-name');
      const soundName = sNameEl ? sNameEl.innerText : soundType;

      if (soundType !== 'none') {
        prevSoundType = soundType;
        prevSoundName = soundName;
        updateSoundPref({ ambientSound: soundType, ambientMuted: false });
        AudioEngine.playSoundscape(soundType);
      } else {
        updateSoundPref({ ambientMuted: true });
        AudioEngine.stopAll();
      }
      showToast(`Acoustic environment: ${soundName}`);
    });
  });

  if (quickMuteBtn) {
    quickMuteBtn.addEventListener('click', () => {
      AudioEngine.unlockFromGesture();
      const isCurrentlyMuted = Boolean(AppState.soundPrefs?.ambientMuted);
      if (!isCurrentlyMuted) {
        updateSoundPref({ ambientMuted: true });
        AudioEngine.stopAll();
        showToast('Ambient sound muted');
      } else {
        const restoreType = (AppState.soundPrefs?.ambientSound && AppState.soundPrefs.ambientSound !== 'none') ? AppState.soundPrefs.ambientSound : prevSoundType;
        updateSoundPref({ ambientMuted: false, ambientSound: restoreType });
        AudioEngine.playSoundscape(restoreType);
        showToast(`Restored sound: ${soundLabelMap[restoreType] || prevSoundName}`);
      }
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      AudioEngine.unlockFromGesture();
      const val = parseFloat(e.target.value);
      const wasMuted = Boolean(AppState.soundPrefs?.ambientMuted);
      updateSoundPref({ ambientVolume: val, ambientMuted: val === 0 });
      if (val > 0 && wasMuted) {
        const activePreset = AppState.soundPrefs?.ambientSound || prevSoundType || 'rain';
        AudioEngine.playSoundscape(activePreset);
      } else if (val === 0) {
        AudioEngine.stopAll();
      }
    });
  }

  syncCalmingFocusMessage(false);
  updateDisplay();
  renderSidebarSummary();
}

function syncFocusTaskDropdownUI() {
  const select = document.getElementById('focus-linked-task-select');
  const labelEl = document.getElementById('focus-task-trigger-label');
  const menu = document.getElementById('focus-task-dropdown-menu');
  const activeVal = select ? select.value : (FocusTimer.currentTaskId || '');

  if (select && labelEl) {
    const selectedOpt = select.options[select.selectedIndex];
    labelEl.innerText = selectedOpt ? selectedOpt.innerText : 'Free Mindful Focus';
  }
  if (menu) {
    menu.querySelectorAll('.focus-task-option-btn').forEach(btn => {
      const isActive = (btn.dataset.value || '') === activeVal;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      const chk = btn.querySelector('.focus-task-option-check');
      if (chk) chk.style.display = isActive ? 'inline-block' : 'none';
    });
  }
}

function populateFocusTaskDropdown() {
  const select = document.getElementById('focus-linked-task-select');
  const menu = document.getElementById('focus-task-dropdown-menu');
  if (!select) return;

  const currentVal = FocusTimer.currentTaskId || select.value || '';
  select.innerHTML = '<option value="">Free Mindful Focus</option>';

  const todayTasks = AppState.tasks.filter(t => t.targetDate === TODAY_DATE);
  todayTasks.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.innerText = t.title + (t.status === 'COMPLETED' ? ' (Done)' : '');
    if (opt.value === currentVal) opt.selected = true;
    select.appendChild(opt);
  });

  if (menu) {
    menu.innerHTML = '';
    Array.from(select.options).forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'focus-task-option-btn' + (opt.innerText.endsWith('(Done)') ? ' is-done' : '');
      btn.dataset.value = opt.value;
      btn.setAttribute('role', 'option');

      const txt = document.createElement('span');
      txt.className = 'focus-task-option-text';
      txt.innerText = opt.innerText;

      const chk = document.createElement('span');
      chk.className = 'focus-task-option-check';
      chk.innerHTML = uiIcon('check');

      btn.appendChild(txt);
      btn.appendChild(chk);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        select.value = opt.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        AudioEngine.playButtonTap();
      });
      menu.appendChild(btn);
    });
  }

  syncFocusTaskDropdownUI();
}

// --------------------------------------------------------------------------
// H. GLOBAL GROWTH CALCULATOR & TOP RIGHT BADGE
// --------------------------------------------------------------------------
function getStageEvolutionAnimClass(stage) {
  switch (stage) {
    case 1: return 'anim-emerge-sprout';
    case 2: return 'anim-grow-stem';
    case 3: return 'anim-swell-bud';
    case 4: return 'anim-unfurl-bloom';
    default: return '';
  }
}

function updateGlobalGrowthMetrics() {
  const todayTasks = getScheduledTasksForDate(TODAY_DATE);
  const activeCompleted = todayTasks.filter(t => t.status === 'COMPLETED').length;
  const dayGarden = AppState.gardenData[TODAY_DAY_NUM] || {};
  const erasedCount = dayGarden.erasedTasksCount || 0;
  const completedCount = activeCompleted + erasedCount;
  const activePlanned = todayTasks.length + erasedCount;
  const focusMins = AppState.focusTimeLoggedToday || 0;
  const completedSessions = AppState.completedFocusSessionsToday || (dayGarden.completedSessions || 0);

  delete dayGarden.highestPlannedCount;

  // 1. Separate Progress Garden & Habit Ledger:
  // Botanical growth depends on completed daily tasks and completed Deep Focus sessions/minutes.
  // One completed focus session contributes the same growth value as one completed task, regardless of session duration.
  const growthUnits = completedCount + completedSessions;
  let calculatedStage = 0;
  const allTasksDone = activePlanned > 0 && completedCount >= activePlanned;

  if (growthUnits === 0 && focusMins === 0) {
    calculatedStage = 0; // Stage 0: Resting Seed
  } else if (allTasksDone && focusMins >= 45) {
    // Stage 4: Full Bloom strictly requires BOTH: 100% planned tasks completed AND >= 45m genuine focus recorded today.
    // Completing all tasks without 45m focus must not bloom; completing focus sessions without completing all tasks must NEVER bloom.
    calculatedStage = 4;
  } else if (growthUnits >= 3 || allTasksDone) {
    // Stage 3: Swelling Bud (3+ units of tasks/sessions, or all tasks completed awaiting 45m focus requirement)
    calculatedStage = 3;
  } else if (growthUnits >= 2) {
    // Stage 2: Branching Stem (2 units of tasks/sessions)
    calculatedStage = 2;
  } else if (growthUnits >= 1 || focusMins > 0) {
    // Stage 1: The Sprout (1 unit of task or session, or focus started)
    calculatedStage = 1;
  } else {
    calculatedStage = 0;
  }

  // 2. Strict Full Bloom Preservation Policy:
  // Stage 4 (Full Bloom) is strictly guarded: it CANNOT be grandfathered if current conditions don't satisfy it (both 100% tasks done and focusMins >= 45).
  // If either condition is missing, capped at Stage 3 (Swelling Bud).
  const previousStage = dayGarden.stage ?? 0;
  let earnedStage;
  if (calculatedStage === 4) {
    earnedStage = 4;
    dayGarden.highestEarnedStage = 4;
  } else {
    const cappedHistorical = Math.min(3, dayGarden.highestEarnedStage || 0, previousStage);
    earnedStage = Math.max(calculatedStage, cappedHistorical);
    dayGarden.highestEarnedStage = earnedStage;
  }
  const hasGrown = earnedStage > previousStage;

  if (!AppState.gardenData[TODAY_DAY_NUM]) {
    AppState.gardenData[TODAY_DAY_NUM] = { specimen: BOTANICAL_SPECIMENS[TODAY_DAY_NUM - 1] || 'Sunburst Dahlia', tasks: 0, planned: 0, focus: 0, stage: 0 };
  }
  AppState.gardenData[TODAY_DAY_NUM].tasks = completedCount;
  AppState.gardenData[TODAY_DAY_NUM].planned = activePlanned;
  AppState.gardenData[TODAY_DAY_NUM].focus = focusMins;
  AppState.gardenData[TODAY_DAY_NUM].completedSessions = completedSessions;
  AppState.gardenData[TODAY_DAY_NUM].stage = earnedStage;
  AppState.gardenData[TODAY_DAY_NUM].highestEarnedStage = earnedStage;
  delete AppState.gardenData[TODAY_DAY_NUM].highestPlannedCount;

  if (!AppState.monthlyGardens) AppState.monthlyGardens = {};
  AppState.monthlyGardens[CurrentDateInfo.monthKey] = AppState.gardenData;

  saveState();

  const stageNames = ['Resting Seed', 'The Sprout', 'Branching Stem', 'Swelling Bud', 'Full Bloom'];

  const topIcon = document.getElementById('top-flower-icon');
  const topStage = document.getElementById('top-growth-stage');
  const topMeta = document.getElementById('top-growth-meta');
  const finalStage = AppState.gardenData[TODAY_DAY_NUM].stage;
  if (topIcon) topIcon.innerHTML = ChalkBotanicals.getBotanicalSVG(finalStage, 34, TODAY_DAY_NUM, '', AppState.gardenData[TODAY_DAY_NUM]?.specimen);
  if (topStage) topStage.innerText = stageNames[finalStage];
  if (topMeta) topMeta.innerText = `${completedCount} tasks • ${focusMins}m focus`;

  // If a new growth stage was reached, set the active evolution class before rendering
  if (hasGrown && !isSystemInitializing) {
    activeStageEvolutionDay = TODAY_DAY_NUM;
    activeStageEvolutionClass = getStageEvolutionAnimClass(earnedStage);
  }

  renderDashboard();
  renderProgressGarden();

  // 3. Trigger Botanical Organic Growth Animation when genuine new stage is achieved
  if (hasGrown && !isSystemInitializing) {
    triggerBotanicalGrowthAnimation(earnedStage);
  }
}

function triggerBotanicalGrowthAnimation(newStage) {
  if (newStage === 4) {
    AudioEngine.playBloomChime();
  } else {
    AudioEngine.playChalkScratch();
  }

  const dashVisual = document.getElementById('dash-today-flower-visual');
  if (dashVisual) {
    dashVisual.classList.remove('plant-growth-anim');
    void dashVisual.offsetWidth; // trigger reflow
    dashVisual.classList.add('plant-growth-anim');
  }

  const topIcon = document.getElementById('top-flower-icon');
  if (topIcon) {
    topIcon.classList.remove('plant-growth-anim');
    void topIcon.offsetWidth;
    topIcon.classList.add('plant-growth-anim');
  }

  const todayTile = document.querySelector('.calendar-day-tile.is-today');
  if (todayTile) {
    todayTile.classList.add('tile-growth-pulse');
  }

  const stageNames = ['Resting Seed', 'The Sprout', 'Branching Stem', 'Swelling Bud', 'Full Bloom'];
  showToast(`🌱 Botanical Growth: Reached ${stageNames[newStage] || 'new stage'}!`);

  // Clear active stage evolution after physical growth finishes (2.8s) and transition smoothly to living breeze sway
  setTimeout(() => {
    activeStageEvolutionDay = null;
    activeStageEvolutionClass = '';
    const todayHotspot = document.getElementById(`plant-hotspot-d${TODAY_DAY_NUM}`);
    if (todayHotspot) {
      todayHotspot.classList.remove('anim-emerge-sprout', 'anim-grow-stem', 'anim-swell-bud', 'anim-unfurl-bloom');
      todayHotspot.classList.add('is-wind-swaying');
    }
    if (dashVisual) dashVisual.classList.remove('plant-growth-anim');
    if (topIcon) topIcon.classList.remove('plant-growth-anim');
    if (todayTile) todayTile.classList.remove('tile-growth-pulse');
  }, 2800);
}

// --------------------------------------------------------------------------
// I. UTILITIES: PARTICLES & TOASTS
// --------------------------------------------------------------------------
function emitDustParticles(rect) {
  const container = document.getElementById('dust-emitter');
  if (!container) return;

  const count = 12;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'dust-particle';
    p.style.left = `${rect.left + rect.width / 2}px`;
    p.style.top = `${rect.top + rect.height / 2}px`;

    const dx = (Math.random() * 60 - 30) + 'px';
    const dy = (Math.random() * 50 + 15) + 'px';
    p.style.setProperty('--dx', dx);
    p.style.setProperty('--dy', dy);

    container.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}

let toastTimeoutId = null;

function showToast(msg, options = {}) {
  const toast = document.getElementById('chalk-toast');
  const msgEl = document.getElementById('chalk-toast-msg');
  const undoBtn = document.getElementById('chalk-toast-undo-btn');
  if (!toast) return;

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
    toastTimeoutId = null;
  }

  if (msgEl) {
    msgEl.innerText = msg;
  } else {
    toast.innerText = msg;
  }

  if (undoBtn) {
    if (typeof options.onUndo === 'function') {
      undoBtn.style.display = 'inline-flex';
      undoBtn.onclick = () => {
        options.onUndo();
        toast.classList.remove('show');
      };
    } else {
      undoBtn.style.display = 'none';
      undoBtn.onclick = null;
    }
  }

  toast.classList.add('show');
  const duration = options.duration || 2400;
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove('show');
    toastTimeoutId = null;
  }, duration);
}
