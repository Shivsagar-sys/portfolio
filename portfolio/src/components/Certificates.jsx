import { motion } from "framer-motion";
import {
  FiAward,
  FiFileText,
  FiBarChart2,
} from "react-icons/fi";

const certificates = [
  {
    title: "EISystems Technologies Assessment",
    organization: "EISystems Technologies",
    description:
      "Participated in an assessment conducted for AKTU students and achieved a position among the top 21% of participants.",
    icon: <FiAward />,
  },
  {
    title: "Microsoft Excel Course",
    organization: "Microsoft Excel",
    description:
      "Completed learning and practical training in Microsoft Excel, including data handling, formulas and analysis.",
    icon: <FiBarChart2 />,
  },
  {
    title: "AI/ML & Python Learning",
    organization: "Apna College",
    description:
      "Learning Python and Artificial Intelligence & Machine Learning concepts through hands-on practice and projects.",
    icon: <FiFileText />,
  },
];

function Certificates() {
  return (
    <section id="certificates" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">Achievements</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            Certificates &{" "}
            <span className="text-cyan-400">
              Achievements
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Certifications, achievements and learning milestones
            from my technical journey.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition hover:border-cyan-400/50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-400/10 text-3xl text-cyan-400">
                {certificate.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {certificate.title}
              </h3>

              <p className="mt-2 font-medium text-cyan-400">
                {certificate.organization}
              </p>

              <p className="mt-4 leading-7 text-slate-400">
                {certificate.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certificates;


