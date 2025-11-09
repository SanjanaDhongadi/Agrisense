import { Globe2, Sprout } from "lucide-react";
import { useEffect, useState } from "react";

function useAnimatedNumber(target: number, duration = 1000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setValue(Math.round(target * (0.5 - 0.5 * Math.cos(Math.PI * p))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export default function ClimateLedger() {
  const carbon = useAnimatedNumber(4820);
  const farms = useAnimatedNumber(128);
  const contracts = useAnimatedNumber(32);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Climate Ledger</h1>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass p-4 rounded-xl">
          <div className="text-sm text-muted-foreground">
            Total Carbon Saved (kg)
          </div>
          <div className="text-3xl font-semibold mt-1">
            {carbon.toLocaleString()}
          </div>
        </div>
        <div className="glass p-4 rounded-xl">
          <div className="text-sm text-muted-foreground">
            Active Sustainable Farms
          </div>
          <div className="text-3xl font-semibold mt-1">{farms}</div>
        </div>
        <div className="glass p-4 rounded-xl">
          <div className="text-sm text-muted-foreground">
            Ongoing Smart Contracts
          </div>
          <div className="text-3xl font-semibold mt-1">{contracts}</div>
        </div>
      </section>

      {/* Carbon Credit Meter */}
      <section className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">Carbon Credit Meter</h3>
          <Sprout className="h-5 w-5 text-primary" />
        </div>
        <div className="space-y-3">
          <div className="h-4 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-lime-500 rounded-full"
              style={{ width: "72%" }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              This month: 72% of target reached
            </span>
            <span className="font-semibold">1,240 / 1,720 kg CO₂</span>
          </div>
        </div>
      </section>

      <section className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium">Global Network</h3>
          <Globe2 className="h-5 w-5 text-primary" />
        </div>
        <div
          className="relative overflow-hidden rounded-lg border border-border bg-gradient-to-br from-emerald-500/10 to-lime-500/10"
          style={{ height: 420 }}
        >
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,#22c55e_0%,transparent_25%),radial-gradient(circle_at_70%_60%,#84cc16_0%,transparent_25%)]" />
          {/* dotted points */}
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-emerald-500/80 shadow"
              style={{
                left: `${Math.random() * 95}%`,
                top: `${Math.random() * 90}%`,
              }}
            />
          ))}
          {/* connections */}
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-emerald-500/40"
              style={{
                left: `${Math.random() * 90}%`,
                top: `${Math.random() * 90}%`,
                width: `${10 + Math.random() * 20}%`,
                transform: `rotate(${Math.random() * 50 - 25}deg)`,
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
