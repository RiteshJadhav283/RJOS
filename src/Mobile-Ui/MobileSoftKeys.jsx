import { Home, ChevronLeft, Menu as MenuIcon } from 'lucide-react';

export default function MobileSoftKeys({
  leftLabel = "Menu",
  rightLabel = "Select",
  onLeftClick,
  onRightClick,
  onHomeClick,
}) {
  return (
    <nav className="mobile-soft-keys-bar">
      {/* Left Soft Key */}
      <button className="soft-key-btn" onClick={onLeftClick} type="button">
        <MenuIcon size={13} strokeWidth={2.5} />
        <span>{leftLabel}</span>
      </button>

      {/* Center Home Pill */}
      <button 
        className="soft-key-home-pill" 
        onClick={onHomeClick} 
        title="Home Screen"
        type="button"
      >
        <Home size={15} strokeWidth={2.4} />
      </button>

      {/* Right Soft Key */}
      <button className="soft-key-btn" onClick={onRightClick} type="button">
        {rightLabel === "Back" && <ChevronLeft size={13} strokeWidth={2.5} />}
        <span>{rightLabel}</span>
      </button>
    </nav>
  );
}
