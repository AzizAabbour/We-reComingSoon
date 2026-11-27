/* ============================================================
   Footer — Minimal copyright footer
   ============================================================ */
import { motion } from 'framer-motion';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.8 }}
    >
      <div className="footer__divider" />
      <p className="footer__copy">
        &copy; {year} VIP Navette Service. All rights reserved.
      </p>
      <p className="footer__tagline">Safety &amp; Luxury</p>
    </motion.footer>
  );
}

export default Footer;
