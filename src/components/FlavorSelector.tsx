import { motion, AnimatePresence } from "framer-motion"

interface FlavorSelectorProps {
  currentFlavor: string
  onFlavorChange: (flavor: string) => void
}

const flavors = [
  { id: "strawberry", image: "/images/thumb-pink.jpg", alt: "Strawberry cone", color: "from-pink-400 to-pink-600" },
  { id: "blueberry", image: "/images/thumb-blue.jpg", alt: "Blueberry cone", color: "from-blue-400 to-blue-600" },
  { id: "chocolate", image: "/images/thumb-brown.jpg", alt: "Chocolate cone", color: "from-amber-700 to-orange-800" },
  { id: "evergreen", image: "/images/thumb-green.jpg", alt: "Evergreen cone", color: "from-green-400 to-green-600" },
]

export default function FlavorSelector({ currentFlavor, onFlavorChange }: FlavorSelectorProps) {
  return (
    <div className="flex space-x-2 sm:space-x-3 lg:space-x-4">
      {flavors.map((flavor, index) => (
        <motion.button
          key={flavor.id}
          onClick={() => onFlavorChange(flavor.id)}
          className={`relative w-14 h-18 sm:w-16 sm:h-20 lg:w-20 lg:h-24 rounded-lg overflow-hidden border-2 border-white/80 bg-white/10 backdrop-blur-sm transition-all duration-300 ${
            currentFlavor === flavor.id ? "shadow-2xl ring-2 ring-white/50" : "hover:border-white"
          }`}
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: index * 0.15 + 0.8,
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
            type: "spring",
            bounce: 0.4,
          }}
          whileHover={{
            scale: 1.25,
            y: -12,
            rotateY: 5,
            rotateX: 5,
            transition: {
              type: "spring",
              stiffness: 400,
              damping: 25,
              duration: 0.4,
            },
          }}
          whileTap={{
            scale: 0.95,
            transition: { duration: 0.1 },
          }}
        >
          <motion.img
            src={flavor.image || "/placeholder.svg"}
            alt={flavor.alt}
            className="w-full h-full object-cover"
            whileHover={{
              scale: 1.15,
              transition: { duration: 0.4 },
            }}
          />

          <AnimatePresence>
            {currentFlavor === flavor.id && (
              <motion.div
                className="absolute inset-0 bg-white/20 backdrop-blur-[1px] border border-white/30"
                layoutId="activeOverlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  type: "spring",
                  bounce: 0.3,
                  duration: 0.6,
                }}
              />
            )}
          </AnimatePresence>

          <motion.div
            className={`absolute inset-0 bg-gradient-to-t ${flavor.color} opacity-0 mix-blend-overlay`}
            whileHover={{
              opacity: 0.4,
              transition: { duration: 0.3 },
            }}
          />

          <motion.div
            className="absolute inset-0 shadow-2xl opacity-0"
            whileHover={{
              opacity: 1,
              transition: { duration: 0.3 },
            }}
          />

          {/* Selection indicator */}
          <AnimatePresence>
            {currentFlavor === flavor.id && (
              <motion.div
                className="absolute -bottom-1 left-1/2 w-2 h-2 bg-white rounded-full shadow-lg"
                initial={{ scale: 0, x: "-50%" }}
                animate={{ scale: 1, x: "-50%" }}
                exit={{ scale: 0, x: "-50%" }}
                transition={{
                  type: "spring",
                  bounce: 0.6,
                  duration: 0.4,
                }}
              />
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  )
}
