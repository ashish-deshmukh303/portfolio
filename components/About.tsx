"use client"

import { useEffect, useRef } from "react"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-900 text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="about-image text-center">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
              <img
                src="/p3.jpg?height=400&width=400"
                alt="Profile"
                className="relative w-80 h-80 rounded-full shadow-2xl mx-auto object-cover transition-transform duration-300 hover:scale-105 border-4 border-gray-700"
              />
            </div>
          </div>
          <div className="about-content">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Me</h2>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
             I’m Ashish Deshmukh, a Full Stack Web Developer and final-year B.E. IT student at JSPM’s BSIOTR, Pune. I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) and have built full-stack projects like a Task Manager and Health Tracker App.<br></br>

I'm passionate about clean code, continuous learning, and solving real-world problems with technology.
            </p>
           
            <div className="grid grid-cols-3 gap-8 text-center">
              <div className="bg-gray-800 p-6 rounded-xl">
                <h3 className="text-3xl font-bold text-cyan-400">50+</h3>
                <p className="text-gray-400">Projects</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-xl">
                <h3 className="text-3xl font-bold text-purple-400">5+</h3>
                <p className="text-gray-400">Years Experience</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-xl">
                <h3 className="text-3xl font-bold text-pink-400">30+</h3>
                <p className="text-gray-400">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.8s ease;
        }
        
        .about-image {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.8s ease;
        }
        
        .animate-in .about-content,
        .animate-in .about-image {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  )
}
