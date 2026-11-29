import { Link } from "react-router-dom";
import { ArrowLeft, House, SearchX, Compass } from "lucide-react";

import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div className={styles.content}>
        <div className={styles.illustration}>
          <div className={styles.outerCircle} />

          <div className={styles.innerCircle}>
            <SearchX
              size={76}
              strokeWidth={1.3}
              className={styles.searchIcon}
            />
          </div>

          <div className={styles.floatingIcon}>
            <Compass size={25} strokeWidth={1.6} />
          </div>

          <span className={styles.dotOne} />
          <span className={styles.dotTwo} />
          <span className={styles.dotThree} />
        </div>

        <div className={styles.errorCode}>
          4<span>0</span>4
        </div>

        <div className={styles.message}>
          <h1>Page Not Found</h1>

          <p>
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className={styles.actions}>
          <Link to="/tasks" className={styles.homeButton}>
            <House size={18} />
            Back to All Tasks
          </Link>

          <button
            type="button"
            className={styles.backButton}
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={17} />
            Go Back
          </button>
        </div>

        <div className={styles.footer}>
          <span className={styles.footerLine} />
          <span>Task Manager</span>
          <span className={styles.footerLine} />
        </div>
      </div>
    </main>
  );
}
