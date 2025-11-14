import styles from "./ModelShowcase.module.css";

const differentiators = [
  {
    title: "Axial Flux Topology",
    body: "Dual-rotor + single stator architecture reduces magnetic path length, boosting torque density by 32% over radial designs.",
    highlight: "32% ↑ torque density"
  },
  {
    title: "Liquid Micro-channel Cooling",
    body: "Phase-change coolant channels woven into the stator laminations maintain coil temperatures <65°C at continuous load.",
    highlight: "<65°C steady-state"
  },
  {
    title: "Smart Field-Oriented Control",
    body: "Model-predictive FOC firmware adapts to load transients in <6 ms, preserving efficiency under aggressive throttle sweeps.",
    highlight: "6 ms response"
  }
];

const specGrid = [
  { label: "Frame Size", value: "245 mm OD × 86 mm axial" },
  { label: "Pole Pair Count", value: "10 pole pairs" },
  { label: "Continuous Torque", value: "335 Nm @ 400 Arms" },
  { label: "Peak Torque", value: "640 Nm @ 20 s" },
  { label: "Nominal Voltage", value: "750 V DC" },
  { label: "Ingress Protection", value: "IP67 / IP6K9K optional" }
];

export function ModelShowcase() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <div>
          <span className="tagline">Best Model Overview</span>
          <h2>AuroraDrive X12 — flagship BLDC platform</h2>
          <p>
            Engineered for premium EVs and aerospace-grade propulsion. The X12 module fuses axial
            flux efficiency with adaptive control logic to deliver exceptional torque density,
            acoustic comfort, and thermal robustness.
          </p>
        </div>
        <div className={styles.badgeStack}>
          <div className={styles.pill}>TRL 7 validated</div>
          <div className={styles.pill}>Automotive Grade</div>
          <div className={styles.pill}>DO-160 EMI compliant</div>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.differentiators}>
          {differentiators.map((item) => (
            <article key={item.title} className={styles.card}>
              <header>
                <span className={styles.highlight}>{item.highlight}</span>
                <h3>{item.title}</h3>
              </header>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className={styles.specs}>
          <div className={styles.specsHeader}>
            <h3>Key Specifications</h3>
            <span className="badge">Configurable Modules</span>
          </div>
          <dl className={styles.specsGrid}>
            {specGrid.map((spec) => (
              <div key={spec.label} className={styles.specItem}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
