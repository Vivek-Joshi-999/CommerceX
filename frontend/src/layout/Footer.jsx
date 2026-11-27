
import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-[#A95232] bg-[#C66A43] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        <div className="grid gap-6 md:grid-cols-3">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="flex items-center gap-2"
            >
              <span className="text-base font-bold">
                CommerceX
              </span>
            </Link>

            <p className="mt-2 max-w-sm text-xs leading-5 text-white/80">
              Your everyday marketplace for electronics,
              fashion, home essentials, beauty, sports,
              and accessories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>

            <div className="mt-2 flex gap-5">
              <Link
                to="/"
                className="text-xs text-white/80 transition-colors hover:text-[#25241F]"
              >
                Home
              </Link>

              <Link
                to="/shop"
                className="text-xs text-white/80 transition-colors hover:text-[#25241F]"
              >
                Shop
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Contact
            </h3>

            <div className="mt-2 space-y-2">

              <div className="flex items-center gap-2">
                <MapPin
                  size={15}
                  className="shrink-0 text-white"
                />

                <span className="text-xs text-white/80">
                  Jaipur, Rajasthan, India
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Mail
                  size={15}
                  className="shrink-0 text-white"
                />

                <span className="text-xs text-white/80">
                  support@commercex.com
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-5 border-t border-white/20 pt-4">
          <p className="text-center text-[11px] text-white/70">
            © {new Date().getFullYear()} CommerceX. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
