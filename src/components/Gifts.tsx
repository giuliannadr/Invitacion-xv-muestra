import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Gift } from 'lucide-react';

const CBU   = '0000003100123456789012';
const ALIAS = 'valentina.xv.festejo';

const CopyButton = ({ text, id }: { text: string; id: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className="flex items-center gap-2 px-4 py-2 rounded-lg font-sans font-medium text-[11px] uppercase tracking-wider transition-all duration-300"
      style={{
        background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(201,168,76,0.1)',
        border: `1px solid ${copied ? 'rgba(34,197,94,0.4)' : 'rgba(201,168,76,0.3)'}`,
        color: copied ? '#22c55e' : 'var(--color-gold)',
      }}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? '¡Copiado!' : 'Copiar'}
    </button>
  );
};

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay } },
});

const Gifts = () => (
  <section className="section-pad" style={{ background: 'var(--color-surface)' }}>
    <div className="max-w-xl mx-auto">

      {/* Header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp()}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5"
             style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)' }}>
          <Gift className="w-6 h-6" style={{ color: 'var(--color-gold)' }} />
        </div>
        <h2 className="font-display italic font-light text-white mb-3"
            style={{ fontSize: 'clamp(1.8rem, 6vw, 3rem)' }}>
          El mejor regalo es tu presencia
        </h2>
        <p className="font-sans text-[13px] leading-relaxed max-w-sm mx-auto"
           style={{ color: 'var(--color-muted)' }}>
          Pero si querés ayudarme con el viaje de egresadas o mi primer auto...
          ¡me ponés más que feliz! 💛
        </p>
      </motion.div>

      {/* Card CBU */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp(0.1)}
        className="card p-7 md:p-8"
        style={{ borderColor: 'rgba(201,168,76,0.2)' }}
      >
        {/* Alias */}
        <div className="mb-6 pb-6" style={{ borderBottom: '1px solid var(--color-border)' }}>
          <p className="field-label mb-3">Alias</p>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Cambiado a Sans para look técnico y limpio */}
            <p className="font-sans font-medium text-white text-xl tracking-wide">{ALIAS}</p>
            <CopyButton text={ALIAS} id="copy-alias" />
          </div>
        </div>

        {/* CBU */}
        <div className="mb-6 pb-6" style={{ borderBottom: '1px solid var(--color-border)' }}>
          <p className="field-label mb-3">CBU</p>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="font-sans font-light text-white tracking-[0.1em]"
               style={{ fontSize: '15px' }}>
              {CBU}
            </p>
            <CopyButton text={CBU} id="copy-cbu" />
          </div>
        </div>

        {/* Banco */}
        <div>
          <p className="field-label mb-1">Banco</p>
          <p className="font-sans text-[14px]" style={{ color: 'var(--color-muted)' }}>
            Banco Galicia · Cuenta en pesos · Valentina García
          </p>
        </div>

        {/* Nota al pie */}
        <div className="mt-7 pt-6 flex items-start gap-3"
             style={{ borderTop: '1px solid var(--color-border)' }}>
          <span className="text-xl">✨</span>
          <p className="font-sans text-[12px] leading-relaxed"
             style={{ color: 'var(--color-muted)' }}>
            No es obligatorio. De verdad, con que vengas a festejar conmigo ya tengo todo.
            ¡Gracias por el cariño!
          </p>
        </div>
      </motion.div>

    </div>
  </section>
);

export default Gifts;
