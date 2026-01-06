'use client';

import React from "react";
import Link from "next/link";
import styles from "./navbar.module.css";
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle.jsx";


const links = [
  {
    id: 1,
    title: "Home",
    url: "/",
  },
  {
    id: 2,
    title: "Portfolio",
    url: "/portfolio",
  },
  {
    id: 3,
    title: "Blog",
    url: "/blog",
  },
  {
    id: 4,
    title: "About",
    url: "/about",
  },
  {
    id: 5,
    title: "Contact",
    url: "/contact",
  },
  {
    id: 6,
    title: "Dashboard",
    url: "/dashboard",
  },
];

const Navbar = () => {
  return (
    <div className={styles.container}>
      <Link className={styles.logo} href="/">Lamamia</Link>
      <div className={styles.links}>
      <DarkModeToggle />
        {links.map((link) => {
          return (
              <Link key={link.id} className={styles.link}href={link.url}>
                {link.title}
              </Link>
          );
        })}
        <button className={styles.logout}>Logout</button>
      </div>
      
    </div>
  );
};

export default Navbar;
