import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CloudRain,
  CloudSun,
  Grid3X3,
  LayoutDashboard,
  Sprout,
  Sun,
  TrendingDown,
  TrendingUp,
  Video,
  Zap,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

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

function Ring({
  value,
  label,
  center,
  colorFrom = "#34d399",
  colorTo = "#84cc16",
}: {
  value: number;
  label: string;
  center?: React.ReactNode;
  colorFrom?: string;
  colorTo?: string;
}) {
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
          <span className="text-xl font-semibold">{center ?? `${v}%`}</span>
        </div>
      </div>
      <span className="mt-2 text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

// New KPI Components
function AlertKPI({ count }: { count: number }) {
  return (
    <div className="glass p-4 rounded-xl border-l-4 border-l-red-500">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">
            Alerts Needing Attention
          </div>
          <div className="text-3xl font-semibold mt-1 text-red-500">
            <p>{count}</p>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            High priority issues
          </div>
        </div>
        <AlertTriangle className="h-8 w-8 text-red-500/50" />
      </div>
    </div>
  );
}

function FarmHealthKPI({ score }: { score: number }) {
  const getColor = (score: number) => {
    if (score >= 80) return "text-emerald-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="glass p-4 rounded-xl border-l-4 border-l-emerald-500">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">
            Overall Farm Health
          </div>
          <div className={cn("text-3xl font-semibold mt-1", getColor(score))}>
            {score}%
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Based on all sensors
          </div>
        </div>
        <Sprout className="h-8 w-8 text-emerald-500/50" />
      </div>
    </div>
  );
}

function YieldRiskKPI({ risk }: { risk: "Low" | "Moderate" | "High" }) {
  const riskConfig = {
    Low: {
      color: "text-emerald-500",
      border: "border-l-emerald-500",
      iconColor: "text-emerald-500/50",
      icon: TrendingUp,
    },
    Moderate: {
      color: "text-yellow-500",
      border: "border-l-yellow-500",
      iconColor: "text-yellow-500/50",
      icon: Activity,
    },
    High: {
      color: "text-red-500",
      border: "border-l-red-500",
      iconColor: "text-red-500/50",
      icon: TrendingDown,
    },
  };
  const config = riskConfig[risk];
  const Icon = config.icon;

  return (
    <div className={cn("glass p-4 rounded-xl border-l-4", config.border)}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">
            Predicted Yield Risk
          </div>
          <div className={cn("text-3xl font-semibold mt-1", config.color)}>
            {risk}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Weather & health data
          </div>
        </div>
        <Icon className={cn("h-8 w-8", config.iconColor)} />
      </div>
    </div>
  );
}

// AI-Powered Recommendations Component
function AIRecommendations() {
  const forecast = useMemo(
    () => [
      { day: "Today", icon: Sun, temp: 28, condition: "Sunny" },
      { day: "Tomorrow", icon: CloudRain, temp: 22, condition: "Rain" },
      { day: "Day 3", icon: CloudSun, temp: 25, condition: "Partly Cloudy" },
      { day: "Day 4", icon: Sun, temp: 30, condition: "Sunny" },
      { day: "Day 5", icon: Sun, temp: 29, condition: "Sunny" },
    ],
    [],
  );

  const recommendations = useMemo(
    () => [
      {
        type: "warning",
        message:
          "High rain predicted in 48 hours. Recommendation: Postpone pesticide/fertilizer application on Field B and C to prevent waste.",
        priority: "high",
      },
      {
        type: "alert",
        message:
          "High heat & no rain forecasted. Recommendation: Irrigation systems for the 'Avocado' plot show low moisture. Prioritize irrigation there.",
        priority: "high",
      },
      {
        type: "info",
        message:
          "Optimal conditions for harvesting in Field A expected in 3 days. Plan harvest schedule accordingly.",
        priority: "medium",
      },
    ],
    [],
  );

  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">AI-Powered Recommendations</h3>
        <Zap className="h-5 w-5 text-primary" />
      </div>

      {/* Forecast Icons */}
      <div className="grid grid-cols-5 gap-2 mb-4 pb-4 border-b border-border">
        {forecast.map((day, i) => {
          const Icon = day.icon;
          return (
            <div key={i} className="text-center">
              <div className="text-xs text-muted-foreground mb-1">
                {day.day}
              </div>
              <Icon className="h-6 w-6 mx-auto text-primary mb-1" />
              <div className="text-xs font-medium">{day.temp}°</div>
              <div className="text-[10px] text-muted-foreground">
                {day.condition}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div className="space-y-3">
        {recommendations.map((rec, i) => (
          <div
            key={i}
            className={cn(
              "p-3 rounded-lg border text-sm",
              rec.type === "warning" &&
                "bg-yellow-500/10 border-yellow-500/20 text-yellow-700 dark:text-yellow-400",
              rec.type === "alert" &&
                "bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400",
              rec.type === "info" &&
                "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
            )}
          >
            <div className="flex items-start gap-2">
              <AlertTriangle
                className={cn(
                  "h-4 w-4 mt-0.5 shrink-0",
                  rec.type === "warning" &&
                    "text-yellow-600 dark:text-yellow-500",
                  rec.type === "alert" && "text-red-600 dark:text-red-500",
                  rec.type === "info" && "text-blue-600 dark:text-blue-500",
                )}
              />
              <p className="text-xs leading-relaxed">{rec.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Live Field Analysis Component (consolidates sensors and heatmap)
function LiveFieldAnalysis() {
  const heatmapCells = useMemo(
    () => Array.from({ length: 96 }, () => Math.random()),
    [],
  );

  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Live Field Analysis</h3>
        <Grid3X3 className="h-5 w-5 text-primary" />
      </div>

      {/* Sensor Readings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Ring value={42} label="NDVI" center={<p>0.42</p>} />
        <Ring value={64} label="Moisture" />
        <Ring value={72} label="Overall Crop Health" />
      </div>

      {/* Heatmap */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">
            Crop Health Heatmap
          </span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded bg-emerald-500" />
              <span>Healthy</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded bg-yellow-500" />
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded bg-red-500" />
              <span>Critical</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-1">
          {heatmapCells.map((v, i) => (
            <div
              key={i}
              className="h-3.5 rounded cursor-pointer hover:opacity-80 transition-opacity"
              style={{
                backgroundColor: `hsl(${120 * v}, 70%, ${35 + v * 25}%)`,
              }}
              title={`Health: ${Math.round(v * 100)}%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DroneFeed() {
  return (
    <div className="relative glass rounded-xl overflow-hidden">
      <div className="absolute left-3 top-3 z-10 text-xs px-2 py-1 rounded bg-red-500 text-white shadow">
        LIVE
      </div>
      <div className="aspect-video w-full" />
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
        <div className="px-2 py-1 rounded bg-black/60 text-white backdrop-blur">
          Drone A · 120m · 4K
        </div>
        <div className="px-2 py-1 rounded bg-black/60 text-white backdrop-blur">
          Coverage: 62%
        </div>
      </div>
    </div>
  );
}

// Interactive Digital Twin with heatmap overlay and clickable areas
function DigitalTwin() {
  const [selectedArea, setSelectedArea] = useState<{
    id: string;
    issue: string;
    severity: "critical" | "warning" | "info";
    details: string;
    location: string;
  } | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);

  // Simulated problem areas based on heatmap data
  type Area = {
    id: string;
    x: number;
    y: number;
    issue: string;
    severity: "critical" | "warning" | "info";
    details: string;
    location: string;
  };
  const problemAreas = useMemo<Area[]>(
    () => [
      {
        id: "area-1",
        x: 25,
        y: 30,
        issue: "Pest Infestation Detected",
        severity: "critical" as const,
        details:
          "Aphid infestation detected in this section. Immediate treatment recommended.",
        location: "Field B, Sector 3",
      },
      {
        id: "area-2",
        x: 65,
        y: 45,
        issue: "Critical Low Nitrogen",
        severity: "critical" as const,
        details:
          "Nitrogen levels below 40%. Fertilizer application required within 48 hours.",
        location: "Field C, Sector 1",
      },
      {
        id: "area-3",
        x: 45,
        y: 70,
        issue: "Low Moisture Level",
        severity: "warning" as const,
        details: "Soil moisture at 35%. Consider irrigation scheduling.",
        location: "Field A, Sector 4",
      },
    ],
    [],
  );

  return (
    <div className="glass p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">3D Digital Twin</h3>
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
        >
          {showHeatmap ? "Hide" : "Show"} Heatmap Overlay
        </button>
      </div>
      <div className="rounded-xl overflow-hidden border border-border bg-gradient-to-br from-emerald-500/10 to-lime-500/10 relative">
        <div
          className="sketchfab-embed-wrapper"
          style={{ width: "100%", height: "500px", position: "relative" }}
        >
          <iframe
            title="Farmland Terrain"
            frameBorder="0"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
            src="https://sketchfab.com/models/a0e013d5035c44e39cbe04dbd872d9a2/embed"
            style={{
              width: "100%",
              height: "100%",
              border: "none",
            }}
          />
          {/* Interactive Overlay for clickable areas */}
          {showHeatmap && (
            <div className="absolute inset-0 pointer-events-none">
              {problemAreas.map((area) => (
                <button
                  key={area.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedArea({
                      id: area.id,
                      issue: area.issue,
                      severity: area.severity,
                      details: area.details,
                      location: area.location,
                    });
                  }}
                  className="absolute pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${area.x}%`, top: `${area.y}%` }}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer",
                      area.severity === "critical" && "bg-red-500",
                      area.severity === "warning" && "bg-yellow-500",
                      area.severity === "info" && "bg-blue-500",
                    )}
                  />
                  <div
                    className={cn(
                      "absolute left-1/2 top-full mt-2 transform -translate-x-1/2 px-2 py-1 rounded text-xs font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10",
                      area.severity === "critical" && "bg-red-600",
                      area.severity === "warning" && "bg-yellow-600",
                      area.severity === "info" && "bg-blue-600",
                    )}
                  >
                    {area.issue}
                  </div>
                </button>
              ))}
            </div>
          )}
          <p className="text-xs text-muted-foreground p-2 text-center bg-background/80 backdrop-blur-sm">
            <a
              href="https://sketchfab.com/3d-models/farmland-terrain-a0e013d5035c44e39cbe04dbd872d9a2?utm_medium=embed&utm_campaign=share-popup&utm_content=a0e013d5035c44e39cbe04dbd872d9a2"
              target="_blank"
              rel="nofollow"
              className="font-semibold text-primary hover:underline"
            >
              Farmland Terrain
            </a>{" "}
            by{" "}
            <a
              href="https://sketchfab.com/heledahn?utm_medium=embed&utm_campaign=share-popup&utm_content=a0e013d5035c44e39cbe04dbd872d9a2"
              target="_blank"
              rel="nofollow"
              className="font-semibold text-primary hover:underline"
            >
              SM5 by Heledahn
            </a>{" "}
            on{" "}
            <a
              href="https://sketchfab.com?utm_medium=embed&utm_campaign=share-popup&utm_content=a0e013d5035c44e39cbe04dbd872d9a2"
              target="_blank"
              rel="nofollow"
              className="font-semibold text-primary hover:underline"
            >
              Sketchfab
            </a>
          </p>
        </div>
      </div>

      {/* Dialog for area details */}
      <Dialog open={!!selectedArea} onOpenChange={() => setSelectedArea(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedArea?.severity === "critical" && (
                <AlertTriangle className="h-5 w-5 text-red-500" />
              )}
              {selectedArea?.severity === "warning" && (
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
              )}
              {selectedArea?.severity === "info" && (
                <Activity className="h-5 w-5 text-blue-500" />
              )}
              {selectedArea?.issue}
            </DialogTitle>
            <DialogDescription>{selectedArea?.location}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {selectedArea?.details}
            </p>
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
                View Details
              </button>
              <button className="flex-1 px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">
                Dismiss
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Sidebar() {
  const items = [
    { label: "Dashboard", icon: LayoutDashboard, to: "/" },
    { label: "AgriKisan Union", icon: Activity, to: "/insurance" },
    { label: "Risk Assessment", icon: Sprout, to: "/climate-ledger" },
  ];
  return (
    <aside className="hidden lg:flex flex-col gap-2 w-60 shrink-0 pr-2">
      {items.map((it) => (
        <Link
          key={it.label}
          to={it.to}
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/70 glass text-left transition-colors"
        >
          <it.icon className="h-5 w-5 text-primary" />
          <span className="text-sm">{it.label}</span>
        </Link>
      ))}
    </aside>
  );
}

export default function Index() {
  const alerts = useAnimatedNumber(3);
  const farmHealth = useAnimatedNumber(85);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex gap-4">
        <main className="flex-1 space-y-4">
          {/* New Focused KPI cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <AlertKPI count={alerts} />
            <FarmHealthKPI score={farmHealth} />
            <YieldRiskKPI risk="Moderate" />
          </section>

          {/* Primary grid - Drone Feed and AI Recommendations */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2">
              <DroneFeed />
            </div>
            <div>
              <AIRecommendations />
            </div>
          </section>

          <div className="flex flex-col relative mt-5 pb-7">
            <div className="font-medium">Drone Multispectral Imagery</div>
            <img
              loading="lazy"
              src="https://cdn.builder.io/api/v1/image/assets%2F598eaaa8e55b45c5a94a7f824f43a2a4%2Fe957fb80ccbe413591df18fe2642dd27?width=1600"
              style={{
                aspectRatio: "2.91 / 1",
                objectFit: "cover",
                objectPosition: "center",
              }}
              className="w-full mt-5 min-w-5 min-h-5 overflow-hidden"
            />
          </div>

          {/* Live Field Analysis */}
          <section>
            <LiveFieldAnalysis />
          </section>

          {/* Interactive 3D Digital Twin */}
          <section>
            <DigitalTwin />
          </section>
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
