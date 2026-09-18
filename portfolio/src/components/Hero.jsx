import profile from "../assets/profile.png";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowDown,
} from "react-icons/fi";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-lg text-cyan-400">
            Hello, I'm
          </p>

          <h1 className="mt-3 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Shiv Sagar
            <span className="block text-cyan-400">
              Pandey
            </span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-slate-300">
            Data Analytics & AI/ML Enthusiast
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            I build data-driven applications and intelligent
            solutions using Python, Machine Learning and modern
            technologies.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              View Projects
            </a>

            <a
              href="/Resume.pdf"
              download
              className="rounded-lg border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>

          </div>

          {/* Social Links */}
          <div className="mt-8 flex gap-5 text-2xl text-slate-400">

            <a
              href="https://github.com/Shivsagar-sys"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-cyan-400"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/sagarpanday/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-cyan-400"
            >
              <FiLinkedin />
            </a>

            <a
              href="mailto:shivcareer07@gmail.com"
              aria-label="Email"
              className="transition hover:text-cyan-400"
            >
              <FiMail />
            </a>

          </div>
        </motion.div>

        {/* ================= RIGHT PHOTO ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl" />

            {/* Profile Image */}
            <img
              src={profile}
              alt="Sagar Pandey"
              className="relative h-72 w-72 rounded-full border-2 border-cyan-400/40 object-cover shadow-2xl sm:h-96 sm:w-96"
            />

          </div>
        </motion.div>

      </div>

      {/* Scroll Down */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-2xl text-slate-400"
      >
        <FiArrowDown />
      </a>

    </section>
  );
}

export default Hero;