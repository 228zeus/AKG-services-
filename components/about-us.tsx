"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Award, Users, TrendingUp } from "lucide-react"

export default function AboutUs() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100])

  const values = [
    {
      icon: <Award className="w-10 h-10 text-blue-600" />,
      title: "Excellence",
      description:
        "Nous nous engageons à fournir des services de la plus haute qualité dans tous nos domaines d'activité.",
    },
    {
      icon: <Users className="w-10 h-10 text-blue-600" />,
      title: "Service client",
      description:
        "La satisfaction de nos clients est notre priorité absolue, avec un service personnalisé et attentif.",
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-blue-600" />,
      title: "Innovation",
      description:
        "Nous recherchons constamment de nouvelles façons d'améliorer nos services et de répondre aux besoins changeants du marché.",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white">
      <motion.div className="container mx-auto px-4" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Qui sommes-nous</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            AKG Services est une entreprise multiservice basée à Lomé, Togo, spécialisée dans la vente de voitures
            d'occasion, la logistique de fret et transit, et les services d'assurance.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-lg"
            >
              <h3 className="text-xl font-bold mb-3">Notre histoire</h3>
              <p className="text-gray-600">
                Fondée avec la vision de fournir des services intégrés de qualité, AKG Services s'est développée pour
                devenir un acteur clé dans le secteur des services automobiles, logistiques et d'assurance au Togo et
                dans la région.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-lg"
            >
              <h3 className="text-xl font-bold mb-3">Notre mission</h3>
              <p className="text-gray-600">
                Offrir des solutions complètes et fiables dans nos domaines d'expertise, en mettant l'accent sur la
                qualité, la transparence et la satisfaction client, tout en contribuant au développement économique
                local.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
