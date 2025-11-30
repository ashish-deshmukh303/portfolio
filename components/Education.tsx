"use client"

import { useEffect, useRef } from "react"
import education from "@/constants/education"



const certifications = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional Developer",
  "MongoDB Certified Developer",
  "React Developer Certification",
  "Scrum Master Certified",
]

export default function Education() {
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
    <section id="education" ref={sectionRef} className="py-20 bg-gray-900 text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Education & Certifications</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            My academic background and professional certifications
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-600"></div>

            {education.map((item, index) => (
              <div
                key={item.id}
                className="timeline-item relative pl-20 pb-12"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="absolute left-6 w-4 h-4 bg-cyan-600 rounded-full border-4 border-gray-900 shadow-lg"></div>
                <div className="bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-700">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <h5 className="text-xl font-bold text-white mb-2 md:mb-0">{item.degree}</h5>
                    <span className="bg-cyan-900 text-cyan-200 px-3 py-1 rounded-full text-sm font-medium">
                      {item.year}
                    </span>
                  </div>
                  <h6 className="text-lg text-cyan-400 font-semibold mb-3">{item.institution}</h6>
                  <p className="text-gray-300 mb-3 leading-relaxed">{item.description}</p>
                  <p className="text-sm text-gray-400">
                    <strong>GPA/Result:</strong> {item.gpa}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .timeline-item {
          opacity: 0;
          transform: translateX(50px);
          animation: slideInRight 0.8s ease forwards;
        }
        
        .certification-card {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeInUp 0.6s ease forwards;
        }
        
        .animate-in .timeline-item,
        .animate-in .certification-card {
          opacity: 1;
          transform: translateX(0) translateY(0);
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  )
}
