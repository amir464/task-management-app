import styles from "./DashboardStats.module.css";

const cards = [
  {
    id: "total",
    title: "Total Tasks",
    icon: "☷",
    color: "blue",
    value: 12,
  },
  {
    id: "completed",
    title: "Completed",
    icon: "✓",
    color: "green",
    value: 5,
  },
  {
    id: "progress",
    title: "In Progress",
    icon: "◷",
    color: "orange",
    value: 4,
  },
  {
    id: "pending",
    title: "Pending",
    icon: "!",
    color: "purple",
    value: 3,
  },
];

export default function DashboardStats() {
  return (
    <section className={styles.statsGrid}>
      {cards.map((card) => (
        <article key={card.id} className={styles.statCard}>
          <div className={`${styles.iconWrapper} ${styles[card.color]}`}>
            <span>{card.icon}</span>
          </div>

          <div className={styles.statInfo}>
            <h3>{card.value}</h3>
            <p>{card.title}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
