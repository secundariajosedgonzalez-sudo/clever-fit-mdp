import { WhatsAppGlyph } from "./Logo";
import { WHATSAPP_URL } from "../../lib/scroll";

export const FloatingWhatsApp = () => (
    <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-button"
        aria-label="Chateá con Cleverfit por WhatsApp"
        className="group fixed bottom-5 right-5 z-40"
    >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-ion" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-ion text-void shadow-[0_0_30px_rgba(245,180,0,0.35)] transition-transform group-hover:scale-105">
            <WhatsAppGlyph className="h-7 w-7" />
        </span>
    </a>
);
