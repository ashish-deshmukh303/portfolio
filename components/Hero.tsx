"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Float, Stars, Sparkles } from "@react-three/drei"
import { useRef, useMemo, useState, useEffect } from "react"
import * as THREE from "three"

function EtherealRing() {
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.05
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.03
      ringRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.02

      // Subtle pulsing opacity
      const opacity = 0.1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05
      if (ringRef.current.material instanceof THREE.MeshStandardMaterial) {
        ringRef.current.material.opacity = opacity
      }
    }
  })     

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ringRef}>
        <ringGeometry args={[3, 3.2, 64]} />
        <meshStandardMaterial
          color="#8b5cf6" // Purple
          emissive="#a855f7" // Brighter purple for glow
          emissiveIntensity={0.5}
          transparent
          opacity={0.15}
          metalness={0.9}
          roughness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  )
}

function SwirlingParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  const particleCount = 800
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const r = 5 + Math.random() * 10 // Radius from center
      const theta = Math.random() * Math.PI * 2 // Angle
      const phi = Math.acos(Math.random() * 2 - 1) // Spherical distribution
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return pos
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        // Simple swirling motion
        positions[i3] += Math.sin(state.clock.elapsedTime * 0.1 + i) * 0.002
        positions[i3 + 1] += Math.cos(state.clock.elapsedTime * 0.1 + i) * 0.002
        positions[i3 + 2] += Math.sin(state.clock.elapsedTime * 0.05 + i) * 0.001
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={particleCount} itemSize={3} args={[]} />
      </bufferGeometry>
      <pointsMaterial color="#c084fc" size={0.04} sizeAttenuation transparent opacity={0.6} />
    </points>
  )
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [textIndex, setTextIndex] = useState(0)

  const dynamicTexts = ["Full Stack Developer", "Java Developer"]

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % dynamicTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [dynamicTexts.length])

  return (
    <section
      id="hero"
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-950 via-blue-950 to-purple-950 dark:from-gray-950 dark:via-blue-950 dark:to-purple-950 transition-colors duration-300"
    >
      {/* Animated background gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-purple-400/5 to-pink-400/5 animate-gradient-x"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_70%)] animate-pulse"></div>
      </div>

      {/* 3D Canvas - positioned absolutely to fill background */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#06b6d4" /> {/* Cyan */}
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#d946ef" /> {/* Magenta */}
          <pointLight position={[0, 10, 5]} intensity={0.6} color="#8b5cf6" /> {/* Purple */}
          <Stars radius={100} depth={50} count={1500} factor={4} saturation={0} fade speed={0.5} />
          <Sparkles count={300} size={2} scale={[15, 15, 15]} color="#fff" speed={0.8} opacity={0.7} />
          <EtherealRing />
          <SwirlingParticles />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.2}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Content Section - centered on top of the canvas */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        {/* Animated Badge */}
        <div
          className={`inline-flex items-center px-6 py-3 bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-full border border-gray-200/10 dark:border-gray-700/10 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 mb-8 ${isLoaded ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"}`}
        >
          <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-200 dark:text-gray-300 tracking-wide">
            Available for new opportunities
          </span>
        </div>

        {/* Main Heading with Stagger Animation */}
        <div className="space-y-6 mb-8">
          <div className="overflow-hidden">
            <h1
              className={`text-6xl md:text-7xl lg:text-8xl font-black leading-tight transition-all duration-1000 delay-200 ${isLoaded ? "translate-y-0" : "translate-y-full"}`}
            >
              <span className="block text-white mb-2">Hello !</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                I'm Ashish
              </span>
            </h1>
          </div>

          {/* Dynamic Role Text */}
          <div className="h-16 overflow-hidden">
            <div
              className="transition-transform duration-500 ease-in-out"
              style={{ transform: `translateY(-${textIndex * 4}rem)` }}
            >
              {dynamicTexts.map((text, index) => (
                <h2
                  key={index}
                  className="text-3xl md:text-4xl font-bold text-gray-200 dark:text-gray-200 h-16 flex items-center justify-center"
                >
                  {text}
                </h2>
              ))}
            </div>
          </div>
        </div>

        {/* Animated Description */}
        <div
          className={`transition-all duration-1000 delay-400 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} mb-8`}
        >
          <p className="text-xl md:text-2xl text-gray-300 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Engineering modern, responsive web apps
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold">
              {" "}
              with industry best practices.{" "}
            </span>
            Focused on clean architecture, efficient code, and elegant UI.
          </p>
        </div>

        {/* Animated Stats */}
        {/* <div
          className={`grid grid-cols-3 gap-8 py-8 transition-all duration-1000 delay-600 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} mb-10`}
        >
          {[
            { number: "50+", label: "Projects" },
            { number: "5+", label: "Years" },
            { number: "30+", label: "Clients" },
          ].map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer transition-all duration-300 hover:scale-110">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-300">
                {stat.number}
              </div>
              <div className="text-sm text-gray-300 dark:text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div> */}

        {/* Enhanced CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 pt-6 transition-all duration-1000 delay-1000 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} mb-10`}
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span className="relative z-10 flex items-center">
              View My Work
              <svg
                className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center justify-center px-10 py-5 bg-white/10 dark:bg-gray-800/10 backdrop-blur-md text-gray-200 dark:text-white font-bold rounded-2xl border-2 border-gray-200/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:bg-gray-50/10 dark:hover:bg-gray-700/10 hover:-translate-y-1"
          >
            <span className="flex items-center">
              Let's Connect
              <svg
                className="ml-3 w-6 h-6 group-hover:rotate-12 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </span>
          </a>
        </div>

        {/* Social Links with Animation */}
        {/* <div
          className={`flex items-center space-x-8 pt-8 transition-all duration-1000 delay-1200 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        >
          <span className="text-sm font-semibold text-gray-300 dark:text-gray-400 uppercase tracking-wider">
            Connect:
          </span>
          {[
            { icon: "💼", label: "LinkedIn", href: "#", color: "hover:bg-blue-600" },
            { icon: "🐙", label: "GitHub", href: "#", color: "hover:bg-gray-800" },
            { icon: "🐦", label: "Twitter", href: "#", color: "hover:bg-sky-500" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              className={`w-14 h-14 bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-xl border border-gray-200/10 dark:border-gray-700/10 ${social.color} hover:text-white transition-all duration-300 hover:-translate-y-2 hover:scale-110 shadow-lg hover:shadow-xl`}
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div> */}
      </div>

     

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(16px);
            opacity: 0;
          }
        }
        
        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
