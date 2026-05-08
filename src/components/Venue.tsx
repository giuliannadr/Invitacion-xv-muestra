import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Venue = () => (
  <section className="section-pad" style={{ background: 'var(--color-ink)' }}>
    <div className="max-w-4xl mx-auto">

      {/* Header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-4">La Ubicación</p>
        <h2 className="font-display italic font-light text-white mb-3"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 4.2rem)' }}>
          El Salón
        </h2>
        <div className="divider-gold mx-auto" />
      </motion.div>

      {/* Card principal Gourmet */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp}
        className="card overflow-hidden bg-[#0a0a14] border-white/5 shadow-2xl"
      >
        {/* Mapa con Overlay Dark para estilo Gourmet */}
        <div className="w-full h-[300px] md:h-[400px] relative">
          <iframe
            title="Ubicación del salón"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.45398918231!2d-58.39162982425969!3d-34.59021677343249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca9789f2157b%3A0x6e9f65e236594d21!2sAv.%20del%20Libertador%201450%2C%20C1113%20Cdad.%20Aut%C3%B3noma%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1715110000000!5m2!1ses!2sar"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
            allowFullScreen
            loading="lazy"
          />
          <div className="absolute inset-0 pointer-events-none" 
               style={{ background: 'linear-gradient(to top, #0a0a14 0%, transparent 15%)' }} />
        </div>

        {/* Info Detail */}
        <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                 style={{ background: 'rgba(233,30,140,0.1)', border: '1px solid rgba(233,30,140,0.2)' }}>
              <MapPin className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            </div>
            <h3 className="font-display italic text-white text-3xl mb-2">Salón Los Jardines</h3>
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] mb-1" style={{ color: 'var(--color-gold)' }}>
              Av. del Libertador 1450, CABA
            </p>
            <p className="font-sans text-sm" style={{ color: 'var(--color-muted)' }}>
              Una noche inolvidable en el corazón de la ciudad.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Av.+del+Libertador+1450+CABA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Navigation className="w-4 h-4" />
              Cómo llegar
            </a>
            <a
              href="https://maps.google.com/?q=Av.+del+Libertador+1450+CABA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <ExternalLink className="w-4 h-4" />
              Ver en Google Maps
            </a>
          </div>
        </div>
      </motion.div>

    </div>
  </section>
);

export default Venue;
