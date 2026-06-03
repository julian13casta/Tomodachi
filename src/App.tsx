import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-blanco-contraste">
      <Header />
      <Hero />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
