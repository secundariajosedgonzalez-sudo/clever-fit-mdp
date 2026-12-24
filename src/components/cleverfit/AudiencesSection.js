import { Baby, Check, HeartPulse, Zap } from "lucide-react";
import { Reveal } from "./Reveal";

const GROUPS = [
    {
        icon: Baby,
        group: "Niños & Juveniles",
        tagline: "Confianza acuática y bases del desarrollo",
        points: [
            "Iniciación al agua cálida a 32°C",
            "Coordinación, equilibrio y agilidad",
            "El propio cuerpo como principal implemento deportivo",
        ],
    },
    {
        icon: Zap,
        group: "Adultos & Alto Rendimiento",
        tagline: "Fuerza, desconexión y salud cardiovascular",
        points: [
            "Pases combinados de gimnasio y pileta",
            "Funcional sin riesgo de lesión para quienes se inician",
            "Sobrecarga y levantamiento olímpico",
        ],
    },
    {
        icon: HeartPulse,
        group: "Seniors & Recuperación",
        tagline: "Movilidad sin impacto y vitalidad",
        points: [
            "Ingreso accesible con barandas y escalones bajos",
            "Trabajo terapéutico supervisado por profesionales",
            "La pileta como entorno seguro de bajo impacto",
        ],
    },
];

export const AudiencesSection = () => (
    <section
        id="para-todos"
        className="border-y border-stroke bg-machined/40 py-24 lg:py-32"
    >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
                <div className="flex flex-col gap-6 border-b border-stroke pb-10 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                            04 / Para Todos
                        </p>
                        <h2 className="mt-5 max-w-2xl font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                            Sin distinciones de edad ni condición física
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
                        El entrenamiento funcional se adapta a cualquier
                        individuo: desde quien recién se inicia hasta el deportista
                        de alto rendimiento, pasando por niños y personas de
                        tercera edad.
                    </p>
                </div>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
                {GROUPS.map((g, i) => (
                    <Reveal key={g.group} delay={0.08 * i} className="h-full">
                        <article className="flex h-full flex-col rounded-2xl border border-stroke bg-graphite p-8 transition-all hover:-translate-y-1 hover:border-ion/40">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ion/10 text-ion">
                                <g.icon className="h-6 w-6" />
                            </span>
                            <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-chalk sm:text-2xl">
                                {g.group}
                            </h3>
                            <p className="mt-2 text-sm font-medium text-ion">
                                {g.tagline}
                            </p>
                            <ul className="mt-6 flex flex-col gap-3">
                                {g.points.map((p) => (
                                    <li
                                        key={p}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-mist"
                                    >
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ion" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);
