"use client"

import { ThemeProvider } from "@/contexts/ThemeContext"
import ThemeToggle from "@/components/ThemeToggle"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Education from "@/components/Education"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Portfolio() {
  return (
    <ThemeProvider>
      <div className="portfolio-app bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* <ThemeToggle /> */}
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  )
}
