import { Activity, Blocks } from "lucide-react";
import { Link } from "react-router-dom";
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

export default function Insurance() {
  const items = [
    {
      id: "0x9f...21",
      action: "Payout Executed",
      amount: 1.2,
      ts: "2m",
      status: "completed",
    },
    {
      id: "0x7a...b3",
      action: "Premium Received",
      amount: 0.3,
      ts: "1h",
      status: "completed",
    },
    {
      id: "0x4c...dd",
      action: "Claim Created",
      amount: 0.9,
      ts: "3h",
      status: "pending",
    },
    {
      id: "0x2a...ff",
      action: "Policy Renewed",
      amount: 2.1,
      ts: "1d",
      status: "completed",
    },
    {
      id: "0x1b...cc",
      action: "Claim Under Review",
      amount: 0.0,
      ts: "2d",
      status: "pending",
    },
  ];

  const totalPayouts = useAnimatedNumber(15.8);
  const activePolicies = useAnimatedNumber(8);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Blockchain Insurance</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your crop insurance policies and claims
          </p>
        </div>
        <Link to="/" className="text-sm text-primary hover:underline">
          ← Back to Dashboard
        </Link>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-muted-foreground">
              Total Payouts (ETH)
            </div>
            <Blocks className="h-5 w-5 text-primary" />
          </div>
          <div className="text-3xl font-semibold">
            {totalPayouts.toFixed(1)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">This month</div>
        </div>
        <div className="glass p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-muted-foreground">Active Policies</div>
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <div className="text-3xl font-semibold">{activePolicies}</div>
          <div className="text-xs text-muted-foreground mt-1">
            Coverage active
          </div>
        </div>
      </section>

      {/* Transaction Log */}
      <section className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium">Recent Transactions</h3>
          <Blocks className="h-5 w-5 text-primary" />
        </div>
        <ul className="space-y-2">
          {items.map((it) => (
            <li
              key={it.id}
              className="flex items-center justify-between p-3 rounded-lg bg-white/40 dark:bg-white/5 border border-border hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-2 w-2 rounded-full ${
                    it.status === "completed"
                      ? "bg-emerald-500"
                      : "bg-yellow-500 animate-pulse"
                  }`}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{it.action}</span>
                    <span className="text-xs text-muted-foreground">
                      {it.id}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {it.ts} ago
                  </div>
                </div>
              </div>
              <span className="tabular-nums font-medium">
                {it.amount > 0 ? `${it.amount} ETH` : "—"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
