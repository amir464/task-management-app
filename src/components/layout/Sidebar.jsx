import { forwardRef } from "react";

import SidebarAppearance from "./sidebar/SidebarAppearance";
import SidebarBrand from "./sidebar/SidebarBrand";
import SidebarFilters from "./sidebar/SidebarFilters";
import SidebarNavigation from "./sidebar/SidebarNavigation";
import SidebarProfile from "./sidebar/SidebarProfile";

import styles from "./Sidebar.module.css";

const Sidebar = forwardRef(function Sidebar(
  {
    isOpen,
    toggleSidebar,
    closeSidebar,
    closeButtonRef,
    selectedStatus,
    onStatusChange,
  },
  ref,
) {
  return (
    <aside
      ref={ref}
      id="app-sidebar"
      aria-label="Sidebar navigation"
      role={isOpen ? "dialog" : undefined}
      aria-modal={isOpen ? "true" : undefined}
      data-sidebar-state={isOpen ? "expanded" : "collapsed"}
      className={`${styles.sidebar} ${isOpen ? styles.expanded : ""}`}
    >
      <SidebarBrand
        isOpen={isOpen}
        toggleSidebar={toggleSidebar}
        closeSidebar={closeSidebar}
        closeButtonRef={closeButtonRef}
      />

      <SidebarNavigation onNavigate={closeSidebar} />

      <SidebarFilters
        selectedStatus={selectedStatus}
        onStatusChange={onStatusChange}
      />

      <div className={styles.sidebarBottom}>
        <SidebarAppearance />
        <SidebarProfile />
      </div>
    </aside>
  );
});

export default Sidebar;
