"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <p className="text-gray-300 dark:text-gray-400">&copy; {currentYear} Ashish Deshmukh. All rights reserved.</p>
          </div>

          <div className="flex justify-center md:justify-end space-x-4">
            {[
              { icon: "💼", label: "LinkedIn" },
              { icon: "🐙", label: "GitHub" },
              { icon: "🐦", label: "Twitter" },
              { icon: "📷", label: "Instagram" },
              { icon: "📧", label: "Email" },
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center text-lg hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 dark:border-gray-700">
          <div className="flex flex-wrap justify-center space-x-6 text-sm">
            {[
              { name: "Home", href: "#hero" },
              { name: "About", href: "#about" },
              { name: "Projects", href: "#projects" },
              { name: "Skills", href: "#skills" },
              { name: "Education", href: "#education" },
              { name: "Contact", href: "#contact" },
            ].map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 dark:text-gray-500 hover:text-indigo-400 transition-colors duration-300 mb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
