import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const TOTAL_FRAMES = 60;
const MOBILE_WIDTH = 800;
const MOBILE_HEIGHT = 1000;
const DESKTOP_WIDTH = 1600;
const DESKTOP_HEIGHT = 2000;

const OUTPUT_DIR_MOBILE = path.join(process.cwd(), 'public', 'frames', 'mobile');
const OUTPUT_DIR_DESKTOP = path.join(process.cwd(), 'public', 'frames', 'desktop');

// Ensure output directories exist
fs.mkdirSync(OUTPUT_DIR_MOBILE, { recursive: true });
fs.mkdirSync(OUTPUT_DIR_DESKTOP, { recursive: true });

/**
 * Generates an SVG string for frame `index` (0 to TOTAL_FRAMES - 1) at given width and height.
 * The jersey rotates 360 degrees around the Y axis with realistic 3D foreshortening,
 * dynamic studio lighting, front/back details, and cast floor shadow.
 */
function generateJerseySVG(index, totalFrames, width, height) {
  const angleDeg = (index / totalFrames) * 360;
  const angleRad = (angleDeg * Math.PI) / 180;
  
  // Trig calculations for 3D rotation around Y-axis
  const cosA = Math.cos(angleRad); // 1 = front, 0 = edge/side, -1 = back
  const sinA = Math.sin(angleRad); // >0 = rotated right, <0 = rotated left
  
  const isFront = cosA >= 0;
  const frontVisibility = Math.max(0, cosA);
  const backVisibility = Math.max(0, -cosA);
  const sideVisibility = Math.abs(sinA);

  const cx = width / 2;
  const cy = height * 0.46;
  const scale = (width / 800); // base unit scale
  
  // Dynamic 3D lighting calculations
  // Key light is at front-left-top (-0.6, 0.4, 0.7)
  const lightIntensity = 0.55 + 0.45 * Math.cos(angleRad - 0.4);
  const rimLightLeft = Math.max(0, -sinA) * 0.8;
  const rimLightRight = Math.max(0, sinA) * 0.8;

  // Perspective parameters for torso and sleeves
  const torsoW = 180 * scale;
  const torsoH = 340 * scale;
  const shoulderW = 240 * scale;
  
  // 3D projected x-offset for body based on rotation
  const chestShiftX = sinA * 35 * scale;
  const collarW = 68 * scale;
  const collarDepth = (18 + 12 * Math.abs(cosA)) * scale;
  
  // Sleeves projection
  const leftSleeveAngle = angleRad + 0.35;
  const rightSleeveAngle = angleRad - 0.35;
  const leftSleeveZ = Math.cos(leftSleeveAngle);
  const rightSleeveZ = Math.cos(rightSleeveAngle);

  // Dynamic colors
  const primaryBlack = '#0f1117';
  const fabricHighlight = `rgba(45, 52, 68, ${0.4 + 0.5 * lightIntensity})`;
  const goldPrimary = '#d4af37';
  const goldLight = '#f5e296';
  const goldDark = '#8c7020';
  const voltAccent = '#10b981';

  // Floor shadow parameters
  const shadowScaleX = (1.1 + 0.15 * Math.abs(cosA)) * scale;
  const shadowOpacity = 0.45 + 0.15 * Math.abs(cosA);

  // Subtle floating particles
  const particle1Y = ((index * 13) % 400) * scale + cy - 200 * scale;
  const particle2Y = ((index * 19) % 350) * scale + cy - 150 * scale;
  const particle1X = cx - 180 * scale + ((index * 7) % 360) * scale;
  const particle2X = cx + 120 * scale - ((index * 11) % 240) * scale;

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <!-- Studio Background Gradient -->
      <radialGradient id="bg-spotlight" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#181c26" stop-opacity="1" />
        <stop offset="45%" stop-color="#0d0f15" stop-opacity="1" />
        <stop offset="100%" stop-color="#060709" stop-opacity="1" />
      </radialGradient>

      <!-- Floor Spotlight Beam -->
      <linearGradient id="spotlight-beam" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#d4af37" stop-opacity="0.08" />
        <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.03" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </linearGradient>

      <!-- Floor Cast Shadow -->
      <radialGradient id="floor-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="${shadowOpacity}" />
        <stop offset="60%" stop-color="#000000" stop-opacity="${shadowOpacity * 0.5}" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>

      <!-- Fabric Shading Gradient (Dynamic with 3D angle) -->
      <linearGradient id="fabric-grad" x1="${50 - sinA * 40}%" y1="0%" x2="${50 + sinA * 40}%" y2="100%">
        <stop offset="0%" stop-color="#1c202c" />
        <stop offset="35%" stop-color="${lightIntensity > 0.6 ? '#222838' : '#141720'}" />
        <stop offset="70%" stop-color="#10121a" />
        <stop offset="100%" stop-color="#090a0e" />
      </linearGradient>

      <!-- Gold Foil Gradient -->
      <linearGradient id="gold-foil" x1="${(index * 3) % 100}%" y1="0%" x2="${((index * 3) % 100) + 100}%" y2="100%">
        <stop offset="0%" stop-color="${goldDark}" />
        <stop offset="25%" stop-color="${goldPrimary}" />
        <stop offset="50%" stop-color="${goldLight}" />
        <stop offset="75%" stop-color="${goldPrimary}" />
        <stop offset="100%" stop-color="${goldDark}" />
      </linearGradient>

      <!-- Jacquard Fabric Pattern -->
      <pattern id="jacquard-weave" width="${16 * scale}" height="${16 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M 0 0 L ${8 * scale} ${8 * scale} L 0 ${16 * scale} Z" fill="rgba(255,255,255,0.02)" />
        <path d="M ${8 * scale} ${8 * scale} L ${16 * scale} 0 L ${16 * scale} ${16 * scale} Z" fill="rgba(212,175,55,0.015)" />
      </pattern>

      <!-- Metallic Rim Glow Filter -->
      <filter id="rim-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="${4 * scale}" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>

      <!-- Drop Shadow for Jersey -->
      <filter id="jersey-depth" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="${sinA * 8 * scale}" dy="${12 * scale}" stdDeviation="${16 * scale}" flood-color="#000000" flood-opacity="0.65" />
      </filter>
    </defs>

    <!-- Background Layer -->
    <rect width="${width}" height="${height}" fill="url(#bg-spotlight)" />

    <!-- Ambient Grid & Studio Atmosphere -->
    <g opacity="0.15">
      <line x1="${cx}" y1="0" x2="${cx}" y2="${height}" stroke="#ffffff" stroke-width="1" stroke-dasharray="4,8" />
      <circle cx="${cx}" cy="${cy}" r="${380 * scale}" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="2,12" />
      <circle cx="${cx}" cy="${cy}" r="${480 * scale}" fill="none" stroke="#d4af37" stroke-width="1" stroke-opacity="0.3" stroke-dasharray="1,15" />
    </g>

    <!-- Overhead Spotlight Cone -->
    <polygon points="${cx - 160 * scale},0 ${cx + 160 * scale},0 ${cx + 340 * scale},${height} ${cx - 340 * scale},${height}" fill="url(#spotlight-beam)" />

    <!-- Atmospheric Micro-Dust Particles -->
    <circle cx="${particle1X}" cy="${particle1Y}" r="${2 * scale}" fill="#d4af37" opacity="0.6" />
    <circle cx="${particle2X}" cy="${particle2Y}" r="${1.5 * scale}" fill="#ffffff" opacity="0.4" />
    <circle cx="${cx + 90 * scale}" cy="${cy - 80 * scale}" r="${1 * scale}" fill="#38bdf8" opacity="0.5" />

    <!-- Ground Shadow (Rotates and scales realistically) -->
    <ellipse cx="${cx}" cy="${cy + torsoH * 0.72}" rx="${210 * shadowScaleX}" ry="${35 * scale}" fill="url(#floor-shadow)" />

    <!-- 3D JERSEY ASSEMBLY GROUP -->
    <g id="jersey-model" filter="url(#jersey-depth)">
      
      <!-- BACK SLEEVE (Renders behind body if rotated behind) -->
      ${renderBackSleeve(leftSleeveZ, rightSleeveZ, cx, cy, scale, sinA, cosA, goldPrimary, voltAccent)}

      <!-- MAIN BODY TORSO -->
      <g id="torso">
        <!-- Base Torso Path with 3D Contour -->
        <path d="
          M ${cx - shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          Q ${cx - collarW * 0.5} ${cy - torsoH * 0.44 - cosA * 10 * scale} ${cx} ${cy - torsoH * 0.44 - cosA * 8 * scale}
          Q ${cx + collarW * 0.5} ${cy - torsoH * 0.44 - cosA * 10 * scale} ${cx + shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          C ${cx + shoulderW * 0.52 + sinA * 20 * scale} ${cy - torsoH * 0.1} ${cx + torsoW * 0.55 + sinA * 25 * scale} ${cy + torsoH * 0.2} ${cx + torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          Q ${cx} ${cy + torsoH * 0.56 + cosA * 12 * scale} ${cx - torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          C ${cx - torsoW * 0.55 + sinA * 25 * scale} ${cy + torsoH * 0.2} ${cx - shoulderW * 0.52 + sinA * 20 * scale} ${cy - torsoH * 0.1} ${cx - shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          Z
        " fill="url(#fabric-grad)" stroke="#222838" stroke-width="${1.5 * scale}" />

        <!-- Jacquard Fabric Weave Overlay -->
        <path d="
          M ${cx - shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          Q ${cx - collarW * 0.5} ${cy - torsoH * 0.44 - cosA * 10 * scale} ${cx} ${cy - torsoH * 0.44 - cosA * 8 * scale}
          Q ${cx + collarW * 0.5} ${cy - torsoH * 0.44 - cosA * 10 * scale} ${cx + shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          C ${cx + shoulderW * 0.52 + sinA * 20 * scale} ${cy - torsoH * 0.1} ${cx + torsoW * 0.55 + sinA * 25 * scale} ${cy + torsoH * 0.2} ${cx + torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          Q ${cx} ${cy + torsoH * 0.56 + cosA * 12 * scale} ${cx - torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          C ${cx - torsoW * 0.55 + sinA * 25 * scale} ${cy + torsoH * 0.2} ${cx - shoulderW * 0.52 + sinA * 20 * scale} ${cy - torsoH * 0.1} ${cx - shoulderW * 0.5 + sinA * 15 * scale} ${cy - torsoH * 0.42}
          Z
        " fill="url(#jacquard-weave)" />

        <!-- Dynamic Fabric Folds & Contour Lighting (3D specular creases) -->
        <path d="
          M ${cx - 50 * scale + sinA * 20 * scale} ${cy - 80 * scale}
          Q ${cx + sinA * 30 * scale} ${cy} ${cx - 30 * scale + sinA * 25 * scale} ${cy + 110 * scale}
        " fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="${3 * scale}" stroke-linecap="round" />
        <path d="
          M ${cx + 60 * scale + sinA * 20 * scale} ${cy - 60 * scale}
          Q ${cx + 40 * scale + sinA * 30 * scale} ${cy + 20 * scale} ${cx + 70 * scale + sinA * 25 * scale} ${cy + 130 * scale}
        " fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="${4 * scale}" stroke-linecap="round" />

        <!-- Side Aeration Mesh Panels (Visible when rotating) -->
        ${renderSideMeshPanels(cx, cy, scale, sinA, cosA, torsoW, torsoH)}

        <!-- FRONT GRAPHICS (Rendered when facing front) -->
        ${isFront ? renderFrontDetails(cx, cy, scale, sinA, cosA, frontVisibility, goldPrimary, voltAccent) : ''}

        <!-- BACK GRAPHICS (Rendered when facing back) -->
        ${!isFront ? renderBackDetails(cx, cy, scale, sinA, cosA, backVisibility, goldPrimary) : ''}

        <!-- RIBBED COLLAR (True 3D Ellipse Depth) -->
        ${renderRibbedCollar(cx, cy, scale, sinA, cosA, collarW, collarDepth, torsoH, isFront)}

        <!-- Bottom Hem Ribbing -->
        <path d="
          M ${cx - torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.5}
          Q ${cx} ${cy + torsoH * 0.54 + cosA * 12 * scale} ${cx + torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.5}
          L ${cx + torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          Q ${cx} ${cy + torsoH * 0.56 + cosA * 12 * scale} ${cx - torsoW * 0.5 + sinA * 30 * scale} ${cy + torsoH * 0.52}
          Z
        " fill="url(#gold-foil)" opacity="0.85" />
      </g>

      <!-- FRONT SLEEVES (Rendered in front of body) -->
      ${renderFrontSleeves(leftSleeveZ, rightSleeveZ, cx, cy, scale, sinA, cosA, goldPrimary, voltAccent)}

    </g>
  </svg>
  `;
}

function renderRibbedCollar(cx, cy, scale, sinA, cosA, collarW, collarDepth, torsoH, isFront) {
  const collarY = cy - torsoH * 0.44 - cosA * 8 * scale;
  const innerCollarY = collarY - (cosA > 0 ? 1 : -1) * collarDepth * 0.4;

  return `
    <!-- Inner Collar Band (Inside neck hole) -->
    <ellipse cx="${cx + sinA * 10 * scale}" cy="${innerCollarY}" rx="${collarW * 0.45}" ry="${collarDepth * 0.45}" fill="#090a0e" stroke="#2a3040" stroke-width="${2 * scale}" />
    
    <!-- Inner Neck Label Tape ("AURA ATELIER // EDITION 2026") -->
    ${cosA > 0.2 ? `
      <path d="M ${cx - collarW * 0.3 + sinA * 10 * scale} ${innerCollarY} Q ${cx + sinA * 10 * scale} ${innerCollarY + 4 * scale} ${cx + collarW * 0.3 + sinA * 10 * scale} ${innerCollarY}" fill="none" stroke="#d4af37" stroke-width="${3 * scale}" opacity="0.8" />
    ` : ''}

    <!-- Front Ribbed V-Collar -->
    <path d="
      M ${cx - collarW * 0.5 + sinA * 12 * scale} ${collarY - 5 * scale}
      Q ${cx + sinA * 12 * scale} ${collarY + collarDepth * 0.9} ${cx + collarW * 0.5 + sinA * 12 * scale} ${collarY - 5 * scale}
      Q ${cx + sinA * 12 * scale} ${collarY + collarDepth * 0.65} ${cx - collarW * 0.5 + sinA * 12 * scale} ${collarY - 5 * scale}
      Z
    " fill="url(#gold-foil)" stroke="#1a1e28" stroke-width="${1 * scale}" />
  `;
}

function renderSideMeshPanels(cx, cy, scale, sinA, cosA, torsoW, torsoH) {
  if (Math.abs(sinA) < 0.2) return '';
  const isRightSide = sinA > 0;
  const panelW = 28 * Math.abs(sinA) * scale;
  const panelX = isRightSide ? cx + torsoW * 0.42 + sinA * 20 * scale : cx - torsoW * 0.42 + sinA * 20 * scale - panelW;

  return `
    <g opacity="${Math.min(1, Math.abs(sinA) * 1.4)}">
      <rect x="${panelX}" y="${cy - torsoH * 0.2}" width="${panelW}" height="${torsoH * 0.65}" rx="${4 * scale}" fill="#0a0c10" stroke="#10b981" stroke-width="${1.5 * scale}" stroke-dasharray="2,3" />
      <text x="${panelX + panelW * 0.5}" y="${cy + 20 * scale}" transform="rotate(90, ${panelX + panelW * 0.5}, ${cy + 20 * scale})" fill="#10b981" font-family="monospace" font-size="${7 * scale}" font-weight="700" letter-spacing="2" opacity="0.8">HYDRO-WEAVE 240G</text>
    </g>
  `;
}

function renderFrontDetails(cx, cy, scale, sinA, cosA, frontVis, goldPrimary, voltAccent) {
  const perspectiveScale = Math.max(0.05, cosA);
  const shiftX = sinA * 85 * scale;
  const badgeX = cx - 55 * scale * perspectiveScale + shiftX;
  const badgeY = cy - 65 * scale;

  const sponsorX = cx + shiftX;
  const sponsorY = cy + 30 * scale;

  return `
    <g opacity="${frontVis}">
      <!-- Diagonal Dynamic Sash Stripe -->
      <path d="
        M ${cx - 100 * scale * perspectiveScale + shiftX} ${cy - 120 * scale}
        L ${cx + 120 * scale * perspectiveScale + shiftX} ${cy + 140 * scale}
        L ${cx + 85 * scale * perspectiveScale + shiftX} ${cy + 155 * scale}
        L ${cx - 135 * scale * perspectiveScale + shiftX} ${cy - 105 * scale}
        Z
      " fill="url(#gold-foil)" opacity="0.18" />

      <!-- High-Tech Iridescent Accent Line -->
      <path d="
        M ${cx - 90 * scale * perspectiveScale + shiftX} ${cy - 100 * scale}
        L ${cx + 95 * scale * perspectiveScale + shiftX} ${cy + 120 * scale}
      " fill="none" stroke="${voltAccent}" stroke-width="${2.5 * scale}" opacity="0.85" stroke-dasharray="12,4" />

      <!-- 3D Embossed Metallic Crest (Club Badge on Left Chest) -->
      <g transform="translate(${badgeX}, ${badgeY}) scale(${perspectiveScale}, 1)">
        <!-- Crest Shield Base -->
        <path d="M 0 -22 L 18 -12 L 18 10 Q 18 24 0 32 Q -18 24 -18 10 L -18 -12 Z" fill="url(#gold-foil)" stroke="#ffffff" stroke-width="${1.5 * scale}" filter="url(#rim-glow)" />
        <path d="M 0 -18 L 14 -10 L 14 8 Q 14 19 0 26 Q -14 19 -14 8 L -14 -10 Z" fill="#0f1117" />
        
        <!-- Heraldic Icon / Golden Monogram Inside Crest -->
        <text x="0" y="4" text-anchor="middle" fill="url(#gold-foil)" font-family="serif" font-size="${13 * scale}" font-weight="900" letter-spacing="1">A</text>
        <circle cx="0" cy="14" r="${2.5 * scale}" fill="${voltAccent}" />
      </g>

      <!-- Technical Brand Mark on Right Chest -->
      <g transform="translate(${cx + 55 * scale * perspectiveScale + shiftX}, ${badgeY}) scale(${perspectiveScale}, 1)">
        <!-- Minimalist Diamond / Prism Logo -->
        <polygon points="0,-12 12,0 0,12 -12,0" fill="none" stroke="url(#gold-foil)" stroke-width="${2 * scale}" />
        <circle cx="0" cy="0" r="${3 * scale}" fill="#10b981" />
      </g>

      <!-- Center Chest Sponsor / Typography ("AURA ATELIER") -->
      <g transform="translate(${sponsorX}, ${sponsorY}) scale(${perspectiveScale}, 1)">
        <text x="0" y="0" text-anchor="middle" fill="url(#gold-foil)" font-family="sans-serif" font-size="${20 * scale}" font-weight="900" letter-spacing="${6 * scale}">A U R A</text>
        <text x="0" y="${14 * scale}" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="${7 * scale}" font-weight="700" letter-spacing="${3 * scale}">A T E L I E R   L A B</text>
        <!-- Underline Bar -->
        <line x1="${-45 * scale}" y1="${20 * scale}" x2="${45 * scale}" y2="${20 * scale}" stroke="url(#gold-foil)" stroke-width="${1.5 * scale}" />
      </g>

      <!-- Authentic Authenticity Holographic Badge (Bottom Right Hem) -->
      <g transform="translate(${cx + 65 * scale * perspectiveScale + shiftX}, ${cy + 145 * scale}) scale(${perspectiveScale}, 1)">
        <rect x="-16" y="-10" width="32" height="20" rx="3" fill="#0a0c10" stroke="#10b981" stroke-width="1.5" />
        <text x="0" y="2" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="${5 * scale}" font-weight="700">AUTHENTIC</text>
        <text x="0" y="7" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="${4 * scale}">09/50</text>
      </g>
    </g>
  `;
}

function renderBackDetails(cx, cy, scale, sinA, cosA, backVis, goldPrimary) {
  const perspectiveScale = Math.max(0.05, -cosA);
  const shiftX = sinA * 85 * scale;
  const numberX = cx + shiftX;
  const numberY = cy + 25 * scale;

  return `
    <g opacity="${backVis}">
      <!-- Upper Spine Laser Aeration Perforations -->
      <g fill="rgba(255,255,255,0.12)" transform="translate(${numberX}, ${cy - 105 * scale}) scale(${perspectiveScale}, 1)">
        <circle cx="-16" cy="0" r="1.5" /><circle cx="-8" cy="0" r="1.5" /><circle cx="0" cy="0" r="2" /><circle cx="8" cy="0" r="1.5" /><circle cx="16" cy="0" r="1.5" />
        <circle cx="-12" cy="8" r="1.5" /><circle cx="-4" cy="8" r="2" /><circle cx="4" cy="8" r="2" /><circle cx="12" cy="8" r="1.5" />
        <circle cx="-8" cy="16" r="1.5" /><circle cx="0" cy="16" r="2.5" /><circle cx="8" cy="16" r="1.5" />
      </g>

      <!-- Player Name Arc ("IMMORTAL") -->
      <g transform="translate(${numberX}, ${cy - 55 * scale}) scale(${perspectiveScale}, 1)">
        <text x="0" y="0" text-anchor="middle" fill="url(#gold-foil)" font-family="sans-serif" font-size="${16 * scale}" font-weight="900" letter-spacing="${5 * scale}">IMMORTAL</text>
      </g>

      <!-- Legendary Number 10 with Gold 3D Outline and Micro Aeration Stripes -->
      <g transform="translate(${numberX}, ${numberY}) scale(${perspectiveScale}, 1)">
        <!-- 3D Number Shadow -->
        <text x="3" y="3" text-anchor="middle" fill="#000000" font-family="sans-serif" font-size="${88 * scale}" font-weight="900" letter-spacing="${-2 * scale}">10</text>
        <!-- Main Number -->
        <text x="0" y="0" text-anchor="middle" fill="url(#gold-foil)" stroke="#1c202c" stroke-width="${3 * scale}" font-family="sans-serif" font-size="${88 * scale}" font-weight="900" letter-spacing="${-2 * scale}">10</text>
        <!-- Inner Cutout Line -->
        <text x="0" y="0" text-anchor="middle" fill="none" stroke="#ffffff" stroke-width="${1.2 * scale}" font-family="sans-serif" font-size="${88 * scale}" font-weight="900" letter-spacing="${-2 * scale}" opacity="0.6">10</text>
      </g>

      <!-- Tail Statement ("MORE THAN FABRIC // SOUL & SOVEREIGNTY") -->
      <g transform="translate(${numberX}, ${cy + 130 * scale}) scale(${perspectiveScale}, 1)">
        <text x="0" y="0" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="${6.5 * scale}" font-weight="700" letter-spacing="${2.5 * scale}">• SACRIFICE • BELIEF • GLORY •</text>
      </g>
    </g>
  `;
}

function renderBackSleeve(leftZ, rightZ, cx, cy, scale, sinA, cosA, goldPrimary, voltAccent) {
  let svg = '';
  // If left sleeve is in background (Z < 0)
  if (leftZ < 0) {
    svg += renderSleeve(cx, cy, scale, 'left', leftZ, sinA, cosA, goldPrimary, voltAccent, true);
  }
  // If right sleeve is in background (Z < 0)
  if (rightZ < 0) {
    svg += renderSleeve(cx, cy, scale, 'right', rightZ, sinA, cosA, goldPrimary, voltAccent, true);
  }
  return svg;
}

function renderFrontSleeves(leftZ, rightZ, cx, cy, scale, sinA, cosA, goldPrimary, voltAccent) {
  let svg = '';
  // If left sleeve is in foreground (Z >= 0)
  if (leftZ >= 0) {
    svg += renderSleeve(cx, cy, scale, 'left', leftZ, sinA, cosA, goldPrimary, voltAccent, false);
  }
  // If right sleeve is in foreground (Z >= 0)
  if (rightZ >= 0) {
    svg += renderSleeve(cx, cy, scale, 'right', rightZ, sinA, cosA, goldPrimary, voltAccent, false);
  }
  return svg;
}

function renderSleeve(cx, cy, scale, side, zDepth, sinA, cosA, goldPrimary, voltAccent, isBack) {
  const isLeft = side === 'left';
  const sideMultiplier = isLeft ? -1 : 1;
  const shoulderX = cx + (isLeft ? -110 : 110) * scale + sinA * 20 * scale;
  const shoulderY = cy - 140 * scale;
  
  // 3D projected sleeve tip
  const sleeveLength = 110 * scale;
  const sleeveAngle = (isLeft ? 140 : 40) * (Math.PI / 180);
  
  const tipX = shoulderX + Math.cos(sleeveAngle) * sleeveLength * (0.8 + 0.2 * zDepth);
  const tipY = shoulderY + Math.sin(sleeveAngle) * sleeveLength;
  const cuffW = 42 * scale * Math.max(0.3, Math.abs(zDepth));

  const opacity = isBack ? 0.65 : 1;
  const shading = isBack ? '#0c0e14' : 'url(#fabric-grad)';

  return `
    <g id="sleeve-${side}" opacity="${opacity}">
      <!-- Sleeve Body -->
      <path d="
        M ${shoulderX} ${shoulderY}
        L ${tipX - cuffW * 0.5 * sideMultiplier} ${tipY - 10 * scale}
        L ${tipX + cuffW * 0.5 * sideMultiplier} ${tipY + 15 * scale}
        L ${shoulderX + 35 * sideMultiplier * scale} ${shoulderY + 90 * scale}
        Z
      " fill="${shading}" stroke="#1f2433" stroke-width="${1.5 * scale}" />

      <!-- Sleeve Jacquard Texture -->
      <path d="
        M ${shoulderX} ${shoulderY}
        L ${tipX - cuffW * 0.5 * sideMultiplier} ${tipY - 10 * scale}
        L ${tipX + cuffW * 0.5 * sideMultiplier} ${tipY + 15 * scale}
        L ${shoulderX + 35 * sideMultiplier * scale} ${shoulderY + 90 * scale}
        Z
      " fill="url(#jacquard-weave)" />

      <!-- Gold Sleeve Cuff Ribbing -->
      <path d="
        M ${tipX - cuffW * 0.5 * sideMultiplier} ${tipY - 10 * scale}
        L ${tipX + cuffW * 0.5 * sideMultiplier} ${tipY + 15 * scale}
        L ${tipX + cuffW * 0.5 * sideMultiplier + 8 * sideMultiplier * scale} ${tipY + 22 * scale}
        L ${tipX - cuffW * 0.5 * sideMultiplier + 8 * sideMultiplier * scale} ${tipY - 3 * scale}
        Z
      " fill="url(#gold-foil)" stroke="#1a1e28" stroke-width="${1 * scale}" />

      <!-- League Honor Sleeve Badge (Right Sleeve) -->
      ${!isLeft && !isBack ? `
        <circle cx="${(shoulderX + tipX) * 0.5}" cy="${(shoulderY + tipY) * 0.5 + 5 * scale}" r="${12 * scale}" fill="#0f1117" stroke="url(#gold-foil)" stroke-width="${1.5 * scale}" />
        <text x="${(shoulderX + tipX) * 0.5}" y="${(shoulderY + tipY) * 0.5 + 8 * scale}" text-anchor="middle" fill="#d4af37" font-family="serif" font-size="${9 * scale}" font-weight="900">★</text>
      ` : ''}
    </g>
  `;
}

/**
 * Main execution: renders all frames to mobile and desktop folders
 */
async function generateAllFrames() {
  console.log(`Starting generation of ${TOTAL_FRAMES} turntable frames...`);
  const startTime = Date.now();

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const frameNum = String(i + 1).padStart(3, '0');
    
    // 1. Generate Mobile Frame
    const mobileSvg = generateJerseySVG(i, TOTAL_FRAMES, MOBILE_WIDTH, MOBILE_HEIGHT);
    const mobilePath = path.join(OUTPUT_DIR_MOBILE, `frame-${frameNum}.webp`);
    await sharp(Buffer.from(mobileSvg))
      .webp({ quality: 82, effort: 4 })
      .toFile(mobilePath);

    // 2. Generate Desktop Frame
    const desktopSvg = generateJerseySVG(i, TOTAL_FRAMES, DESKTOP_WIDTH, DESKTOP_HEIGHT);
    const desktopPath = path.join(OUTPUT_DIR_DESKTOP, `frame-${frameNum}.webp`);
    await sharp(Buffer.from(desktopSvg))
      .webp({ quality: 85, effort: 4 })
      .toFile(desktopPath);

    if ((i + 1) % 10 === 0 || i === TOTAL_FRAMES - 1) {
      console.log(`Rendered frame ${i + 1}/${TOTAL_FRAMES}`);
    }
  }

  // Also create a high-resolution static hero image for fallback
  const fallbackSvg = generateJerseySVG(0, TOTAL_FRAMES, DESKTOP_WIDTH, DESKTOP_HEIGHT);
  await sharp(Buffer.from(fallbackSvg))
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(process.cwd(), 'public', 'hero-fallback.webp'));

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`✓ Completed 60 mobile & 60 desktop frames in ${elapsed}s!`);
}

generateAllFrames().catch(err => {
  console.error('Frame generation failed:', err);
  process.exit(1);
});
