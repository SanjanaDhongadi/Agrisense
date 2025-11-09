import { BadgeCheck, QrCode, Video } from "lucide-react";
import { Link } from "react-router-dom";

export default function Marketplace() {
  const items = [
    {
      name: "Organic Wheat",
      farm: "Green Valley",
      price: "$24 / 20kg",
      verified: true,
    },
    {
      name: "Avocado",
      farm: "Sierra Farms",
      price: "$1.2 / ea",
      verified: true,
    },
    {
      name: "Arabica Coffee",
      farm: "Highland Co-op",
      price: "$12 / lb",
      verified: true,
    },
    {
      name: "Organic Tomatoes",
      farm: "Riverbend Farm",
      price: "$3.50 / lb",
      verified: true,
    },
    {
      name: "Fresh Corn",
      farm: "Prairie Fields",
      price: "$0.75 / ear",
      verified: false,
    },
    {
      name: "Organic Lettuce",
      farm: "Green Valley",
      price: "$2.25 / head",
      verified: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Marketplace</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse and purchase verified agricultural products
          </p>
        </div>
        <Link to="/" className="text-sm text-primary hover:underline">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <div
            key={it.name}
            className="glass rounded-xl p-4 border border-border hover:shadow-lg transition-shadow"
          >
            <div className="h-40 rounded-lg bg-gradient-to-br from-emerald-700/30 to-lime-600/20 mb-3 grid place-items-center text-muted-foreground">
              <Video className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-medium flex items-center gap-1">
                  {it.name}
                  {it.verified && (
                    <BadgeCheck className="h-4 w-4 text-emerald-500" />
                  )}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">{it.farm}</div>
              <div className="flex items-center justify-between pt-2">
                <div className="text-lg font-semibold">{it.price}</div>
                <button className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                  <QrCode className="h-3.5 w-3.5" /> Trace Source
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
