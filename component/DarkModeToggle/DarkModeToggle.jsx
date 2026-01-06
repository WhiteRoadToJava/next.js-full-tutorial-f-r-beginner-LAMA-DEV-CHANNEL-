'use client';

import React, { useContext } from "react";
import  styles  from "../../component/DarkModeToggle/darkModeToggle.module.css";
import { ThemeContext } from "../../context/ThemeContext.js";

const DarkModeToggle = () => {

   const { toggle,mode } = useContext(ThemeContext);
  return (
    <div className={styles.container} onClick={toggle}>
      <div className={styles.icon}>🌙</div>
      <div className={styles.icon}>🔆</div>
      <div
        className={styles.ball}
        style={mode === "light" ? { left: "2px" } : { left: "26px" }}
      />
    </div>
  );
};

export default DarkModeToggle;
