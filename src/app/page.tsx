import { Atom } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-obsidian bio-grid-dark px-6 text-center">
      <div className="glass-card rounded-2xl p-10 max-w-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-laser/10 text-cyan-laser border border-cyan-laser/30">
          <Atom className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-laser">
          Bio-Quantum Precision
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-lab-white">
          AlphaGenomic Laboratory
        </h1>
        <p className="mt-3 text-sm text-slate-300">
          Theme configuration and custom SVG brand mark initialized.
        </p>
      </div>
    </main>
  );
}
