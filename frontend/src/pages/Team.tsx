import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Linkedin } from 'lucide-react'
import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

const team = [
  {
    name: 'Jerónimo Macanás',
    role: 'CEO, Co-Founder & Chief AI Officer',
    bio: 'Leading JUMP AI Technologies with a vision to revolutionize industries through cutting-edge AI innovation.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2Fjero.png.webp?alt=media&token=13f25a1f-1011-4824-aef5-314467c02dd5',
    social: {
      linkedin: 'https://www.linkedin.com/in/jmacanas/'
    }
  },
  {
    name: 'Jesús Herrero',
    role: 'CRO and Co-founder',
    bio: 'Driving revenue growth and strategic partnerships to expand our AI solutions globally.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2Fchus.png.webp?alt=media&token=470868b4-ea27-45a8-86cb-9b0ecad73efc',
    social: {
      linkedin: 'https://www.linkedin.com/in/jesusherrerovalverde/'
    }
  },
  {
    name: 'Pedro Cañizares',
    role: 'CFO',
    bio: 'Managing financial strategy and growth to support our AI innovation journey.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2Fpedro.png.webp?alt=media&token=d99152d0-5942-4efc-9e38-297b9b4223d9',
    social: {
      linkedin: 'https://www.linkedin.com/in/pedrocanizares/'
    }
  },
  {
    name: 'Txema López Pol',
    role: 'COO',
    bio: 'Optimizing operations and ensuring seamless delivery of our AI solutions.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2Ftxe.png.webp?alt=media&token=85790d95-b018-49d5-9595-df1b4e8e2554',
    social: {
      linkedin: 'https://www.linkedin.com/in/txema-l-pol-11389163/'
    }
  },
  {
    name: 'José Andrés Morales',
    role: 'VP Data Engineering',
    bio: 'Leading our data engineering initiatives to build robust AI infrastructure.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2Fmorales-1.png.webp?alt=media&token=3d8ce387-bc54-4594-8b45-4d18c122c91c',
    social: {
      linkedin: 'https://www.linkedin.com/in/jose-andres-morales/'
    }
  },

  {
    name: 'Dante Pregal',
    role: 'Product Director',
    bio: 'Guiding product development to deliver exceptional AI-powered experiences.',
    image: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Team%2F2-3.png.webp?alt=media&token=2a42bff6-6985-43aa-ae0c-25cbafecf01d',
    social: {
      linkedin: 'https://www.linkedin.com/in/dantepregal/'
    }
  }
]

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-50" />
        
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-200">Our</span> <span className="gradient-text">Team</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Meet the innovators and thought leaders driving our AI revolution
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-gray-900/30 p-6 rounded-lg group hover:bg-gray-800/50 transition-all duration-300"
                variants={fadeInUp}
              >
                <div className="relative mb-6 group">
                  <div className="aspect-square overflow-hidden rounded-lg">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex space-x-4">
                      <SocialLink href={member.social.linkedin} icon={Linkedin} />
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-gray-200 group-hover:text-white transition-colors">
                  {member.name}
                </h3>
                
                <p className="text-blue-400 font-medium mb-4">
                  {member.role}
                </p>

                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div className="text-center mt-8" variants={fadeInUp}>
            <p className="text-gray-300 text-lg">
              And many more AI Engineers, Data Specialists, and Innovators driving our mission forward.
            </p>
          </motion.div>
        </motion.div>
      </section>
      <Footer />
    </div>
  )
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                 hover:bg-white/20 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Icon className="w-5 h-5 text-white" />
    </motion.a>
  )
}
