import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">

      <p className="text-center text-cyan-400">
        Get In Touch
      </p>

      <h2 className="mt-2 text-center text-4xl font-bold">
        Let's Connect
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-center leading-7 text-slate-400">
        I'm always interested in discussing technology,
        projects, internships and new opportunities.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-5">

        <a
          href="mailto:your-email@gmail.com"
          className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-6 py-4 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          <FiMail />
          Email Me
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-6 py-4 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          <FiGithub />
          GitHub
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-6 py-4 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          <FiLinkedin />
          LinkedIn
        </a>

      </div>
    </div>
  );
};

export default Contact;