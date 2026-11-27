
import { motion } from "framer-motion";
import {
  Headphones,
  PackageCheck,
  Star,
  Truck,
} from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On orders above ₹499",
  },
  {
    icon: PackageCheck,
    title: "Cash on Delivery",
    description: "Pay when your order arrives",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "We're here to help",
  },
  {
    icon: Star,
    title: "Quality Products",
    description: "Carefully selected for you",
  },
];

function ServiceHighlights() {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 divide-y divide-[#E9E3D8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.08,
              }}
              className="flex items-center gap-4 rounded-xl bg-[#F6F3ED] px-5 py-5 transition-colors duration-300 hover:bg-[#EDE7DE] lg:px-8"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white">
                <Icon
                  size={25}
                  strokeWidth={1.8}
                  className="text-[#C66A43]"
                />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-sm font-semibold text-[#25241F]">
                  {service.title}
                </h3>

                <p className="mt-1 text-xs text-[#77736B]">
                  {service.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default ServiceHighlights;
