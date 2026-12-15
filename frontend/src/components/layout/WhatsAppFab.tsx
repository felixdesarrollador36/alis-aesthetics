import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export function WhatsAppFab() {
  return (
    <motion.a
      href="https://wa.me/18132606055"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full gold-gradient shadow-xl shadow-gold/30"
      whileHover={{ scale: 1.06 }}
    >
      <MessageCircle className="text-espresso" />
    </motion.a>
  )
}