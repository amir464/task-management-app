import { UserRound, ChevronsUpDown } from "lucide-react";
import styles from "./SidebarProfile.module.css";

export default function SidebarProfile() {
  return (
    <footer className={styles.profile}>
      <div className={styles.avatar} aria-hidden="true">
        <UserRound size={22} strokeWidth={1.8} />
      </div>

      <div className={styles.userInfo}>
        <p className={styles.userName}>Alex Johnson</p>
        <p className={styles.accountType}>Personal Account</p>
      </div>

      <ChevronsUpDown
        size={18}
        strokeWidth={1.8}
        className={styles.chevron}
        aria-hidden="true"
      />
    </footer>
  );
}
