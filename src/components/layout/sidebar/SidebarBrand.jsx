import { NavLink } from "react-router-dom";
import TaskmanagementLogo from "../../../assets/images/TaskManagementLogo.png";
import styles from "./SidebarBrand.module.css";
export default function SidebarBrand() {
  return (
    <header >
      <NavLink to="/" className={styles.link}>
        <img src={TaskmanagementLogo} alt="" className={styles.logo} />
        <span className={styles.span}>Task Management</span>
      </NavLink>
    </header>
  );
}
