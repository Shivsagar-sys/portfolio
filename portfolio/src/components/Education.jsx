import { motion } from "framer-motion";
import { FiBookOpen, FiCalendar } from "react-icons/fi";

function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">My Education</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            Education
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            My academic journey and technical education.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8"
        >
          <div className="flex gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-3xl text-cyan-400">
              <FiBookOpen />
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                B.Tech in Computer Science & Engineering
              </h3>

              <p className="mt-2 text-lg text-cyan-400">
                SRIMT
              </p>

              <div className="mt-3 flex items-center gap-2 text-slate-400">
                <FiCalendar />
                <span>Currently Pursuing</span>
              </div>

              <p className="mt-5 leading-7 text-slate-400">
                Studying Computer Science and Engineering with a focus on
                Python, Data Analytics, Artificial Intelligence,
                Machine Learning and modern software technologies.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Education;


