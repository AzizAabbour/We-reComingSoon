import { motion } from 'framer-motion';
import Hero from './components/Hero';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import './App.css';

function App() {
  return (
    <div className="app">
      <BackgroundEffects />

      <motion.main
        className="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Hero />
        <Footer />
      </motion.main>
    </div>
  );
}

export default App;
