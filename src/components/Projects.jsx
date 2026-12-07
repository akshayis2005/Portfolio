
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

function Projects() {

  const projects = [
    {
      title: "Resume Builder",
      description: "A React application to create and manage professional resumes.",
      image: "https://placehold.co/600x350/171717/a855f7?text=Resume+Builder",
      tech: ["React", "Bootstrap", "JavaScript"],
      github: "https://github.com/yourusername/resume-builder",
      demo: "#"
    },
    {
      title: "Discount Calculator",
      description: "A simple calculator to calculate discounts and final prices.",
      image: "https://placehold.co/600x350/171717/a855f7?text=Discount+Calculator",
      tech: ["React", "CSS", "JavaScript"],
      github: "https://github.com/yourusername/discount-calculator",
      demo: "#"
    },
    {
      title: "E-Commerce Website",
      description: "An online shopping interface with product listings and cart functionality.",
      image: "https://placehold.co/600x350/171717/a855f7?text=E-Commerce",
      tech: ["React", "Bootstrap", "API"],
      github: "https://github.com/yourusername/e-commerce",
      demo: "#"
    }
  ]

  return (
    <section id="projects" className="bg-[#0a0a0a] text-white py-24 px-8 md:px-20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-purple-500">Projects</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 mx-auto mt-5"></div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-[#151515] border border-gray-800 rounded-xl overflow-hidden hover:border-purple-500 hover:-translate-y-2 transition duration-300"
            >

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((technology, i) => (
                    <span
                      key={i}
                      className="text-sm bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                <div className="flex gap-5">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-purple-400 transition"
                  >
                    <FaGithub /> GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-purple-400 transition"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects
