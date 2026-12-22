import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="bg-slate-900/50 px-6 py-24">

      <div className="mx-auto max-w-5xl">

        <p className="text-center text-cyan-400">
          My Journey
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Experience & Education
        </h2>

        <div className="mt-12 space-y-8">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <span className="text-sm text-cyan-400">
              B.Tech — Computer Science Engineering
            </span>

            <h3 className="mt-2 text-xl font-bold">
              SRIMT
            </h3>

            <p className="mt-3 text-slate-400">
              Building a strong foundation in computer science,
              programming, data analytics and machine learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <span className="text-sm text-cyan-400">
              Internship
            </span>

            <h3 className="mt-2 text-xl font-bold">
              Supreme Allied Services Pvt. Ltd.
            </h3>

            <p className="mt-3 text-slate-400">
              Worked on a project involving team coordination
              and client-focused development.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Experience;