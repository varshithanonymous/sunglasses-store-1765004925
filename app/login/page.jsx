"use client";
import React, { useState } from "react";
export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
  }
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        fontFamily: "'Arial', sans-serif"}}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(10px)",
          borderRadius: "15px",
          padding: "40px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          textAlign: "center"}}
      >
        <h2
          style={{
            fontSize: "24px",
            marginBottom: "20px",
            color: "white"}}
        >
          {isLogin ? "Login" : "Sign Up"}
        </h2>
        <form>
          {!isLogin && (
            <input
              type="text"
              placeholder="Name"
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "8px",
                border: "none",
                outline: "none",
                fontSize: "16px",
                background: "rgba(255, 255, 255, 0.3)",
                color: "white"}}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "none",
              outline: "none",
              fontSize: "16px",
              background: "rgba(255, 255, 255, 0.3)",
              color: "white"}}
          />
          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "none",
              outline: "none",
              fontSize: "16px",
              background: "rgba(255, 255, 255, 0.3)",
              color: "white"}}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "var(--primary)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background 0.3s ease"}}
            onMouseOver={(e) =>
              (e.target.style.background = "rgba(255, 255, 255, 0.8)")
            }
            onMouseOut={(e) => (e.target.style.background = "var(--primary)")}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <div
          style={{
            margin: "20px 0",
            display: "flex",
            alignItems: "center"}}
        >
          <hr
            style={{
              flex: 1,
              border: "none",
              height: "1px",
              background: "rgba(255, 255, 255, 0.3)"}}
          />
          <span
            style={{
              color: "white",
              padding: "0 10px",
              fontSize: "14px"}}
          >
            OR
          </span>
          <hr
            style={{
              flex: 1,
              border: "none",
              height: "1px",
              background: "rgba(255, 255, 255, 0.3)"}}
          />
        </div>
        <button
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "none",
            background: "white",
            color: "black",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "transform 0.3s ease"}}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          {}
          <span>Continue with Google</span>
        </button>
        <button
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "none",
            background: "white",
            color: "black",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "transform 0.3s ease"}}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          {}
          <span>Continue with GitHub</span>
        </button>
        <p
          style={{
            color: "white",
            fontSize: "14px"}}
        >
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={toggleAuthMode}
            style={{
              color: "var(--primary)",
              background: "none",
              border: "none",
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: "bold"}}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}