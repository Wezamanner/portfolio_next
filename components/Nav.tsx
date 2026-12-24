import Link from "next/link";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#161a1d]/90 px-6 py-5 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between">

  
        <Link
          href="/"
          className="text-2xl font-bold text-white transition-colors hover:text-[#ed4423]"
        >
          Wezir<span className="text-[#ed4423]">.</span>
        </Link>

        
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-medium text-white transition-colors duration-300 hover:text-[#ed4423]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="font-medium text-white transition-colors duration-300 hover:text-[#ed4423]"
          >
            About
          </Link>

          <Link
            href="/project"
            className="font-medium text-white transition-colors duration-300 hover:text-[#ed4423]"
          >
            Projects
          </Link>

          <Link
            href="/skill"
            className="font-medium text-white transition-colors duration-300 hover:text-[#ed4423]"
          >
            Skills
          </Link>
        </div>

      </div>
    </nav>
  );
}
