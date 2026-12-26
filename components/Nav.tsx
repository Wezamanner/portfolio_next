import Link from "next/link";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#161a1d]/90 px-6 py-5 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-white transition-colors duration-300 hover:text-[#ed4423]"
        >
          Wezir<span className="text-[#ed4423]">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 sm:gap-8">
          {[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
            { name: "Projects", href: "/project" },
            { name: "Skills", href: "/skill" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white transition-colors duration-300 hover:text-[#ed4423] sm:text-base"
            >
              {item.name}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}