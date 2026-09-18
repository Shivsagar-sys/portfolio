import { motion } from "framer-motion";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiSend,
} from "react-icons/fi";

function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-cyan-400">Get In Touch</p>

          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
            Let's{" "}
            <span className="text-cyan-400">
              Connect
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Have a project, opportunity, or just want to say hello?
            Feel free to reach out to me.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {/* Email */}
          <motion.a
            href="mailto:shivcareer07@gmail.com"
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-7 text-center transition hover:border-cyan-400/50"
          >
            <FiMail className="mx-auto text-4xl text-cyan-400" />

            <h3 className="mt-5 text-xl font-semibold">
              Email
            </h3>

            <p className="mt-2 break-all text-sm text-slate-400">
              shivcareer07@gmail.com
            </p>
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/Shivsagar-sys"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-7 text-center transition hover:border-cyan-400/50"
          >
            <FiGithub className="mx-auto text-4xl text-cyan-400" />

            <h3 className="mt-5 text-xl font-semibold">
              GitHub
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              View my projects
            </p>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/sagarpanday/"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-7 text-center transition hover:border-cyan-400/50"
          >
            <FiLinkedin className="mx-auto text-4xl text-cyan-400" />

            <h3 className="mt-5 text-xl font-semibold">
              LinkedIn
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Let's connect professionally
            </p>
          </motion.a>

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-center"
        >
        <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=shivcareer07@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
            <FiSend />
            Send Me an Email
        </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
