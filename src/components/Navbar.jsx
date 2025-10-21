import React from "react";
import style from "./Navbar.module.css";
import "../App.css";

const Navbar = () => {
  return (
    <header className={style.header}>
      <nav className={style.navbarContainer}>
        <h1 className={style.logo}>Premium Shoe</h1>
        <ul className={style.navlinks}>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
