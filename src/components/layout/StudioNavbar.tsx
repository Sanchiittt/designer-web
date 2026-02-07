export default function StudioNavbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <div className="px-12 pt-8 flex items-center justify-between text-white">

        {/* Left: Logo */}
        <div className="text-lg tracking-wide font-cormorant pointer-events-auto">
          STUDIO ASHBY
        </div>

        {/* Center: Links */}
        <div className="flex gap-10 text-xs tracking-widest font-inter pointer-events-auto">
          <a href="#" className="hover:opacity-80">PROJECTS</a>
          <a href="#" className="hover:opacity-80">ABOUT</a>
          <a href="#" className="hover:opacity-80">CONTACT</a>
          <a href="#" className="hover:opacity-80">STORE</a>
        </div>

        {/* Right: Symbol */}
        <div className="text-2xl font-cormorant pointer-events-auto">
          S
        </div>

      </div>
    </nav>
  );
}
