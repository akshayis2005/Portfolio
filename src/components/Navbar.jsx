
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
    <nav className="w-full bg-black text-white px-8 md:px-20 py-5">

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
        <ul className="md:hidden flex flex-col gap-6 mt-6 pb-4 text-gray-300">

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
            <a href="https://github.com/yourusername">
              <FaGithub />
            </a>

            <a href="https://linkedin.com/in/yourusername">
              <FaLinkedin />
            </a>
          </div>

        </ul>
      )}

    </nav>
  )
}

export default Navbar
