import type { ReactNode } from "react";
import { useCountUp } from "../hooks/useCountUp";

interface MetricCardProps {
  icon: ReactNode;
  note: string;
  title: string;
  tone: "blue" | "green" | "purple";
  value: number;
  formatter: (value: number) => string;
}

// Summary cards count up from zero whenever their value changes.
export function MetricCard({ icon, note, title, tone, value, formatter }: MetricCardProps) {
  const animatedValue = useCountUp(value);

  return (
    <section className="metric-card">
      <div className={`metric-icon ${tone}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <strong>{formatter(animatedValue)}</strong>
        <span>{note}</span>
      </div>
    </section>
  );
}
