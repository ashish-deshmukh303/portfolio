"use client"

import { useEffect, useRef, useState } from "react"

const skills = [
  {
    name: "JavaScript",
    icon: "⚡",
    category: "Frontend",
    color: "from-yellow-400 to-orange-500",
    description: "Modern ES6+, React, Next.js, and Node.js development.",
  },
  {
    name: "TypeScript",
    icon: "📘",
    category: "Frontend",
    color: "from-blue-500 to-indigo-600",
    description: "Strong typing for robust and scalable applications.",
  },
  {
    name: "React",
    icon: "⚛️",
    category: "Frontend",
    color: "from-blue-400 to-cyan-500",
    description: "Building dynamic and interactive user interfaces.",
  },
  {
    name: "Next.js",
    icon: "🚀",
    category: "Frontend",
    color: "from-gray-700 to-gray-900",
    description: "Server-side rendering, routing, and API routes.",
  },
  {
    name: "Node.js",
    icon: "🟢",
    category: "Backend",
    color: "from-green-400 to-emerald-500",
    description: "Scalable server-side applications and APIs.",
  },
  {
    name: "Python",
    icon: "🐍",
    category: "Backend",
    color: "from-blue-500 to-indigo-600",
    description: "Data processing, machine learning, and web development.",
  },
  {
    name: "MongoDB",
    icon: "🍃",
    category: "Database",
    color: "from-green-500 to-teal-600",
    description: "Flexible NoSQL database for modern applications.",
  },
  {
    name: "PostgreSQL",
    icon: "🐘",
    category: "Database",
    color: "from-blue-600 to-purple-600",
    description: "Robust relational database management.",
  },
  {
    name: "AWS",
    icon: "☁️",
    category: "Cloud",
    color: "from-orange-400 to-red-500",
    description: "Cloud infrastructure and services deployment.",
  },
  {
    name: "Docker",
    icon: "🐳",
    category: "DevOps",
    color: "from-cyan-400 to-blue-500",
    description: "Containerization for consistent environments.",
  },
  {
    name: "Git",
    icon: "📚",
    category: "Tools",
    color: "from-gray-400 to-gray-600",
    description: "Version control and collaborative development.",
  },
  {
    name: "UI/UX Design",
    icon: "🎨",
    category: "Design",
    color: "from-pink-400 to-rose-500",
    description: "Creating intuitive and aesthetically pleasing user experiences.",
  },
  {
    name: "Three.js",
    icon: "🎮",
    category: "Frontend",
    color: "from-purple-400 to-pink-500",
    description: "Interactive 3D graphics for web applications.",
  },
]

const categories = ["All", "Frontend", "Backend", "Database", "Cloud", "DevOps", "Tools", "Design"]

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const sectionRef = useRef<HTMLElement>(null)

  const filteredSkills =
    selectedCategory === "All" ? skills : skills.filter((skill) => skill.category === selectedCategory)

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
    <section id="skills" ref={sectionRef} className="py-24 bg-gray-900 text-white transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-900/50 rounded-full mb-6">
            <span className="text-sm font-semibold text-indigo-300">Technical Expertise</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Skills & </span>
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit of modern technologies and frameworks that I use to build exceptional digital
            experiences
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`group relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "text-white shadow-lg transform scale-105"
                  : "text-gray-300 hover:text-cyan-400"
              }`}
            >
              {selectedCategory === category && (
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"></div>
              )}
              <div
                className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  selectedCategory !== category
                    ? "bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 group-hover:border-cyan-600"
                    : ""
                }`}
              ></div>
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid - Simplified */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-20">
          {filteredSkills.map((skill, index) => (
            <div key={skill.name} className="skill-card group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
                {/* Gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Skill Content */}
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300 mr-4`}
                    >
                      {skill.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{skill.name}</h3>
                      <span className="inline-block px-3 py-1 bg-gray-700 text-gray-300 text-xs font-medium rounded-full">
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed">{skill.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Technologies - Simplified */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-white">Additional Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              "Redux Toolkit",
              "GraphQL",
              "Jest",
              "Webpack",
              "Sass",
              "Figma",
              "Adobe XD",
              "Photoshop",
              "Firebase",
              "Vercel",
              "Netlify",
              "Stripe",
              "Socket.io",
              "Redis",
              "Kubernetes",
              "Jenkins",
            ].map((tech, index) => (
              <span
                key={tech}
                className="tech-badge group relative px-6 py-3 bg-gray-800/80 backdrop-blur-sm text-gray-200 font-medium rounded-xl border border-gray-700/50 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .skill-card {
          opacity: 0;
          transform: translateY(50px);
          animation: fadeInUp 0.8s ease forwards;
        }
        
        .tech-badge {
          opacity: 0;
          animation: fadeIn 0.6s ease forwards;
        }
        
        .animate-in .skill-card,
        .animate-in .tech-badge {
          opacity: 1;
          transform: translateY(0);
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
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
