import PageWrapper from "../components/layout/PageWrapper";
import SEO from "../components/common/SEO";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motionVariants";
import BookPreviewSection from "../components/sections/BookPreviewSection";

export default function Preview() {
  return (
    <PageWrapper>
      <SEO title="Preview Buku" />
      
      {/* Header */}
      <section className="bg-silat-bg pt-32 pb-16 text-center px-6">
        <motion.h1 
          variants={fadeUp} initial="hidden" animate="visible"
          className="font-heading text-5xl md:text-7xl text-silat-brown mb-6"
        >
          Preview Halaman
        </motion.h1>
        <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="text-silat-charcoal/70 max-w-lg mx-auto">
          Melihat lebih dekat kualitas cetakan, tata letak, dan detail ilustrasi di dalam buku Silat Klasik.
        </motion.p>
      </section>

      {/* Integrate the Carousel Component from Home */}
      <BookPreviewSection />

      <section className="pb-32 bg-silat-charcoal">
        <div className="max-w-5xl mx-auto px-6 py-20 bg-silat-brown text-center rounded-sm">
          <h2 className="font-heading text-4xl text-silat-cream mb-6">Tertarik dengan Edisi Cetak Terbatas?</h2>
          <a href="#" className="inline-block px-8 py-3 bg-silat-gold text-silat-charcoal tracking-widest font-medium uppercase text-sm hover:bg-silat-cream transition-colors">
            Pesan Via WhatsApp
          </a>
        </div>
      </section>

    </PageWrapper>
  );
}
