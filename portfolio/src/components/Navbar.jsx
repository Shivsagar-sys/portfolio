import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Certificates", "#certificates"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-2xl font-bold">
          Shiv Sagar<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden gap-8 md:flex">
          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {name}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl md:hidden"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-cyan-400"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;


