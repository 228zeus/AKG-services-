"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Shield, Check } from "lucide-react"

export default function InsuranceSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])

  const insuranceServices = [
    "Assurance automobile",
    "Assurance habitation",
    "Assurance voyage",
    "Assurance santé",
    "Assurance responsabilité civile",
    "Assurance professionnelle",
  ]

  return (
    <section id="insurance" ref={sectionRef} className="py-20 bg-gray-50">
      <motion.div className="container mx-auto px-4" style={{ opacity, scale }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <Shield className="w-12 h-12 text-blue-600 mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Services d'assurance</h2>
                <p className="text-gray-600">
                  En partenariat avec Fidelia Insurance, nous offrons une gamme complète de solutions d'assurance pour
                  protéger ce qui compte le plus pour vous.
                </p>
              </div>

              <div className="space-y-3">
                {insuranceServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>{service}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-blue-200 rounded-lg transform rotate-3"></div>
                <div className="relative bg-white p-8 rounded-lg shadow-lg">
                  <div className="flex justify-center mb-6">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="w-40 h-32 flex items-center justify-center"
                    >
                      <img
                        src="/images/fidelia-logo.png"
                        alt="Fidelia Insurance Logo"
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-4">Fidelia Insurance</h3>
                  <p className="text-gray-600 text-center">
                    Notre partenariat avec Fidelia Insurance nous permet d'offrir des solutions d'assurance
                    personnalisées et compétitives pour tous vos besoins.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
