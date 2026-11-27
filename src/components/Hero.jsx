/* ============================================================
   Hero — Logo, Arabic greeting, headline, supporting text
   ============================================================ */
import { motion } from 'framer-motion';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function Hero() {
  return (
    <section className="hero" aria-label="Welcome section">
      {/* Decorative top divider */}
      <motion.div className="hero__divider-top" {...fadeUp(0.1)}>
        <span className="hero__divider-line" />
        <span className="hero__divider-diamond" />
        <span className="hero__divider-line" />
      </motion.div>

      {/* Logo */}
      <motion.div className="hero__logo-wrap" {...fadeUp(0.2)}>
        <img
          src="/logoImage.png"
          alt="VIP Navette Service — Safety & Luxury"
          className="hero__logo"
          width="380"
          height="auto"
        />
      </motion.div>

      {/* Arabic welcome */}
      <motion.p className="hero__arabic-welcome" {...fadeUp(0.4)}>
        مرحباً بكم في موقعنا
      </motion.p>

      {/* Main headline */}
      <motion.h1 className="hero__headline" {...fadeUp(0.55)}>
        We're <span className="hero__headline-gold">Coming Soon!</span>
      </motion.h1>

      {/* English supporting text */}
      <motion.p className="hero__text" {...fadeUp(0.7)}>
        We are working hard to bring you an exceptional digital experience.
        <br />
        Something amazing is coming your way. Stay tuned!
      </motion.p>

      {/* Arabic supporting text */}
      <motion.p className="hero__arabic-text" {...fadeUp(0.85)}>
        نعمل حالياً على تجهيز موقعنا الإلكتروني لنقدم لكم تجربة مميزة.
        <br />
        ترقبوا انطلاقتنا قريباً!
      </motion.p>

      {/* Decorative bottom divider */}
      <motion.div className="hero__divider-bottom" {...fadeUp(0.95)}>
        <span className="hero__divider-line" />
        <span className="hero__divider-diamond" />
        <span className="hero__divider-line" />
      </motion.div>
    </section>
  );
}

export default Hero;
