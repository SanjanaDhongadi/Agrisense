import { Link } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="glass rounded-xl p-10 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-muted-foreground">This page is ready to be designed. Tell Fusion what you want here and we will build it next.</p>
        <Link to="/" className="inline-block mt-4 text-sm text-primary hover:underline">← Back to Dashboard</Link>
      </div>
    </div>
  );
}
