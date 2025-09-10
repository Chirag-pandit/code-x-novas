import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useState } from "react"

interface HeaderProps {
  currentFlavor: string
}

export default function Header({ currentFlavor }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getButtonStyle = () => {
    switch (currentFlavor) {
      case "evergreen":
        return "border-white/40 text-white hover:bg-white/15 hover:border-white/60"
      case "chocolate":
        return "border-white/40 text-white hover:bg-white/15 hover:border-white/60"
      case "strawberry":
        return "border-white/40 text-white hover:bg-white/15 hover:border-white/60"
      case "blueberry":
        return "border-white/40 text-white hover:bg-white/15 hover:border-white/60"
      default:
        return "border-white/40 text-white hover:bg-white/15 hover:border-white/60"
    }
  }

  return (
    <motion.header
      className="relative z-10 px-4 sm:px-6 py-4 sm:py-6 lg:px-12"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-sans"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Chillz
        </motion.div>

        {/* Navigation Links - Hidden on mobile */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-12">
          {["Home", "Shop", "Delivery", "Contact"].map((item, index) => (
            <motion.a
              key={item}
              href="#"
              className="text-white font-semibold hover:text-white/80 transition-all duration-300 relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ y: -2 }}
            >
              {item}
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <motion.span
              className="w-full h-0.5 bg-white block transition-all duration-300"
              animate={isMobileMenuOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              className="w-full h-0.5 bg-white block mt-1 transition-all duration-300"
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.span
              className="w-full h-0.5 bg-white block mt-1 transition-all duration-300"
              animate={isMobileMenuOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 0 }}
            />
          </div>
        </motion.button>

        {/* CTA Button - Hidden on small mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="hidden sm:block"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="outline"
            className={`${getButtonStyle()} bg-transparent border-2 px-4 sm:px-6 py-2 lg:px-8 lg:py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg text-sm sm:text-base backdrop-blur-sm`}
          >
            <span className="hidden sm:inline">Order Your Ice-cream</span>
            <span className="sm:hidden">Order</span>
          </Button>
        </motion.div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isMobileMenuOpen ? "auto" : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="pt-4 pb-2 space-y-3">
          {["Home", "Shop", "Delivery", "Contact"].map((item, index) => (
            <motion.a
              key={item}
              href="#"
              className="block text-white font-semibold py-2 hover:text-white/80 transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : -20 }}
              transition={{ delay: index * 0.1 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.div
            className="pt-2 sm:hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 20 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="outline"
              className={`${getButtonStyle()} bg-transparent border-2 px-6 py-2 rounded-xl font-semibold transition-all duration-300 w-full backdrop-blur-sm`}
            >
              Order Your Ice-cream
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.header>
  )
}
