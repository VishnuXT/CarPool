import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import "./Layout.css";

const Layout = () => {
  const { user, logout } = useAuth();
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) setRole(storedRole);
  }, []);

  const getHomeLink = () => {
    if (role === "driver") return "/driver";
    return "/";
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-container">
          {/* Left Section: Logo */}
          <div className="navbar-left">
            <div className="logo-circle"></div>
            <Link to={getHomeLink()} className="navbar-brand">
              RideShare
            </Link>
          </div>

          {/* Middle Section: Links */}
          <div className="navbar-center">
            <div  className="navbar-link"></div>
            <div className="navbar-link"></div>
            <div className="navbar-link"></div>
            <div className="navbar-link"></div>
          </div>

          {/* Right Section: Auth */}
          <div className="navbar-right">
            {user ? (
              <div className="auth-links">
                <Link to="/profile" className="auth-link">Profile</Link>
                <button onClick={logout} className="logout-btn">Logout</button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="login-link">Log in</Link>
                <Link to="/register" className="signup-btn">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="main-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
