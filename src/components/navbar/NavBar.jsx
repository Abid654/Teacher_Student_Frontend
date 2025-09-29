import React from "react";
import style from "./Navbar.module.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className={style.navbar}>
      <div className={style.logo}>
        My<span className={style.app}>APP</span>
      </div>

      <div className={style["nav-links"]}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? `${style.btn} ${style.signupBtn} ${style.active}`
              : `${style.btn} ${style.signupBtn}`
          }
        >
          Sign Up
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive
              ? `${style.btn} ${style.loginBtn} ${style.active}`
              : `${style.btn} ${style.loginBtn}`
          }
        >
          Login
        </NavLink>

        {/* <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive
              ? `${style.btn} ${style.signupBtn} ${style.active}`
              : `${style.btn} ${style.signupBtn}`
          }
        >
          Teachers
        </NavLink> */}
      </div>
    </nav>
  );
}

export default Navbar;
