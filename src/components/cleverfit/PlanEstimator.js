import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";

const PLANS = [
    { id: "pileta", label: "Solo Pileta", testid: "plan-calculator-pool-btn" },
    { id: "gym", label: "Solo Gym", testid: "plan-calculator-gym-btn" },
    { id: "combo", label: "Combo Integral", testid: "plan-calculator-combo-btn" },
];

const FREQS = [
    { id: "2x", label: "2× semana" },
    { id: "3x", label: "3× semana" },
    { id: "libre", label: "Pase libre" },
];

const Segment = ({ options, value, onChange }) => (
    <div className="flex flex-wrap gap-2">
        {options.map((o) => (
            <button
                key={o.id}
                type="button"
                data-testid={o.testid}
                onClick={() => onChange(o.id)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    value === o.id
                        ? "border-ion bg-ion text-void"
                        : "border-stroke text-mist hover:border-ion/40 hover:text-chalk"
                }`}
            >
                {o.label}
            </button>
        ))}
    </div>
);

export const PlanEstimator = () => {
    const [plan, setPlan] = useState("combo");
    const [freq, setFreq] = useState("libre");

    const planLabel = PLANS.find((p) => p.id === plan)?.label;
    const freqLabel = FREQS.find((f) => f.id === freq)?.label;

    const submit = () => {
        const msg = encodeURIComponent(
            `Hola Cleverfit! Quiero consultar el arancel del plan ${planLabel} con frecuencia ${freqLabel}.`,
        );
        toast.success("Abriendo WhatsApp con tu consulta…");
        window.open(`https://wa.me/5492234487958?text=${msg}`, "_blank");
    };

    return (
        <div className="flex h-full flex-col rounded-2xl border border-stroke bg-graphite p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ion">
                Armá tu consulta en 30 segundos
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-chalk">
                ¿Qué te interesa entrenar?
            </h3>
            <div className="mt-4">
                <Segment options={PLANS} value={plan} onChange={setPlan} />
            </div>
            <h3 className="mt-8 font-display text-2xl font-bold tracking-tight text-chalk">
                ¿Con qué frecuencia?
            </h3>
            <div className="mt-4">
                <Segment options={FREQS} value={freq} onChange={setFreq} />
            </div>
            <button
                type="button"
                data-testid="plan-calculator-submit-btn"
                onClick={submit}
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ion py-4 font-bold text-void transition-transform hover:scale-[1.02]"
            >
                Consultar arancel por WhatsApp
                <ArrowUpRight className="h-5 w-5" />
            </button>
            <p className="mt-4 text-center text-xs text-mist">
                Te abre el chat con tu consulta ya escrita.
            </p>
        </div>
    );
};
