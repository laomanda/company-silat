import { Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import PageWrapper from "./components/layout/PageWrapper";
import { useLenisScroll } from "./hooks/useLenisScroll";

/**
 * App Shell � the global root wrapper.
 * Initializes Lenis smoothly across all pages.
 * Handles Navbar, Footer, and the central PageWrapper container.
 */
export default function App() {
  useLenisScroll();

  return (
    <div className="flex flex-col min-h-screen bg-silat-bg font-body text-silat-charcoal antialiased">
      <ScrollToTop />
      <Navbar />
      <PageWrapper>
        <Outlet />
      </PageWrapper>
      <Footer />
    </div>
  );
}
