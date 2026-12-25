import React from 'react';

// Felicitación navideña de Bodipo Business en la portada: flyer + carta a los clientes.
// En PC van uno al lado del otro; en móvil la carta va debajo del flyer.
const FelicitacionNavidad: React.FC = () => (
  <section id="felicitacion-navidad" aria-label="Feliz Navidad y próspero año 2027" className="w-full bg-[#0E2A3B] px-5 pb-12 pt-4 sm:px-8 lg:px-16 lg:pb-16 xl:px-24">
    <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[minmax(0,460px)_1fr] lg:gap-12">
      <img
        src="/navidad/felicitacion-1080.jpg"
        srcSet="/navidad/felicitacion-720.jpg 720w, /navidad/felicitacion-1080.jpg 1080w"
        sizes="(min-width: 768px) 460px, 100vw"
        width={1080}
        height={1350}
        loading="lazy"
        decoding="async"
        alt="Feliz Navidad y próspero año 2027. El equipo de Bodipo Business: España, Malabo y Bata."
        className="mx-auto block h-auto w-full max-w-[460px] rounded-xl shadow-[0_18px_50px_rgba(0,0,0,.35)]"
      />
      <article className="rounded-xl border border-[#c9a65a]/50 bg-[#FBF8F1] p-6 text-[#0E2A3B] shadow-[0_18px_50px_rgba(0,0,0,.25)] sm:p-8">
        <p className="text-xs font-black uppercase tracking-[.24em] text-[#a8853a]">Feliz Navidad · Próspero 2027</p>
        <p className="mt-5 font-bold">Estimados clientes y amigos:</p>
        <p className="mt-4 leading-relaxed text-[#36515C]">
          En estas fechas tan especiales queremos darles las gracias por la confianza que han depositado en Bodipo Business durante este año. Detrás de cada paquete hay una familia, un regalo y un pedacito de hogar, y para nosotros es un orgullo hacerlo llegar.
        </p>
        <p className="mt-4 leading-relaxed text-[#36515C]">
          Les deseamos una feliz Navidad junto a los suyos y un próspero 2027, lleno de salud, alegría y buenos reencuentros. El próximo año seguiremos uniendo familias entre España y Guinea Ecuatorial.
        </p>
        <p className="mt-6 text-[#36515C]">Con cariño,</p>
        <p className="mt-1 font-display text-2xl font-bold uppercase text-[#0E2A3B]">El equipo de Bodipo Business</p>
        <p className="mt-1 text-xs font-black uppercase tracking-[.24em] text-[#1E5A5E]">Cada envío cuenta</p>
      </article>
    </div>
  </section>
);

export default FelicitacionNavidad;
