// Authentic Windows XP 3D Icon Set for XP Pocket Mobile Edition
// High-fidelity vector graphics with authentic XP gradients, bevels, and drop-shadows

export const XPIcons = {
  // 1. ABOUT — XP User Account / Star Award
  about: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-about-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A90E2" />
          <stop offset="50%" stopColor="#1B55B0" />
          <stop offset="100%" stopColor="#0B3075" />
        </linearGradient>
        <linearGradient id="xp-about-gold" x1="14" y1="12" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2A1" />
          <stop offset="40%" stopColor="#F5B800" />
          <stop offset="80%" stopColor="#C67D00" />
          <stop offset="100%" stopColor="#7A4500" />
        </linearGradient>
        <linearGradient id="xp-glass-shimmer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Outer Blue Shield/Circle */}
      <circle cx="24" cy="24" r="19" fill="url(#xp-about-bg)" stroke="#80B4F8" strokeWidth="1.5" />
      
      {/* Inner Rim */}
      <circle cx="24" cy="24" r="16.5" stroke="#06225E" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M8 22 C 10 12, 38 12, 40 22 C 34 14, 14 14, 8 22 Z" fill="url(#xp-glass-shimmer)" />

      {/* User Silhouette / Star Badge */}
      <circle cx="24" cy="18" r="5.5" fill="url(#xp-about-gold)" stroke="#5E3500" strokeWidth="0.8" />
      <path d="M13 35 C13 28 18 25 24 25 C30 25 35 28 35 35 C35 37 32 39 24 39 C16 39 13 37 13 35 Z" fill="url(#xp-about-gold)" stroke="#5E3500" strokeWidth="0.8" />
      
      {/* Gold Star Sparkle */}
      <path d="M24 8 L25.5 12 L29 13 L26 15.5 L27 19 L24 17 L21 19 L22 15.5 L19 13 L22.5 12 Z" fill="#FFEAA5" stroke="#C67D00" strokeWidth="0.5" />
    </svg>
  ),

  // 2. PROJECTS — Classic Windows XP "My Documents / Folder"
  projects: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-folder-back" x1="4" y1="8" x2="38" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFDE66" />
          <stop offset="100%" stopColor="#C97E00" />
        </linearGradient>
        <linearGradient id="xp-folder-front" x1="2" y1="16" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFECA8" />
          <stop offset="25%" stopColor="#FFC83B" />
          <stop offset="85%" stopColor="#D68000" />
          <stop offset="100%" stopColor="#8A4A00" />
        </linearGradient>
        <linearGradient id="xp-doc-header" x1="12" y1="7" x2="36" y2="7" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A6CD6" />
          <stop offset="100%" stopColor="#104494" />
        </linearGradient>
      </defs>

      {/* Back Folder Tab */}
      <path d="M4 12 C4 9.5 6 8 8.5 8 L18 8 L22 12 L40 12 C42.5 12 44 13.5 44 16 L44 26 L4 26 Z" fill="url(#xp-folder-back)" stroke="#8F5400" strokeWidth="1" />

      {/* White Document Flying Inside */}
      <g>
        <path d="M12 9 C12 7.5 13.5 6 15 6 L31 6 L37 12 L37 26 C37 27.5 35.5 29 34 29 L15 29 C13.5 29 12 27.5 12 26 Z" fill="#FFFFFF" stroke="#90A4AE" strokeWidth="0.8" />
        {/* Document Header Bar */}
        <rect x="15" y="9" width="13" height="3.5" rx="0.8" fill="url(#xp-doc-header)" />
        {/* Text lines */}
        <line x1="15" y1="15" x2="33" y2="15" stroke="#90A4AE" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="15" y1="18.5" x2="33" y2="18.5" stroke="#90A4AE" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="15" y1="22" x2="27" y2="22" stroke="#90A4AE" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Front Folder Flap with 3D Bevel */}
      <path d="M2 18 C2 16.5 3.5 15.5 5.5 15.5 L42.5 15.5 C44.5 15.5 46 16.5 46 18 L43 40 C43 41.5 41.5 43 39.5 43 L4.5 43 C2.5 43 1 41.5 1 40 Z" fill="url(#xp-folder-front)" stroke="#7A4100" strokeWidth="1" />
      
      {/* Front Folder Gloss Line */}
      <path d="M3.5 17.5 L43.5 17.5" stroke="#FFF7D1" strokeWidth="1" strokeLinecap="round" />
      <path d="M4 19 C14 20 30 20 42 19 L40 30 C28 29 16 29 3 30 Z" fill="#ffffff" opacity="0.18" />
    </svg>
  ),

  // 3. SKILLS — Windows XP Control Tools & Star Award
  skills: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-skills-star" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF280" />
          <stop offset="30%" stopColor="#FFB703" />
          <stop offset="75%" stopColor="#E07000" />
          <stop offset="100%" stopColor="#873600" />
        </linearGradient>
        <linearGradient id="xp-tool-silver" x1="10" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#CFD8DC" />
          <stop offset="80%" stopColor="#607D8B" />
          <stop offset="100%" stopColor="#263238" />
        </linearGradient>
        <linearGradient id="xp-blue-orb" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5CA6FF" />
          <stop offset="50%" stopColor="#0055EA" />
          <stop offset="100%" stopColor="#00247D" />
        </linearGradient>
      </defs>

      {/* 3D Blue Gear / Badge Base */}
      <circle cx="24" cy="24" r="18" fill="url(#xp-blue-orb)" stroke="#8EC2FF" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="15" stroke="#001B66" strokeWidth="1" opacity="0.6" />
      
      {/* Gloss Arch */}
      <path d="M10 21 C12 11 36 11 38 21 C33 14 15 14 10 21 Z" fill="#ffffff" opacity="0.4" />

      {/* Chrome Wrench & Screwdriver Crossed */}
      <path d="M15 35 L27 23 M25 21 L31 15 C33 17 35 15 37 17 C39 15 37 13 35 11 C33 13 31 11 33 9 L27 15 L25 13 L23 15 L25 21 Z" stroke="url(#xp-tool-silver)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* 3D Glowing Star in Center */}
      <path d="M24 14 L26.5 19.5 L32 20.5 L28 24.5 L29 30 L24 27 L19 30 L20 24.5 L16 20.5 L21.5 19.5 Z" fill="url(#xp-skills-star)" stroke="#662900" strokeWidth="0.8" />
      <circle cx="24" cy="23" r="2" fill="#FFFFFF" opacity="0.8" />
    </svg>
  ),

  // 4. EXPERIENCE — Authentic Windows XP Leather Briefcase
  experience: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-leather-body" x1="4" y1="14" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A8571E" />
          <stop offset="30%" stopColor="#7B370B" />
          <stop offset="85%" stopColor="#4A1E02" />
          <stop offset="100%" stopColor="#2D1100" />
        </linearGradient>
        <linearGradient id="xp-gold-buckle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF2A1" />
          <stop offset="50%" stopColor="#E5A700" />
          <stop offset="100%" stopColor="#7A4500" />
        </linearGradient>
        <linearGradient id="xp-handle" x1="16" y1="6" x2="32" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5E2C0B" />
          <stop offset="100%" stopColor="#2A1000" />
        </linearGradient>
      </defs>

      {/* Briefcase Handle */}
      <path d="M17 14 L17 9 C17 6.5 19.5 5 24 5 C28.5 5 31 6.5 31 9 L31 14" stroke="url(#xp-handle)" strokeWidth="3" strokeLinecap="round" />
      <rect x="15.5" y="12" width="3" height="3" rx="0.5" fill="url(#xp-gold-buckle)" stroke="#523100" strokeWidth="0.5" />
      <rect x="29.5" y="12" width="3" height="3" rx="0.5" fill="url(#xp-gold-buckle)" stroke="#523100" strokeWidth="0.5" />

      {/* Briefcase Main Body */}
      <rect x="4" y="13" width="40" height="28" rx="3.5" fill="url(#xp-leather-body)" stroke="#381500" strokeWidth="1.2" />

      {/* Flap & Stitching Lines */}
      <path d="M4 14 L4 25 C4 27 6 28 9 28 L39 28 C42 28 44 27 44 25 L44 14 Z" fill="url(#xp-leather-body)" stroke="#2D1100" strokeWidth="0.8" />
      <path d="M6 26.5 L42 26.5" stroke="#C27E47" strokeWidth="0.8" strokeDasharray="1.5 1.5" />

      {/* Dual Brass Latches */}
      <g>
        <rect x="11" y="23" width="5.5" height="7" rx="1" fill="url(#xp-gold-buckle)" stroke="#5E3800" strokeWidth="0.5" />
        <circle cx="13.7" cy="27" r="0.8" fill="#3D2100" />

        <rect x="31.5" y="23" width="5.5" height="7" rx="1" fill="url(#xp-gold-buckle)" stroke="#5E3800" strokeWidth="0.5" />
        <circle cx="34.2" cy="27" r="0.8" fill="#3D2100" />
      </g>

      {/* Leather Top Highlight */}
      <path d="M5.5 14.5 L42.5 14.5" stroke="#FFA366" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
    </svg>
  ),

  // 5. RESUME — XP Document with Red Ribbon Seal / PDF
  resume: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-doc-sheet" x1="8" y1="4" x2="38" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F5F7FA" />
          <stop offset="100%" stopColor="#DCE4EC" />
        </linearGradient>
        <linearGradient id="xp-ribbon" x1="28" y1="28" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D4D" />
          <stop offset="50%" stopColor="#D91414" />
          <stop offset="100%" stopColor="#7A0000" />
        </linearGradient>
        <linearGradient id="xp-seal-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2A1" />
          <stop offset="60%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#8A5200" />
        </linearGradient>
      </defs>

      {/* Document Sheet */}
      <path d="M9 5 C9 3.5 10.5 2 12.5 2 L30 2 L40 12 L40 41 C40 42.5 38.5 44 36.5 44 L12.5 44 C10.5 44 9 42.5 9 41 Z" fill="url(#xp-doc-sheet)" stroke="#78909C" strokeWidth="1" />

      {/* Folded Corner */}
      <path d="M30 2 L30 11 C30 12 31 12 32 12 L40 12 Z" fill="#B0BEC5" stroke="#78909C" strokeWidth="0.8" />
      <path d="M30 2 L40 12" stroke="#546E7A" strokeWidth="0.8" />

      {/* Blue Header Section */}
      <rect x="13" y="7" width="14" height="3" rx="0.5" fill="#1976D2" />
      
      {/* Text lines */}
      <line x1="13" y1="14" x2="35" y2="14" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="18" x2="35" y2="18" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="22" x2="30" y2="22" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="26" x2="35" y2="26" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="30" x2="25" y2="30" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="34" x2="22" y2="34" stroke="#78909C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Red Certificate Ribbon Seal */}
      <g>
        {/* Ribbon tails */}
        <path d="M30 36 L27 45 L31 43 L34 46 L34 38 Z" fill="url(#xp-ribbon)" />
        <path d="M36 36 L39 46 L36 43 L33 45 L33 38 Z" fill="url(#xp-ribbon)" />
        {/* Gold Seal Center */}
        <circle cx="33" cy="35" r="5" fill="url(#xp-seal-gold)" stroke="#5C3600" strokeWidth="0.8" />
        <circle cx="33" cy="35" r="3.5" stroke="#FFE785" strokeWidth="0.6" strokeDasharray="1 1" />
      </g>
    </svg>
  ),

  // 6. CONTACT — Classic Windows XP "Outlook Express / Messenger"
  contact: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-envelope" x1="4" y1="12" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#EDF4FC" />
          <stop offset="100%" stopColor="#BED6F5" />
        </linearGradient>
        <linearGradient id="xp-env-flap" x1="4" y1="12" x2="44" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D2E3F7" />
        </linearGradient>
        <linearGradient id="xp-mail-stamp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF4B4B" />
          <stop offset="100%" stopColor="#B30000" />
        </linearGradient>
      </defs>

      {/* Envelope Back Body */}
      <rect x="4" y="13" width="40" height="26" rx="2.5" fill="url(#xp-envelope)" stroke="#5B87BD" strokeWidth="1.2" />

      {/* Envelope Fold Seams */}
      <path d="M4 38 L19 24 M44 38 L29 24" stroke="#8CAFD8" strokeWidth="1" strokeLinecap="round" />

      {/* Open/Closed Flap */}
      <path d="M4 14 L24 28 L44 14" fill="url(#xp-env-flap)" stroke="#4A7BB7" strokeWidth="1" strokeLinejoin="round" />
      <path d="M5 14.5 L24 27 L43 14.5" stroke="#FFFFFF" strokeWidth="0.8" />

      {/* Stamp with Postmark */}
      <g transform="translate(31, 15)">
        <rect width="8" height="9" rx="0.8" fill="url(#xp-mail-stamp)" stroke="#7A0000" strokeWidth="0.5" />
        <circle cx="4" cy="4.5" r="2.2" fill="#FFE6E6" opacity="0.8" />
        <path d="M-6 2 C-4 1, -2 3, 0 2 M-6 5 C-4 4, -2 6, 0 5" stroke="#333333" strokeWidth="0.6" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* XP Globe / Butterfly Emblem */}
      <circle cx="14" cy="27" r="5.5" fill="#FFC83B" stroke="#996300" strokeWidth="0.6" />
      <path d="M12 24 C14 22 17 25 15 28 C13 28 11 26 12 24 Z" fill="#0055EA" />
      <path d="M16 26 C18 25 19 28 17 30 C15 30 14 28 16 26 Z" fill="#43A047" />
    </svg>
  ),

  // 7. TERMINAL — Windows XP Command Prompt Console
  terminal: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-cmd-title" x1="4" y1="7" x2="44" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0058E6" />
          <stop offset="50%" stopColor="#084AC9" />
          <stop offset="100%" stopColor="#003DB3" />
        </linearGradient>
        <linearGradient id="xp-cmd-body" x1="4" y1="15" x2="44" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E232A" />
          <stop offset="100%" stopColor="#0A0C0E" />
        </linearGradient>
      </defs>

      {/* Console Window Outer Frame */}
      <rect x="3" y="6" width="42" height="36" rx="2.5" fill="url(#xp-cmd-body)" stroke="#003399" strokeWidth="1.2" />

      {/* XP Blue Title Bar */}
      <path d="M4 8 C4 7 5 6 6.5 6 L41.5 6 C43 6 44 7 44 8 L44 14 L4 14 Z" fill="url(#xp-cmd-title)" />
      
      {/* Title text */}
      <text x="7" y="12" fill="#FFFFFF" fontSize="6" fontWeight="bold" fontFamily="monospace">C:\_</text>

      {/* Title Bar Mini Buttons */}
      <rect x="33" y="8" width="3" height="3" rx="0.5" fill="#D4D0C8" />
      <rect x="37" y="8" width="3" height="3" rx="0.5" fill="#D4D0C8" />
      <rect x="40" y="8" width="3" height="3" rx="0.5" fill="#D9383A" />

      {/* Inner Black Screen */}
      <rect x="5.5" y="16" width="37" height="24" rx="1" fill="#000000" stroke="#333333" strokeWidth="0.8" />

      {/* Green Command Prompts */}
      <text x="8" y="24" fill="#33FF33" fontSize="7" fontWeight="bold" fontFamily="monospace">C:\XP&gt;_</text>
      <text x="8" y="31" fill="#FFFFFF" fontSize="5.5" fontFamily="monospace" opacity="0.8">dir /w</text>
      <line x1="8" y1="36" x2="20" y2="36" stroke="#33FF33" strokeWidth="1.2" strokeLinecap="square" />
    </svg>
  ),

  // 8. PLAYGROUND — Classic Windows XP Games / Joystick & Pinball
  playground: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-joy-base" x1="8" y1="24" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECE9D8" />
          <stop offset="50%" stopColor="#C4C0B2" />
          <stop offset="100%" stopColor="#7A7668" />
        </linearGradient>
        <linearGradient id="xp-red-ball" x1="18" y1="4" x2="30" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="40%" stopColor="#E51919" />
          <stop offset="85%" stopColor="#990000" />
          <stop offset="100%" stopColor="#4A0000" />
        </linearGradient>
        <linearGradient id="xp-chrome-stick" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#90A4AE" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#455A64" />
        </linearGradient>
      </defs>

      {/* Controller Base */}
      <path d="M8 26 C8 23 11 22 14 22 L34 22 C37 22 40 23 40 26 L43 40 C43 42 41 44 38 44 L10 44 C7 44 5 42 5 40 Z" fill="url(#xp-joy-base)" stroke="#525046" strokeWidth="1.2" />
      <path d="M8 24 L40 24" stroke="#FFFFFF" strokeWidth="0.8" />

      {/* Chrome Shaft */}
      <rect x="22" y="14" width="4" height="12" rx="1" fill="url(#xp-chrome-stick)" stroke="#37474F" strokeWidth="0.5" />
      <ellipse cx="24" cy="25" rx="6" ry="2.5" fill="#333333" />

      {/* Red Joystick Ball */}
      <circle cx="24" cy="11" r="7.5" fill="url(#xp-red-ball)" stroke="#5E0000" strokeWidth="0.8" />
      <ellipse cx="21.5" cy="8" rx="2.5" ry="1.5" fill="#FFFFFF" opacity="0.85" transform="rotate(-30 21.5 8)" />

      {/* Arcade Buttons */}
      <circle cx="13" cy="33" r="3.2" fill="#0055EA" stroke="#00297A" strokeWidth="0.6" />
      <circle cx="12" cy="32" r="1.2" fill="#80B4FF" />

      <circle cx="35" cy="33" r="3.2" fill="#E51919" stroke="#7A0000" strokeWidth="0.6" />
      <circle cx="34" cy="32" r="1.2" fill="#FFA3A3" />

      <circle cx="31" cy="38" r="2.5" fill="#F5B800" stroke="#7A5000" strokeWidth="0.6" />
      <circle cx="17" cy="38" r="2.5" fill="#43A047" stroke="#1B5E20" strokeWidth="0.6" />
    </svg>
  ),

  // 9. SETTINGS — Classic Windows XP Control Panel & Gear
  settings: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-gear-silver" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#B0BEC5" />
          <stop offset="75%" stopColor="#546E7A" />
          <stop offset="100%" stopColor="#263238" />
        </linearGradient>
        <linearGradient id="xp-cp-screen" x1="4" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3C7DD9" />
          <stop offset="50%" stopColor="#1251B5" />
          <stop offset="100%" stopColor="#052E7A" />
        </linearGradient>
      </defs>

      {/* Blue Control Panel Box */}
      <rect x="4" y="6" width="40" height="36" rx="4" fill="url(#xp-cp-screen)" stroke="#80B4F8" strokeWidth="1.2" />
      <path d="M6 16 C12 9 36 9 42 16 C36 11 12 11 6 16 Z" fill="#FFFFFF" opacity="0.4" />

      {/* Chrome XP Gear */}
      <g transform="translate(24, 24)">
        <path
          d="M-3 -13 L3 -13 L4 -9 L8 -7 L12 -10 L15 -7 L13 -3 L14 2 L18 4 L17 8 L13 8 L11 12 L14 16 L11 18 L7 15 L3 16 L2 20 L-2 20 L-3 16 L-7 15 L-11 18 L-14 16 L-11 12 L-13 8 L-17 8 L-18 4 L-14 2 L-13 -3 L-15 -7 L-12 -10 L-8 -7 L-4 -9 Z"
          fill="url(#xp-gear-silver)"
          stroke="#1C272C"
          strokeWidth="0.8"
        />
        <circle cx="0" cy="2" r="5" fill="url(#xp-cp-screen)" stroke="#1C272C" strokeWidth="0.8" />
        <circle cx="0" cy="2" r="2.5" fill="#FFE082" />
      </g>
    </svg>
  ),

  // 10. CLIPPY ASSISTANT — Classic Paperclip
  clippy: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-clip-wire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#CFD8DC" />
          <stop offset="80%" stopColor="#78909C" />
          <stop offset="100%" stopColor="#37474F" />
        </linearGradient>
      </defs>
      {/* Animated Paperclip Wire */}
      <path
        d="M28 14 L18 26 C15 30 15 36 19 40 C23 44 29 44 33 40 L40 32 C43 28 43 22 39 18 C35 14 29 14 25 18 L17 26 C15 28 15 32 17 34 C19 36 23 36 25 34 L31 28"
        stroke="url(#xp-clip-wire)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Googly Eyes */}
      <circle cx="21" cy="20" r="3.5" fill="#FFFFFF" stroke="#333333" strokeWidth="1" />
      <circle cx="21.5" cy="20.5" r="1.5" fill="#000000" />
      <circle cx="28" cy="18" r="3.5" fill="#FFFFFF" stroke="#333333" strokeWidth="1" />
      <circle cx="28.5" cy="18.5" r="1.5" fill="#000000" />
      {/* Eyebrows */}
      <path d="M18 16 C20 14 23 15 24 16" stroke="#000000" strokeWidth="1" strokeLinecap="round" />
      <path d="M26 14 C28 12 31 13 32 14" stroke="#000000" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ),

  // 11. LEGACY MODE — Retro Nokia Phone
  legacy: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Phone Shell */}
      <rect x="13" y="4" width="22" height="40" rx="6" fill="#4B6B94" stroke="#1D2E42" strokeWidth="1.5" />
      {/* Earpiece */}
      <line x1="20" y1="8" x2="28" y2="8" stroke="#1D2E42" strokeWidth="1.5" strokeLinecap="round" />
      {/* Green LCD Screen */}
      <rect x="16" y="12" width="16" height="13" rx="2" fill="#9EBB88" stroke="#334422" strokeWidth="1" />
      <text x="18" y="21" fill="#112211" fontSize="6" fontWeight="bold" fontFamily="monospace">XP</text>
      {/* Keypad Buttons */}
      <rect x="17" y="28" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="22.5" y="28" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="28" y="28" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="17" y="32" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="22.5" y="32" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="28" y="32" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="17" y="36" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="22.5" y="36" width="3" height="2" rx="0.5" fill="#D4D0C8" />
      <rect x="28" y="36" width="3" height="2" rx="0.5" fill="#D4D0C8" />
    </svg>
  ),

  // 12. LOCK — Golden Brass Padlock
  lock: ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xp-lock-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2A1" />
          <stop offset="50%" stopColor="#F5B800" />
          <stop offset="100%" stopColor="#8A5200" />
        </linearGradient>
      </defs>
      {/* Shackle */}
      <path d="M16 20 L16 13 C16 8.5 19.5 5 24 5 C28.5 5 32 8.5 32 13 L32 20" stroke="#78909C" strokeWidth="4" strokeLinecap="round" />
      {/* Body */}
      <rect x="10" y="19" width="28" height="24" rx="4" fill="url(#xp-lock-gold)" stroke="#5C3600" strokeWidth="1.2" />
      {/* Keyhole */}
      <circle cx="24" cy="29" r="3" fill="#2E1700" />
      <path d="M22.5 29 L25.5 29 L26.5 36 L21.5 36 Z" fill="#2E1700" />
    </svg>
  ),
};
