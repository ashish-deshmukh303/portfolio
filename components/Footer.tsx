"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 items-center">
          <div className="text-center ">
            <p className="text-gray-300 dark:text-gray-400 ">&copy; {currentYear} Ashish Deshmukh. All rights reserved.</p>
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
