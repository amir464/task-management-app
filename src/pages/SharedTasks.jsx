import { Link } from "react-router-dom";
import { UsersRound, Share2, ArrowRight } from "lucide-react";

import styles from "./SharedTasks.module.css";

export default function SharedTasks() {
  return (
    <section className={styles.sharedPage}>
      <header className={styles.pageHeader}>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}>
            <UsersRound size={26} />
          </div>

          <div>
            <h1>Shared with Me</h1>
            <p>Tasks shared with you by other users.</p>
          </div>
        </div>

        <span className={styles.comingSoon}>Coming Soon</span>
      </header>

      <div className={styles.emptyState}>
        <div className={styles.illustration}>
          <div className={styles.outerCircle} />

          <div className={styles.innerCircle}>
            <UsersRound size={42} strokeWidth={1.5} />
          </div>

          <div className={styles.floatingIcon}>
            <Share2 size={21} />
          </div>
        </div>

        <h2>No shared tasks yet</h2>

        <p>
          When someone shares a task with you, it will appear here. Stay tuned
          for collaboration features.
        </p>

        <Link to="/tasks" className={styles.backButton}>
          Browse All Tasks
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
