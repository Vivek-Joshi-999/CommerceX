
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-white px-3 pt-4 sm:px-6 sm:pt-5 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-[#F6F3ED] sm:rounded-[32px]">

        <div className="grid grid-cols-1 items-center gap-2 px-5 py-9 sm:gap-8 sm:px-10 sm:py-12 lg:grid-cols-2 lg:px-12 lg:py-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-xl"
          >
            {/* Badge */}
            <span className="inline-flex rounded-full bg-[#F3E4D5] px-3 py-2 text-[11px] font-semibold text-[#C66A43] sm:text-xs">
              Best Quality · Best Price
            </span>

            {/* Heading */}
            <h1 className="mt-5 text-[38px] font-extrabold leading-[1.08] tracking-tight text-[#25241F] sm:text-5xl lg:text-[58px]">
              Find what you need.
              <br />
              <span className="text-[#C66A43]">
                Discover more.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#77736B] sm:mt-5 sm:text-base sm:leading-7">
              Explore amazing products, get smart recommendations, and enjoy a
              seamless shopping experience.
            </p>

            {/* Explore Button */}
            <Link
              to="/shop"
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#C66A43] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#A95232] hover:shadow-lg sm:px-8 sm:py-4 sm:text-base"
            >
              Explore Products
              <ArrowRight
                size={19}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* RIGHT PRODUCT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto mt-7 h-[270px] w-full max-w-[420px] sm:mt-4 sm:h-[350px] lg:mt-0 lg:h-[420px] lg:max-w-[520px]"
          >
            {/* Background Shapes */}
            <div className="absolute left-[22%] top-[12%] h-[65%] w-[65%] rounded-full bg-[#E9D9C7] blur-sm" />

            <div className="absolute right-[3%] top-[8%] h-[48%] w-[48%] rounded-full bg-[#EDE7DE]" />

            {/* HEADPHONES */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[5%] top-[5%] z-30 flex h-[105px] w-[105px] rotate-[-8deg] items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg sm:left-[8%] sm:h-32 sm:w-32 lg:left-12 lg:top-8"
            >
              <img
                src="https://i.pinimg.com/1200x/27/de/84/27de84c8999342c67a43b0c0298ee9dc.jpg"
                alt="Wireless headphones"
                className="h-full w-full object-contain p-2"
              />
            </motion.div>

            {/* LAPTOP */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[1%] top-[10%] z-20 h-[120px] w-[57%] rotate-[-3deg] overflow-hidden rounded-xl border border-white bg-white p-1.5 shadow-xl sm:right-[3%] sm:top-[10%] sm:h-40 sm:w-64 sm:rounded-2xl sm:p-2"
            >
              <img
                src="https://i.pinimg.com/1200x/1e/7a/85/1e7a85983919262fe06785c05097ee0d.jpg"
                alt="Laptop"
                className="h-full w-full rounded-lg object-cover"
              />
            </motion.div>

            {/* SMARTPHONE */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[5%] left-[30%] z-40 h-[125px] w-[70px] rotate-[-5deg] overflow-hidden rounded-[17px] border-[3px] border-white bg-white shadow-xl sm:bottom-[6%] sm:left-[35%] sm:h-36 sm:w-20"
            >
              <img
                src="https://i.pinimg.com/736x/d1/d3/bb/d1d3bb16f95d984e240438a1a2112063.jpg"
                alt="Smartphone"
                className="h-full w-full object-contain"
              />
            </motion.div>

            {/* SHIRT */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[7%] right-[2%] z-30 h-[110px] w-[105px] rotate-[5deg] overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg sm:bottom-[8%] sm:right-[3%] sm:h-32 sm:w-36 sm:rounded-3xl sm:p-2"
            >
              <img
                src="https://i.pinimg.com/1200x/18/8a/78/188a7865d09ddad91304b93acc941906.jpg"
                alt="Fashion clothing"
                className="h-full w-full rounded-xl object-contain"
              />
            </motion.div>

            {/* Decorative Dots */}
            <div className="absolute left-[2%] top-[45%] h-3 w-3 rounded-full bg-[#C66A43]" />
            <div className="absolute right-0 top-[35%] h-2.5 w-2.5 rounded-full bg-[#D7CABC]" />
            <div className="absolute bottom-0 left-[12%] h-3 w-3 rounded-full bg-[#D7CABC]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
