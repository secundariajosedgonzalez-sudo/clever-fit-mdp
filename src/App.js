import { Component, useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { Navbar } from "./components/cleverfit/Navbar";
import { Hero } from "./components/cleverfit/Hero";
import { MarqueePillars } from "./components/cleverfit/MarqueePillars";
import { AboutSection } from "./components/cleverfit/AboutSection";
import { PoolSection } from "./components/cleverfit/PoolSection";
import { GymSection } from "./components/cleverfit/GymSection";
import { AudiencesSection } from "./components/cleverfit/AudiencesSection";
import { ScheduleSection } from "./components/cleverfit/ScheduleSection";
import { ContactSection } from "./components/cleverfit/ContactSection";
import { Footer } from "./components/cleverfit/Footer";
import { FloatingWhatsApp } from "./components/cleverfit/FloatingWhatsApp";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-void text-chalk">
                    <p>Algo salió mal. Recargá la página.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

function App() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ lerp: 0.09 });
        window.__lenis = lenis;
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-void font-body text-chalk antialiased">
                <Toaster theme="dark" position="bottom-center" />
                <Navbar />
                <main>
                    <Hero />
                    <MarqueePillars />
                    <AboutSection />
                    <PoolSection />
                    <GymSection />
                    <AudiencesSection />
                    <ScheduleSection />
                    <ContactSection />
                </main>
                <Footer />
                <FloatingWhatsApp />
                <p className="fixed bottom-4 left-4 z-40 rounded-full border border-ion/60 bg-void/90 px-4 py-2 text-xs font-semibold text-chalk">
                    Propuesta de diseño no oficial
                </p>
                <div className="grain" aria-hidden="true" />
            </div>
        </ErrorBoundary>
    );
}

export default App;
