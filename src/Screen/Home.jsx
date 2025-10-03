import React, { useEffect, useMemo, useState } from "react";

const Home = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [newsEmail, setNewsEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("");

  const specials = useMemo(
    () => [
      {
        id: "sp1",
        name: "Cheese Pizza",
        price: "$12",
        img: "https://media.istockphoto.com/id/910195988/photo/pizza-margarita.jpg?s=612x612&w=is&k=20&c=hefBN3cB5rcC0nVXGgGC3BUcG4wUVumgzGUtZ4YicMc=",
        category: "Pizza",
      },
      {
        id: "sp2",
        name: "Chicken Burger",
        price: "$8",
        img: "https://media.istockphoto.com/id/1309352410/photo/cheeseburger-with-tomato-and-lettuce-on-wooden-board.jpg?s=612x612&w=is&k=20&c=c0vLpEaaRRJD02xoNA91ColeRjj8433u415h5xEusUo=",
        category: "Burger",
      },
      {
        id: "sp3",
        name: "Italian Pasta",
        price: "$10",
        img: "https://media.istockphoto.com/id/857927726/photo/pasta-with-meat-tomato-sauce-and-vegetables.jpg?s=612x612&w=is&k=20&c=6DNujno-V39CgJ6YW2szlLVn35I-1jXnpPJwbtKKvdI=",
        category: "Pasta",
      },
    ],
    []
  );

  const filteredSpecials = useMemo(
    () =>
      specials.filter((d) => activeTab === "All" || d.category === activeTab),
    [specials, activeTab]
  );

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const testimonials = useMemo(
    () => [
      { quote: "Best pizza in town! Super fast delivery", name: "Ali" },
      { quote: "Loved the fresh burgers and quality food", name: "Sara" },
      { quote: "Loved the outstanding service and desserts", name: "Sana" },
    ],
    []
  );
  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setTIndex((i) => (i + 1) % testimonials.length),
      3500
    );
    return () => clearInterval(id);
  }, [testimonials.length]);

  const subscribe = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsEmail);
    if (!valid) {
      setNewsStatus("Please enter a valid email");
      return;
    }
    setNewsStatus("Subscribed! Welcome to FoodiesHub ✨");
    setNewsEmail("");
    setTimeout(() => setNewsStatus(""), 2500);
  };

	const styles = {
		container: { fontFamily: "'Poppins', sans-serif", background: "#fff7f5" },
    hero: {
      background:
        "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092') center/cover",
      color: "white",
      textAlign: "center",
      padding: "100px 20px",
      borderRadius: "10px",
    },
    heroTitle: { fontSize: "40px", fontWeight: "bold", marginBottom: "10px" },
    heroText: { fontSize: "18px", marginBottom: "20px" },
    heroBtn: {
      background: "linear-gradient(90deg, #ff512f, #dd2476)",
      color: "white",
      padding: "12px 25px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
    },

    sectionTitle: {
      fontSize: "28px",
      margin: "40px 0 20px",
      textAlign: "center",
    },

    categories: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
      // width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    categoryCard: {
      background: "#fff",
      borderRadius: "10px",
      padding: "20px",
      width: "150px",
      textAlign: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "0.3s",
      width: "240px",
    },
    categoryCardHover: {
      transform: "scale(1.05)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
      background: "linear-gradient(135deg, #ff6b6b, #ffd93d)",
      color: "white",
    },

    catImg: {
      width: "100%",
      height: "100px",
      borderRadius: "8px",
      marginBottom: "10px",
      objectFit: "cover",
    },

    dishes: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px",
    },
    tabs: {
      display: "flex",
      gap: "10px",
      justifyContent: "center",
      marginBottom: "16px",
      flexWrap: "wrap",
    },
    tab: {
      padding: "8px 14px",
      borderRadius: "18px",
      border: "1px solid #eee",
      background: "#fff",
      color: "#444",
      cursor: "pointer",
      fontSize: "13px",
    },
    tabActive: {
      background: "#ff6b6b",
      borderColor: "#ff6b6b",
      color: "#fff",
    },
    dishCard: {
      background: "#fff",
      borderRadius: "10px",
      padding: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      textAlign: "center",
    },
    dishImg: {
      width: "100%",
      height: "150px",
      borderRadius: "8px",
      objectFit: "cover",
      marginBottom: "10px",
    },
    price: { fontWeight: "bold", color: "#ff512f", margin: "5px 0" },
    cartBtn: {
      background: "#ff512f",
      color: "white",
      padding: "8px 15px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "500",
    },
    cartInfo: {
      textAlign: "center",
      color: "#666",
      marginTop: "6px",
      fontSize: "13px",
    },
    toast: {
      position: "fixed",
      bottom: "22px",
      right: "22px",
      background: "#333",
      color: "#fff",
      padding: "10px 14px",
      borderRadius: "10px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      zIndex: 1000,
      transition: "all .25s ease",
    },

    why: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
    },
    whyCard: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "200px",
      textAlign: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },

    reviews: {
      display: "grid",
      gridTemplateColumns: "1fr",
      justifyItems: "center",
    },
    reviewCard: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "250px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    dots: {
      display: "flex",
      justifyContent: "center",
      gap: "6px",
      marginTop: "8px",
    },
    dot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      background: "#ddd",
    },
    dotActive: { background: "#ff6b6b" },

    newsletter: {
      marginTop: "30px",
      background: "#fff",
      padding: "18px",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      maxWidth: "560px",
      marginLeft: "auto",
      marginRight: "auto",
    },
    newsRow: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      justifyContent: "center",
    },
    newsInput: {
      flex: "1",
      minWidth: "220px",
      padding: "10px 12px",
      borderRadius: "8px",
      border: "1px solid #ddd",
      fontSize: "14px",
    },
    newsBtn: {
      background: "#ff6b6b",
      color: "#fff",
      border: "none",
      padding: "10px 16px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: 600,
    },
    newsNote: { marginTop: "8px", color: "#666", fontSize: "13px" },

    topBtn: {
      position: "fixed",
      right: "22px",
      bottom: "22px",
      background: "#ff6b6b",
      color: "#fff",
      border: "none",
      padding: "10px 14px",
      borderRadius: "20px",
      cursor: "pointer",
      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      zIndex: 900,
    },

    footer: {
      background: "#222",
      color: "white",
      textAlign: "center",
      padding: "20px",
      marginTop: "40px",
      borderRadius: "8px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Delicious Food, Delivered Fast </h1>
        <p style={styles.heroText}>
          Order your favorite meals at your doorstep
        </p>
      </div>
      {/* <div style={styles.cartInfo}>Cart Items: {cartCount}</div> */}
      <h2 style={styles.sectionTitle}>Popular Categories</h2>
      <div style={styles.categories}>
        <div style={styles.categoryCard}>
          <img
            src="https://media.istockphoto.com/id/2170408203/photo/pizza-with-prosciutto-cotto-ham-and-mushrooms.jpg?s=612x612&w=is&k=20&c=b6qGoNMyzZd-mG-XkJgCMdvMEQkCIJn4Y8JyDmWOwdk="
            alt="Pizza"
            style={styles.catImg}
          />
          <h4>Pizza</h4>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "15px",
              textAlign: "left",
              color: "gray",
            }}
          >
            Crispy on the outside, soft on the inside, mozzarella & cheddar ka
            perfect blend hand-picked vegetables & high-quality meats tangy
            tomato base with secret herbs
          </p>
        </div>
        <div style={styles.categoryCard}>
          <img
            src="https://media.istockphoto.com/id/2061716709/photo/grilled-rib-burger.jpg?s=612x612&w=is&k=20&c=jQRFDMgQyw4lizWD7t5zVOLJXxysNdz8nMHtSJH_lXM="
            alt="Burger"
            style={styles.catImg}
          />
          <h4>Burgers</h4>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "15px",
              textAlign: "left",
              color: "gray",
            }}
          >
            100% fresh chicken & beef, perfectly grilled creamy cheddar &
            mozzarella ka cheesy twist lettuce, tomatoes & pickles for freshness
            secret blend jo flavor ko next level pe le jata hai
          </p>
        </div>
        <div style={styles.categoryCard}>
          <img
            src="https://media.istockphoto.com/id/1303977605/photo/five-cocktails-in-hands-joined-in-celebratory-toast.jpg?s=612x612&w=is&k=20&c=7cRC1OL7UXrVBjCristF8EYi56JrUBYxL_SvEUv43_M="
            alt="Drinks"
            style={styles.catImg}
          />
          <h4>Drinks</h4>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "15px",
              textAlign: "left",
              color: "gray",
            }}
          >
            Fresh juices, soft drinks & mocktails real fruits and premium syrups
            blended to perfection the ultimate companion for pizza, burgers &
            fries
          </p>
        </div>
        <div style={styles.categoryCard}>
          <img
            src="https://media.istockphoto.com/id/954817280/photo/traditional-turkish-food-minced-pide.jpg?s=612x612&w=is&k=20&c=GAKLM-dYUh-39m3vVpCHs8LDbp5wSzkc9rzr9Kt1Xrg="
            alt="Desserts"
            style={styles.catImg}
          />
          <h4>Desserts</h4>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "15px",
              textAlign: "left",
              color: "gray",
            }}
          >
            Crispy on the outside, soft on the inside, mozzarella & cheddar ka
            perfect blend hand-picked vegetables & high-quality meats tangy
            tomato base with secret herbs
          </p>
        </div>
      </div>
      <h2 id="specials-section" style={styles.sectionTitle}>
        Our Special Dishes
      </h2>
      <div style={styles.dishes}>
        {filteredSpecials.map((d) => (
          <div key={d.id} style={styles.dishCard}>
            <img src={d.img} alt={d.name} style={styles.dishImg} />
            <h3>{d.name}</h3>
            <p style={styles.price}>{d.price}</p>
            <button style={styles.cartBtn}>Order Now</button>
          </div>
        ))}
      </div>
      <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
      <div style={styles.why}>
        <div style={styles.whyCard}>
          <h3>Fast Delivery</h3>
          <p style={{ color: "gray" }}>
            Get your food within 30 minutes of your order
          </p>
        </div>
        <div style={styles.whyCard}>
          <h3>Fresh Food</h3>
          <p style={{ color: "gray" }}>
            We serve only fresh meals and ingredients
          </p>
        </div>
        <div style={styles.whyCard}>
          <h3> 24/7 Support</h3>
          <p style={{ color: "gray" }}>We are always here for you 24/7</p>
        </div>
      </div>
      <h2 style={styles.sectionTitle}>What Our Customers Say</h2>
      <div style={styles.reviews}>
        <div style={styles.reviewCard}>
          <p style={{ color: "gray" }}>"{testimonials[tIndex].quote}"</p>
          <h4>- {testimonials[tIndex].name}</h4>
          <span>⭐⭐⭐⭐⭐</span>
        </div>
      </div>
      <div style={styles.dots}>
        {testimonials.map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.dot,
              ...(i === tIndex ? styles.dotActive : {}),
            }}
          />
        ))}
      </div>

      <div style={styles.newsletter}>
        <h3 style={{ margin: 0 }}>Get exclusive deals in your inbox</h3>
        <p style={{ color: "#666", marginTop: "6px" }}>
          Join our newsletter for tasty updates.
        </p>
        <form style={styles.newsRow} onSubmit={subscribe}>
          <input
            style={styles.newsInput}
            placeholder="Enter your email"
            value={newsEmail}
            onChange={(e) => setNewsEmail(e.target.value)}
          />
          <button style={styles.newsBtn} type="submit">
            Subscribe
          </button>
        </form>
        {newsStatus ? <div style={styles.newsNote}>{newsStatus}</div> : null}
      </div>

      {toast ? <div style={styles.toast}>{toast}</div> : null}
      <button
        aria-label="Back to top"
        style={styles.topBtn}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ Top
      </button>
    </div>
  );
};

export default Home;
