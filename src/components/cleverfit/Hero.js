import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Droplets, MapPin, ShieldCheck, Waves } from "lucide-react";
import { scrollToId, WHATSAPP_URL } from "../../lib/scroll";

const HERO_IMG = "/img/fachada.jpg";

const PILLS = [
    { icon: Droplets, label: "Agua Climatizada", value: "32°C constantes" },
    { icon: ShieldCheck, label: "Tratamiento", value: "Sistema de ionización" },
    { icon: Waves, label: "Pileta", value: "20m × 7m • 0,60–1,80 m" },
    { icon: MapPin, label: "Ubicación", value: "Av. Libertad 3660, La Perla" },
];

const lineAnim = (i) => ({
    initial: { y: "110%" },
    animate: { y: "0%" },
    transition: {
        duration: 0.9,
        delay: 0.25 + i * 0.12,
        ease: [0.22, 1, 0.36, 1],
    },
});

export const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

    return (
        <section
            ref={ref}
            id="inicio"
            data-testid="hero-section"
            className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
        >
            <motion.div style={{ y: bgY }} className="absolute inset-0">
                <img
                    src={HERO_IMG}
                    alt="Frente de Cleverfit en Av. Libertad 3660"
                    className="h-full w-full scale-110 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-void/85 via-void/20 to-void/60" />
            </motion.div>

            <div className="pointer-events-none absolute right-6 top-1/3 hidden xl:block [writing-mode:vertical-rl]">
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-mist">
                    EST. 2016 — LA PERLA, MAR DEL PLATA
                </span>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 lg:px-8">
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ion"
                >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-ion" />
                    Pileta & Centro de Entrenamiento — Mar del Plata
                </motion.p>

                {/* Dibuja solo el contorno exterior de las letras huecas */}
                <svg aria-hidden="true" className="absolute h-0 w-0">
                    <filter id="outline">
                        <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="grown" />
                        <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
                        <feFlood floodColor="#F2F4F8" floodOpacity="0.9" />
                        <feComposite in2="ring" operator="in" />
                    </filter>
                </svg>

                <h1 className="font-display text-[clamp(1.85rem,5vw,4.25rem)] font-extrabold uppercase leading-[0.98] tracking-tight text-chalk">
                    <span className="block overflow-hidden pb-1">
                        <motion.span className="block" {...lineAnim(0)}>
                            Pileta a <span className="text-ion lining-nums">32°C</span> y gimnasio.
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-2">
                        <motion.span className="text-stroke block" {...lineAnim(1)}>
                            Para todas las edades.
                        </motion.span>
                    </span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.9 }}
                    className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
                >
                    Desde 2016 combinamos un natatorio climatizado con ionización
                    y un centro de entrenamiento funcional en el corazón de La
                    Perla. Niños, adultos y seniors: sin distinciones.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.05 }}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="hero-primary-whatsapp-button"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-ion px-7 py-4 text-base font-bold text-void transition-transform hover:scale-[1.02]"
                    >
                        Escribinos por WhatsApp
                        <ArrowUpRight className="h-5 w-5" />
                    </a>
                    <button
                        data-testid="hero-explore-button"
                        onClick={() => scrollToId("#pileta")}
                        className="glass inline-flex items-center justify-center gap-2 rounded-full border border-stroke px-7 py-4 text-base font-semibold text-chalk transition-colors hover:border-ion/50 hover:text-ion"
                    >
                        Ver Pileta & Gimnasio
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.2 }}
                    className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {PILLS.map((p) => (
                        <div
                            key={p.label}
                            className="glass flex items-start gap-3 rounded-xl border border-stroke p-4"
                        >
                            <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-ion" />
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                                    {p.label}
                                </p>
                                <p className="mt-1 text-sm font-semibold text-chalk">
                                    {p.value}
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
