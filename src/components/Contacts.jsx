
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

function Contact() {

  return (
    <section id="contact" className="bg-black text-white py-24 px-8 md:px-20">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-purple-500">Me</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 mx-auto mt-5"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-semibold mb-6">
              Let's Work Together
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              I'm always interested in learning new things,
              collaborating on projects and connecting with
              other developers.
            </p>

            <div className="flex items-center gap-4 mb-6">
              <FaEnvelope className="text-purple-500 text-2xl" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-400">akshayis662@gmail.com</p>
              </div>
            </div>

            <div className="flex gap-6 mt-10 text-3xl">
              <a href="https://github.com/dashboard"
                target="_blank" rel="noreferrer"
                className="hover:text-purple-500 transition">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/akshay-i-s-779400421/"
                target="_blank" rel="noreferrer"
                className="hover:text-purple-500 transition">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-[#151515] p-8 rounded-xl border border-gray-800">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            ></textarea>

            <button
              type="button"
              className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>

    </section>
  )
}

export default Contact
