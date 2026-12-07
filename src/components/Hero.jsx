
function Hero() {
  return (
    <section className="min-h-[85vh] bg-black text-white flex items-center px-8 md:px-20 py-16">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">

        {/* Left Content */}
        <div>
          <p className="text-purple-400 text-lg mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Akshay <span className="text-purple-500">I.S</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Aspiring Web Developer
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
            I'm passionate about building modern and
            responsive websites using HTML, CSS,
            JavaScript and React.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">

            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-700 px-7 py-3 rounded-lg font-semibold transition"
            >
              View Projects
            </a>
             <a
    href="/Akshay-CV.pdf"
    download="Akshay-CV.pdf"
    className="border border-purple-500 hover:bg-purple-600 px-7 py-3 rounded-lg font-semibold transition"
  >
    Download CV
  </a>

            <a
              href="#contact"
              className="border border-purple-500 hover:bg-purple-600 px-7 py-3 rounded-lg font-semibold transition"
            >
              Contact Me
            </a>

          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">

          <div className="w-70 h-70 md:w-90 md:h-90 rounded-full   bg-gradient-to-br from-purple-900 to-gray-900 flex items-center justify-center shadow-2xl ">

            <span className="text-7xl font-bold text-purple-300">
              IS
            </span>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero
