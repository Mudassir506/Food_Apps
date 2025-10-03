import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h2 style={styles.logo}>🍴 FoodiesHub</h2>
          <p style={styles.text}>
            Fresh, delicious and healthy food delivered to your doorstep. Taste
            the difference with FoodiesHub!
          </p>
        </div>

        <div style={styles.section}>
          <h3 style={styles.heading}>Quick Links</h3>
          <ul style={styles.list}>
            <li>
              <a href="/" style={styles.link}>
                Home
              </a>
            </li>
            <li>
              <a href="/about" style={styles.link}>
                About
              </a>
            </li>
            <li>
              <a href="/menu" style={styles.link}>
                Menu
              </a>
            </li>
            <li>
              <a href="/contact" style={styles.link}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h3 style={styles.heading}>Contact</h3>
          <p style={styles.text}> Karachi, Pakistan</p>
          <p style={styles.text}> +92 333 1234567</p>
          <p style={styles.text}> info@foodieshub.com</p>
        </div>
      </div>
      <div style={styles.bottom}>
        <p>© 2025 Foodies App | All Rights Reserved</p>
        <p> Contact: support@foodies.com</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    padding: "40px 20px 10px 20px",
    marginTop: "50px",
    // marginLeft:"50px"
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  section: {
    flex: "1",
    margin: "10px 20px",
    minWidth: "200px",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "18px",
    marginBottom: "12px",
    borderBottom: "2px solid #ff6f61",
    display: "inline-block",
    paddingBottom: "5px",
  },
  text: {
    fontSize: "14px",
    color: "#ddd",
    margin: "5px 0",
    lineHeight: "1.5",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "14px",
    display: "block",
    margin: "6px 0",
    transition: "0.3s",
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid #444",
    marginTop: "20px",
    paddingTop: "15px",
    fontSize: "13px",
    color: "#bbb",
  },
};

export default Footer;
