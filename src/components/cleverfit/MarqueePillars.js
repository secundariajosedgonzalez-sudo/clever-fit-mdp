import Marquee from "react-fast-marquee";

const ITEMS = [
    "20m Natatorio Profesional",
    "32°C Temperatura Terapéutica",
    "Tratamiento por Ionización",
    "Guardavidas Permanentes",
    "Racks Olímpicos + Zona Funcional",
    "Cardio High-Performance",
    "La Perla • Av. Libertad 3660",
    "Niños, Adultos y Seniors",
];

export const MarqueePillars = () => (
    <div
        data-testid="editorial-marquee"
        className="relative overflow-hidden border-y border-stroke bg-void py-5"
    >
        <Marquee speed={28} gradient gradientColor="#08090B" gradientWidth={80}>
            <div className="flex items-center">
                {ITEMS.map((item) => (
                    <span
                        key={item}
                        className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.2em] text-chalk/80 sm:text-base"
                    >
                        {item}
                        <span className="h-1.5 w-1.5 rounded-full bg-ion" />
                    </span>
                ))}
            </div>
        </Marquee>
    </div>
);
