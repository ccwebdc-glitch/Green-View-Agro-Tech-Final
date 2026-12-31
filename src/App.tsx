import { useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import SeoHead, { buildBreadcrumbSchema } from "./components/SeoHead";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Partners from "./pages/Partners";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Contact1 from "./pages/Contact1";
import PrivacyPolicy from "./pages/PrivacyPolicy";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = "G-N70GWBNH5E";

function PageViewTracker() {
  const location = useLocation();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    const pagePath = `${location.pathname}${location.search}`;
    if (lastTrackedPath.current === pagePath) return;
    lastTrackedPath.current = pagePath;

    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
        page_path: pagePath,
        send_to: GA_MEASUREMENT_ID,
      });
    }
  }, [location.pathname, location.search]);

  return null;
}

function RouteSeoManager() {
  const { pathname } = useLocation();

  // Projects and Blog pages manage their own dedicated SeoHead metadata & JSON-LD
  if (pathname === "/projects" || pathname === "/blog" || pathname.startsWith("/blog/")) {
    return null;
  }

  switch (pathname) {
    case "/":
      return (
        <SeoHead
          title="Green View Agro Tech – Solar, Irrigation & Polyhouse Solutions in West Bengal"
          description="Green View Agro Tech delivers PM Surya Ghar rooftop solar, PM-KUSUM solar water pumps, drip irrigation, and polyhouse solutions across West Bengal."
          canonicalPath="/"
          keywords="Green View Agro Tech, PM Surya Ghar West Bengal, solar water pump, drip irrigation, polyhouse West Bengal"
        />
      );
    case "/about":
      return (
        <SeoHead
          title="About Us | Green View Agro Tech – West Bengal"
          description="Learn about Green View Agro Tech's mission, engineering team, and agricultural & rooftop solar work serving farmers and homeowners across West Bengal."
          canonicalPath="/about"
          jsonLd={[buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])]}
        />
      );
    case "/services":
      return (
        <SeoHead
          title="Solar, Drip Irrigation & Polyhouse Services | Green View Agro Tech"
          description="Explore PM Surya Ghar rooftop solar, PM-KUSUM solar water pumps, drip & sprinkler irrigation, and commercial polyhouse construction across West Bengal."
          canonicalPath="/services"
          keywords="PM Surya Ghar service West Bengal, solar pump installation, drip irrigation design, polyhouse construction"
          jsonLd={[buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]}
        />
      );
    case "/partners":
      return (
        <SeoHead
          title="Authorized Brand Partners | Green View Agro Tech"
          description="See the solar panel, inverter, pump, and irrigation manufacturers partnered with Green View Agro Tech for certified installations in West Bengal."
          canonicalPath="/partners"
          jsonLd={[buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])]}
        />
      );
    case "/contact":
      return (
        <SeoHead
          title="Contact & Free Site Survey | Green View Agro Tech"
          description="Contact Green View Agro Tech in Khandra, Suri, or Bhatar for a free site survey on PM Surya Ghar rooftop solar, solar pumps, drip irrigation, or polyhouses."
          canonicalPath="/contact"
          jsonLd={[buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]}
        />
      );
    case "/contact-1":
    case "/contact1":
      return (
        <SeoHead
          title="Direct Contact | Green View Agro Tech"
          description="Direct contact card for Green View Agro Tech."
          canonicalPath="/contact"
          robots="noindex, follow"
        />
      );
    case "/privacy-policy":
      return (
        <SeoHead
          title="Privacy Policy | Green View Agro Tech"
          description="Read the privacy policy and data protection practices of Green View Agro Tech."
          canonicalPath="/privacy-policy"
          jsonLd={[buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }])]}
        />
      );
    default:
      return null;
  }
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <RouteSeoManager />
      <PageViewTracker />
      <div className="flex flex-col min-h-screen bg-white text-gray-900 selection:bg-emerald-500 selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact-1" element={<Contact1 />} />
            <Route path="/contact1" element={<Contact1 />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
