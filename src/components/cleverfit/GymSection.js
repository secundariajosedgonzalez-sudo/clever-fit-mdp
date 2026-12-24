import { Reveal } from "./Reveal";

const CARDS = [
    {
        img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        alt: "Atleta preparando una barra olímpica en la sala de fuerza",
        badge: "Fuerza Pura",
        title: "Levantamiento olímpico",
        desc: "Espacio de sobrecarga con estructura de racks, barras y discos olímpicos para sentadilla, peso muerto y empujes.",
    },
    {
        img: "https://images.pexels.com/photos/6389500/pexels-photo-6389500.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Medicine balls en la zona de entrenamiento funcional",
        badge: "Movimiento Natural",
        title: "Entrenamiento funcional",
        desc: "Pesas rusas, medicine balls, mancuernas y bandas elásticas para trabajar el cuerpo en todos sus ejes y rangos naturales.",
    },
    {
        img: "https://images.unsplash.com/photo-1637430308606-86576d8fef3c?auto=format&fit=crop&w=1200&q=80",
        alt: "Filas de máquinas de cardio en el gimnasio",
        badge: "Resistencia",
        title: "Cardio & rendimiento",
        desc: "Cintas, bicicletas, elípticos y remos inerciales para gimnasia cardiovascular de bajo impacto articular.",
    },
    {
        img: "https://images.pexels.com/photos/9958668/pexels-photo-9958668.jpeg?auto=compress&cs=tinysrgb&w=1200",
        alt: "Sala de entrenamiento con barras y cuerdas",
        badge: "Profe en Sala",
        title: "Planificación personalizada",
        desc: "Profesionales de educación física con experiencia en entrenamiento y rehabilitación adaptan todo a tu objetivo.",
    },
];

export const GymSection = () => (
    <section id="gimnasio" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
                <div className="flex flex-col gap-6 border-b border-stroke pb-10 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                            03 / Gimnasio
                        </p>
                        <h2 className="mt-5 max-w-2xl font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                            Fuerza & entrenamiento funcional
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
                        Trabajamos el movimiento del cuerpo en todos sus ejes y
                        rangos naturales —no la musculatura de forma aislada— para
                        lograr mejor rendimiento, coordinación, agilidad y
                        equilibrio a cualquier edad.
                    </p>
                </div>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
                {CARDS.map((c, i) => (
                    <Reveal key={c.title} delay={0.06 * i} className="h-full">
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stroke bg-graphite transition-colors hover:border-flame/40">
                            <div className="h-44 overflow-hidden sm:h-48">
                                <img
                                    src={c.img}
                                    alt={c.alt}
                                    loading="lazy"
                                    className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                                />
                            </div>
                            <div className="flex flex-1 flex-col p-6 sm:p-8">
                                <span className="w-fit rounded-full border border-flame/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-flame">
                                    {c.badge}
                                </span>
                                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-chalk sm:text-2xl">
                                    {c.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                                    {c.desc}
                                </p>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
