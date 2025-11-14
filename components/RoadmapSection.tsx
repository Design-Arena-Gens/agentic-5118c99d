import styles from "./RoadmapSection.module.css";

const phases = [
  {
    quarter: "Q2 2024",
    title: "Design Freeze & EVT",
    details: [
      "CAD finalization with DFMEA closed at <50 RPN residual.",
      "Electromagnetic validation across 35 prototypes."
    ]
  },
  {
    quarter: "Q4 2024",
    title: "Powertrain Integration",
    details: [
      "SiC inverter co-packaged with dry-break thermal interface.",
      "ASIL-D safety case completed for dual MCU control path."
    ]
  },
  {
    quarter: "Q2 2025",
    title: "Validation & Compliance",
    details: [
      "Endurance cycles: 1,200 hrs @ 90% load with no insulation degradation.",
      "Noise target achieved: <68 dBA @ 6k RPM in semi-anechoic chamber."
    ]
  },
  {
    quarter: "Q4 2025",
    title: "Start of Production",
    details: [
      "Supply chain locked (Tier-1 magnetics, carbon housing vendor).",
      "VDA 6.3 process audit passed; Vercel digital twin monitoring live."
    ]
  }
];

export function RoadmapSection() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className="tagline">Roadmap</span>
        <h2>Launch trajectory toward production</h2>
        <p>
          A tightly orchestrated program transitions AuroraDrive X12 from engineering validation to
          volume deployment. Digital twins sync with manufacturing telemetry, maintaining
          traceability from prototype to production.
        </p>
      </div>
      <div className={styles.timeline}>
        {phases.map((phase, index) => (
          <article key={phase.quarter} className={styles.phase}>
            <div className={styles.marker}>
              <span>{index + 1}</span>
            </div>
            <div className={styles.phaseBody}>
              <header>
                <span className={styles.quarter}>{phase.quarter}</span>
                <h3>{phase.title}</h3>
              </header>
              <ul>
                {phase.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
