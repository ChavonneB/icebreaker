import React from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { FaSearch } from "react-icons/fa"
import "./Navbar.css"
import IceBreaker from "../assets/IceBreaker.png"
import { supabase } from "../client"

const NavBar = ({ onSearch, session }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/signup");
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <img src={IceBreaker} alt="IceBreaker Logo" className="nav-logo" />
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="nav-menu">
        <NavLink to="/about" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>About</NavLink>
        <NavLink to="/posts" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Posts</NavLink>
        
        {/* Only show when logged in */}
        {session && (
          <>
            <NavLink to="/new" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Create Post</NavLink>
            <NavLink to="/update" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Update Posts</NavLink>
          </>
        )}

        <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Home</NavLink>

        {session ? (
          <button className="nav-link logout-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <NavLink to="/signup" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Signup</NavLink>
        )}
      </div>
    </nav>
  )
}

export default NavBar
