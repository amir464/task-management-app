import styles from "./DashboardStats.module.css";
import { useTasksContext } from "../../hooks/useTasksContext";

export default function DashboardStats() {
  const { tasks } = useTasksContext();

  const activeTasks = tasks.filter((task) => !task.isDeleted);

  const cards = [
    {
      id: "total",
      title: "Total Tasks",
      icon: "☷",
      color: "blue",
      value: activeTasks.length,
    },
    {
      id: "completed",
      title: "Completed",
      icon: "✓",
      color: "green",
      value: activeTasks.filter((task) => task.status === "completed").length,
    },
    {
      id: "progress",
      title: "In Progress",
      icon: "◷",
      color: "orange",
      value: activeTasks.filter((task) => task.status === "in-progress").length,
    },
    {
      id: "pending",
      title: "Pending",
      icon: "!",
      color: "purple",
      value: activeTasks.filter((task) => task.status === "pending").length,
    },
  ];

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
