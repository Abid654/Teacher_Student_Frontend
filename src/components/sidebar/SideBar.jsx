// import React from "react";
// import { useNavigate } from "react-router-dom";
// import styles from "./Sidebar.module.css";

// const SideBar = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("teacherToken");
//     navigate("/login");
//   };

//   return (
//     <div className={styles.sidebar}>
//       <div className={styles.menu}>
//         <h2 className={styles.logo}>Teacher DashBoard</h2>
//         <ul>
//           <li onClick={() => navigate("/dashboard")}>Home</li>
//           <li onClick={() => navigate("/students")}>Students</li>
//           <li onClick={() => navigate("/settings")}>Settings</li>
//         </ul>
//       </div>

//       <div className={styles.logout}>
//         <button onClick={handleLogout}>Logout</button>
//       </div>
//     </div>
//   );
// };

// export default SideBar;

import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Sidebar.module.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Current route

  const handleLogout = () => {
    localStorage.removeItem("teacherToken");
    navigate("/login");
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo} onClick={() => navigate("/dashboard")}>
        Teacher DashBoard
      </div>

      <ul className={styles.menu}>
        <li
          className={location.pathname === "/dashboard" ? styles.active : ""}
          onClick={() => navigate("/dashboard")}
        >
          Home
        </li>
        <li
          className={location.pathname === "#" ? styles.active : ""}
          onClick={() => navigate("#")}
        >
          Students
        </li>
        <li
          className={location.pathname === "#" ? styles.active : ""}
          onClick={() => navigate("#")}
        >
          Settings
        </li>
      </ul>

      <div className={styles.logout}>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;


