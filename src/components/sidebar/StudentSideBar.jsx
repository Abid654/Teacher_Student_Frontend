// import React from "react";
// import { useNavigate } from "react-router-dom";
// import styles from "./Sidebar.module.css";

// const SideBar = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("studentToken");
//     navigate("/login");
//   };

//   return (
//     <div className={styles.sidebar}>
//       <div className={styles.menu}>
//         <h2 className={styles.logo}>Student DashBoard</h2>
//         <ul>
//           <li onClick={() => navigate("#")}>Home</li>
//           <li onClick={() => navigate("#")}>Students</li>
//           <li onClick={() => navigate("#")}>Settings</li>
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
import styles from "./SideBar.module.css";

const SideBar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // current route check karne ke liye

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    navigate("/login");
  };

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <h2 className={styles.logo} onClick={() => navigate("#")}>
        Student Dashboard
      </h2>

      {/* Menu */}
      <ul className={styles.menu}>
        <li
          className={location.pathname === "/coursedashboard" ? styles.active : ""}
          onClick={() => navigate("/coursedashboard")}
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

      {/* Logout */}
      <div className={styles.logout}>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default SideBar;
