import Hero from './components/Hero';
import Venue from './components/Venue';
import Timing from './components/Timing';
import DressCode from './components/DressCode';
import Playlist from './components/Playlist';
import Gifts from './components/Gifts';
import Anketa from './components/Anketa';
import Contacts from './components/Contacts';

function App() {
  return (
    <main className="min-h-screen bg-ink w-full font-sans text-light overflow-x-hidden relative">
      <Hero />
      
      {/* Intro Editorial */}
      <section className="section-pad text-center bg-ink">
        <div className="max-w-2xl mx-auto">
          <p className="font-display italic text-2xl md:text-4xl text-white mb-6 leading-relaxed">
            "Hay momentos que se guardan en el corazón para siempre, y quiero que seas parte de este comienzo mágico."
          </p>
          <div className="divider-gold mx-auto" />
        </div>
      </section>

      <Venue />
      <Timing />
      <DressCode />
      <Playlist />
      <Gifts />
      <Anketa />
      <Contacts />
    </main>
  );
}

export default App;
