import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { getUserDetails } from "../../utils/userUtil";
import "./Navbar.css";

function Navbar({
  cartCount = 0,
  search = "",
  setSearch,
  /*currentPage,*/
  setIsLoggedIn,
}) {
  const navigate = useNavigate();

  // STATES
  const [showMenu, setShowMenu] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const menuRef = useRef(null);

  const userName = localStorage.getItem("userName") || "";
  const [showProfile, setShowProfile] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const email=localStorage.getItem("email")|| "";
  const rawName = email.split("@")[0];
  const userEmailName = rawName ? rawName.charAt(0).toUpperCase() + rawName.slice(1) : "";

  const firstLetter = email.charAt(0).toUpperCase();

  // CLOSE MENU ON OUTSIDE CLICK
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);//just like function it waits for a specific function to happen on a webpage and runs automatically when the action occurs
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    console.log("[abc] navigate")
    setShowMenu(false);
  };


  const handleLogout = () => {
    setShowLogoutModal(false);
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    // setShowMenu(false);
    navigate("/login");
  };

const fetchUserDetails = () => {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    return;
  }

  getUserDetails(userId, (response) => {
    if(response.status === 200){
      setUserDetails(response.data);
    }
  });
};
  return (
    <>
      <nav className="navbar">

  

       {/*
        {backRoutes[currentPage] && (
          <button className="back-btn" onClick={handleBack}>
            ❮
          </button>
        )}*/}

        {/* LOGO */}
        <img
          src="src/assets/images/logo_crop.png"
          alt="Logo"
          className="logo-img"
          onClick={() => navigate("/")}
        />

        {/* SEARCH */}
        {setSearch && (
          <div className="search-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-bar"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}

        {/* RIGHT SIDE */}
        <div className="nav-right">

          {/* CART */}
          <div className="cart-count" onClick={() => navigate("/cart")}>
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && (
              <span className="cart-number">{cartCount}</span>
            )}
          </div>

          {/* PROFILE MENU */}
          <div className="profile-container" ref={menuRef}>
            <div
              className="profile-avatar"
              onClick={() => setShowMenu(!showMenu)}
            >
              {firstLetter}
            </div>

            {showMenu && (
              <div className="profile-menu">
                <div className="menu-header">
                  Hello, {userEmailName}
                </div>

                <div
                  className="menu-item"
                  onClick={() => handleNavigate("/orders")}
                >
                  Orders
                </div>
                <div
                  className="menu-item"
                  onClick={() => {
                    setShowMenu(false);
                    setShowProfile(true);
                    fetchUserDetails();
                  }}
                >
                  My Profile
                </div>

                {/* <div className="menu-divider"></div> */}

                <div
                  className="menu-item logout-item"
                  onClick={() => {
                    setShowMenu(false);
                    setShowLogoutModal(true);
                  }}
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
        
      </nav>

{showProfile && (
  <div className="profile-overlay">
    <div className="profile-drawer">
      <button
        className="close-profile"
        onClick={() => setShowProfile(false)}
      >
        ✕
      </button>
      {userDetails ? (
        <>
          {/* PROFILE HEADER */}
          <div className="profile-header">
            <div className="profile-large-avatar">
              {userDetails.name?.charAt(0).toUpperCase()}
            </div>

            <h2>{userDetails.name}</h2>
            <p>{userDetails.email}</p>

          </div>

          {/* DETAILS */}
          <div className="profile-details">
            <div className="detail-card">
              <span>Email</span>
              <h4>{userDetails.email}</h4>
            </div>

            <div className="detail-card">
              <span>Phone Number</span>
              <h4>{userDetails.phone_number || "Not added"}</h4>
            </div>

            <div className="detail-card">
              <span>Address</span>
              <h4>{userDetails.primary_address || "Not added"} </h4>
            </div>

            <div className="detail-card">
              <span>Role</span>
              <h4>{userDetails.role} </h4>
            </div>

            <div className="detail-card">
              <span>Joined</span>
              <h4> {new Date(userDetails.created_at).toLocaleDateString( "en-GB",
 {
  day:"2-digit",
  month:"short",
  year:"numeric"
 }
 )}</h4>
            </div>
          </div>
        </>
      ) : (
        <div className="loading-profile">
          Loading profile...
        </div>
      )}

    </div>

  </div>
)}

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="logout-overlay">
          <div className="logout-modal">
            <p className="logout-text">
              Are you sure you want to logout?
            </p>

            <div className="logout-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>

              <button
                className="confirm-logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;