"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { MapPin, Phone, Mail } from "lucide-react"

export default function ContactSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100])

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
      title: "Adresse",
      details: "Grand Contournement, Feu Rouge Adakpamé - Doganto, Lomé, Togo",
    },
    {
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      title: "Téléphone",
      details: "+228 22 54 55 53 / 90 12 72 79 / 98 43 19 79",
    },
    {
      icon: <Mail className="w-5 h-5 text-blue-600" />,
      title: "Email",
      details: "martin18gagnon@gmail.com",
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-gray-50">
      <motion.div className="container mx-auto px-4" style={{ opacity, y }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contactez-nous</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous sommes à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos projets.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">Informations de contact</h3>
                <p className="text-gray-600 mb-6">
                  N'hésitez pas à nous contacter par téléphone, email ou en personne à notre bureau.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1">{info.icon}</div>
                      <div>
                        <h4 className="font-medium">{info.title}</h4>
                        <p className="text-gray-600">{info.details}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">Direction</h3>
                <p className="text-gray-600 mb-4">Agoh Koffitse Gagnon – Directeur Général</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="w-full"
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 bg-blue-600 text-white">
                  <h3 className="text-lg font-bold">Notre localisation</h3>
                  <p className="text-blue-100 text-sm">Grand Contournement, Lomé, Togo</p>
                </div>
                <div className="relative w-full h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.0123456789!2d1.2133333!3d6.1319444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMDcnNTUuMCJOIDHCsDEyJzQ4LjAiRQ!5e0!3m2!1sen!2stg!4v1234567890123"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AKG Services Location"
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="p-4 bg-gray-50">
                  <p className="text-sm text-gray-600">
                    <strong>Repères:</strong> Feu Rouge Adakpamé - Doganto
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Accessible par le Grand Contournement de Lomé</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
