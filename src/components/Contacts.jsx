
import { useState } from "react"
import emailjs from "@emailjs/browser"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

const initialForm = { name: "", email: "", subject: "", message: "" }

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState("idle")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("sending")

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          from_name: form.name,
          email: form.email,
          reply_to: form.email,
          subject: form.subject,
          title: form.subject,
          message: form.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      setStatus("success")
      setForm(initialForm)
    } catch (error) {
      console.error("EmailJS error:", error)
      setStatus("error")
    }
  }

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

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="https://github.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-purple-500 hover:bg-purple-600 px-5 py-3 rounded-lg font-semibold transition"
              >
                <FaGithub className="text-xl" /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/akshay-i-s-779400421/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-purple-500 hover:bg-purple-600 px-5 py-3 rounded-lg font-semibold transition"
              >
                <FaLinkedin className="text-xl" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#151515] p-8 rounded-xl border border-gray-800"
          >

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Your Email"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              placeholder="Subject"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            />

            <textarea
              rows="5"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Your Message"
              className="w-full bg-black border border-gray-700 rounded-lg p-4 mb-5 outline-none focus:border-purple-500"
            ></textarea>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-lg font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="mt-4 text-center text-green-400">
                Message sent successfully! I'll get back to you soon.
              </p>
            )}

            {status === "error" && (
              <p className="mt-4 text-center text-red-400">
                Something went wrong. Please try again or email me directly.
              </p>
            )}

          </form>

        </div>
      </div>

    </section>
  )
}

export default Contact
