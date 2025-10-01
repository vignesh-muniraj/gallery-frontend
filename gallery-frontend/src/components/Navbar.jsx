import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav>
      <h3 onClick={() => navigate("/")}>Photo Gallery</h3>
      <div>
        {user ? (
          <>
            {user.role === "admin" && (
              <button onClick={() => navigate("/upload")}>Upload</button>
            )}
            <span>Hello, {user.username}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/register")}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
