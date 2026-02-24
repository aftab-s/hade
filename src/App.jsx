import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import Lookbook from './components/Lookbook';
import Waitlist from './components/Waitlist';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <Lookbook />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}

export default App;
