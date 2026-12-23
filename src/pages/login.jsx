
import React, { useState } from "react";
import { Link ,useNavigate  } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
  if (email !== "" && password !== "") {
      alert("Login Successful!");
      navigate("/home");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Arial"
    },
    box: {
      width: "350px",
      padding: "35px",
      background: "white",
      borderRadius: "12px",
      textAlign: "center",
      boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
    },
    input: {
      width: "90%",
      padding: "12px",
      margin: "12px 0",
      border: "1px solid #ccc",
      borderRadius: "6px"
    },
    button: {
      width: "98%",
      padding: "12px",
      background: "#667eea",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "16px"
    },
    link: {
      color: "#667eea",
      textDecoration: "none",
      fontWeight: "bold"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button style={styles.button} type="submit" >
            Login
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
