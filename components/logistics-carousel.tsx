"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const logisticsImages = [
  {
    src: "/images/logistics1.jpg",
    alt: "Container Loading Operations",
    title: "Opérations de chargement",
    description: "Supervision professionnelle du chargement de conteneurs",
  },
  {
    src: "/images/logistics2.jpg",
    alt: "Mixed Cargo Container",
    title: "Transport de véhicules et marchandises",
    description: "Conteneurs mixtes pour véhicules et équipements",
  },
  {
    src: "/images/logistics3.jpg",
    alt: "Packed Container Goods",
    title: "Emballage et sécurisation",
    description: "Marchandises emballées et sécurisées professionnellement",
  },
  {
    src: "/images/logistics4.jpg",
    alt: "Cargo Unloading Operations",
    title: "Opérations de déchargement",
    description: "Déchargement et distribution de marchandises",
  },
  {
    src: "/images/logistics5.jpg",
    alt: "Vehicle Transport Security",
    title: "Sécurisation des véhicules",
    description: "Transport sécurisé de véhicules individuels",
  },
  {
    src: "/images/logistics6.jpg",
    alt: "Vehicle Inspection Process",
    title: "Inspection et préparation",
    description: "Inspection et préparation des véhicules pour transport",
  },
  {
    src: "/images/logistics7.jpg",
    alt: "Multi-Vehicle Container Loading",
    title: "Chargement multi-véhicules",
    description: "Optimisation de l'espace pour transport multiple",
  },
]

export default function LogisticsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % logisticsImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + logisticsImages.length) % logisticsImages.length)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide()
    } else if (touchEndX.current - touchStartX.current > 50) {
      prevSlide()
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="logistics" ref={sectionRef} className="py-20 bg-blue-900 text-white">
      <motion.div className="container mx-auto px-4" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos services logistiques</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Solutions complètes de transport, transit et logistique pour vos besoins commerciaux internationaux.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div
            className="overflow-hidden rounded-lg shadow-xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative aspect-[3/2] md:aspect-[3/2] min-h-[400px]">
              {logisticsImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index > currentIndex ? 100 : -100 }}
                  animate={{
                    opacity: index === currentIndex ? 1 : 0,
                    x: index === currentIndex ? 0 : index > currentIndex ? 100 : -100,
                    zIndex: index === currentIndex ? 1 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-contain bg-gray-900"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold">{image.title}</h3>
                    <p className="text-white/80">{image.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="flex justify-center mt-4 space-x-2">
            {logisticsImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all",
                  currentIndex === index ? "bg-white w-6" : "bg-white/40",
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
