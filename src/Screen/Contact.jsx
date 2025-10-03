import React, { useMemo, useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("");

  const errors = useMemo(() => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) errs.email = "Valid email required";
    if (form.message.trim().length < 10) errs.message = "Message must be 10+ characters";
    return errs;
  }, [form]);

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) return;
    setStatus("Sending...");
    setTimeout(() => {
      setStatus("Thanks! Your message has been sent.");
      setForm({ name: "", email: "", message: "" });
      setTouched({});
      setTimeout(() => setStatus(""), 2500);
    }, 900);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Us</h1>
      <p style={styles.subtitle}>
        Have questions or feedback? We'd love to hear from you!
      </p>

      <div style={styles.content}>
        {/* Contact Form */}
        <form style={styles.form} onSubmit={onSubmit} noValidate>
          <label style={styles.label}>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            style={{
              ...styles.input,
              ...(touched.name && errors.name ? styles.inputError : {}),
            }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            onBlur={() => setTouched({ ...touched, name: true })}
          />
          {touched.name && errors.name ? (
            <div style={styles.errorText}>{errors.name}</div>
          ) : null}

          <label style={styles.label}>Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              ...styles.input,
              ...(touched.email && errors.email ? styles.inputError : {}),
            }}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            onBlur={() => setTouched({ ...touched, email: true })}
          />
          {touched.email && errors.email ? (
            <div style={styles.errorText}>{errors.email}</div>
          ) : null}

          <label style={styles.label}>Message</label>
          <textarea
            placeholder="Write your message"
            rows="5"
            style={{
              ...styles.textarea,
              ...(touched.message && errors.message ? styles.inputError : {}),
            }}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            onBlur={() => setTouched({ ...touched, message: true })}
          ></textarea>
          {touched.message && errors.message ? (
            <div style={styles.errorText}>{errors.message}</div>
          ) : null}

          <button type="submit" style={styles.button} disabled={status === "Sending..."}>
            {status === "Sending..." ? "Sending..." : "Send Message"}
          </button>
          {status && status !== "Sending..." ? (
            <div style={styles.successText}>{status}</div>
          ) : null}
        </form>

        {/* Contact Info */}
        <div style={styles.info}>
          <h2 style={styles.heading}>Get in Touch</h2>
          <p style={styles.text}>📍 Karachi, Pakistan</p>
          <p style={styles.text}>📞 +92 333 1234567</p>
          <p style={styles.text}>✉️ info@foodieshub.com</p>

          <h2 style={styles.heading}>Working Hours</h2>
          <p style={styles.text}>Mon - Sat: 10:00 AM - 10:00 PM</p>
          <p style={styles.text}>Sunday: Closed</p>

          <div style={styles.mapWrap}>
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Karachi%20Pakistan&output=embed"
              style={styles.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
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
    background: "#f3f3ff",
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
    justifyContent: "center",
  },
  form: {
    flex: "1",
    minWidth: "300px",
    maxWidth: "500px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "bold",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
  },
  inputError: {
    borderColor: "#ff6f61",
    background: "#fff6f5",
  },
  button: {
    backgroundColor: "#ff6f61",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "0.3s",
    width: "100%",
  },
  errorText: {
    color: "#d44",
    fontSize: "12px",
    marginTop: "-10px",
    marginBottom: "10px",
    textAlign: "left",
  },
  successText: {
    color: "#2f8f2f",
    fontSize: "13px",
    marginTop: "10px",
    textAlign: "center",
  },
  info: {
    flex: "1",
    minWidth: "250px",
    maxWidth: "400px",
    padding: "20px",
  },
  heading: {
    fontSize: "20px",
    margin: "20px 0 10px 0",
    color: "#ff6f61",
  },
  text: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "8px",
  },
  mapWrap: {
    marginTop: "16px",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  map: {
    width: "100%",
    height: "220px",
    border: 0,
  },
};

export default Contact;
