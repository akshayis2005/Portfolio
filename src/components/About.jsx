
function About() {
  return (
    <section id="about" className="bg-[#0a0a0a] text-white py-24 px-8 md:px-20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-purple-500">Me</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 mx-auto mt-5"></div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <h3 className="text-3xl font-semibold mb-6">
              I'm an Aspiring Web Developer
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              Hello! I'm Akshay, a passionate web development
              learner from Kerala. I enjoy creating modern,
              responsive and user-friendly websites.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              Currently, I'm improving my skills in React,
              JavaScript and frontend development. My goal
              is to become a professional web developer and
              build creative digital experiences.
            </p>

            <a
              href="#contact"
              className="inline-block bg-purple-600 hover:bg-purple-700 px-7 py-3 rounded-lg transition"
            >
              Let's Connect
            </a>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-5">

            <div className="bg-[#151515] p-7 rounded-xl border border-gray-800">
              <h3 className="text-4xl font-bold text-purple-500">01+</h3>
              <p className="text-gray-400 mt-3">Learning Journey</p>
            </div>

            <div className="bg-[#151515] p-7 rounded-xl border border-gray-800">
              <h3 className="text-4xl font-bold text-purple-500">05+</h3>
              <p className="text-gray-400 mt-3">Projects Built</p>
            </div>

            <div className="bg-[#151515] p-7 rounded-xl border border-gray-800">
              <h3 className="text-4xl font-bold text-purple-500">100%</h3>
              <p className="text-gray-400 mt-3">Passion to Learn</p>
            </div>

            <div className="bg-[#151515] p-7 rounded-xl border border-gray-800">
              <h3 className="text-4xl font-bold text-purple-500">∞</h3>
              <p className="text-gray-400 mt-3">Ideas to Build</p>
            </div>

          </div>

        </div>
      </div>

    </section>
  )
}

export default About
