
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap
} from "react-icons/fa"

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiNodedotjs
} from "react-icons/si"

function Skills() {

  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-500" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-500" },
    { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
    { name: "React", icon: <FaReact />, color: "text-cyan-400" },
    { name: "Bootstrap", icon: <FaBootstrap />, color: "text-purple-500" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
    { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
    { name: "Express.js", icon: <SiExpress />, color: "text-gray-300" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-400" }
  ]

  return (
    <section id="skills" className="bg-black text-white py-24 px-8 md:px-20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            What I Know
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-purple-500">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 mx-auto mt-5"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-gray-800 rounded-xl p-8 flex flex-col items-center gap-5 hover:border-purple-500 hover:-translate-y-2 transition duration-300"
            >

              <div className={`text-5xl ${skill.color}`}>
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold">
                {skill.name}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills
