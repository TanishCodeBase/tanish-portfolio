import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FocusStrip from "./components/FocusStrip";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProfileSidebar from "./components/ProfileSidebar";
import { seedIfEmpty } from "./lib/seed";

export default function App() {
  // Auto-seed Firestore on first run if collections are empty
  useEffect(() => {
    seedIfEmpty();
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-deep text-fg-primary tech-grid">
      <Navbar />

      {/* Spacer for fixed navbar */}
      <div className="h-16" />

      {/* Desktop: sidebar + content flex. Mobile: content only. */}
      <div className="max-w-[1400px] mx-auto lg:flex lg:gap-10 lg:px-8">
        {/* Sticky sidebar — desktop only */}
        <ProfileSidebar />

        {/* Main content — takes remaining width */}
        <main className="flex-1 min-w-0">
          {/* Hero block — tight rhythm with stats strip */}
          <div className="space-y-8 md:space-y-10">
            <Hero />
            <FocusStrip />
          </div>

          {/* Content sections — consistent spacing */}
          <div className="space-y-24 md:space-y-32 mt-24 md:mt-32 pb-24">
            <Education />
            <Skills />
            <Projects />
            <Timeline />
            <Credentials />
            <Contact />
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}
