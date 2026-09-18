import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiPandas,
  SiScikitlearn,
  SiMysql,
  SiTailwindcss,
  SiStreamlit,
} from "react-icons/si";
import { FiBarChart2 } from "react-icons/fi";

const skills = [
  { name: "Python", icon: <FaPython /> },
  { name: "Pandas", icon: <SiPandas /> },
  { name: "Scikit-learn", icon: <SiScikitlearn /> },
  { name: "SQL / MySQL", icon: <SiMysql /> },
  { name: "Power BI", icon: <FiBarChart2 /> },
  { name: "Streamlit", icon: <SiStreamlit /> },
  { name: "React", icon: <FaReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">My Expertise</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            Skills &{" "}
            <span className="text-cyan-400">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Technologies and tools I use to build data-driven
            applications and intelligent solutions.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-center backdrop-blur-sm transition hover:border-cyan-400/50"
            >
              <div className="flex justify-center text-4xl text-slate-300 transition group-hover:text-cyan-400">
                {skill.icon}
              </div>

              <h3 className="mt-4 font-semibold text-slate-200">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;


