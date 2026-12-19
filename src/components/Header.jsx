
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Header({ onOpenAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleAuth = () => {
    closeMenu();
    onOpenAuth();
  };

  return (
    <header className="relative w-full h-[90px] bg-white border-b border-gray-100 z-50">
      <div className="max-w-[1440px] h-full mx-auto px-8 max-sm:px-5 flex items-center justify-between">

        {/* Logo */}
        <a
          href="/"
          className="flex items-center text-[22px] font-extrabold tracking-tight"
        >
          <span className="text-[#171717]">Creators</span>
          <span className="text-gray-500 font-normal">.app</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-[30px]">
          <a href="#home" className="text-[13px] text-gray-600 hover:text-black">
            Home
          </a>
          <a href="#features" className="text-[13px] text-gray-600 hover:text-black">
            Features
          </a>
          <a href="#about" className="text-[13px] text-gray-600 hover:text-black">
            About
          </a>
          <a href="#help" className="text-[13px] text-gray-600 hover:text-black">
            Help
          </a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenAuth}
            className="text-[13px] text-black"
          >
            Sign In
          </button>

          <button
            onClick={onOpenAuth}
            className="bg-[#171717] text-white text-[12px] px-[17px] py-[13px] rounded hover:bg-gray-700"
          >
            Become a Creator
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-black p-2"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <nav className="md:hidden absolute top-[90px] left-0 w-full bg-white border-b border-gray-200 shadow-lg z-50 flex flex-col px-6 py-6 gap-5">

          {/* Navigation Links */}
          <a
            href="#home"
            onClick={closeMenu}
            className="text-[14px] text-gray-700 hover:text-black"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={closeMenu}
            className="text-[14px] text-gray-700 hover:text-black"
          >
            Features
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className="text-[14px] text-gray-700 hover:text-black"
          >
            About
          </a>

          <a
            href="#help"
            onClick={closeMenu}
            className="text-[14px] text-gray-700 hover:text-black"
          >
            Help
          </a>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">

            <button
              onClick={handleAuth}
              className="w-full py-3 text-[14px] text-black border border-gray-300 rounded hover:bg-gray-50"
            >
              Sign In
            </button>

            <button
              onClick={handleAuth}
              className="w-full py-3 text-[14px] text-white bg-[#171717] rounded hover:bg-gray-700"
            >
              Become a Creator
            </button>

          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
