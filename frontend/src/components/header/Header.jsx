import { Download, Menu, Moon } from "lucide-react";
import logo from "../../assets/logo2.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex h-20 items-center justify-between rounded-2xl border border-white/10 bg-[#0B0B0B]/80 px-8 shadow-xl shadow-cyan-500/5 backdrop-blur-xl">

          {/* ================= Logo ================= */}
          <a
            href="/"
            className="group flex items-center gap-0.5"
          >
            {/* Logo Image */}
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl transition duration-300 group-hover:scale-105">
              <img
                src={logo}
                alt="Mohit Singh"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Logo Text */}
            <div className="leading-none">
              <h1 className="text-2xl font-bold tracking-tight text-white transition group-hover:text-cyan-400">
               Mohit Sir Official
              </h1>

              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.35em] text-cyan-400">
                Full Stack Developer
              </p>
            </div>
          </a>

          {/* ================= Navigation ================= */}
          <nav className="hidden items-center gap-10 lg:flex">

            <a
              href="#home"
              className="rounded-full bg-cyan-500/10 px-5 py-2 font-medium text-cyan-400 transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="font-medium text-gray-400 transition duration-300 hover:text-white"
            >
              About
            </a>

            <a
              href="#projects"
              className="font-medium text-gray-400 transition duration-300 hover:text-white"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="font-medium text-gray-400 transition duration-300 hover:text-white"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="font-medium text-gray-400 transition duration-300 hover:text-white"
            >
              Contact
            </a>

          </nav>

          {/* ================= Right Side ================= */}
          <div className="flex items-center gap-4">

            <button
              className="hidden h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition duration-300 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400 lg:flex"
            >
              <Moon size={20} />
            </button>

            <button
              className="hidden items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 lg:flex"
            >
              <Download size={18} />
              Resume
            </button>

            {/* Mobile Menu */}
            <button className="text-white lg:hidden">
              <Menu size={30} />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;