import PageWrapper from "../components/layout/PageWrapper";
import SEO from "../components/common/SEO";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motionVariants";

export default function TentangBuku() {
  return (
    <PageWrapper>
      <SEO title="Tentang Buku" />
      
      {/* Header */}
      <section className="bg-silat-charcoal pt-32 pb-24 text-center px-6">
        <motion.h1 
          variants={fadeUp} initial="hidden" animate="visible"
          className="font-heading text-5xl md:text-7xl text-silat-cream mb-6"
        >
          Tentang Buku
        </motion.h1>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="w-24 h-1 bg-silat-copper mx-auto" />
      </section>

      {/* Content Container */}
      <section className="py-24 bg-silat-bg min-h-[50vh]">
        <div className="max-w-3xl mx-auto px-6 prose prose-lg prose-headings:font-heading prose-headings:text-silat-brown text-silat-charcoal/80">
          <p className="lead text-xl">Konten halaman Tentang Buku akan segera hadir. Placeholder ini disiapkan sebagai wadah artikel atau paragraf panjang yang memaparkan latar belakang penyusunan buku Silat Klasik.</p>
          <div className="h-64 bg-silat-cream my-12 border border-silat-brown/10 flex items-center justify-center">
            <span className="font-heading text-silat-brown/40">Editorial Image Placeholder</span>
          </div>
          <p>Mencakup detail fisik, metode penulisan, serta visi di balik upaya pendokumentasian ini.</p>
        </div>
      </section>
    </PageWrapper>
  );
}
