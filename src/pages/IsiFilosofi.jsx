import PageWrapper from "../components/layout/PageWrapper";
import SEO from "../components/common/SEO";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motionVariants";

export default function IsiFilosofi() {
  return (
    <PageWrapper>
      <SEO title="Isi & Filosofi" />
      
      {/* Header */}
      <section className="bg-silat-charcoal pt-32 pb-24 text-center px-6 border-b-8 border-silat-copper relative overflow-hidden">
        <div className="absolute inset-0 bg-silat-bg/5 mix-blend-overlay" />
        <motion.h1 
          variants={fadeUp} initial="hidden" animate="visible"
          className="relative z-10 font-heading text-5xl md:text-7xl text-silat-cream mb-6"
        >
          Isi & Filosofi
        </motion.h1>
      </section>

      {/* Content Container */}
      <section className="py-24 bg-silat-bg min-h-[50vh]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xl text-silat-charcoal/80 font-light leading-relaxed">
            Halaman ini nantinya akan mengupas lebih dalam kurikulum isi buku, membeberkan secara ringkas sistem nilai luhur yang ditanamkan dalam kitab ini.
          </p>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {[1, 2, 3, 4].map(num => (
              <div key={num} className="p-8 bg-silat-cream border border-silat-brown/5">
                <h4 className="font-heading text-2xl text-silat-brown mb-2">Nilai {num}</h4>
                <p className="text-silat-charcoal/70">Deskripsi filosofis singkat bagian ini.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
