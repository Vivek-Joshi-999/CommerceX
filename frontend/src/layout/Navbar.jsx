
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
  LogOut,
  LayoutDashboard,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication and user role
  const checkAuth = () => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    setIsLoggedIn(!!token);

    try {
      setUser(storedUser ? JSON.parse(storedUser) : null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChange", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  const isAdmin = user?.role === "admin";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setUser(null);
    setIsMenuOpen(false);
    setIsProfileOpen(false);

    window.dispatchEvent(new Event("authChange"));
    navigate("/");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-orange-400 font-semibold"
        : "text-white hover:text-orange-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-[#14245c] shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to={isAdmin ? "/admin/dashboard" : "/"}
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Commerce<span className="text-orange-400">X</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="ml-10 hidden items-center gap-8 md:flex">
          {!isAdmin && (
            <>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>
            </>
          )}

          {isAdmin && (
            <NavLink to="/admin/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          )}
        </div>

        {/* Desktop Right Section */}
        <div className="ml-auto hidden items-center gap-5 md:flex">

          {/* Desktop Search */}
          {!isAdmin && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const searchValue = e.currentTarget.search.value.trim();

                navigate(
                  searchValue
                    ? `/shop?search=${encodeURIComponent(searchValue)}`
                    : "/shop"
                );
              }}
              className="flex items-center overflow-hidden rounded-full bg-white"
            >
              <input
                type="text"
                name="search"
                placeholder="Search products..."
                className="w-44 bg-transparent px-4 py-2 text-sm text-gray-800 outline-none"
              />

              <button
                type="submit"
                aria-label="Search products"
                className="px-3 text-[#14245c] hover:text-orange-500"
              >
                <Search size={19} />
              </button>
            </form>
          )}

          {/* Desktop Cart */}
          {!isAdmin && (
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="text-white transition hover:text-orange-400"
            >
              <ShoppingCart size={23} />
            </Link>
          )}

          {/* Desktop Authentication */}
          {isLoggedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 rounded-full p-2 text-white transition hover:bg-white/10"
                aria-label="Account menu"
              >
                <User size={21} />
                <span className="max-w-28 truncate text-sm">
                  {user?.name || "Account"}
                </span>
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl bg-white py-2 text-gray-800 shadow-xl"
                  >
                    {isAdmin ? (
                      <Link
                        to="/admin/dashboard"
                        onClick={closeMenu}
                        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100"
                      >
                        <LayoutDashboard size={17} />
                        Admin Dashboard
                      </Link>
                    ) : (
                      <>
                        <Link
                          to="/orders"
                          onClick={closeMenu}
                          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100"
                        >
                          <Package size={17} />
                          My Orders
                        </Link>

                        <Link
                          to="/profile"
                          onClick={closeMenu}
                          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100"
                        >
                          <User size={17} />
                          My Profile
                        </Link>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 border-t px-4 py-3 text-left text-sm text-red-600 hover:bg-gray-100"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-white transition hover:text-orange-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Right Section: Search + Cart + Menu */}
        <div className="ml-auto flex items-center gap-1 md:hidden">

          {/* Mobile Search Icon */}
          {!isAdmin && (
            <button
              type="button"
              onClick={() => navigate("/shop")}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            >
              <Search size={21} />
            </button>
          )}

          {/* Mobile Cart Icon */}
          {!isAdmin && (
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            >
              <ShoppingCart size={21} />
            </Link>
          )}

          {/* Hamburger Menu */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="space-y-1 px-4 py-4">

              {/* Customer Links */}
              {!isAdmin && (
                <>
                  <NavLink
                    to="/"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block rounded-lg px-4 py-3 ${
                        isActive
                          ? "bg-white/10 text-orange-400"
                          : "text-white hover:bg-white/10"
                      }`
                    }
                  >
                    Home
                  </NavLink>

                  <NavLink
                    to="/shop"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block rounded-lg px-4 py-3 ${
                        isActive
                          ? "bg-white/10 text-orange-400"
                          : "text-white hover:bg-white/10"
                      }`
                    }
                  >
                    Shop
                  </NavLink>
                </>
              )}

              {/* Admin Link */}
              {isAdmin && (
                <Link
                  to="/admin/dashboard"
                  onClick={closeMenu}
                  className="block rounded-lg px-4 py-3 text-white hover:bg-white/10"
                >
                  Admin Dashboard
                </Link>
              )}

              {/* Authentication Links */}
              {isLoggedIn ? (
                <>
                  {!isAdmin && (
                    <>
                      <Link
                        to="/orders"
                        onClick={closeMenu}
                        className="block rounded-lg px-4 py-3 text-white hover:bg-white/10"
                      >
                        My Orders
                      </Link>

                      <Link
                        to="/profile"
                        onClick={closeMenu}
                        className="block rounded-lg px-4 py-3 text-white hover:bg-white/10"
                      >
                        My Profile
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-red-300 hover:bg-white/10"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3 px-4 pt-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="flex-1 rounded-full border border-white px-4 py-2 text-center text-sm text-white hover:bg-white/10"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex-1 rounded-full bg-orange-500 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-orange-600"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
