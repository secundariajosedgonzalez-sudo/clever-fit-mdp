import { toast } from "sonner";
import { Copy, Instagram, MapPin, Phone } from "lucide-react";
import { Facebook } from "lucide-react";
import { WhatsAppGlyph } from "./Logo";
import { PlanEstimator } from "./PlanEstimator";
import { Reveal } from "./Reveal";

const MAPS_URL = "https://maps.google.com/?q=Av.+Libertad+3660,+Mar+del+Plata";
const WHATSAPP_NUMBER = "+54 9 223 448-7958";

const copy = async (text, msg) => {
    try {
        await navigator.clipboard.writeText(text);
        toast.success(msg);
    } catch {
        toast.error("No se pudo copiar");
    }
};

export const ContactSection = () => (
    <section
        id="contacto"
        className="relative overflow-hidden border-t border-stroke bg-machined/40 py-24 lg:py-32"
    >
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-ion/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
                <div className="border-b border-stroke pb-10">
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                        06 / Contacto
                    </p>
                    <h2 className="mt-5 font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                        Escribinos & vení a entrenar
                    </h2>
                </div>
            </Reveal>

            <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-2">
                <div className="flex flex-col gap-4">
                    <Reveal className="flex-1">
                        <div className="flex h-full flex-col justify-between rounded-2xl bg-ion p-8 text-void sm:p-10">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em]">
                                    Respuesta rápida
                                </p>
                                <p className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                                    {WHATSAPP_NUMBER}
                                </p>
                                <p className="mt-3 max-w-sm text-sm font-medium">
                                    Consultá planes, aranceles y cupos de pileta y
                                    gimnasio. Respondemos en el día.
                                </p>
                            </div>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <a
                                    href="https://wa.me/5492234487958?text=Hola%20Cleverfit,%20quiero%20informaci%C3%B3n%20sobre%20clases%20y%20aranceles"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-whatsapp-cta-button"
                                    className="inline-flex items-center gap-2 rounded-full bg-void px-6 py-3.5 text-sm font-bold text-chalk transition-transform hover:scale-[1.03]"
                                >
                                    <WhatsAppGlyph className="h-5 w-5" />
                                    Escribinos por WhatsApp
                                </a>
                                <button
                                    type="button"
                                    data-testid="contact-whatsapp-copy-button"
                                    aria-label="Copiar número de WhatsApp"
                                    onClick={() =>
                                        copy("223 448 7958", "Número copiado")
                                    }
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-void/25 transition-colors hover:bg-void/10"
                                >
                                    <Copy className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </Reveal>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Reveal delay={0.05} className="h-full">
                            <a
                                href="tel:02234753237"
                                data-testid="contact-phone-call-button"
                                className="flex h-full flex-col justify-between rounded-2xl border border-stroke bg-graphite p-6 transition-colors hover:border-ion/40"
                            >
                                <Phone className="h-6 w-6 text-ion" />
                                <div className="mt-6">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                                        Teléfono fijo
                                    </p>
                                    <p className="mt-2 font-display text-xl font-bold text-chalk">
                                        (0223) 475 3237
                                    </p>
                                </div>
                            </a>
                        </Reveal>
                        <Reveal delay={0.1} className="h-full">
                            <a
                                href={MAPS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="contact-address-card"
                                className="flex h-full flex-col justify-between rounded-2xl border border-stroke bg-graphite p-6 transition-colors hover:border-ion/40"
                            >
                                <MapPin className="h-6 w-6 text-ion" />
                                <div className="mt-6">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                                        Cómo llegar
                                    </p>
                                    <p className="mt-2 font-display text-xl font-bold text-chalk">
                                        Av. Libertad 3660
                                    </p>
                                    <p className="mt-1 text-sm text-mist">
                                        La Perla, Mar del Plata
                                    </p>
                                </div>
                            </a>
                        </Reveal>
                    </div>

                    <Reveal delay={0.15}>
                        <div className="flex items-center justify-between rounded-2xl border border-stroke bg-graphite px-6 py-5">
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                                Seguinos
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="https://www.instagram.com/cleverfitarg"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-instagram-link"
                                    aria-label="Instagram de Cleverfit"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-mist transition-colors hover:border-ion hover:text-ion"
                                >
                                    <Instagram className="h-5 w-5" />
                                </a>
                                <a
                                    href="https://www.facebook.com/cleverfitarg"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-facebook-link"
                                    aria-label="Facebook de Cleverfit"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-mist transition-colors hover:border-ion hover:text-ion"
                                >
                                    <Facebook className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.1} className="h-full">
                    <PlanEstimator />
                </Reveal>
            </div>
        </div>
    </section>
);
