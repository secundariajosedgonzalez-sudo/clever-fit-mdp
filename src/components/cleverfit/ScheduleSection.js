import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

const ROWS = [
    {
        days: "Lunes a viernes",
        hours: "07:00 — 22:00",
        note: "Pileta y sala de entrenamiento en pleno funcionamiento",
    },
    {
        days: "Sábados",
        hours: "08:00 — 13:00",
        note: "Turno matutino",
    },
    {
        days: "Domingos",
        hours: "Cerrado",
        note: "Descanso y mantenimiento",
    },
];

const getStatus = () => {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Argentina/Buenos_Aires",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value ?? "";
    const day = get("weekday");
    const h = parseInt(get("hour"), 10) + parseInt(get("minute"), 10) / 60;
    const weekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day);
    if (weekday) {
        if (h >= 7 && h < 22) return { open: true, text: "Abierto ahora" };
        if (h < 7) return { open: false, text: "Abrimos hoy 07:00" };
        return {
            open: false,
            text: day === "Fri" ? "Abrimos sábado 08:00" : "Abrimos mañana 07:00",
        };
    }
    if (day === "Sat") {
        if (h >= 8 && h < 13) return { open: true, text: "Abierto ahora" };
        return {
            open: false,
            text: h < 8 ? "Abrimos hoy 08:00" : "Abrimos lunes 07:00",
        };
    }
    return { open: false, text: "Abrimos lunes 07:00" };
};

export const ScheduleSection = () => {
    const [status, setStatus] = useState(getStatus);
    const [clock, setClock] = useState("");

    useEffect(() => {
        const tick = () => {
            setStatus(getStatus());
            setClock(
                new Date().toLocaleTimeString("es-AR", {
                    timeZone: "America/Argentina/Buenos_Aires",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            );
        };
        tick();
        const id = setInterval(tick, 60000);
        return () => clearInterval(id);
    }, []);

    return (
        <section id="horarios" className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-start gap-12 lg:grid-cols-2">
                    <Reveal>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                            05 / Horarios
                        </p>
                        <h2 className="mt-5 font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                            Horarios de atención
                        </h2>
                        <p className="mt-8 max-w-md text-base leading-relaxed text-mist sm:text-lg">
                            Los cupos y las actividades se coordinan de forma
                            presencial o por WhatsApp. Recomendá confirmar tu turno
                            antes de venir: la demanda es alta.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <div className="overflow-hidden rounded-2xl border border-stroke bg-graphite">
                            <div className="flex items-center justify-between border-b border-stroke px-6 py-4">
                                <div className="flex gap-2">
                                    <span className="h-3 w-3 rounded-full bg-flame" />
                                    <span className="h-3 w-3 rounded-full bg-gold" />
                                    <span className="h-3 w-3 rounded-full bg-ion" />
                                </div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                                    cleverfit://horarios
                                </p>
                            </div>
                            <div className="flex items-center justify-between px-6 py-5">
                                <span
                                    data-testid="schedule-open-status"
                                    className="inline-flex items-center gap-2 rounded-full border border-stroke px-4 py-1.5 text-sm font-semibold text-chalk"
                                >
                                    <span
                                        className={`h-2 w-2 rounded-full ${status.open ? "bg-emerald-400" : "bg-flame"}`}
                                    />
                                    {status.text}
                                </span>
                                <span
                                    data-testid="schedule-live-clock"
                                    className="font-mono text-xs text-mist"
                                >
                                    Hora local: {clock}
                                </span>
                            </div>
                            {ROWS.map((r) => (
                                <div
                                    key={r.days}
                                    className="flex items-start justify-between gap-4 border-t border-stroke px-6 py-5"
                                >
                                    <div>
                                        <p className="font-display text-lg font-bold text-chalk">
                                            {r.days}
                                        </p>
                                        <p className="mt-1 text-sm text-mist">
                                            {r.note}
                                        </p>
                                    </div>
                                    <p
                                        className={`shrink-0 font-mono text-sm font-bold ${r.hours === "Cerrado" ? "text-mist" : "text-ion"}`}
                                    >
                                        {r.hours}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};
