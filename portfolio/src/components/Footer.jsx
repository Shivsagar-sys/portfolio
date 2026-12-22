const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center">

      <p className="text-slate-400">
        © {new Date().getFullYear()} Sagar Pandey. All rights reserved.
      </p>

      <p className="mt-2 text-sm text-slate-600">
        Built with React & Tailwind CSS
      </p>

    </footer>
  );
};

export default Footer;