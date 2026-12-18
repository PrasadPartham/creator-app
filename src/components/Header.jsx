function Header({ onOpenAuth }) {
  return (
    <header className="w-full h-[90px] bg-white border-b border-gray-100">
      <div className="max-w-[1440px] h-full mx-auto px-8 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center text-[22px] font-extrabold tracking-tight">
          <span className="text-[#171717]">Creators</span>
          <span className="text-gray-500 font-normal">.app</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-[30px]">
          <a href="#home" className="text-[13px] text-gray-600 hover:text-black">Home</a>
          <a href="#features" className="text-[13px] text-gray-600 hover:text-black">Features</a>
          <a href="#about" className="text-[13px] text-gray-600 hover:text-black">About</a>
          <a href="#help" className="text-[13px] text-gray-600 hover:text-black">Help</a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button onClick={onOpenAuth} className="text-[13px] text-black">
            Sign In
          </button>

          <button
            onClick={onOpenAuth}
            className="bg-[#171717] text-white text-[12px] px-[17px] py-[13px] rounded hover:bg-gray-700"
          >
            Become a Creator
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
