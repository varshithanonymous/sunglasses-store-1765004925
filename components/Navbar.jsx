"use client";
import React, { useState } from "react";
import { Home, FileText, LogIn, UserPlus, Menu, X } from "lucide-react";
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 1000,
      background: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(10px)",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 2rem",
      height: "4rem"}}>
      {}
      <div style={{
        fontSize: "1.5rem",
        fontWeight: "bold",
        background: "linear-gradient(to right, var(--primary), var(--secondary))",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        cursor: "pointer"}}>
        SUNGLASSES-STORE
      </div>
      {}
      <div style={{
        display: "flex",
        gap: "1.5rem",
        alignItems: "center"}}>
        <a href="/" style={{
          color: "var(--primary)",
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          gap: "0.5rem",
          fontSize: "1rem",
          transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
          <Home size={18} />
          Home
        </a>
        <a href="/report" style={{
          color: "var(--primary)",
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          gap: "0.5rem",
          fontSize: "1rem",
          transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
          <FileText size={18} />
          Report
        </a>
        <a href="/login" style={{
          color: "var(--primary)",
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          gap: "0.5rem",
          fontSize: "1rem",
          transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
          <LogIn size={18} />
          Login
        </a>
        <a href="/signup" style={{
          color: "var(--primary)",
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          gap: "0.5rem",
          fontSize: "1rem",
          transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
          <UserPlus size={18} />
          Signup
        </a>
      </div>
      {}
      <div style={{
        display: "none",
        alignItems: "center",
        cursor: "pointer"}} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </div>
      {}
      {mobileMenuOpen && (
        <div style={{
          position: "absolute",
          top: "4rem",
          right: 0,
          width: "100%",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          alignItems: "center",
          padding: "1rem 0"}}>
          {}
          <a href="/" style={{
            color: "var(--primary)",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            gap: "0.5rem",
            fontSize: "1rem",
            transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
            <Home size={18} />
            Home
          </a>
          <a href="/report" style={{
            color: "var(--primary)",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            gap: "0.5rem",
            fontSize: "1rem",
            transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
            <FileText size={18} />
            Report
          </a>
          <a href="/login" style={{
            color: "var(--primary)",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            gap: "0.5rem",
            fontSize: "1rem",
            transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
            <LogIn size={18} />
            Login
          </a>
          <a href="/signup" style={{
            color: "var(--primary)",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            gap: "0.5rem",
            fontSize: "1rem",
            transition: "color 0.3s ease"}} onMouseEnter={(e) => e.currentTarget.style.color = "var(--secondary)"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--primary)"}>
            <UserPlus size={18} />
            Signup
          </a>
        </div>
      )}
    </nav>
  );
}
export default Navbar;