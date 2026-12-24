import { ShieldCheck, Thermometer, Waves } from "lucide-react";
import { Reveal } from "./Reveal";

export const AboutSection = () => (
    <section id="quienes-somos" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <Reveal>
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                            01 / Quiénes Somos
                        </p>
                        <h2 className="mt-5 font-display text-2xl font-extrabold uppercase leading-[1.05] tracking-tight break-words text-chalk sm:text-4xl lg:text-5xl">
                            Agua y fuerza para toda la comunidad
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="mt-8 text-base leading-relaxed text-mist sm:text-lg">
                            Cleverfit nace en el año 2016 en la ciudad de Mar del
                            Plata con la finalidad de brindar un lugar de
                            entrenamiento físico y recreativo a niños, jóvenes y
                            adultos, sin distinción de edad, género ni condición
                            física.
                        </p>
                        <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
                            Planificamos cada actividad en correspondencia con las
                            características, necesidades e intereses de cada
                            alumno, para cultivar una cultura positiva hacia el
                            ejercicio como camino para mantener y mejorar la salud
                            y la calidad de vida.
                        </p>
                    </Reveal>
                </div>
                <div className="lg:col-span-5">
                    <Reveal delay={0.15} className="grid h-full grid-cols-2 gap-3">
                        <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-stroke bg-graphite p-6">
                            <span className="w-fit rounded-full border border-gold/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                                Mar del Plata
                            </span>
                            <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-chalk sm:text-6xl">
                                Desde <span className="text-ion">2016</span>
                            </p>
                        </div>
                        <div className="rounded-2xl border border-stroke bg-graphite p-6">
                            <Waves className="h-6 w-6 text-ion" />
                            <p className="mt-4 font-display text-2xl font-bold text-chalk">
                                20 × 7 m
                            </p>
                            <p className="mt-1 text-sm text-mist">
                                Pileta semiolímpica
                            </p>
                        </div>
                        <div className="rounded-2xl border border-stroke bg-graphite p-6">
                            <Thermometer className="h-6 w-6 text-ion" />
                            <p className="mt-4 font-display text-2xl font-bold text-chalk">
                                32°C
                            </p>
                            <p className="mt-1 text-sm text-mist">
                                Agua climatizada constante
                            </p>
                        </div>
                        <div className="col-span-2 rounded-2xl border border-stroke bg-graphite p-6">
                            <ShieldCheck className="h-6 w-6 text-ion" />
                            <p className="mt-4 text-sm leading-relaxed text-mist">
                                Profesionales de la educación física recibidos,
                                kinesiólogos y tres coordinadores estructuran todas
                                las actividades. El natatorio cuenta con
                                guardavidas en todo su horario de apertura.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </div>
    </section>
);
