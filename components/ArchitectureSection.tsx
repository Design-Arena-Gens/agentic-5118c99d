import styles from "./ArchitectureSection.module.css";

const layers = [
  {
    title: "Electromagnetic Core",
    points: [
      "Segmented grain-oriented silicon steel laminations minimize eddy losses.",
      "Neodymium (NdFeB) magnets with H-class bonding for 220°C survivability."
    ],
    badge: "Core Physics"
  },
  {
    title: "Thermal & Structural",
    points: [
      "Carbon composite shell with honeycomb reinforcement keeps mass to 4.7 kg.",
      "Micro-channel cold plates linked to vehicle thermal loop using ReCool Xconnect manifolds."
    ],
    badge: "Structural"
  },
  {
    title: "Power Electronics",
    points: [
      "SiC MOSFET inverter module w/ 1200 V rating & 250 kHz switching ceiling.",
      "Integrated gate driver with predictive dead-time compensation <40 ns."
    ],
    badge: "Inverter Stack"
  },
  {
    title: "Control Intelligence",
    points: [
      "Redundant Cortex-M7 MCUs running model-predictive FOC with sensor fusion.",
      "Dual redundant resolver + Hall array ensures fail-operational rotor sensing."
    ],
    badge: "Control Layer"
  }
];

export function ArchitectureSection() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className="tagline">Architecture Stack</span>
        <h2>Integrated hardware-software vertical</h2>
        <p>
          AuroraDrive X12 is delivered as a vertically integrated propulsion module. Each layer is
          co-designed to eliminate bottlenecks between magnetic performance, structural integrity,
          thermal stability, and digital control.
        </p>
      </div>
      <div className={styles.layers}>
        {layers.map((layer) => (
          <div key={layer.title} className={styles.layerCard}>
            <div className={styles.layerHeader}>
              <span className={styles.badge}>{layer.badge}</span>
              <h3>{layer.title}</h3>
            </div>
            <ul>
              {layer.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
