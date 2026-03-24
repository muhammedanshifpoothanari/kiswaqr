"use client"

import { useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { motion } from "framer-motion"
import { ExternalLink, Instagram, Phone, Globe, Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface QRCodeCardProps {
  title: string
  subtitle: string
  url: string
  icon: React.ReactNode
  delay?: number
}

export function QRCodeCard({ title, subtitle, url, icon, delay = 0 }: QRCodeCardProps) {
  const [copied, setCopied] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-background border border-border/50 p-6 md:p-8 transition-all duration-500 hover:border-[#c69b6d]/40 hover:shadow-2xl hover:shadow-[#c69b6d]/10">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#c69b6d]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#c69b6d]/10 text-[#c69b6d]">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="relative flex items-center justify-center">
          <motion.div 
            animate={{ scale: isHovered ? 1.02 : 1 }}
            transition={{ duration: 0.3 }}
            className="relative p-4 bg-white rounded-xl shadow-inner"
          >
            <QRCodeSVG
              value={url}
              size={180}
              level="H"
              includeMargin={false}
              bgColor="#ffffff"
              fgColor="#000000"
              imageSettings={{
                src: "/images/kiswa-logo.png",
                height: 36,
                width: 36,
                excavate: true,
              }}
            />
            {/* Gold corner accents on QR */}
            <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#c69b6d] rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#c69b6d] rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#c69b6d] rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#c69b6d] rounded-br-lg" />
          </motion.div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex items-center gap-2">
          <motion.a
            href={url || "#"}
            target={url ? "_blank" : undefined}
            rel={url ? "noopener noreferrer" : undefined}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300"
            style={{ backgroundColor: '#c69b6d', color: '#ffffff' }}
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Link</span>
          </motion.a>
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center justify-center w-12 h-12 rounded-lg border transition-all duration-300",
              copied 
                ? "bg-[#c69b6d] border-[#c69b6d] text-white" 
                : "border-border hover:border-[#c69b6d] hover:text-[#c69b6d]"
            )}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export { Globe, Instagram, Phone }
