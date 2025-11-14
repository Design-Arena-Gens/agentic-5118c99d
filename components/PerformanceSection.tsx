import styles from "./PerformanceSection.module.css";

const efficiencyCurve = [
  { rpm: "2k", efficiency: 92 },
  { rpm: "6k", efficiency: 95 },
  { rpm: "9k", efficiency: 96.4 },
  { rpm: "12k", efficiency: 95.8 }
];

const powerBand = [
  { label: "0-3k RPM", torque: 100, commentary: "Flat torque plateau with <1% ripple" },
  { label: "3-8k RPM", torque: 82, commentary: "Field weakening maintains 88% efficiency" },
  { label: "8-12k RPM", torque: 64, commentary: "Optimized for sustained autobahn duty" }
];

export function PerformanceSection() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className="tagline">Performance Envelope</span>
        <h2>Power delivery engineered for endurance</h2>
        <p>
          Adaptive field weakening algorithms and dual-phase cooling sustain impressive efficiency
          across the full speed range. The torque plateau remains stable deep into high RPM bands,
          ensuring confident acceleration without thermal drift.
        </p>
      </div>
      <div className={styles.grid}>
        <article className={styles.chartCard}>
          <h3>Efficiency Curve</h3>
          <div className={styles.chart}>
            {efficiencyCurve.map((point) => (
              <div key={point.rpm} className={styles.chartRow}>
                <span>{point.rpm}</span>
                <div className={styles.chartBar}>
                  <div
                    className={styles.chartFill}
                    style={{ width: `${point.efficiency}%` }}
                    aria-hidden
                  >
                    <span>{point.efficiency}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
        <article className={styles.chartCard}>
          <h3>Torque Retention</h3>
          <div className={styles.chart}>
            {powerBand.map((band) => (
              <div key={band.label} className={styles.chartRow}>
                <span>{band.label}</span>
                <div className={styles.chartBar}>
                  <div
                    className={`${styles.chartFill} ${styles.torque}`}
                    style={{ width: `${band.torque}%` }}
                    aria-hidden
                  >
                    <span>{band.torque}%</span>
                  </div>
                </div>
                <p className={styles.commentary}>{band.commentary}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
