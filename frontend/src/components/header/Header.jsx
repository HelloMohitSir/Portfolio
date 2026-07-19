import { Download, Menu, Moon } from "lucide-react";
import logo from "../../assets/logo2.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-4">
        <div className="flex h-20 items-center justify-between rounded-2xl border border-white/10 bg-[#0A0A0A]/80 px-8 shadow-2xl backdrop-blur-xl">

          {/* ================= Logo ================= */}
          <div className="group flex cursor-pointer items-center gap-4">

            {/* Logo */}
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl transition-all duration-300 group-hover:scale-105">
              <img
                src={logo}
                alt="Mohit Sir Official"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Text */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white transition duration-300 group-hover:text-cyan-400">
                Mohit Sir Official
              </h1>

              <p className="mt-1 text-[11px] uppercase tracking-[0.35em] text-cyan-400">
                Full Stack Developer
              </p>
            </div>

          </div>

          {/* ================= Navigation ================= */}
          <nav className="hidden items-center gap-10 lg:flex">

            <a
              href="#home"
              className="rounded-full bg-cyan-500/10 px-5 py-2 font-medium text-cyan-400 transition-all duration-300"
            >
              Home
            </a>

            <a
              href="#about"
              className="font-medium text-gray-400 transition-all duration-300 hover:text-white"
            >
              About
            </a>

            <a
              href="#projects"
              className="font-medium text-gray-400 transition-all duration-300 hover:text-white"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="font-medium text-gray-400 transition-all duration-300 hover:text-white"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="font-medium text-gray-400 transition-all duration-300 hover:text-white"
            >
              Contact
            </a>

          </nav>

          {/* ================= Right ================= */}
          <div className="flex items-center gap-4">

            <button className="hidden h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400 lg:flex">
              <Moon size={20} />
            </button>

            <button className="hidden items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 lg:flex">
              <Download size={18} />
              Resume
            </button>

            {/* Mobile Menu */}
            <button className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden">
              <Menu size={30} />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;