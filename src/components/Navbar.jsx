import { useState } from "react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { HiMenuAlt3, HiX } from "react-icons/hi"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" }
  ]

  return (
    <nav className="mx-4 md:mx-auto md:max-w-6xl rounded-2xl border border-white/10 bg-zinc-950/90 backdrop-blur-md px-6 md:px-10 py-4 text-white shadow-lg shadow-purple-950/10">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Akshay<span className="text-purple-500"> I.S</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300">

          {navLinks.map((item, index) => (
            <li key={index}>
              <a
                href={item.link}
                className="hover:text-purple-500 transition"
              >
                {item.name}
              </a>
            </li>
          ))}

        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex gap-5 text-xl">
          <a href="https://github.com/dashboard">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/akshay-i-s-779400421/  ">
            <FaLinkedin />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-6 mt-4 pt-4 border-t border-white/10 text-gray-300">

          {navLinks.map((item, index) => (
            <li key={index}>
              <a
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-500 transition"
              >
                {item.name}
              </a>
            </li>
          ))}

          <div className="flex gap-6 text-xl pt-2">
            <a href="https://github.com/dashboard">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/akshay-i-s-779400421/  ">
              <FaLinkedin />
            </a>
          </div>

        </ul>
      )}

    </nav>
  )
}

export default Navbar
