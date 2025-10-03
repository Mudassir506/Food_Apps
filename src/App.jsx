import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Screen/Home";
import About from "./Screen/About";
import Menu from "./Screen/Menu";
import Contact from "./Screen/Contact";
import Footer from "./Footer/Footer";

function App() {
  return (
    <Router>
      <Navbar />
     
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
       <Footer />
    </Router>
  );
}

export default App;
