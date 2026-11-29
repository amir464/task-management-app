import { Menu, Search, Bell, Settings } from "lucide-react";
import styles from "./Header.module.css";

export default function Header({
  onOpenSidebar,
  isSidebarOpen,
  searchQuery = "",
  onSearchChange,
}) {
  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={onOpenSidebar}
        aria-label="Open sidebar"
        aria-expanded={isSidebarOpen}
        aria-controls="app-sidebar"
      >
        <Menu size={22} strokeWidth={1.8} />
      </button>

      <div className={styles.search}>
        <Search size={21} strokeWidth={2} />

        <input
          type="search"
          placeholder="Search tasks..."
          aria-label="Search tasks"
          value={searchQuery}
          onChange={(event) => onSearchChange?.(event.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <div className={styles.actionItem}>
          <Bell size={23} strokeWidth={1.8} />
          <span className={styles.badge}>3</span>
        </div>

        <Settings size={23} strokeWidth={1.8} />
      </div>
    </header>
  );
}
