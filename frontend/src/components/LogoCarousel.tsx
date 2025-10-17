import React from 'react'
import { motion } from 'framer-motion'

const logos = [
  {
    name: 'NBC Universal',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FNBCUniversal.svg?alt=media&token=302999fb-4f94-4250-826d-c35f0a564fdd'
  },
  {
    name: 'Telefonica',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2Fimage.png.webp?alt=media&token=615f2030-a5ab-48d6-9de3-9ee0c524f526'
  },
  {
    name: 'Hallmark',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FHallmark_logo.svg.png?alt=media&token=462af5c3-999e-49d1-ab6d-a34f1255f345'
  },
  {
    name: 'Claro Video',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FLogo_de_Claro_Video.svg?alt=media&token=a0619250-31f3-4ece-aec6-11d4672984fb'
  },
  {
    name: 'Ooredoo',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2Fooredoo.png?alt=media&token=22f9729e-150a-4b0e-b7b7-47be283c9e27'
  },
  {
    name: 'WRC',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FWRC.png.webp?alt=media&token=5754de5d-430f-4376-8000-0d4ee14161ab'
  },
  {
    name: 'Cowboy Channel',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2Fcowboychannel.png?alt=media&token=fc4107d6-d0a3-43e0-94b0-b8ce4f13a12c'
  },
  {
    name: 'CME',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FCME.png.webp?alt=media&token=2f2546e9-454e-49c8-aed3-07e904087ed6'
  },
  {
    name: 'Al Sharqiya',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FAl_Sharqiya.png?alt=media&token=32703404-d073-4823-b9a2-628640a35230'
  },
  {
    name: 'NLZIET',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FNLZIET.png?alt=media&token=741188e0-ea0f-4e6f-9f0e-ffcaa1d5bc8e'
  },
  {
    name: 'OutTV',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2FOutTV_logo.png.webp?alt=media&token=02a0374a-fdc4-49a9-bca7-804f69f1ddd0'
  },
  {
    name: 'Comunidad de Madrid',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/customers%2Ff5e790ace59242e3981129db6b70ed51.png?alt=media&token=580f73f4-26ef-4695-a6a2-c4bb4e0ca3cf'
  },
]

export function LogoCarousel() {
  return (
    <div className="w-full mt-12">
      <h3 className="text-lg md:text-xl font-semibold text-white text-center mb-0">Our Customers</h3>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-black to-transparent z-10" />
        
        <motion.div
          className="flex space-x-16 py-8"
          animate={{
            x: ["-10%", "-60%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "reverse",
              duration: 15,
              ease: "linear",
            },
          }}
        >
          {/* Double the logos for seamless loop */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 relative group"
            >
              <div className="w-28 h-12 flex items-center justify-center">
                <div className="max-w-[80px] max-h-[40px]">
                  <img 
                    src={logo.logo} 
                    alt={logo.name}
                    className="w-full h-full object-contain transition-opacity duration-300 filter brightness-0 invert opacity-75 group-hover:opacity-100"
                  />
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
