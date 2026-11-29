import { ListFilter } from "lucide-react";
import styles from "./SidebarFilters.module.css";

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "pending",
    label: "Pending",
  },
  {
    id: "in-progress",
    label: "In Progress",
  },
  {
    id: "completed",
    label: "Completed",
  },
];

export default function SidebarFilters({
  selectedStatus = "all",
  onStatusChange,
}) {
  return (
    <section className={styles.filters}>
      <h3 className={styles.title}>
        <ListFilter size={20} strokeWidth={1.8} />
        Filters
      </h3>

      <fieldset className={styles.fieldset} aria-label="Filter tasks by status">
        {filters.map((filter) => (
          <div className={styles.option} key={filter.id}>
            <input
              type="radio"
              id={`task-filter-${filter.id}`}
              name="show_tasks"
              value={filter.id}
              checked={selectedStatus === filter.id}
              onChange={() => onStatusChange?.(filter.id)}
            />

            <label htmlFor={`task-filter-${filter.id}`}>{filter.label}</label>
          </div>
        ))}
      </fieldset>
    </section>
  );
}
