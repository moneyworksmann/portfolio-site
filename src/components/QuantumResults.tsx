import { loadDemo } from "@/lib/data";

/** Placeholder until the quantum study's demo data is recorded into demo-data/quantum-finance. */
export default function QuantumResults() {
  const data = loadDemo("quantum-finance");
  if (!data) return <p className="muted">Results are being recorded from the simulator runs and will appear here.</p>;
  return null;
}
