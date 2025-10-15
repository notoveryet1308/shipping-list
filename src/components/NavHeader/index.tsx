import { NavLink } from "react-router";

import styles from "./styles.module.css";

const NavHeader = () => {
  return (
    <div className={styles.nav_header_container}>
      <NavLink
        className={({ isActive }) =>
          `${styles.nav_link} ${isActive ? styles.active : ""}`
        }
        to="/"
      >
        Create order
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `${styles.nav_link} ${isActive ? styles.active : ""}`
        }
        to="/list"
      >
        View shipping list
      </NavLink>
    </div>
  );
};

export default NavHeader;
