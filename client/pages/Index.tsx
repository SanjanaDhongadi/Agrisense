import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BadgeCheck,
  Blocks,
  CloudSun,
  Grid3X3,
  LayoutDashboard,
  QrCode,
  ShoppingBag,
  Sprout,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { cn } from "@/lib/utils";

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

function Ring({ value, label, colorFrom = "#34d399", colorTo = "#84cc16" }: { value: number; label: string; colorFrom?: string; colorTo?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="flex flex-col items-center justify-center p-3 rounded-xl glass">
      <div
        className="relative h-24 w-24 rounded-full grid place-items-center"
        style={{
          background: `conic-gradient(${colorFrom} ${v * 3.6}deg, ${colorTo} 0deg, transparent 0deg)`,
        }}
      >
        <div className="absolute inset-2 rounded-full bg-background grid place-items-center shadow-inner">
          <span className="text-xl font-semibold">{v}%</span>
        </div>
      </div>
      <span className="mt-2 text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function MiniForecast() {
  const data = useMemo(() => Array.from({ length: 7 }, () => 18 + Math.round(Math.random() * 12)), []);
  const points = data.map((d, i) => `${i * 42},${100 - (d - 10) * 4}`).join(" ");
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">7-day Forecast</h3>
        <CloudSun className="h-5 w-5 text-primary" />
      </div>
      <svg viewBox="0 0 252 100" className="w-full h-24">
        <polyline fill="url(#grad)" stroke="none" points={`${points} 252,100 0,100`} />
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(34,197,94,0.35)" />
            <stop offset="100%" stopColor="rgba(34,197,94,0)" />
          </linearGradient>
        </defs>
        <polyline fill="none" stroke="#22c55e" strokeWidth="2.5" points={points} />
      </svg>
      <div className="mt-2 grid grid-cols-7 text-[10px] text-muted-foreground">
        {["S","M","T","W","T","F","S"].map((d, idx) => (
          <div key={`${d}-${idx}`} className="text-center">{d}</div>
        ))}
      </div>
    </div>
  );
}

function Heatmap() {
  const cells = useMemo(() => Array.from({ length: 96 }, () => Math.random()), []);
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">Crop Health Heatmap</h3>
        <Grid3X3 className="h-5 w-5 text-primary" />
      </div>
      <div className="grid grid-cols-12 gap-1">
        {cells.map((v, i) => (
          <div
            key={i}
            className="h-3.5 rounded"
            style={{ backgroundColor: `hsl(${120 * v}, 70%, ${35 + v * 25}%)` }}
          />
        ))}
      </div>
    </div>
  );
}

function DroneFeed() {
  return (
    <div className="relative glass rounded-xl overflow-hidden">
      <div className="absolute left-3 top-3 z-10 text-xs px-2 py-1 rounded bg-red-500 text-white shadow">LIVE</div>
      <div className="aspect-video w-full bg-grid scanning-grid" />
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
        <div className="px-2 py-1 rounded bg-black/60 text-white backdrop-blur">Drone A · 120m · 4K</div>
        <div className="px-2 py-1 rounded bg-black/60 text-white backdrop-blur">Coverage: 62%</div>
      </div>
    </div>
  );
}

function InsuranceLog() {
  const items = [
    { id: "0x9f...21", action: "Payout Executed", amount: 1.2, ts: "2m" },
    { id: "0x7a...b3", action: "Premium Received", amount: 0.3, ts: "1h" },
    { id: "0x4c...dd", action: "Claim Created", amount: 0.9, ts: "3h" },
  ];
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">Blockchain Insurance</h3>
        <Blocks className="h-5 w-5 text-primary" />
      </div>
      <ul className="space-y-2 text-sm">
        {items.map((it) => (
          <li key={it.id} className="flex items-center justify-between p-2 rounded bg-white/40 dark:bg-white/5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-500" />
              <span className="font-medium">{it.action}</span>
              <span className="text-muted-foreground">{it.id}</span>
            </div>
            <span className="tabular-nums">{it.amount} ETH · {it.ts}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CarbonMeter() {
  const progress = 72;
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">Carbon Credit Meter</h3>
        <Sprout className="h-5 w-5 text-primary" />
      </div>
      <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
        <div className="h-full bg-gradient-to-r from-emerald-500 to-lime-500 rounded-full" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-2 text-xs text-muted-foreground">This month: {progress}% of target reached</div>
    </div>
  );
}

function DigitalTwin() {
  const [mode, setMode] = useState<"drone" | "sat" | "soil">("drone");
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">3D Digital Twin</h3>
        <div className="inline-flex rounded-md overflow-hidden border border-border">
          {[
            { k: "drone", label: "Drone View" },
            { k: "sat", label: "Satellite View" },
            { k: "soil", label: "Soil Layers" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setMode(t.k as any)}
              className={cn(
                "text-xs px-2 py-1.5 transition-colors",
                mode === t.k ? "bg-primary/10 text-primary" : "hover:bg-muted text-muted-foreground"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl overflow-hidden border border-border bg-gradient-to-br from-emerald-500/10 to-lime-500/10">
        <Canvas camera={{ position: [4, 4, 4] }} style={{ height: 260 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.6} />
          {/* terrain */}
          <mesh rotation-x={-Math.PI / 2}>
            <planeGeometry args={[6, 6, 32, 32]} />
            <meshStandardMaterial color={mode === "soil" ? "#14532d" : "#065f46"} wireframe={mode !== "sat"} />
          </mesh>
          {/* sensor points */}
          {Array.from({ length: 20 }).map((_, i) => (
            <mesh key={i} position={[Math.sin(i) * 2.2, 0.1, Math.cos(i) * 2.1]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color={mode === "drone" ? "#22c55e" : "#84cc16"} emissive="#22c55e" emissiveIntensity={0.2} />
            </mesh>
          ))}
          <gridHelper args={[10, 20, 0x16a34a, 0x16a34a]} />
          <OrbitControls enableZoom />
        </Canvas>
      </div>
    </div>
  );
}

function MarketplacePreview() {
  const items = [
    { name: "Organic Wheat", farm: "Green Valley", price: "$24 / 20kg" },
    { name: "Avocado", farm: "Sierra Farms", price: "$1.2 / ea" },
    { name: "Arabica Coffee", farm: "Highland Co-op", price: "$12 / lb" },
  ];
  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">Marketplace</h3>
        <Link to="/marketplace" className="text-xs text-primary hover:underline">View all</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {items.map((it) => (
          <div key={it.name} className="rounded-lg p-3 border border-border bg-white/50 dark:bg-white/5">
            <div className="h-24 rounded-md bg-gradient-to-br from-emerald-700/30 to-lime-600/20 mb-2 grid place-items-center text-muted-foreground">
              <Video className="h-6 w-6" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium flex items-center gap-1">{it.name} <BadgeCheck className="h-4 w-4 text-emerald-500"/></div>
                <div className="text-xs text-muted-foreground">{it.farm}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold">{it.price}</div>
                <button className="mt-1 inline-flex items-center gap-1 text-xs px-2 py-1 rounded bg-primary/10 text-primary">
                  <QrCode className="h-3.5 w-3.5"/> Trace Source
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Sidebar() {
  const items = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Drones", icon: Activity },
    { label: "Soil Data", icon: Sprout },
    { label: "Marketplace", icon: ShoppingBag },
    { label: "Weather", icon: CloudSun },
    { label: "Blockchain", icon: Blocks },
  ];
  return (
    <aside className="hidden lg:flex flex-col gap-2 w-60 shrink-0 pr-2">
      {items.map((it) => (
        <button key={it.label} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/70 glass text-left">
          <it.icon className="h-5 w-5 text-primary" />
          <span className="text-sm">{it.label}</span>
        </button>
      ))}
    </aside>
  );
}

export default function Index() {
  const [showScan, setShowScan] = useState(true);
  const farms = useAnimatedNumber(128);
  const carbon = useAnimatedNumber(4820);
  const contracts = useAnimatedNumber(32);

  useEffect(() => {
    const t = setTimeout(() => setShowScan(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="container mx-auto px-4 py-6">
      {showScan && (
        <div className="fixed inset-0 z-50 bg-background/70 backdrop-blur-md grid place-items-center">
          <div className="relative w-64 h-64 rounded-xl overflow-hidden border border-emerald-500/40">
            <div className="absolute inset-0 scanning-grid" />
            <div className="absolute inset-0 border-2 border-emerald-500/50 rounded-xl" />
            <div className="absolute inset-4 border border-emerald-500/30 rounded-lg" />
            <div className="absolute top-2 left-2 text-xs text-emerald-500">Drone scan...</div>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <Sidebar />
        <main className="flex-1 space-y-4">
          {/* KPI cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted-foreground">Active Sustainable Farms</div>
              <div className="text-3xl font-semibold mt-1">{farms}</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted-foreground">Total Carbon Saved (kg)</div>
              <div className="text-3xl font-semibold mt-1">{carbon.toLocaleString()}</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-sm text-muted-foreground">Ongoing Smart Contracts</div>
              <div className="text-3xl font-semibold mt-1">{contracts}</div>
            </div>
          </section>

          {/* Primary grid */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2 space-y-4">
              <DroneFeed />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Ring value={86} label="pH" />
                <Ring value={64} label="Moisture" />
                <Ring value={72} label="Nitrogen" />
              </div>
            </div>
            <div className="space-y-4">
              <MiniForecast />
              <CarbonMeter />
            </div>
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2">
              <Heatmap />
            </div>
            <InsuranceLog />
          </section>

          <DigitalTwin />
          <MarketplacePreview />
        </main>
      </div>

      {/* Floating Drone Status */}
      <div className="fixed right-4 bottom-4 glass rounded-xl p-3 shadow-lg border border-emerald-500/20">
        <div className="text-xs text-muted-foreground">Drone Status</div>
        <div className="flex items-center gap-2 mt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm">Last scan: 2m · Coverage 62%</span>
        </div>
      </div>
    </div>
  );
}
