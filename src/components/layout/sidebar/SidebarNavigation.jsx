import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CircleCheck,
  Users,
  Star,
  Trash2,
} from "lucide-react";
import styles from "./SidebarNavigation.module.css";

export default function SidebarNavigation() {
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
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
