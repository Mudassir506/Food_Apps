import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "linear-gradient(90deg, #ff512f, #dd2476)", 
      padding: "15px 30px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    },
    logo: {
      color: "white",
      fontSize: "24px",
      fontWeight: "bold",
      fontFamily: "'Segoe UI', sans-serif",
      letterSpacing: "1px",
    },
    menuIcon: {
      fontSize: "30px",
      color: "white",
      cursor: "pointer",
      display: isMobile ? "block" : "none",
    },
    navLinks: {
      listStyle: "none",
      display: isMobile ? "none" : "flex",
      gap: "25px",
      margin: 0,
      padding: 0,
      transition: "all 0.3s ease",
    },
    navLinksMobile: {
      // position: "absolute",
      top: "70px",
      // right: open ? "0" : "-220px",
      // background: "linear-gradient(180deg, #ff512f, #dd2476)",
      flexDirection: "column",
      width: "200px",
      padding: "20px",
      borderRadius: "8px 0 0 8px",
      display: "flex",
      // gap: "15px",
      // transition: "right 0.4s ease",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
      fontSize: "16px",
      fontFamily: "'Poppins', sans-serif",
      position: "relative",
      transition: "color 0.3s",
    },
    linkHover: {
      borderBottom: "2px solid yellow",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>🍕 Foodies</div>

      {isMobile && (
        <div style={styles.menuIcon} onClick={() => setOpen(!open)}>
          ☰
        </div>
      )}

      <ul style={isMobile ? styles.navLinksMobile : styles.navLinks}>
        <li><Link to="/" style={styles.link} onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/about" style={styles.link} onClick={() => setOpen(false)}>About</Link></li>
        <li><Link to="/menu" style={styles.link} onClick={() => setOpen(false)}>Menu</Link></li>
        <li><Link to="/contact" style={styles.link} onClick={() => setOpen(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
