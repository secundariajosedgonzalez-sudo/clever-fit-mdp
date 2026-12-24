import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LogoLockup } from "./Logo";
import { scrollToId, scrollToTop, WHATSAPP_URL } from "../../lib/scroll";

const LINKS = [
    { label: "Quiénes Somos", href: "#quienes-somos", id: "nav-link-quienes-somos" },
    { label: "Pileta", href: "#pileta", id: "nav-link-pileta" },
    { label: "Gimnasio", href: "#gimnasio", id: "nav-link-gimnasio" },
    { label: "Para Todos", href: "#para-todos", id: "nav-link-para-todos" },
    { label: "Horarios", href: "#horarios", id: "nav-link-horarios" },
    { label: "Contacto", href: "#contacto", id: "nav-link-contacto" },
];

const go = (e, href, after) => {
    e.preventDefault();
    scrollToId(href);
    if (after) after();
};

export const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-void/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <a
                        href="#inicio"
                        data-testid="navbar-brand-logo"
                        aria-label="Cleverfit — ir al inicio"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToTop();
                        }}
                    >
                        <LogoLockup />
                    </a>
                    <nav className="hidden items-center gap-7 lg:flex">
                        {LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                data-testid={l.id}
                                onClick={(e) => go(e, l.href)}
                                className="text-sm font-medium text-mist transition-colors hover:text-ion"
                            >
                                {l.label}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="nav-whatsapp-cta-button"
                            className="hidden items-center gap-1.5 rounded-full bg-ion px-5 py-2.5 text-sm font-bold text-void transition-transform hover:scale-[1.03] sm:inline-flex"
                        >
                            WhatsApp Directo
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <button
                            data-testid="nav-mobile-toggle"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? "Cerrar menú" : "Abrir menú"}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke text-chalk lg:hidden"
                        >
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </header>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-40 flex flex-col justify-between bg-void/95 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
                        data-testid="nav-mobile-menu"
                    >
                        <nav className="flex flex-col">
                            {LINKS.map((l, i) => (
                                <motion.a
                                    key={l.href}
                                    href={l.href}
                                    data-testid={l.id}
                                    onClick={(e) => go(e, l.href, () => setOpen(false))}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                                    className="border-b border-stroke py-4 font-display text-2xl font-bold uppercase tracking-tight text-chalk transition-colors hover:text-ion"
                                >
                                    {l.label}
                                </motion.a>
                            ))}
                        </nav>
                        <motion.a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="nav-mobile-whatsapp-button"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.3 }}
                            className="flex items-center justify-center gap-2 rounded-full bg-ion py-4 font-bold text-void"
                        >
                            Escribinos por WhatsApp
                            <ArrowUpRight className="h-5 w-5" />
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
