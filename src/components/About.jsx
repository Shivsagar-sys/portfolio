import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <p className="text-center text-cyan-400">
          Get To Know Me
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          About Me
        </h2>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">

          <p className="leading-8 text-slate-300">
            I'm ShivSagar Pandey, a Computer Science Engineering
            student interested in Data Analytics, Artificial
            Intelligence and Machine Learning.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            I enjoy working with Python, data analysis and
            machine learning to solve real-world problems.
            I also like building practical applications that
            combine software development with AI.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            Currently, I'm continuously improving my skills
            in Python, SQL, Machine Learning, data
            visualization and modern web technologies.
          </p>

        </div>

      </motion.div>
    </div>
  );
};

export default About;