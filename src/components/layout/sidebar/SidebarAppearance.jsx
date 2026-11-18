
import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import styles from "./SidebarAppearance.module.css";

export default function SidebarAppearance() {
  const [theme, setTheme] = useState("light");

  return (
    <section
      className={styles.appearance}
      aria-label="Appearance"
    >
      <div
        className={styles.themeSwitcher}
        role="group"
        aria-label="Theme"
      >
        <button
          type="button"
          className={`${styles.button} ${
            theme === "light" ? styles.active : ""
          }`}
          aria-pressed={theme === "light"}
          onClick={() => setTheme("light")}
        >
          <Sun size={18} strokeWidth={1.8} />
          <span>Light</span>
        </button>

        <button
          type="button"
          className={`${styles.button} ${
            theme === "dark" ? styles.active : ""
          }`}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme("dark")}
        >
          <Moon size={18} strokeWidth={1.8} />
          <span>Dark</span>
        </button>
      </div>
    </section>
  );
}
