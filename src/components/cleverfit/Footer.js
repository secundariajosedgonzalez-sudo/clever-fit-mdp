import { Facebook, Instagram } from "lucide-react";
import { LogoLockup } from "./Logo";
import { scrollToId } from "../../lib/scroll";

const LINKS = [
    { label: "Quiénes Somos", href: "#quienes-somos" },
    { label: "Pileta", href: "#pileta" },
    { label: "Gimnasio", href: "#gimnasio" },
    { label: "Para Todos", href: "#para-todos" },
    { label: "Horarios", href: "#horarios" },
    { label: "Contacto", href: "#contacto" },
];

export const Footer = () => (
    <footer className="border-t border-stroke bg-void">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
                <div>
                    <LogoLockup />
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
                        Pileta climatizada & centro de entrenamiento en La Perla,
                        Mar del Plata. Desde 2016.
                    </p>
                </div>
                <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
                    {LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToId(l.href);
                            }}
                            className="text-sm text-mist transition-colors hover:text-ion"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>
                <div className="flex gap-3">
                    <a
                        href="https://www.instagram.com/cleverfitarg"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="footer-social-instagram"
                        aria-label="Instagram de Cleverfit"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-mist transition-colors hover:border-ion hover:text-ion"
                    >
                        <Instagram className="h-5 w-5" />
                    </a>
                    <a
                        href="https://www.facebook.com/cleverfitarg"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="footer-social-facebook"
                        aria-label="Facebook de Cleverfit"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke text-mist transition-colors hover:border-ion hover:text-ion"
                    >
                        <Facebook className="h-5 w-5" />
                    </a>
                </div>
            </div>
            <div className="mt-12 flex flex-col gap-2 border-t border-stroke pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                    © {new Date().getFullYear()} Cleverfit · Av. Libertad 3660,
                    Mar del Plata
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                    Agua a 32°C desde 2016
                </p>
            </div>
        </div>
    </footer>
);
