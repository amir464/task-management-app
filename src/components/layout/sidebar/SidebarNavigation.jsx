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
            <LayoutDashboard size={20} strokeWidth={1.8} />
            All Tasks
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/my-tasks"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <CircleCheck size={20} strokeWidth={1.8} />
            My Tasks
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/shared"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Users size={20} strokeWidth={1.8} />
            Shared with Me
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/important"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Star size={20} strokeWidth={1.8} />
            Important
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/trash"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <Trash2 size={20} strokeWidth={1.8} />
            Trash
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
