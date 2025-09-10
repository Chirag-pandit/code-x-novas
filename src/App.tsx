import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"

const backgroundGradients = {
  evergreen: "from-green-400 via-green-500 to-green-600",
  chocolate: "from-amber-700 via-orange-800 to-amber-900",
  strawberry: "from-pink-400 via-pink-500 to-fuchsia-600",
  blueberry: "from-blue-400 via-blue-500 to-blue-600",
}

function App() {
  const [currentFlavor, setCurrentFlavor] = useState("evergreen")

  const handleFlavorChange = (flavor: string) => {
    setCurrentFlavor(flavor)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentFlavor}
          className={`absolute inset-0 bg-gradient-to-br ${backgroundGradients[currentFlavor as keyof typeof backgroundGradients]}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/5" />

      <motion.div
        className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-48 h-48 bg-white/8 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/12 rounded-full blur-lg"
        animate={{
          y: [-10, 10, -10],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header currentFlavor={currentFlavor} />
        <HeroSection currentFlavor={currentFlavor} onFlavorChange={handleFlavorChange} />
      </div>

      <div className="md:hidden fixed bottom-6 left-6 right-6 z-20">
        <motion.div
          className="bg-white/15 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <div className="flex justify-center space-x-8">
            <motion.a
              href="#"
              className="text-white font-medium hover:text-white/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Home
            </motion.a>
            <motion.a
              href="#"
              className="text-white font-medium hover:text-white/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Shop
            </motion.a>
            <motion.a
              href="#"
              className="text-white font-medium hover:text-white/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Delivery
            </motion.a>
            <motion.a
              href="#"
              className="text-white font-medium hover:text-white/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default App
