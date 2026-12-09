
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem("token"));
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  // Check authentication and user role
  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));

      try {
        setUser(
          JSON.parse(localStorage.getItem("user") || "null")
        );
      } catch {
        setUser(null);
      }
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChange", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  // Search products
  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      navigate("/shop");
    } else {
      navigate(`/shop?search=${encodeURIComponent(trimmedSearch)}`);
    }
 setSearch(""); // Clear search input after searching
    setIsMenuOpen(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setUser(null);
    setIsMenuOpen(false);

    window.dispatchEvent(new Event("authChange"));

    navigate("/");
  };

  const isAdmin = user?.role === "admin";

  const navLinkClass = ({ isActive }) =>
    `relative py-5 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-[#25241F]"
        : "text-white hover:text-[#25241F]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#A95232] bg-[#C66A43] shadow-lg">

      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img
            src="/logo.png"
            alt="CommerceX"
            className="h-8 w-8 object-contain"
          />

          <span className="text-lg font-bold tracking-tight text-white">
            CommerceX
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="ml-12 hidden items-center gap-8 md:flex">

          {!isAdmin && (
            <>
              <NavLink to="/" className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    Home
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active"
                        className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#25241F]"
                      />
                    )}
                  </>
                )}
              </NavLink>

              <NavLink to="/shop" className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    Shop
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active"
                        className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#25241F]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </>
          )}

        </div>

        {/* Desktop Right Section */}
        <div className="ml-auto hidden items-center gap-3 md:flex">

          {/* Search - Customers Only */}
          {!isAdmin && (
            <form
              onSubmit={handleSearch}
              className="group flex h-10 w-64 items-center rounded-full border border-white/40 bg-white px-4 focus-within:border-[#25241F] focus-within:ring-2 focus-within:ring-white/30"
            >
              <Search
                size={17}
                className="mr-2 shrink-0 text-[#77736B]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[#25241F] outline-none placeholder:text-[#A09B91]"
              />

              {search.trim() && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="ml-2 text-[#77736B]"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </form>
          )}

          {/* Cart - Customers Only */}
          {!isAdmin && (
            <Link
              to="/cart"
              aria-label="Cart"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20 hover:text-[#25241F]"
            >
              <ShoppingCart size={20} />
            </Link>
          )}

          {/* Profile */}
          {isLoggedIn ? (
            <div className="group relative">

              <button
                type="button"
                aria-label="Profile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/20 hover:text-[#25241F]"
              >
                <User size={20} />
              </button>

              <div className="invisible absolute right-0 top-full z-50 w-48 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-[#E9E3D8] bg-white p-2 shadow-lg">

                  {isAdmin ? (
                    <Link
                      to="/admin/dashboard"
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-[#25241F] hover:bg-[#F6F3ED]"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/orders"
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#25241F] hover:bg-[#F6F3ED]"
                      >
                        My Orders
                      </Link>

                      <Link
                        to="/profile"
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#25241F] hover:bg-[#F6F3ED]"
                      >
                        Profile
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-500 hover:bg-red-50"
                  >
                    Logout
                  </button>

                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="rounded-lg border border-white px-4 py-2 text-sm font-medium text-white hover:bg-white hover:text-[#C66A43]"
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => navigate("/register")}
                className="rounded-lg bg-[#25241F] px-4 py-2 text-sm font-medium text-white hover:bg-[#3A3933]"
              >
                Sign Up
              </button>

            </div>
          )}

        </div>

        {/* Mobile Right Section: Search + Cart + Menu */}
        <div className="ml-auto flex items-center gap-2 md:hidden">

          {/* Mobile Search Bar - Customers Only */}
          {!isAdmin && (
            <form
              onSubmit={handleSearch}
              className="flex h-9 w-28 items-center rounded-full border border-white/40 bg-white px-2 sm:w-36"
            >
              <Search
                size={16}
                className="mr-1.5 shrink-0 text-[#77736B]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search..."
                className="w-full min-w-0 bg-transparent text-xs text-[#25241F] outline-none placeholder:text-[#A09B91]"
              />

              {search.trim() && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="ml-1 text-[#77736B]"
                >
                  <X size={13} />
                </button>
              )}
            </form>
          )}

          {/* Cart Outside Menu */}
          {!isAdmin && (
            <Link
              to="/cart"
              aria-label="Cart"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            >
              <ShoppingCart size={21} />
            </Link>
          )}

          {/* Hamburger Menu */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/20"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/20 bg-[#C66A43] md:hidden"
          >

            <div className="space-y-1 px-4 py-4">

              {/* Customer Navigation */}
              {!isAdmin && (
                <>
                  <NavLink
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? "bg-white/20 text-[#25241F]"
                          : "text-white hover:bg-white/20"
                      }`
                    }
                  >
                    Home
                  </NavLink>

                  <NavLink
                    to="/shop"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? "bg-white/20 text-[#25241F]"
                          : "text-white hover:bg-white/20"
                      }`
                    }
                  >
                    Shop
                  </NavLink>
                </>
              )}

              {/* Logged In Mobile */}
              {isLoggedIn ? (
                <>
                  {isAdmin ? (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/20"
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/orders"
                        onClick={() => setIsMenuOpen(false)}
                        className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/20"
                      >
                        My Orders
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/20"
                      >
                        <User size={18} />
                        Profile
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-white hover:bg-white/20"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      navigate("/login");
                    }}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-white hover:bg-white/20"
                  >
                    Login
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      navigate("/register");
                    }}
                    className="w-full rounded-lg bg-[#25241F] px-3 py-2.5 text-left text-sm font-medium text-white hover:bg-[#3A3933]"
                  >
                    Sign Up
                  </button>
                </>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}

export default Navbar;
