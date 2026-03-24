"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { QRCodeCard, Globe, Instagram, Phone } from "@/components/qr-code-card"
import { Sparkles } from "lucide-react"

const qrCodes = [
  {
    title: "Visit Our Store",
    subtitle: "kiswastore.com",
    url: "https://www.kiswastore.com",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    title: "Follow on Instagram",
    subtitle: "@kiswa.ksa",
    url: "https://www.instagram.com/kiswa.ksa/",
    icon: <Instagram className="w-5 h-5" />,
  },
  {
    title: "Call Us Directly",
    subtitle: "+966 54 860 8504",
    url: "tel:+966548608504",
    icon: <Phone className="w-5 h-5" />,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#c69b6d]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c69b6d]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-20">
        {/* Header Section */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          {/* Logo/Brand */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center justify-center mb-8"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#c69b6d]/20 blur-3xl rounded-full scale-150" />
              <Image
                src="/images/kiswa-logo-full.png"
                alt="KISWA - Premium quality products"
                width={400}
                height={200}
                className="relative w-64 md:w-80 lg:w-96 object-contain drop-shadow-lg"
                style={{ 
                  filter: 'sepia(1) saturate(3) brightness(0.85) hue-rotate(-10deg)',
                }}
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <div className="h-px w-12 bg-[#c69b6d]" />
            <Sparkles className="w-4 h-4 text-[#c69b6d]" />
            <div className="h-px w-12 bg-[#c69b6d]" />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty"
          >
            Experience ultimate comfort and elegance during your prayers
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 text-sm text-muted-foreground/70"
          >
            Premium Islamic Essentials • Prayer Mats • Wall Art • Gift Sets
          </motion.p>
        </motion.header>

        {/* Connect With Us Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#c69b6d] bg-[#c69b6d]/10 rounded-full mb-4">
              Connect With Us
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
              Scan to Explore
            </h2>
          </motion.div>

          {/* QR Code Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {qrCodes.map((qr, index) => (
              <QRCodeCard
                key={qr.title}
                title={qr.title}
                subtitle={qr.subtitle}
                url={qr.url}
                icon={qr.icon}
                delay={0.6 + index * 0.15}
              />
            ))}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 md:mt-28 text-center"
        >
          <div className="flex items-center justify-center mb-6">
            <Image
              src="/images/kiswa-logo-full.png"
              alt="KISWA"
              width={160}
              height={80}
              className="w-32 object-contain"
              style={{ 
                filter: 'sepia(1) saturate(3) brightness(0.85) hue-rotate(-10deg)',
                opacity: 0.7
              }}
            />
          </div>

          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-16 bg-[#c69b6d]/30" />
            <span className="text-xs tracking-widest uppercase text-muted-foreground">Saudi Arabia</span>
            <div className="h-px w-16 bg-[#c69b6d]/30" />
          </div>

          <p className="text-sm text-muted-foreground mb-2">
            Premium Quality Products • Curated Islamic Essentials
          </p>
          
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} KISWA. All rights reserved.
          </p>
        </motion.footer>
      </div>

      {/* Bottom decorative bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c69b6d] to-transparent opacity-50" />
    </main>
  )
}
