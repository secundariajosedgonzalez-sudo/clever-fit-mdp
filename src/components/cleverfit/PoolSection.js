import { useState } from "react";
import {
    Accessibility,
    Droplets,
    KeyRound,
    Ruler,
    Thermometer,
    Waves,
} from "lucide-react";
import { Reveal } from "./Reveal";

const POOL_IMG =
    "https://images.pexels.com/photos/9030298/pexels-photo-9030298.jpeg?auto=compress&cs=tinysrgb&w=1200";

const SPECS = [
    {
        icon: Ruler,
        label: "Dimensiones",
        value: "20 m × 7 m",
        detail: "Carriles demarcados para nado libre y clases guiadas",
    },
    {
        icon: Waves,
        label: "Profundidad",
        value: "0,60 m a 1,80 m",
        detail: "Gradual, sin escalones ni desniveles en su interior",
    },
    {
        icon: Thermometer,
        label: "Temperatura",
        value: "32°C constantes",
        detail: "Ideal para la práctica de todas las actividades",
    },
    {
        icon: Droplets,
        label: "Pureza del agua",
        value: "Sistema de ionización",
        detail: "Tratamiento bactericida que reduce el uso de químicos",
    },
    {
        icon: KeyRound,
        label: "Vestuarios",
        value: "Al mismo nivel del natatorio",
        detail: "Lockers con llave propia, colgada a la vista junto a la pileta",
    },
    {
        icon: Accessibility,
        label: "Accesibilidad",
        value: "Ingreso adaptado",
        detail: "Barandas, piso antideslizante y escalera de escalones anchos y bajos de 18 cm",
    },
];

const ACTIVITIES = [
    "Natación para adultos",
    "Escuela de natación infantil",
    "Aquagym y gimnasia acuática",
    "Nado libre y recuperación",
];

const zoneFor = (d) => {
    if (d < 0.95) return "Zona baja — ambientación y trabajo terapéutico";
    if (d < 1.35) return "Zona media — aquagym y actividades acuáticas";
    return "Zona profunda — técnica y resistencia de nado";
};

export const PoolSection = () => {
    const [depth, setDepth] = useState(1.2);

    return (
        <section
            id="pileta"
            className="relative overflow-hidden border-y border-stroke bg-machined/40 py-24 lg:py-32"
        >
            <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-ion/10 blur-3xl" />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                    <div className="flex flex-col gap-6 border-b border-stroke pb-10 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                                02 / Pileta
                            </p>
                            <h2 className="mt-5 max-w-2xl font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                                Natatorio climatizado de alta precisión
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
                            Agua a 32°C constantes con tratamiento por ionización,
                            guardavidas en todo el horario y un ingreso pensado
                            para personas con movilidad reducida.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-12 grid gap-10 lg:grid-cols-2">
                    <Reveal className="flex flex-col gap-6">
                        <div className="relative overflow-hidden rounded-2xl border border-stroke">
                            <img
                                src={POOL_IMG}
                                alt="Nadador bajo el agua en la pileta climatizada de Cleverfit"
                                loading="lazy"
                                className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-96"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
                            <span className="glass absolute bottom-4 left-4 rounded-full border border-ion/30 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ion">
                                Sector natatorio — agua ionizada 32°C
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {ACTIVITIES.map((a) => (
                                <span
                                    key={a}
                                    className="rounded-full border border-stroke bg-graphite px-4 py-2 text-xs font-semibold text-chalk"
                                >
                                    {a}
                                </span>
                            ))}
                        </div>
                    </Reveal>

                    <div className="flex flex-col gap-3">
                        {SPECS.map((s, i) => (
                            <Reveal key={s.label} delay={0.05 * i}>
                                <div className="flex items-start gap-4 border-b border-stroke pb-4">
                                    <s.icon className="mt-1 h-5 w-5 shrink-0 text-ion" />
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                                            {s.label}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold text-chalk">
                                            {s.value}
                                        </p>
                                        <p className="mt-1 text-sm text-mist">
                                            {s.detail}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                        <Reveal delay={0.3}>
                            <div className="mt-2 rounded-2xl border border-stroke bg-graphite p-6">
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ion">
                                    Profundidad gradual — explorá la pileta
                                </p>
                                <div className="mt-4 flex items-end justify-between">
                                    <p
                                        data-testid="pool-depth-value"
                                        className="font-display text-4xl font-extrabold text-chalk"
                                    >
                                        {depth.toFixed(2).replace(".", ",")} m
                                    </p>
                                    <p
                                        data-testid="pool-depth-zone"
                                        className="max-w-[60%] text-right text-sm text-mist"
                                    >
                                        {zoneFor(depth)}
                                    </p>
                                </div>
                                <input
                                    type="range"
                                    min="0.6"
                                    max="1.8"
                                    step="0.05"
                                    value={depth}
                                    data-testid="pool-depth-slider"
                                    aria-label="Profundidad de la pileta"
                                    onChange={(e) => setDepth(parseFloat(e.target.value))}
                                    className="mt-5 w-full accent-ion"
                                />
                                <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                                    <span>0,60 m</span>
                                    <span>1,80 m</span>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};
