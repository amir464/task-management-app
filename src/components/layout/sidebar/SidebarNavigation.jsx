import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CircleCheck,
  Users,
  Star,
  Trash2,
} from "lucide-react";

import { useTasksContext } from "../../../hooks/useTasksContext";
import styles from "./SidebarNavigation.module.css";

export default function SidebarNavigation() {
  const { tasks = [] } = useTasksContext();

  const activeTasks = tasks.filter((task) => !task.isDeleted);

  const counts = {
    all: activeTasks.length,
    mine: activeTasks.length,
    shared: 0,
    important: activeTasks.filter((task) => task.isImportant).length,
    trash: tasks.filter((task) => task.isDeleted).length,
  };

  return (
    <nav aria-label="Main Navigation" className={styles.navigation}>
      <ul className={styles.list}>
        <li>
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <LayoutDashboard
              size={20}
              strokeWidth={1.8}
              className={styles.icon}
            />

            <span className={styles.label}>All Tasks</span>
            <span className={styles.count}>{counts.all}</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/my-tasks"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <CircleCheck size={20} strokeWidth={1.8} className={styles.icon} />

            <span className={styles.label}>My Tasks</span>
            <span className={styles.count}>{counts.mine}</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/shared"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Users size={20} strokeWidth={1.8} className={styles.icon} />

            <span className={styles.label}>Shared with Me</span>
            <span className={styles.count}>{counts.shared}</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/important"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Star size={20} strokeWidth={1.8} className={styles.icon} />

            <span className={styles.label}>Important</span>
            <span className={styles.count}>{counts.important}</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/trash"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Trash2 size={20} strokeWidth={1.8} className={styles.icon} />

            <span className={styles.label}>Trash</span>
            <span className={styles.count}>{counts.trash}</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
