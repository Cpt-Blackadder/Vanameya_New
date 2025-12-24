"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const textColor = "#1A2F1A";

  return (
    <div className="h-screen w-full relative bg-[#e7e7e7] overflow-hidden">
      {/* Blob Video - Background Layer (z-0) */}
      <div className="absolute bottom-0 right-0 z-0 h-[80vh] w-[80vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/videos/blob.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Header Container - Fixed Safe Zone (z-50) */}
      <header className="fixed top-0 left-0 w-full z-50 px-8 py-8 md:px-16 md:py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-between items-center w-full"
        >
          {/* Left: Brand Name (Times New Roman) */}
          <motion.div
            variants={itemVariants}
            className="text-lg md:text-xl font-bold font-times tracking-widest ml-12 md:ml-24"
            style={{ color: textColor }}
          >
            VANAMÉYA
          </motion.div>

          {/* Right: Logo */}
          <motion.div
            variants={itemVariants}
            className="relative w-12 h-12 md:w-16 md:h-16 flex-shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="VANAMÉYA Logo"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      </header>

      {/* Content Layer - Foreground (z-10) */}
      <div className="relative z-10 h-full w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="h-full w-full relative"
        >
          {/* Center-Left Hero (COMING SOON + Vertical Line) */}
          <div className="absolute top-1/2 left-8 md:left-16 -translate-y-1/2">
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 md:gap-6 lg:gap-8"
            >
              {/* Vertical Line with Dots */}
              <div className="relative flex flex-col items-center flex-shrink-0">
                {/* Top Dot */}
                <div 
                  className="w-2 h-2 rounded-full border-2 mb-2"
                  style={{ 
                    borderColor: textColor,
                    backgroundColor: "transparent"
                  }}
                />
                {/* Line */}
                <div 
                  className="w-px h-[150px] md:h-[200px]"
                  style={{ 
                    backgroundColor: textColor
                  }}
                />
                {/* Bottom Dot */}
                <div 
                  className="w-2 h-2 rounded-full border-2 mt-2"
                  style={{ 
                    borderColor: textColor,
                    backgroundColor: "transparent"
                  }}
                />
              </div>

              {/* Text (Playfair Display) */}
              <div className="flex flex-col font-playfair">
                <h1 
                  className="text-6xl md:text-8xl uppercase font-bold leading-[0.9] tracking-tight"
                  style={{ color: textColor }}
                >
                  COMING
                </h1>
                <h2 
                  className="text-6xl md:text-8xl uppercase font-light leading-[0.9] tracking-tight -mt-1 md:-mt-2"
                  style={{ color: textColor }}
                >
                  SOON
                </h2>
              </div>
            </motion.div>
          </div>

          {/* Bottom Center (Tagline + Social Icons) */}
          <div className="absolute bottom-8 md:bottom-12 left-0 right-0 flex flex-col items-center gap-6">
            {/* Tagline (Times New Roman) */}
            <motion.div
              variants={itemVariants}
              className="text-sm md:text-base font-times text-center"
              style={{ color: textColor }}
            >
              The Refined Essence of Nature
            </motion.div>

            {/* Social Icons (Row) - SVG Files */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6"
            >
              <a
                href="https://www.instagram.com/vanameya"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity duration-300"
                aria-label="Instagram"
              >
                <Image
                  src="/socials/instagram.svg"
                  alt="Instagram"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=7356888438"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity duration-300"
                aria-label="WhatsApp"
              >
                <Image
                  src="/socials/whatsapp.svg"
                  alt="WhatsApp"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61585607098752"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity duration-300"
                aria-label="Facebook"
              >
                <Image
                  src="/socials/facebook.svg"
                  alt="Facebook"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </a>
              <a
                href="mailto:vanameyaglobalecom@gmail.com"
                className="hover:opacity-70 transition-opacity duration-300"
                aria-label="Email"
              >
                <Image
                  src="/socials/gmail.png"
                  alt="Email"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
