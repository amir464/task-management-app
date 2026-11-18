import { ListFilter } from "lucide-react";
import styles from "./SidebarFilters.module.css";

export default function SidebarFilters() {
  return (
    <section className={styles.filters}>
      <h3 className={styles.title}>
        <ListFilter size={20} strokeWidth={1.8} />
        Filters
      </h3>

      <fieldset className={styles.fieldset} aria-label="Filter tasks by status">
        <div className={styles.option}>
          <input
            type="radio"
            id="all"
            name="show_tasks"
            value="all"
            defaultChecked
          />
          <label htmlFor="all">All</label>
        </div>

        <div className={styles.option}>
          <input type="radio" id="pending" name="show_tasks" value="pending" />
          <label htmlFor="pending">Pending</label>
        </div>

        <div className={styles.option}>
          <input
            type="radio"
            id="in-progress"
            name="show_tasks"
            value="in-progress"
          />
          <label htmlFor="in-progress">In Progress</label>
        </div>

        <div className={styles.option}>
          <input
            type="radio"
            id="completed"
            name="show_tasks"
            value="completed"
          />
          <label htmlFor="completed">Completed</label>
        </div>
      </fieldset>
    </section>
  );
}
