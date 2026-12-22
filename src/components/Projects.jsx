import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "AI Real-time GYM Coach",
    description:
      "An AI-powered fitness assistant that uses computer vision to detect exercises, count repetitions and provide real-time workout feedback.",
    tech: [
      "Python",
      "MediaPipe",
      "OpenCV",
      "Streamlit",
      "Machine Learning",
    ],
    github: "https://github.com/",
    demo: "#",
  },

  {
    title: "Machine Learning Project",
    description:
      "A machine learning application focused on data preprocessing, model training, evaluation and prediction.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
    ],
    github: "https://github.com/",
    demo: "#",
  },

  {
    title: "Data Analytics Dashboard",
    description:
      "An interactive dashboard designed to analyze data and present useful insights through visualizations.",
    tech: [
      "Python",
      "Pandas",
      "Power BI",
      "Data Visualization",
    ],
    github: "https://github.com/",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">

      <p className="text-center text-cyan-400">
        My Work
      </p>

      <h2 className="mt-2 text-center text-4xl font-bold">
        Featured Projects
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:border-cyan-400/40"
          >

            <div className="mb-6 flex h-40 items-center justify-center rounded-xl bg-slate-900">
              <span className="text-5xl">🚀</span>
            </div>

            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

            <p className="mt-4 flex-1 leading-7 text-slate-400">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-5">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400"
              >
                <FiGithub />
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400"
              >
                <FiExternalLink />
                Live Demo
              </a>

            </div>

          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Projects;