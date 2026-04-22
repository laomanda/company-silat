import PageWrapper from "../components/layout/PageWrapper";
import SEO from "../components/common/SEO";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motionVariants";

export default function PenulisJalurIlmu() {
  return (
    <PageWrapper>
      <SEO title="Penulis & Jalur Ilmu" />
      
      {/* Header */}
      <section className="bg-silat-brown pt-32 pb-24 text-center px-6">
        <motion.h1 
          variants={fadeUp} initial="hidden" animate="visible"
          className="font-heading text-5xl md:text-7xl text-silat-cream mb-6"
        >
          Penulis & Jalur Ilmu
        </motion.h1>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="w-24 h-1 bg-silat-gold mx-auto" />
      </section>

      {/* Content Container */}
      <section className="py-24 bg-silat-cream min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12">
          <div className="aspect-[3/4] bg-silat-bg border border-silat-brown/10 flex items-center justify-center">
            <span className="font-heading text-silat-brown/40">Author Photo</span>
          </div>
          <div className="prose prose-lg prose-headings:font-heading prose-headings:text-silat-brown text-silat-charcoal/80">
            <h3>Biografi Penulis</h3>
            <p>Konten halaman Penulis & Jalur Ilmu akan segera hadir. Termasuk silsilah sanad keilmuan sang penulis, guru-guru terdahulu, dan rekam jejak riset.</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
