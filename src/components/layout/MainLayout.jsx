import { useEffect, useRef, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const sidebarRef = useRef(null);
  const closeButtonRef = useRef(null);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const openSidebar = () => {
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    if (!isSidebarOpen) return;

    const sidebar = sidebarRef.current;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (
        event.key === "Escape" &&
        window.matchMedia("(min-width: 769px) and (max-width: 1024px)").matches
      ) {
        setIsSidebarOpen(false);
        return;
      }

      if (event.key !== "Tab" || !sidebar) return;

      const focusableElements = Array.from(
        sidebar.querySelectorAll(
          "a[href], button:not([disabled]), input:not([disabled])",
        ),
      ).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          window.getComputedStyle(element).visibility !== "hidden",
      );

      if (!focusableElements.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (!sidebar.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1025px)");

    const handleDesktop = (event) => {
      if (event.matches) {
        setIsSidebarOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleDesktop);

    return () => {
      desktopQuery.removeEventListener("change", handleDesktop);
    };
  }, []);

  return (
    <div className={styles.mainLayout}>
      {isSidebarOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.sidebarBackdrop}
          onClick={closeSidebar}
        />
      )}

      <div className={styles.sidebarSlot}>
        <Sidebar
          ref={sidebarRef}
          closeButtonRef={closeButtonRef}
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          closeSidebar={closeSidebar}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />
      </div>

      <div className={styles.mainContent}>
        <Header
          onOpenSidebar={openSidebar}
          isSidebarOpen={isSidebarOpen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className={styles.main}>
          <Outlet
            context={{
              selectedStatus,
              searchQuery,
            }}
          />
        </main>
      </div>
    </div>
  );
}
