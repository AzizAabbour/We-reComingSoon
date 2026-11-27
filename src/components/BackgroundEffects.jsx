/* ============================================================
   BackgroundEffects — ambient gold orbs & grain overlay
   ============================================================ */
import './BackgroundEffects.css';

function BackgroundEffects() {
  return (
    <div className="bg-effects" aria-hidden="true">
      {/* Top-left gold glow */}
      <div className="bg-orb bg-orb--tl" />
      {/* Bottom-right gold glow */}
      <div className="bg-orb bg-orb--br" />
      {/* Center subtle glow */}
      <div className="bg-orb bg-orb--center" />
      {/* Decorative gold line */}
      <div className="bg-line" />
      {/* Subtle noise/grain overlay */}
      <div className="bg-grain" />
    </div>
  );
}

export default BackgroundEffects;
