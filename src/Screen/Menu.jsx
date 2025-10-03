import React, { useMemo, useState } from "react";

function Menu() {
  // Dummy food items
  const menuItems = [
    {
      id: 1,
      name: "Cheese Burger",
      price: "Rs. 450",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      desc: "Juicy beef patty with melted cheese and fresh veggies.",
      category: "Burger",
    },
    {
      id: 2,
      name: "Margherita Pizza",
      price: "Rs. 850",
      image: "https://media.istockphoto.com/id/2200205171/photo/neapolitan-pizza-with-artichokes-and-tomato-brought-in-hand-by-a-waiter-at-the-restaurant.jpg?s=1024x1024&w=is&k=20&c=dEzRMDnyWmf4AVdMJr-zS1s5bfjE3Z5sYrBXEnuGvB4=",
      desc: "Classic pizza topped with fresh mozzarella and basil.",
      category: "Pizza",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      price: "Rs. 300",
      image: "https://media.istockphoto.com/id/1058029096/photo/chicken-biryani.jpg?s=1024x1024&w=is&k=20&c=WsbuHWOyKZJ0q09ZI-gZbUZYVTF1LE2aeo3RK2UierU=",
      desc: "Authentic Karachi-style biryani with rich spices.",
      category: "Rice",
    },
    {
      id: 4,
      name: "Pasta Alfredo",
      price: "Rs. 550",
      image: "https://media.istockphoto.com/id/2170294525/photo/yummy-cream-sauce-chicken-mushroom-on-a-plate-food-menu.jpg?s=1024x1024&w=is&k=20&c=vH1fpD6G7YQBhTsB6yQNfSQAECy7TDXiWr0ItayUQFM=",
      desc: "Creamy Alfredo pasta with grilled chicken.",
      category: "Pasta",
    },
    {
      id: 5,
      name: "Pepperoni Pizza",
      price: "Rs. 990",
      image: "https://media.istockphoto.com/id/1146536318/photo/pepperoni-pizza-closeup.jpg?s=1024x1024&w=is&k=20&c=WRO-14ALH7vIqlNSyZoBQW9Jtd2HWZ0WgKU54Nm5d50=",
      desc: "Loaded pepperoni with gooey mozzarella.",
      category: "Pizza",
    },
    {
      id: 6,
      name: "Zinger Burger",
      price: "Rs. 520",
      image: "https://media.istockphoto.com/id/2175301287/photo/spicy-chicken-zinger-burger-with-lettuce-tomato-melted-cheese-and-sauce-isolated-on-wooden.jpg?s=1024x1024&w=is&k=20&c=pjkP21jiZKRaA78gWdC_3wKgw5YiGw2lJK2_7Qmw5PY=",
      desc: "Crispy chicken fillet with a spicy kick.",
      category: "Burger",
    },
    {
      id: 7,
      name: "Beef Biryani",
      price: "Rs. 380",
      image: "https://media.istockphoto.com/id/1407172002/photo/indian-spicy-mutton-biryani-with-raita-and-gulab-jamun-served-in-a-dish-side-view-on-grey.jpg?s=1024x1024&w=is&k=20&c=B7d8MOYyInzKTFhzXGb2vRc0NA2bKULn55E7GR4quKQ=",
      desc: "Aromatic beef biryani with raita.",
      category: "Rice",
    },
    {
      id: 8,
      name: "Penne Arrabbiata",
      price: "Rs. 600",
      image: "https://media.istockphoto.com/id/2224586172/photo/pasta-penne-arrabbiata-bolognese-with-fresh-basil-meat-sauce-served-in-italian-outdoor.jpg?s=1024x1024&w=is&k=20&c=0mnePpuqlZcrkw55NrWqkt5GTPcq69lGsGM8Vimp7hI=",
      desc: "Spicy tomato-based pasta with herbs.",
      category: "Pasta",
    },
  ];

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => [
    "All",
    ...Array.from(new Set(menuItems.map((i) => i.category))).sort(),
  ], [menuItems]);

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [menuItems, activeCategory, query]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Menu</h1>
      <p style={styles.subtitle}>
        Explore our delicious dishes made with love ❤️
      </p>

      <div style={styles.controls}>
        <div style={styles.categoriesWrap}>
          {categories.map((cat) => (
            <button
              key={cat}
              style={{
                ...styles.chip,
                ...(activeCategory === cat ? styles.chipActive : {}),
              }}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dishes..."
          style={styles.search}
        />
      </div>

      <div style={styles.grid}>
        {filtered.map((item) => (
          <div key={item.id} style={styles.card}>
            <img src={item.image} alt={item.name} style={styles.image} />
            <h2 style={styles.name}>{item.name}</h2>
            <p style={styles.desc}>{item.desc}</p>
            <p style={styles.price}>{item.price}</p>
            <div style={styles.cardFooter}>
              <span style={styles.badge}>{item.category}</span>
              <button style={styles.button}>Order Now</button>
            </div>
          </div>
        ))}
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
    background: "#f3fff9",
  },
  controls: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  categoriesWrap: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  chip: {
    border: "1px solid #eee",
    background: "#fff",
    color: "#444",
    padding: "8px 14px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
  },
  chipActive: {
    background: "#ff6f61",
    color: "#fff",
    borderColor: "#ff6f61",
  },
  search: {
    flex: "1",
    minWidth: "200px",
    maxWidth: "320px",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.3s ease",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "15px",
  },
  name: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#ff6f61",
  },
  desc: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "10px",
  },
  price: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  cardFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
  },
  badge: {
    background: "#f7f7f7",
    color: "#666",
    padding: "6px 10px",
    borderRadius: "10px",
    fontSize: "12px",
  },
  button: {
    backgroundColor: "#ff6f61",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.3s",
  },
};

export default Menu;
