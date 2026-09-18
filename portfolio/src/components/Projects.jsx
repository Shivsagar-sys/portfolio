import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiCpu,
} from "react-icons/fi";

const projects = [
  {
    title: "AI Real-Time GYM Coach",
    description:
      "An AI-powered workout coaching application that uses computer vision to analyze exercise movements and provide real-time feedback.",
    technologies: [
      "Python",
      "MediaPipe",
      "Streamlit",
      "Computer Vision",
      "AI/ML",
    ],
    github: "https://github.com/Shivsagar-sys/AI-Realtime-GYM-Coach-Web/tree/main/tutorial-info",
    demo: "#",
  },
  {
    title: "Data Analytics Project",
    description:
      "A data analytics project focused on exploring datasets, identifying patterns and presenting meaningful insights through visualizations.",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Data Analysis",
    ],
    github: "https://github.com/Shivsagar-sys/smartcart_clustering_System/blob/main/smartcart.ipynb",
    demo: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">My Work</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            Featured{" "}
            <span className="text-cyan-400">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Some of the projects I have built while learning
            programming, data analytics and AI/ML.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 transition hover:border-cyan-400/50"
            >

              {/* Project Header */}
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-cyan-500/10 to-slate-900">
                <FiCpu className="text-7xl text-cyan-400 transition duration-300 group-hover:scale-110" />
              </div>

              {/* Content */}
              <div className="p-7">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-sm text-cyan-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-7 flex gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-medium transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <FiGithub />
                    GitHub
                  </a>

                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
                    >
                      <FiExternalLink />
                      Live Demo
                    </a>
                  )}

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;