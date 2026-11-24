import { NavLink } from "react-router-dom";
import { X } from "lucide-react";

import TaskmanagementLogo from "../../../assets/images/TaskManagementLogo.png";
import styles from "./SidebarBrand.module.css";

export default function SidebarBrand({
  isOpen,
  toggleSidebar,
  closeSidebar,
  closeButtonRef,
}) {
  return (
    <header className={styles.header}>
      <NavLink
        to="/"
        className={styles.desktopLink}
        aria-label="Go to dashboard"
        onClick={closeSidebar}
      >
        <img src={TaskmanagementLogo} alt="" className={styles.logo} />

        <span className={styles.desktopBrandName}>Task Management</span>
      </NavLink>

      <button
        type="button"
        className={styles.tabletToggle}
        onClick={toggleSidebar}
        aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        aria-expanded={isOpen}
        aria-controls="app-sidebar"
      >
        <img src={TaskmanagementLogo} alt="" className={styles.logo} />

        <span className={styles.brandName}>Task Management</span>
      </button>

      {isOpen && (
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.closeButton}
          onClick={closeSidebar}
          aria-label="Close sidebar"
        >
          <X size={20} strokeWidth={1.8} />
        </button>
      )}
    </header>
  );
}
