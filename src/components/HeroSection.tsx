import { motion, AnimatePresence } from "framer-motion"
import FlavorSelector from "./FlavorSelector"

interface HeroSectionProps {
  currentFlavor: string
  onFlavorChange: (flavor: string) => void
}

const flavorData = {
  evergreen: {
    title: "Evergreen cone",
    image: "/images/evergreen-cone.jpg",
    gradient: "from-green-400 via-green-500 to-green-600",
  },
  chocolate: {
    title: "Chocolate cone",
    image: "/images/chocolate-cone.jpg",
    gradient: "from-amber-700 via-orange-800 to-amber-900",
  },
  strawberry: {
    title: "Strawberry cone",
    image: "/images/strawberry-cone.jpg",
    gradient: "from-pink-400 via-pink-500 to-fuchsia-600",
  },
  blueberry: {
    title: "Blueberry cone",
    image: "/images/blueberry-cone.jpg",
    gradient: "from-blue-400 via-blue-500 to-blue-600",
  },
}

export default function HeroSection({ currentFlavor, onFlavorChange }: HeroSectionProps) {
  const currentData = flavorData[currentFlavor as keyof typeof flavorData]

  return (
    <div className="flex-1 px-4 sm:px-6 lg:px-12 pb-6 sm:pb-8">
      <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center h-full">
        {/* Left Content */}
        <div className="space-y-4 sm:space-y-6 lg:space-y-8 order-2 lg:order-1">
          {/* Main Heading */}
          <div className="space-y-1 sm:space-y-2 lg:space-y-4">
            <motion.h1
              className="font-cursive text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-none text-shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
                type: "spring",
                bounce: 0.3,
              }}
            >
              icecream
            </motion.h1>

            <AnimatePresence mode="wait">
              <motion.h2
                key={currentFlavor}
                className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white text-shadow-lg"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.9 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  type: "spring",
                  bounce: 0.4,
                }}
              >
                {currentData.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Description */}
          <motion.div
            className="space-y-3 sm:space-y-4 lg:space-y-6 text-white/95 max-w-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed font-medium">
              Embark on a culinary journey of delight as you immerse yourself in our artisan-crafted ice cream
              collection—each flavor a story, each scoop an unforgettable chapter in your sweet odyssey!
            </p>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed font-medium">
              Indulge in a world of imagination, where every scoop unveils a new taste adventure! choose your favorite
            </p>
          </motion.div>

          {/* Flavor Selector */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <FlavorSelector currentFlavor={currentFlavor} onFlavorChange={onFlavorChange} />
          </motion.div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFlavor}
              className="relative"
              initial={{ opacity: 0, scale: 0.7, rotate: -15, y: 50 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 15, y: -50 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
                type: "spring",
                bounce: 0.4,
              }}
            >
              <motion.img
                src={currentData.image}
                alt={currentData.title}
                className="w-64 sm:w-80 md:w-96 lg:w-[22rem] xl:w-[28rem] h-auto object-contain drop-shadow-2xl"
                whileHover={{
                  scale: 1.08,
                  rotate: 8,
                  y: -10,
                  transition: {
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                }}
                whileTap={{
                  scale: 0.95,
                  transition: { duration: 0.2 },
                }}
              />

              {/* Enhanced Floating animation */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                  y: [0, -15, 0, -8, 0],
                  rotate: [0, 3, 0, -2, 0],
                  scale: [1, 1.02, 1, 1.01, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  times: [0, 0.25, 0.5, 0.75, 1],
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
