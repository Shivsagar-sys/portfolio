import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Sagar Pandey. All rights reserved.
        </p>

        <div className="flex gap-5 text-xl text-slate-400">

          <a
            href="https://github.com/Shivsagar-sys"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-cyan-400"
          >
            <FiGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/sagarpanday/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-cyan-400"
          >
            <FiLinkedin />
          </a>

          <a
            href="mailto:shivcareer07@gmail.com"
            className="transition hover:text-cyan-400"
          >
            <FiMail />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;