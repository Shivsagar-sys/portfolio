import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiBarChart2 } from "react-icons/fi";

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">Get To Know Me</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            About <span className="text-cyan-400">Me</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">

          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-8"
          >
            <h3 className="text-2xl font-bold">
              Data Analytics & AI/ML Enthusiast
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              I'm Shiv Sagar Pandey, a Computer Science Engineering student
              passionate about Data Analytics, Machine Learning and
              Artificial Intelligence.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              I enjoy working with Python, data analysis, visualization
              and machine learning to turn data into meaningful insights
              and useful applications.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              My goal is to continuously learn new technologies and build
              practical projects that solve real-world problems.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid gap-5 sm:grid-cols-3 md:grid-cols-1">

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <FiCode className="text-3xl text-cyan-400" />

              <h3 className="mt-4 text-xl font-bold">
                Development
              </h3>

              <p className="mt-2 text-slate-400">
                Python, JavaScript, Streamlit and modern development tools.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <FiDatabase className="text-3xl text-cyan-400" />

              <h3 className="mt-4 text-xl font-bold">
                Data
              </h3>

              <p className="mt-2 text-slate-400">
                Data analysis, preprocessing, databases and machine learning.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <FiBarChart2 className="text-3xl text-cyan-400" />

              <h3 className="mt-4 text-xl font-bold">
                Analytics
              </h3>

              <p className="mt-2 text-slate-400">
                Data visualization and extracting insights from data.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;


