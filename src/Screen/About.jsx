import React, { useEffect, useState } from "react";

function About() {
  const [stats, setStats] = useState({ customers: 0, dishes: 0, cities: 0 });

  useEffect(() => {
    // simple count-up animation
    const targets = { customers: 5000, dishes: 120, cities: 8 };
    const durationMs = 7000;
    const startTs = performance.now();

    let raf = 0;
    const tick = (ts) => {
      const t = Math.min(1, (ts - startTs) / durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      setStats({
        customers: Math.floor(targets.customers * ease),
        dishes: Math.floor(targets.dishes * ease),
        cities: Math.floor(targets.cities * ease),
      });
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>About Us</h1>
      <p style={styles.subtitle}>
        Bringing freshness and flavor to your doorstep
      </p>

      <div style={styles.content}>
        <div style={styles.imageContainer}>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Delicious Food"
            style={styles.image}
          />
        </div>

        <div style={styles.textContainer}>
          <h2 style={styles.heading}>Who We Are</h2>
          <p style={styles.text}>
            At FoodiesHub, we believe food is more than just a
            meal—it's an experience. Our mission is to provide fresh, healthy,
            and delicious meals crafted with love and delivered with care.
          </p>

          <h2 style={styles.heading}>Our Values</h2>
          <ul style={styles.list}>
            <li> Fresh & Organic Ingredients</li>
            <li>Hygienic Cooking & Packaging</li>
            <li>Quick & Safe Delivery</li>
            <li>Customer Satisfaction First</li>
          </ul>

          <h2 style={styles.heading}>Our Story</h2>
          <p style={styles.text}>
            Starting from a small kitchen in Karachi, we’ve grown into a trusted
            food delivery service loved by thousands. Every recipe we prepare is
            inspired by authentic flavors and crafted to bring joy to your taste
            buds.
          </p>

          <div style={styles.statsRow}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.customers.toLocaleString()}</div>
              <div style={styles.statLabel}>Happy Customers</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.dishes}</div>
              <div style={styles.statLabel}>Signature Dishes</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{stats.cities}</div>
              <div style={styles.statLabel}>Areas Served</div>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.teamSection}>
        <h2 style={styles.title}>
          Meet Our Team
        </h2>
        <div style={styles.teamGrid}>
          {[
            {
              name: "Ayesha Khan",
              role: "Head Chef",
              img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
            },
            {
              name: "Usman Ali",
              role: "Operations Lead",
              img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
            },
            {
              name: "Haris Khan",
              role: "Manager",
              img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61",
            },
          ].map((m) => (
            <div key={m.name} style={styles.memberCard}>
              <img src={m.img} alt={m.name} style={styles.memberImg} />
              <div style={styles.memberName}>{m.name}</div>
              <div style={styles.memberRole}>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "50px 20px",
    maxWidth: "1200px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
    background: "#f5f8ff",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "10px",
    color: "#333",
  },
  subtitle: {
    fontSize: "18px",
    textAlign: "center",
    marginBottom: "40px",
    color: "#666",
  },
  content: {
    display: "flex",
    flexWrap: "wrap",
    gap: "30px",
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    flex: "1",
    textAlign: "center",
  },
  image: {
    width: "100%",
    maxWidth: "500px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
  textContainer: {
    flex: "1",
    minWidth: "300px",
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 2fr))",
    gap: "16px",
    marginTop: "20px",
  },
  statCard: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    padding: "18px",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#ff6f61",
  },
  statLabel: {
    marginTop: "6px",
    fontSize: "13px",
    color: "#666",
  },
  teamSection: {
    marginTop: "36px",
  },
  teamGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },
  memberCard: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    padding: "16px",
    textAlign: "center",
  },
  memberImg: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  memberName: {
    fontWeight: "600",
    color: "#333",
  },
  memberRole: {
    fontSize: "13px",
    color: "#777",
  },
  heading: {
    fontSize: "22px",
    margin: "20px 0 10px 0",
    color: "#ff6f61",
  },
  text: {
    fontSize: "16px",
    color: "#444",
    lineHeight: "1.6",
    marginBottom: "15px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    fontSize: "16px",
    color: "#333",
    lineHeight: "1.8",
  },
};

export default About;
