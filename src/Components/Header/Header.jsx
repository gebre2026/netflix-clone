// Top navigation bar with logo, nav links, search, notifications, and profile dropdown
import { useEffect, useState } from "react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Adds blur background when user scrolls past 50px
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Logo */}
        <img className={styles.logo} src={logo} alt="Netflix Logo" />

        {/* Navigation Links */}
        <nav className={styles.nav}>
          <Link className={styles.navLink} to="/">Home</Link>
          <Link className={styles.navLink} to="/tv-shows">TV Shows</Link>
          <Link className={styles.navLink} to="/movies">Movies</Link>
          <Link className={styles.navLink} to="/new-popular">New & Popular</Link>
          <Link className={styles.navLink} to="/my-list">My List</Link>
          <Link className={styles.navLink} to="/language">Browse by Language</Link>
        </nav>

        {/* Right Side: Search, Notifications, Profile */}
        <div className={styles.rightSection}>
          {/* Toggleable search input */}
          <div className={styles.searchContainer}>
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className={styles.searchButton}>
              <Search size={20} />
            </button>
            {isSearchOpen && (
              <input type="text" placeholder="Movie title" className={styles.searchInput} />
            )}
          </div>

          {/* Notification bell with badge */}
          <button className={styles.iconButton}>
            <Bell size={20} />
            <span className={styles.notificationBadge}>4</span>
          </button>

          {/* Profile dropdown */}
          <div className={styles.profileContainer}>
            <button onClick={() => setIsProfileOpen(!isProfileOpen)} className={styles.profileButton}>
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
            </button>
            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <Link className={styles.profileMenuItem} to="/account">Account</Link>
                <Link className={styles.profileMenuItem} to="/help">Help Center</Link>
                <hr />
                <Link className={styles.profileMenuItem} to="/logout">Sign Out</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
