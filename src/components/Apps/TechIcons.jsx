// Crisp SVG Tech Icons for Skills Window
export function TechIcon({ name, className = "tech-svg-icon" }) {
  const n = (name || "").toLowerCase();

  // React
  if (n.includes("react")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(30 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(90 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(150 12 12)"/>
        <circle cx="12" cy="12" r="2" fill="#00d8ff"/>
      </svg>
    );
  }

  // Next.js
  if (n.includes("next")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="11" fill="#000000"/>
        <path d="M15.5 8h2v8h-2z" fill="#ffffff"/>
        <path d="M8.5 8h2l5 7.5V8h1.5v8h-2l-5-7.5V16H8.5V8z" fill="#ffffff"/>
      </svg>
    );
  }

  // TypeScript
  if (n.includes("typescript")) {
    return (
      <svg className={className} viewBox="0 0 24 24">
        <rect width="24" height="24" rx="3" fill="#3178C6"/>
        <path d="M4 8.5h6V10H7.8v6H6.2v-6H4V8.5zm7.2 5.3c.5.4 1.1.7 1.9.7.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1-1.3-.4-2-.9-2-2 0-1.2 1-2 2.5-2 .9 0 1.6.3 2.1.6l-.5 1.3c-.4-.3-.9-.5-1.6-.5-.7 0-1.1.3-1.1.7 0 .4.4.6 1.3.9 1.4.5 2.1 1 2.1 2.1 0 1.3-1 2.1-2.7 2.1-1.1 0-1.9-.3-2.5-.8l.7-1.3z" fill="#ffffff"/>
      </svg>
    );
  }

  // JavaScript
  if (n.includes("javascript") || n.includes("js")) {
    return (
      <svg className={className} viewBox="0 0 24 24">
        <rect width="24" height="24" rx="3" fill="#F7DF1E"/>
        <path d="M7 17.5c.8.5 1.7.8 2.6.8 1.4 0 2.2-.7 2.2-1.9v-5.9H10.1v5.8c0 .6-.3.9-.8.9-.4 0-.8-.1-1.1-.3l-1.2.7zm7.5-.2c.8.6 1.8 1 2.9 1 1.7 0 2.7-.8 2.7-2.1 0-1.3-.8-1.9-2.2-2.4-1-.4-1.5-.7-1.5-1.2 0-.5.4-.8 1.1-.8.7 0 1.3.2 1.8.5l.6-1.3c-.6-.4-1.4-.6-2.4-.6-1.6 0-2.6.9-2.6 2.1 0 1.2.8 1.8 2.1 2.3 1 .4 1.6.7 1.6 1.3 0 .6-.5.9-1.3.9-.8 0-1.6-.3-2.1-.7l-.7 1.4z" fill="#000000"/>
      </svg>
    );
  }

  // HTML5
  if (n.includes("html")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M3 2l1.8 19 7.2 2 7.2-2L21 2H3z" fill="#E34F26"/>
        <path d="M12 3.8v17.3l5.6-1.5 1.5-15.8H12z" fill="#EF652A"/>
        <path d="M12 7.6H7.8l.3 3.3H12v-3.3zm0 6.6l-.1.1-2.2-.6-.1-1.6H7.8l.3 3.7 3.9 1.1v-2.7z" fill="#EBEBEB"/>
        <path d="M12 7.6v3.3h3.8l-.3 3.3-3.5 1v2.7l5.6-1.5.5-5.5.3-3.3H12z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // CSS3
  if (n.includes("css")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M3 2l1.8 19 7.2 2 7.2-2L21 2H3z" fill="#1572B6"/>
        <path d="M12 3.8v17.3l5.6-1.5 1.5-15.8H12z" fill="#33A9DC"/>
        <path d="M12 7.6H7.8l.3 3.3H12v-3.3zm0 6.6l-.1.1-2.2-.6-.1-1.6H7.8l.3 3.7 3.9 1.1v-2.7z" fill="#EBEBEB"/>
        <path d="M12 7.6v3.3h3.8l-.3 3.3-3.5 1v2.7l5.6-1.5.5-5.5.3-3.3H12z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Tailwind
  if (n.includes("tailwind")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#06B6D4">
        <path d="M12 6c-2.4 0-3.9 1.2-4.5 3.6 1-.9 2.1-1.2 3.3-.9.7.2 1.2.7 1.7 1.3 1 1 2.2 2.2 4.5 2.2 2.4 0 3.9-1.2 4.5-3.6-1 .9-2.1 1.2-3.3.9-.7-.2-1.2-.7-1.7-1.3C15.5 7.2 14.3 6 12 6zm-7 6c-2.4 0-3.9 1.2-4.5 3.6 1-.9 2.1-1.2 3.3-.9.7.2 1.2.7 1.7 1.3 1 1 2.2 2.2 4.5 2.2 2.4 0 3.9-1.2 4.5-3.6-1 .9-2.1 1.2-3.3.9-.7-.2-1.2-.7-1.7-1.3-1-1-2.2-2.2-4.5-2.2z"/>
      </svg>
    );
  }

  // Redux
  if (n.includes("redux")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#764ABC">
        <path d="M16.5 4.5c-1.3 0-2.4.6-3 1.5-.6-.9-1.7-1.5-3-1.5-2 0-3.5 1.6-3.5 3.5 0 .5.1.9.3 1.3-1.4.8-2.3 2.3-2.3 4.2 0 2.5 2 4.5 4.5 4.5 1.3 0 2.4-.6 3-1.5.6.9 1.7 1.5 3 1.5 2 0 3.5-1.6 3.5-3.5 0-.5-.1-.9-.3-1.3 1.4-.8 2.3-2.3 2.3-4.2 0-2.5-2-4.5-4.5-4.5zm-6 9.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5zm6-5c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5z"/>
      </svg>
    );
  }

  // Vite
  if (n.includes("vite")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M21.5 3.5l-9.2 17L3 3.5h18.5z" fill="url(#vite-grad)"/>
        <path d="M14.5 3.5l-5 9.5 2.5 1-4.5 7.5L18 9.5l-3-1 2.5-5h-3z" fill="#FFD62E"/>
        <defs>
          <linearGradient id="vite-grad" x1="3" y1="3.5" x2="21.5" y2="20.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#41D1FF"/>
            <stop offset="1" stopColor="#BD34FE"/>
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Node.js
  if (n.includes("node")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#339933">
        <path d="M12 2l9.5 5.5v11L12 24l-9.5-5.5v-11L12 2zm0 2.3L4.5 8.7v8.6l7.5 4.4 7.5-4.4V8.7L12 4.3z"/>
        <path d="M12 7.5l5 3v5.5l-5 3-5-3v-5.5l5-3z" fill="#68A063"/>
      </svg>
    );
  }

  // Express
  if (n.includes("express")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <rect width="24" height="24" rx="3" fill="#222"/>
        <text x="3" y="16" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="sans-serif">ex</text>
      </svg>
    );
  }

  // Python
  if (n.includes("python")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M11.9 2C6.8 2 7.1 4.2 7.1 4.2l.01 2.3h4.9v.7H5.2S2 6.8 2 12c0 5.1 2.8 5 2.8 5h1.7v-2.4s-.1-2.8 2.8-2.8h4.8s2.7.1 2.7-2.6V4.6S17 2 11.9 2zm-2.4 1.5c.5 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .5-1 1-1z" fill="#3776AB"/>
        <path d="M12.1 22c5.1 0 4.8-2.2 4.8-2.2l-.01-2.3H12v-.7h6.8s3.2.4 3.2-4.8c0-5.1-2.8-5-2.8-5h-1.7v2.4s.1 2.8-2.8 2.8H9.9s-2.7-.1-2.7 2.6v4.6s-.2 2.6 4.9 2.6zm2.4-1.5c-.5 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.5 1-1 1z" fill="#FFD43B"/>
      </svg>
    );
  }

  // C / C++
  if (n.includes("c++") || n.includes("c / c++") || n.includes("c/c++")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#00599C">
        <path d="M11.5 3.5L3 8.4v9.8l8.5 4.9 8.5-4.9V8.4L11.5 3.5zm-1.8 13.8c-2.9 0-4.8-1.9-4.8-4.7s1.9-4.7 4.8-4.7c1.7 0 2.9.7 3.7 1.8l-1.6 1.2c-.6-.7-1.2-1.1-2.1-1.1-1.7 0-2.8 1.2-2.8 2.8s1.1 2.8 2.8 2.8c.9 0 1.6-.4 2.1-1.1l1.6 1.2c-.8 1.1-2 1.8-3.7 1.8zm6.5-3.8h1.2v1.2H16.2v1.2h-1.2v-1.2h-1.2v-1.2h1.2v-1.2h1.2v1.2zm3.6 0h1.2v1.2h-1.2v1.2h-1.2v-1.2h-1.2v-1.2h1.2v-1.2h1.2v1.2z"/>
      </svg>
    );
  }

  // Java
  if (n.includes("java")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#EA2D2E">
        <path d="M8.5 17.5c2.5.3 5.5.3 7 0 1.2-.2 1.5-.9.5-1.2-2.3-.6-5-.5-7.5 0-1.1.2-1.2.9 0 1.2zm-1.2-2.7c3.3.4 7.2.3 9.4 0 1.5-.2 1.8-1.1.5-1.5-3-.8-6.7-.7-10.2 0-1.3.3-1.4 1.2.3 1.5zm11.5 4c-5.5 1.2-11.8 1.2-17.5 0-1.2-.3-.5-1.1.8-1.3 4.5-.7 11.5-.7 15.8 0 1.4.2 2.1 1 .9 1.3zM12 2c-.5 2-2.5 3.5-2.5 5.5 0 1.5 1 2.5 2.5 3.5.5-1.5 1.5-2.5 1.5-4C13.5 5 12.5 3.5 12 2z"/>
      </svg>
    );
  }

  // WebSockets / Socket.io
  if (n.includes("socket") || n.includes("websocket")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#010101">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5l-4.5-4.5h3.5V7h2v6h3.5L13 17.5z" fill="#00bcd4"/>
      </svg>
    );
  }

  // ESP32 / Embedded / Arduino
  if (n.includes("esp32") || n.includes("arduino") || n.includes("embedded") || n.includes("hardware") || n.includes("avr8js")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#00979D" stroke="#005F63" strokeWidth="1.5"/>
        <rect x="7" y="7" width="10" height="10" rx="1" fill="#1B1B1B"/>
        <circle cx="12" cy="12" r="2.5" fill="#E0E0E0"/>
        <path d="M1 8h3M1 12h3M1 16h3M20 8h3M20 12h3M20 16h3M8 1v3M12 1v3M16 1v3M8 20v3M12 20v3M16 20v3" stroke="#00979D" strokeWidth="1.5"/>
      </svg>
    );
  }

  // MongoDB
  if (n.includes("mongo")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2C12 2 6 8.5 6 14.5c0 3.3 2.7 6 6 7.5 3.3-1.5 6-4.2 6-7.5C18 8.5 12 2 12 2z" fill="#47A248"/>
        <path d="M12 2v20c.5-.2 1-.5 1.5-.9 2.5-1.5 4.5-3.8 4.5-6.6C18 8.5 12 2 12 2z" fill="#499D4A"/>
        <path d="M12 2v20c-.5-.2-1-.5-1.5-.9-2.5-1.5-4.5-3.8-4.5-6.6C6 8.5 12 2 12 2z" fill="#58AA58"/>
      </svg>
    );
  }

  // PostgreSQL
  if (n.includes("postgres")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#336791">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1 14.5h-2v-4h2v4zm0-6h-2V8h2v2.5z"/>
      </svg>
    );
  }

  // Redis
  if (n.includes("redis")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#DC382D">
        <path d="M2 12l10-5 10 5-10 5-10-5zm0-4l10-5 10 5-10 5-10-5zm0 8l10-5 10 5-10 5-10-5z"/>
      </svg>
    );
  }

  // Docker
  if (n.includes("docker")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#2496ED">
        <path d="M22.5 11.5c-.3-.2-1.3-.7-2.7-.4-.3-.8-.9-1.5-1.6-1.9l-.6-.4-.4.6c-.5.8-.6 1.8-.4 2.6-.9.5-2.5.6-3.8.3L12 12H2c0 4.5 3.5 8 8 8 5.5 0 9.8-3.5 10.5-8.5h2v0zm-14-3h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-6 3h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-6-6h2v2h-2V5.5zm3 0h2v2h-2V5.5z"/>
      </svg>
    );
  }

  // Git / GitHub
  if (n.includes("git")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#F05032">
        <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L8.7 4.7l2.8 2.8c.6-.2 1.4 0 1.9.5.5.5.7 1.3.5 1.9l2.7 2.7c.6-.2 1.4 0 1.9.5.7.7.7 1.9 0 2.6-.7.7-1.9.7-2.6 0-.6-.6-.7-1.5-.4-2.2L12.9 11v4.6c.2.2.3.4.3.7 0 1-.8 1.8-1.8 1.8s-1.8-.8-1.8-1.8c0-.7.4-1.3 1-1.6V9.9c-.6-.3-1-.9-1-1.6 0-.3.1-.5.2-.7L8 4.8 2.4 10.4c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.5c.6-.6.6-1.6 0-2.2v.6z"/>
      </svg>
    );
  }

  // Linux
  if (n.includes("linux")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#FCC624">
        <path d="M12 2C9.5 2 8 4 8 6.5c0 1.5.5 3 1.5 4-2 1-3.5 3-3.5 6 0 3 2 5.5 6 5.5s6-2.5 6-5.5c0-3-1.5-5-3.5-6 1-1 1.5-2.5 1.5-4C16 4 14.5 2 12 2z" fill="#000"/>
        <circle cx="10.5" cy="6" r="1" fill="#fff"/>
        <circle cx="13.5" cy="6" r="1" fill="#fff"/>
        <path d="M10.5 7.5c.5.5 2.5.5 3 0" stroke="#FCC624" strokeWidth="1.5"/>
      </svg>
    );
  }

  // AI / ML / Algorithms
  if (n.includes("ai") || n.includes("learning") || n.includes("algorithm") || n.includes("ocr")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#7C3AED" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="3" fill="#7C3AED"/>
        <path d="M12 3v6M12 15v6M3 12h6M15 12h6" stroke="#A78BFA" strokeWidth="1.5"/>
        <circle cx="12" cy="3" r="1.5" fill="#7C3AED"/>
        <circle cx="12" cy="21" r="1.5" fill="#7C3AED"/>
        <circle cx="3" cy="12" r="1.5" fill="#7C3AED"/>
        <circle cx="21" cy="12" r="1.5" fill="#7C3AED"/>
      </svg>
    );
  }

  // Default fallback code/gear icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}
