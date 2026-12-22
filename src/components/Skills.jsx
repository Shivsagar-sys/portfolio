import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiStreamlit,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: <FaPython /> },
  { name: "Pandas", icon: <SiPandas /> },
  { name: "NumPy", icon: <SiNumpy /> },
  { name: "Scikit-learn", icon: <SiScikitlearn /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "React", icon: <FaReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Streamlit", icon: <SiStreamlit /> },
  { name: "Git & GitHub", icon: <FaGitAlt /> },
];

const Skills = () => {
  return (
    <div className="bg-slate-900/50 px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <p className="text-center text-cyan-400">
          What I Work With
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Skills
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="text-4xl text-cyan-400">
                {skill.icon}
              </div>

              <span className="text-sm text-slate-300">
                {skill.name}
              </span>
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Skills;
